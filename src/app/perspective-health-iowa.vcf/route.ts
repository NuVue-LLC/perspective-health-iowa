import { readFile } from "node:fs/promises";
import path from "node:path";
import { SITE_CONFIG } from "@/lib/constants";

// The contact card linked from the "we got your request" email, so when the
// front desk calls back the phone shows "Perspective Health Iowa" instead of
// an unknown number. A company card (X-ABShowAs) so iOS files it under the
// clinic name. Built once at build time from SITE_CONFIG. The note stays
// general on purpose: it names no service the person asked about.
export const dynamic = "force-static";

const esc = (s: string) =>
  s.replace(/\\/g, "\\\\").replace(/,/g, "\\,").replace(/;/g, "\\;");

export async function GET() {
  const photo = await readFile(
    path.join(process.cwd(), "public/images/contact-photo.png"),
  );
  const { address } = SITE_CONFIG;
  const lines = [
    "BEGIN:VCARD",
    "VERSION:3.0",
    "N:;;;;",
    `FN:${esc(SITE_CONFIG.name)}`,
    `ORG:${esc(SITE_CONFIG.name)}`,
    "X-ABShowAs:COMPANY",
    `TEL;TYPE=WORK,VOICE,pref:+${SITE_CONFIG.phoneRaw}`,
    `EMAIL;TYPE=WORK:${SITE_CONFIG.email}`,
    `URL:${SITE_CONFIG.url}`,
    `ADR;TYPE=WORK:;;${esc(address.street)};${esc(address.city)};${address.state};${address.zip};USA`,
    `NOTE:${esc("Clinic front desk. Monday to Friday.")}`,
    `PHOTO;ENCODING=b;TYPE=PNG:${photo.toString("base64")}`,
    "END:VCARD",
  ];
  return new Response(lines.join("\r\n") + "\r\n", {
    headers: {
      "Content-Type": "text/vcard; charset=utf-8",
      "Content-Disposition": 'inline; filename="perspective-health-iowa.vcf"',
    },
  });
}
