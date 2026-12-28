import { fail, json, requireAdmin } from "@backend/http";
import { MAX_UPLOAD_BYTES, saveUploadedPhoto } from "@backend/media";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function POST(req: Request) {
  const auth = await requireAdmin(req, { write: true });
  if ("response" in auth) return auth.response;

  let file: File | null = null;
  try {
    const f = (await req.formData()).get("file");
    file = f instanceof File ? f : null;
  } catch {
    return fail("Could not read the upload.", 400);
  }
  if (!file || file.size === 0) return fail("Please choose a photo.", 400);
  if (file.size > MAX_UPLOAD_BYTES) return fail("That photo is larger than 10 MB. Please choose a smaller one.", 413);

  try {
    return json(await saveUploadedPhoto(Buffer.from(await file.arrayBuffer())), 201);
  } catch {
    return fail("That file is not a photo we can use. Please choose a JPG, PNG or WebP image.", 415);
  }
}
