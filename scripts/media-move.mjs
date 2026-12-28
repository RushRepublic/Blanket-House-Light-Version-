// Moves already-uploaded blog photos between the database and the photo folder.
//
//   node --env-file=.env.local scripts/media-move.mjs disk          database  ->  MEDIA_DIR folder
//   node --env-file=.env.local scripts/media-move.mjs db            MEDIA_DIR folder  ->  database
//   add --dry to only show what would happen
//
// Uses the same settings as the site (DB_* or DATABASE_URL, and MEDIA_DIR). Safe to run again: it only touches
// photos that are not yet where you asked. Files are written and checked BEFORE the record is switched over,
// and moving to "db" leaves the folder's files in place (delete the folder yourself once you have checked).
import mysql from "mysql2/promise";
import { promises as fs } from "node:fs";
import path from "node:path";

const target = process.argv[2];
const dry = process.argv.includes("--dry");
if (target !== "disk" && target !== "db") {
  console.error("Usage: node --env-file=.env.local scripts/media-move.mjs <disk|db> [--dry]");
  process.exit(1);
}

const dir = process.env.MEDIA_DIR?.trim() ? path.resolve(process.env.MEDIA_DIR) : null;
if (!dir) {
  console.error("MEDIA_DIR is not set. Point it at the photo folder (outside the app folder).");
  process.exit(1);
}

const pool = process.env.DATABASE_URL
  ? mysql.createPool({ uri: process.env.DATABASE_URL })
  : mysql.createPool({
      host: process.env.DB_HOST || "127.0.0.1",
      port: Number(process.env.DB_PORT || 3306),
      user: process.env.DB_USER || "root",
      password: process.env.DB_PASSWORD || "",
      database: process.env.DB_NAME || "blanket_blog",
    });

const file = (id, small) => path.join(dir, `${id}${small ? "-s" : ""}.webp`);
const from = target === "disk" ? "db" : "disk";
let moved = 0;
let failed = 0;

try {
  const [rows] = await pool.query("SELECT id FROM media WHERE storage = ? ORDER BY id", [from]);
  console.log(`${rows.length} photo(s) currently stored in the ${from === "db" ? "database" : "folder"}; moving to the ${target === "db" ? "database" : "folder"}${dry ? " (dry run)" : ""}.`);
  if (!dry && target === "disk") await fs.mkdir(dir, { recursive: true });

  for (const { id } of rows) {
    try {
      if (dry) { moved++; continue; }
      if (target === "disk") {
        const [[row]] = await pool.query("SELECT data, thumb FROM media WHERE id = ?", [id]);
        if (!row.data.length || !row.thumb.length) throw new Error("the database copy is empty");
        await fs.writeFile(file(id, false), row.data);
        await fs.writeFile(file(id, true), row.thumb);
        // check what was written before the database stops holding the bytes
        const [a, b] = await Promise.all([fs.stat(file(id, false)), fs.stat(file(id, true))]);
        if (a.size !== row.data.length || b.size !== row.thumb.length) throw new Error("written files do not match");
        await pool.query("UPDATE media SET storage = 'disk', data = ?, thumb = ? WHERE id = ?", [Buffer.alloc(0), Buffer.alloc(0), id]);
      } else {
        const [full, thumb] = await Promise.all([fs.readFile(file(id, false)), fs.readFile(file(id, true))]);
        await pool.query("UPDATE media SET storage = 'db', data = ?, thumb = ? WHERE id = ?", [full, thumb, id]);
      }
      moved++;
    } catch (err) {
      failed++;
      console.error(`  photo ${id}: not moved (${err.message})`);
    }
  }
  console.log(`${dry ? "Would move" : "Moved"} ${moved}, failed ${failed}.`);
} finally {
  await pool.end();
}
process.exit(failed ? 1 : 0);
