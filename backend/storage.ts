import { promises as fs } from "fs";
import path from "path";
import { execute, query } from "./db";

// Where uploaded photos are kept. Two choices, set with environment variables:
//   MEDIA_STORAGE=db     (default) the photo's bytes live in the database, in the `media` table.
//   MEDIA_STORAGE=disk   real .webp files in the folder MEDIA_DIR; the database keeps only a record.
// Every photo remembers where its own bytes are (media.storage), so switching the setting later never
// loses older photos: they keep being served from wherever they were saved.

export type MediaMode = "db" | "disk";

export const mediaMode = (): MediaMode => (process.env.MEDIA_STORAGE === "disk" ? "disk" : "db");

export function mediaDir(): string {
  const dir = process.env.MEDIA_DIR?.trim();
  if (!dir) throw new Error("MEDIA_DIR must be set (a folder outside the app) when MEDIA_STORAGE=disk.");
  return path.resolve(dir);
}

// Only numeric ids ever reach these paths, so a request can never point outside the folder.
const filePath = (id: number, small: boolean) => path.join(mediaDir(), `${id}${small ? "-s" : ""}.webp`);

async function writeAtomically(file: string, bytes: Buffer) {
  const tmp = `${file}.${process.pid}.tmp`;
  await fs.writeFile(tmp, bytes);
  await fs.rename(tmp, file);
}

const unlinkQuietly = (file: string) => fs.unlink(file).catch((e: NodeJS.ErrnoException) => { if (e.code !== "ENOENT") throw e; });

/** Saves a processed photo (full size and small copy) and returns its id. */
export async function storeMedia(p: { width: number; height: number; full: Buffer; thumb: Buffer }): Promise<number> {
  if (mediaMode() === "db") {
    const res = await execute(`INSERT INTO media (mime, width, height, storage, data, thumb) VALUES (?, ?, ?, 'db', ?, ?)`, ["image/webp", p.width, p.height, p.full, p.thumb]);
    return res.insertId;
  }

  const dir = mediaDir();
  await fs.mkdir(dir, { recursive: true });
  const res = await execute(`INSERT INTO media (mime, width, height, storage, data, thumb) VALUES (?, ?, ?, 'disk', ?, ?)`, ["image/webp", p.width, p.height, Buffer.alloc(0), Buffer.alloc(0)]);
  const id = res.insertId;
  try {
    await writeAtomically(filePath(id, false), p.full);
    await writeAtomically(filePath(id, true), p.thumb);
  } catch (err) {
    // Never leave a record that points at files that were not written.
    await execute(`DELETE FROM media WHERE id = ?`, [id]).catch(() => {});
    await Promise.all([unlinkQuietly(filePath(id, false)), unlinkQuietly(filePath(id, true))]).catch(() => {});
    throw err;
  }
  return id;
}

/** The bytes of a photo, from wherever it was saved, or null if there is no such photo. */
export async function loadMedia(id: number, small: boolean): Promise<{ mime: string; bytes: Buffer } | null> {
  const col = small ? "thumb" : "data";
  const rows = await query<{ mime: string; storage: MediaMode; bytes: Buffer | null }>(
    `SELECT mime, storage, IF(storage = 'db', ${col}, NULL) AS bytes FROM media WHERE id = ? LIMIT 1`,
    [id],
  );
  const row = rows[0];
  if (!row) return null;
  if (row.storage === "db") return row.bytes ? { mime: row.mime, bytes: row.bytes } : null;
  try {
    return { mime: row.mime, bytes: await fs.readFile(filePath(id, small)) };
  } catch (err) {
    if ((err as NodeJS.ErrnoException).code === "ENOENT") return null;
    throw err;
  }
}

/** Deletes photos (records and, for folder-stored ones, the files). */
export async function removeMedia(ids: number[]): Promise<void> {
  if (!ids.length) return;
  const marks = ids.map(() => "?").join(",");
  const rows = await query<{ id: number; storage: MediaMode }>(`SELECT id, storage FROM media WHERE id IN (${marks})`, ids);
  await execute(`DELETE FROM media WHERE id IN (${marks})`, ids);
  const onDisk = rows.filter((r) => r.storage === "disk");
  if (!onDisk.length) return;
  let dirOk = true;
  try {
    mediaDir();
  } catch {
    dirOk = false;
    console.warn("[media] MEDIA_DIR is not set, so the files of removed photos were left on disk.");
  }
  if (dirOk) await Promise.all(onDisk.flatMap((r) => [unlinkQuietly(filePath(r.id, false)), unlinkQuietly(filePath(r.id, true))]));
}
