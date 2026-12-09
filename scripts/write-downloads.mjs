import { readFile, writeFile, mkdir } from "node:fs/promises";
import path from "node:path";

const root = process.cwd();
const data = JSON.parse(
  await readFile(path.join(root, "src/data/water-hardness.json"), "utf8"),
);

function grains(mgPerL) {
  return Math.round((mgPerL / 17.1) * 10) / 10;
}

const header = [
  "town",
  "water_system",
  "hardness_mg_per_l",
  "grains_per_gallon",
  "report_year",
  "source_url",
];

function csvCell(value) {
  const text = String(value);
  return /[",\n]/.test(text) ? `"${text.replaceAll('"', '""')}"` : text;
}

const csv = [
  header.join(","),
  ...data.rows.map((row) =>
    [
      row.town,
      row.system,
      row.hardnessMgL,
      grains(row.hardnessMgL),
      row.reportYear,
      row.sourceUrl,
    ]
      .map(csvCell)
      .join(","),
  ),
].join("\n");

function pdfEscape(value) {
  return value.replaceAll("\\", "\\\\").replaceAll("(", "\\(").replaceAll(")", "\\)");
}

const lines = [
  ["F2", 18, "Preferred Plumbing Solutions"],
  ["F1", 11, "North Idaho freeze checklist"],
  ["F1", 11, "Spirit Lake, ID 83869"],
  ["F1", 11, "208-290-3889"],
  ["F1", 11, "Sunday-Friday, 7am-5pm. Saturday closed."],
  ["F1", 11, ""],
  ["F2", 12, "Before a cold night"],
  ["F1", 11, "1. Find the main water shutoff and make sure it turns."],
  ["F1", 11, "2. Take hoses off every bib. Shut and drain the bibs."],
  ["F1", 11, "3. Open cabinet doors on sinks that sit on outside walls."],
  ["F1", 11, "4. Keep heat on in any room that has plumbing."],
  ["F1", 11, "5. Check the well house, crawlspace or skirt, and garage."],
  ["F1", 11, "6. A faucet that slows to a trickle is a freeze starting."],
  ["F1", 11, ""],
  ["F2", 12, "If a pipe freezes"],
  ["F1", 11, "Open the faucet. Warm the pipe slowly. No torch or open flame."],
  ["F1", 11, ""],
  ["F2", 12, "If a pipe bursts"],
  ["F1", 11, "Shut the main off first. On a well, shut the pump breaker too."],
  ["F1", 11, "We are closed Saturday. If water is flowing and you cannot"],
  ["F1", 11, "shut it off, call your water utility or emergency services."],
  ["F1", 11, "Sunday-Friday, 7am-5pm, call 208-290-3889."],
  ["F1", 11, ""],
  ["F1", 10, "Full guide: callpreferredplumbing.com/guides/frozen-pipes-north-idaho/"],
];

let stream = "0.024 0.212 0.373 rg\n0 742 612 50 re f\n1 1 1 rg\n";
stream += `BT /F2 16 Tf 1 0 0 1 48 762 Tm (${pdfEscape("Preferred Plumbing Solutions")}) Tj ET\n`;
stream += `BT /F1 10 Tf 1 0 0 1 48 748 Tm (${pdfEscape("North Idaho freeze checklist")}) Tj ET\n`;
stream += "0 0 0 rg\n";

let y = 710;
for (const [font, size, text] of lines.slice(2)) {
  if (text) {
    stream += `BT /${font} ${size} Tf 1 0 0 1 48 ${y} Tm (${pdfEscape(text)}) Tj ET\n`;
  }
  y -= text ? 18 : 10;
}

const content = `<< /Length ${Buffer.byteLength(stream)} >>\nstream\n${stream}endstream`;
const fontRegular = "<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>";
const fontBold = "<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold >>";
const page = `<< /Type /Page /Parent 2 0 R /MediaBox [0 0 612 792] /Contents 4 0 R /Resources << /Font << /F1 5 0 R /F2 6 0 R >> >> >>`;
const pages = "<< /Type /Pages /Kids [3 0 R] /Count 1 >>";
const catalog = "<< /Type /Catalog /Pages 2 0 R >>";
const objects = [catalog, pages, page, content, fontRegular, fontBold];

let pdf = "%PDF-1.4\n";
const offsets = [0];
for (let index = 0; index < objects.length; index += 1) {
  offsets.push(Buffer.byteLength(pdf));
  pdf += `${index + 1} 0 obj\n${objects[index]}\nendobj\n`;
}
const startxref = Buffer.byteLength(pdf);
pdf += `xref\n0 ${objects.length + 1}\n`;
pdf += "0000000000 65535 f \n";
for (let index = 1; index <= objects.length; index += 1) {
  pdf += `${String(offsets[index]).padStart(10, "0")} 00000 n \n`;
}
pdf += `trailer\n<< /Size ${objects.length + 1} /Root 1 0 R >>\nstartxref\n${startxref}\n%%EOF\n`;

const downloads = path.join(root, "public/downloads");
await mkdir(downloads, { recursive: true });
await writeFile(
  path.join(downloads, "north-idaho-water-hardness.csv"),
  `${csv}\n`,
);
await writeFile(
  path.join(downloads, "north-idaho-freeze-checklist.pdf"),
  pdf,
);
console.log("Wrote downloads/north-idaho-water-hardness.csv and north-idaho-freeze-checklist.pdf");
