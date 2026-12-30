import { allow } from "@backend/ratelimit";
import { sendToSheet, sheetsConfigured } from "@backend/sheets";
import { phoneProblem } from "@backend/shared";
import { clientIp, fail, isSameOrigin, json } from "@backend/http";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const MAX_CV = 5 * 1024 * 1024;
const CV_TYPES: Record<string, string> = {
  pdf: "application/pdf",
  doc: "application/msword",
  docx: "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
};

const text = (v: FormDataEntryValue | null, max: number) => (typeof v === "string" ? v.replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f\u007f]/g, "").trim().slice(0, max) : "");

// Public: the Careers page form. The application goes to the "Careers" tab of the Google Sheet; the CV is kept in Google Drive.
export async function POST(req: Request) {
  if (!isSameOrigin(req)) return fail("This request was blocked.", 403);
  if (Number(req.headers.get("content-length") ?? 0) > MAX_CV + 200_000) return fail("Please attach a CV smaller than 5 MB.", 413);
  const form = await req.formData().catch(() => null);
  if (!form) return fail("Your application could not be read.", 400);
  if (text(form.get("website"), 50)) return json({ ok: true }); // hidden field: only bots fill it in
  if (!allow(`careers:${clientIp(req)}`, 5, 30 * 60_000)) return fail("You have sent several applications already. Please try again later.", 429);

  const errors: Record<string, string> = {};
  const name = text(form.get("name"), 120).replace(/\s+/g, " ");
  const email = text(form.get("email"), 190).toLowerCase();
  const phone = text(form.get("phone"), 40);
  if (name.length < 2) errors.name = "Please enter your name.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) errors.email = "That email address does not look right.";
  if (!phone) errors.phone = "Please enter your phone number.";
  else {
    const problem = phoneProblem(phone);
    if (problem) errors.phone = problem;
  }
  if (Object.keys(errors).length) return json({ error: "Please check your details.", errors }, 422);

  let cvBase64 = "";
  let cvName = "";
  let cvType = "";
  const cv = form.get("cv");
  if (cv instanceof File && cv.size > 0) {
    const ext = cv.name.split(".").pop()?.toLowerCase() ?? "";
    if (!CV_TYPES[ext]) return json({ error: "Please attach your CV as a PDF or Word file.", errors: { cv: "PDF or Word only." } }, 422);
    if (cv.size > MAX_CV) return json({ error: "Please attach a CV smaller than 5 MB.", errors: { cv: "Too large." } }, 422);
    cvBase64 = Buffer.from(await cv.arrayBuffer()).toString("base64");
    cvName = cv.name;
    cvType = CV_TYPES[ext];
  }

  if (!sheetsConfigured()) {
    console.error("[careers] Google Sheets is not set up, so the application could not be saved");
    return fail("We could not send your application just now. Please try again in a moment.", 503);
  }
  try {
    await sendToSheet({
      form: "career",
      name,
      email,
      phone,
      department: text(form.get("department"), 120),
      resort: text(form.get("resort"), 160),
      message: text(form.get("message"), 1500),
      cvBase64,
      cvName,
      cvType,
    });
    return json({ ok: true });
  } catch (err) {
    console.error("[careers] failed:", (err as Error).message);
    return fail("We could not send your application just now. Please try again in a moment.", 503);
  }
}
