// Builds a sample one-page brochure PDF from src/lib/data.ts (no dependencies).
// Run: node scripts/make-brochure.mts   — or just replace public/brochure/malabar-coir-brochure.pdf with your own.
import { writeFileSync } from "node:fs";
import { company, products, certifications, brochure } from "../src/lib/data.ts";

const esc = (s: string) => s.replace(/[\\()]/g, (m) => "\\" + m).replace(/[^\x20-\x7e]/g, (c) => ({ "×": "x", "′": "'", "–": "-", "—": "-", "·": "-" })[c] ?? "");
const lines: string[] = [];
let y = 790;
const text = (s: string, size: number, x = 50, font = "F1", rgb = "0.06 0.09 0.16") => {
  lines.push(`BT /${font} ${size} Tf ${rgb} rg ${x} ${y} Td (${esc(s)}) Tj ET`);
};

// Green header band
lines.push("0.043 0.42 0.30 rg 0 742 595 100 re f");
y = 800; text(company.name, 24, 50, "F2", "1 1 1");
y = 774; text(`Coir & cocopeat exporter - ${company.location}`, 11, 50, "F1", "0.83 0.92 0.86");
y = 754; text(`Shipping from ${company.ports}`, 11, 50, "F1", "0.83 0.92 0.86");

y = 712; text("Product range", 16, 50, "F2");
y -= 26;
for (const p of products) {
  text(p.name, 12, 50, "F2");
  y -= 15; text(p.summary, 9.5, 50, "F1", "0.28 0.33 0.41");
  y -= 13; text(`Packing: ${p.packing}   |   MOQ: ${p.moq}`, 9.5, 50, "F1", "0.28 0.33 0.41");
  y -= 26;
}
y -= 4; text("Certifications & registrations", 16, 50, "F2");
y -= 20; text(certifications.map((c) => c.name).join("  -  "), 9.5, 50, "F1", "0.28 0.33 0.41");
y -= 36; text("Request a quote", 16, 50, "F2");
y -= 20; text(`${company.email}   |   ${company.phone}`, 11, 50);
y -= 40; text("Sample brochure for a demo website. Company details are fictional.", 8, 50, "F1", "0.5 0.55 0.6");

const content = lines.join("\n");
const objs = [
  "<< /Type /Catalog /Pages 2 0 R >>",
  "<< /Type /Pages /Kids [3 0 R] /Count 1 >>",
  "<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Resources << /Font << /F1 4 0 R /F2 5 0 R >> >> /Contents 6 0 R >>",
  "<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>",
  "<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold >>",
  `<< /Length ${Buffer.byteLength(content)} >>\nstream\n${content}\nendstream`,
];
let pdf = "%PDF-1.4\n";
const offsets = objs.map((o, i) => {
  const at = Buffer.byteLength(pdf);
  pdf += `${i + 1} 0 obj\n${o}\nendobj\n`;
  return at;
});
const xref = Buffer.byteLength(pdf);
pdf += `xref\n0 ${objs.length + 1}\n0000000000 65535 f \n${offsets.map((o) => String(o).padStart(10, "0") + " 00000 n \n").join("")}`;
pdf += `trailer\n<< /Size ${objs.length + 1} /Root 1 0 R >>\nstartxref\n${xref}\n%%EOF\n`;
writeFileSync(`public${brochure}`, pdf);
console.log(`wrote public${brochure} (${Buffer.byteLength(pdf)} bytes)`);
