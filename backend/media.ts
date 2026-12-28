import sharp from "sharp";
import { storeMedia } from "./storage";

export const MAX_UPLOAD_BYTES = 10 * 1024 * 1024;
const FULL_WIDTH = 1800;
const THUMB_WIDTH = 800;

/**
 * Turns an uploaded photo into two WebP copies (full size and a smaller one for cards) and stores both
 * (in the database or in the photo folder, see storage.ts).
 * sharp decodes the real image data, so a renamed non-image file is rejected here.
 */
export async function saveUploadedPhoto(input: Buffer): Promise<{ id: number; url: string; width: number; height: number }> {
  const base = sharp(input, { failOn: "error" }).rotate(); // honour phone/camera rotation, then drop all metadata
  const full = await base.clone().resize({ width: FULL_WIDTH, withoutEnlargement: true }).webp({ quality: 80 }).toBuffer({ resolveWithObject: true });
  const thumb = await base.clone().resize({ width: THUMB_WIDTH, withoutEnlargement: true }).webp({ quality: 76 }).toBuffer();
  const id = await storeMedia({ width: full.info.width, height: full.info.height, full: full.data, thumb });
  return { id, url: `/media/${id}`, width: full.info.width, height: full.info.height };
}
