// İndirilebilir dosyaları üretir. Çalıştırma: `npm run sablonlar`
// Şablonlar: src/lib/templates.ts → public/sablonlar/dosya/<slug>.xlsx ve .pdf
// Sözleşmeler: src/lib/contracts.ts → public/sozlesmeler/dosya/<slug>.docx ve .pdf
// PDF için yerel Chrome gerekir; yolu CHROME_PATH ile değiştirilebilir.

import { execFileSync } from "node:child_process";
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import ExcelJS from "exceljs";
import { CONTRACTS } from "../src/lib/contracts.ts";
import { TEMPLATES, type Template } from "../src/lib/templates.ts";
import { buildContractHtml, buildDocx, esc } from "./sozlesme.ts";

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const OUT_DIR = join(ROOT, "public/sablonlar/dosya");
const CONTRACT_DIR = join(ROOT, "public/sozlesmeler/dosya");
const CHROME =
  process.env.CHROME_PATH ?? "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome";

const INK = "FF141E2B";
const LINE = "FF9AA3AD";
const SUBTLE = "FF4F5E70";
const BRAND = "imalathanem.com · ücretsiz şablon";
/** Liste şablonlarında PDF tek sayfaya sığsın diye satır sayısı sınırlanır. */
const LIST_PRINT_ROWS = 18;

const thin = { style: "thin" as const, color: { argb: LINE } };
const box = { top: thin, left: thin, bottom: thin, right: thin };

const colLetter = (index: number) => String.fromCharCode(64 + index); // 1 → A (en fazla 26 sütun)

async function buildXlsx(t: Template, file: string): Promise<void> {
  const wb = new ExcelJS.Workbook();
  wb.creator = "İmalathanem";
  wb.created = new Date("2026-12-12T00:00:00Z");
  const ws = wb.addWorksheet(t.shortTitle.slice(0, 31), {
    pageSetup: {
      paperSize: 9,
      orientation: t.layout === "list" ? "landscape" : "portrait",
      fitToPage: true,
      fitToWidth: 1,
      fitToHeight: 0,
      margins: { left: 0.4, right: 0.4, top: 0.5, bottom: 0.5, header: 0.2, footer: 0.2 },
    },
  });
  const n = t.columns.length;
  const last = colLetter(n);
  ws.columns = t.columns.map((c) => ({ width: c.width }));

  ws.mergeCells(`A1:${last}1`);
  ws.getCell("A1").value = t.shortTitle;
  ws.getCell("A1").font = { size: 16, bold: true, color: { argb: INK } };
  ws.getRow(1).height = 26;
  ws.mergeCells(`A2:${last}2`);
  ws.getCell("A2").value = BRAND;
  ws.getCell("A2").font = { size: 9, color: { argb: SUBTLE } };

  let row = 4;
  for (const field of t.fields) {
    ws.mergeCells(`A${row}:B${row}`);
    ws.mergeCells(`C${row}:${last}${row}`);
    const label = ws.getCell(`A${row}`);
    label.value = field;
    label.font = { bold: true };
    for (let c = 1; c <= n; c++) ws.getCell(row, c).border = box;
    ws.getRow(row).height = 20;
    row++;
  }
  if (t.fields.length) row++;

  const headerRow = row;
  t.columns.forEach((c, i) => {
    const cell = ws.getCell(headerRow, i + 1);
    cell.value = c.label;
    cell.font = { bold: true, color: { argb: "FFFFFFFF" } };
    cell.fill = { type: "pattern", pattern: "solid", fgColor: { argb: INK } };
    cell.alignment = { vertical: "middle", wrapText: true };
    cell.border = box;
  });
  ws.getRow(headerRow).height = 22;

  const first = headerRow + 1;
  const lastRow = headerRow + t.rows;
  for (let r = first; r <= lastRow; r++) {
    ws.getRow(r).height = 20;
    t.columns.forEach((c, i) => {
      const cell = ws.getCell(r, i + 1);
      cell.border = box;
      cell.alignment = { vertical: "middle" };
      if (c.kind === "date") cell.numFmt = "dd.mm.yyyy";
      if (c.kind === "money") cell.numFmt = "#,##0.00";
      if (c.kind === "number") cell.numFmt = "#,##0";
      if (i === 0 && t.layout === "form") cell.value = r - headerRow;
    });
  }

  // Açılır listeler tek aralık olarak tanımlanır; hücre hücre tanımlamak çakışan
  // aralıklar üretir ve Excel dosyayı onarmak ister.
  t.columns.forEach((c, i) => {
    if (!c.options) return;
    const col = colLetter(i + 1);
    // `dataValidations` çalışma anında vardır ama exceljs tip tanımında yer almaz.
    (ws as unknown as { dataValidations: { add(range: string, rule: ExcelJS.DataValidation): void } })
      .dataValidations.add(`${col}${first}:${col}${lastRow}`, {
      type: "list",
      allowBlank: true,
      formulae: [`"${c.options.join(",")}"`],
    });
  });

  if (t.layout === "list") {
    ws.views = [{ state: "frozen", ySplit: headerRow }];
    ws.autoFilter = { from: { row: headerRow, column: 1 }, to: { row: headerRow, column: n } };
    const termin = t.columns.findIndex((c) => c.label === "Termin") + 1;
    const durum = t.columns.findIndex((c) => c.label === "Durum") + 1;
    if (termin && durum) {
      const T = `$${colLetter(termin)}${first}`;
      const D = `$${colLetter(durum)}${first}`;
      ws.addConditionalFormatting({
        ref: `A${first}:${last}${lastRow}`,
        rules: [
          {
            type: "expression",
            priority: 1,
            formulae: [`AND(${T}<>"",${T}<TODAY(),${D}<>"Tamamlandı")`],
            style: { fill: { type: "pattern", pattern: "solid", bgColor: { argb: "FFFDE2DA" } } },
          },
        ],
      });
    }
  }

  if (t.totals) {
    const qty = t.columns.findIndex((c) => c.label === "Adet") + 1;
    const price = t.columns.findIndex((c) => c.kind === "money") + 1;
    const amount = n;
    const Q = colLetter(qty);
    const P = colLetter(price);
    const A = colLetter(amount);
    for (let r = first; r <= lastRow; r++) {
      ws.getCell(r, amount).value = { formula: `IF(AND(${Q}${r}<>"",${P}${r}<>""),${Q}${r}*${P}${r},"")` };
    }
    const label = colLetter(amount - 1);
    const sub = lastRow + 1;
    const rate = sub + 1;
    const vat = sub + 2;
    const total = sub + 3;
    const lines: [number, string, ExcelJS.CellValue, string][] = [
      [sub, "Ara toplam", { formula: `SUM(${A}${first}:${A}${lastRow})` }, "#,##0.00"],
      [rate, "KDV oranı", t.totals.vatPercent / 100, "0%"],
      [vat, "KDV", { formula: `${A}${sub}*${A}${rate}` }, "#,##0.00"],
      [total, "Genel toplam", { formula: `${A}${sub}+${A}${vat}` }, "#,##0.00"],
    ];
    for (const [r, text, value, fmt] of lines) {
      const l = ws.getCell(`${label}${r}`);
      l.value = text;
      l.font = { bold: r === total };
      l.alignment = { horizontal: "right" };
      const v = ws.getCell(`${A}${r}`);
      v.value = value;
      v.numFmt = fmt;
      v.border = box;
      v.font = { bold: r === total };
    }
    row = total + 2;
  } else {
    row = lastRow + 2;
  }

  if (t.signatures?.length) {
    const parts = t.signatures.length;
    t.signatures.forEach((text, i) => {
      const from = Math.floor((i * n) / parts) + 1;
      const to = Math.floor(((i + 1) * n) / parts);
      ws.mergeCells(row, from, row, to);
      ws.mergeCells(row + 1, from, row + 3, to);
      ws.getCell(row, from).value = text;
      ws.getCell(row, from).font = { bold: true };
      for (let c = from; c <= to; c++) {
        for (let r = row + 1; r <= row + 3; r++) ws.getCell(r, c).border = box;
      }
    });
  }

  ws.headerFooter.oddFooter = `&L&8${BRAND}&R&8&P / &N`;
  await wb.xlsx.writeFile(file);
}

function buildHtml(t: Template): string {
  const total = t.columns.reduce((sum, c) => sum + c.width, 0);
  const rows = t.layout === "list" ? LIST_PRINT_ROWS : t.rows;
  const body = Array.from({ length: rows }, (_, r) =>
    `<tr>${t.columns
      .map((_, i) => `<td>${i === 0 && t.layout === "form" ? r + 1 : ""}</td>`)
      .join("")}</tr>`,
  ).join("");
  const fields = t.fields.length
    ? `<dl class="fields">${t.fields.map((f) => `<div><dt>${esc(f)}</dt><dd></dd></div>`).join("")}</dl>`
    : "";
  const totals = t.totals
    ? `<table class="totals">${["Ara toplam", `KDV (%${t.totals.vatPercent})`, "Genel toplam"]
        .map((label) => `<tr><th>${esc(label)}</th><td></td></tr>`)
        .join("")}</table>`
    : "";
  const signatures = t.signatures?.length
    ? `<div class="signatures">${t.signatures.map((s) => `<div><span>${esc(s)}</span></div>`).join("")}</div>`
    : "";
  return `<!doctype html>
<html lang="tr"><head><meta charset="utf-8"><title>${esc(t.shortTitle)}</title>
<style>
  @page { size: A4 ${t.layout === "list" ? "landscape" : "portrait"}; margin: 12mm; }
  * { box-sizing: border-box; }
  body { margin: 0; font: 9.5pt/1.3 -apple-system, "Helvetica Neue", Arial, sans-serif; color: #141e2b; }
  header { display: flex; justify-content: space-between; align-items: baseline; border-bottom: 2px solid #141e2b; padding-bottom: 2mm; }
  h1 { font-size: 16pt; margin: 0; }
  header span { font-size: 8pt; color: #4f5e70; }
  .fields { display: grid; grid-template-columns: 1fr 1fr; gap: 0 6mm; margin: 4mm 0 0; }
  .fields div { display: flex; align-items: flex-end; gap: 2mm; height: 9mm; border-bottom: 1px solid #9aa3ad; }
  .fields dt { font-weight: 600; white-space: nowrap; }
  .fields dd { margin: 0; flex: 1; }
  table { width: 100%; border-collapse: collapse; margin-top: 5mm; table-layout: fixed; }
  th, td { border: 1px solid #9aa3ad; padding: 1.2mm 1.5mm; text-align: left; }
  thead th { background: #141e2b; color: #fff; font-weight: 600; }
  tbody td { height: ${t.layout === "list" ? 8 : 8.5}mm; }
  tbody td:first-child { color: #4f5e70; }
  .totals { width: 45%; margin-left: auto; margin-top: 0; }
  .totals th { background: #f5f7fa; width: 50%; }
  .totals td { height: 8mm; }
  .signatures { display: flex; gap: 5mm; margin-top: 7mm; }
  .signatures div { flex: 1; height: 24mm; border: 1px solid #9aa3ad; padding: 1.5mm 2mm; font-weight: 600; }
  footer { margin-top: 4mm; font-size: 7.5pt; color: #4f5e70; }
</style></head><body>
<header><h1>${esc(t.shortTitle)}</h1><span>${BRAND}</span></header>
${fields}
<table><colgroup>${t.columns.map((c) => `<col style="width:${((c.width / total) * 100).toFixed(2)}%">`).join("")}</colgroup>
<thead><tr>${t.columns.map((c) => `<th>${esc(c.label)}</th>`).join("")}</tr></thead>
<tbody>${body}</tbody></table>
${totals}${signatures}
<footer>Excel sürümü ve doldurma rehberi: imalathanem.com/sablonlar/${t.slug}</footer>
</body></html>`;
}

function buildPdf(slug: string, content: string, file: string, work: string): void {
  const html = join(work, `${slug}.html`);
  writeFileSync(html, content);
  execFileSync(
    CHROME,
    [
      "--headless=new",
      "--disable-gpu",
      "--no-pdf-header-footer",
      `--user-data-dir=${join(work, "chrome")}`,
      `--print-to-pdf=${file}`,
      `file://${html}`,
    ],
    { stdio: "ignore" },
  );
}

mkdirSync(OUT_DIR, { recursive: true });
mkdirSync(CONTRACT_DIR, { recursive: true });
const work = mkdtempSync(join(tmpdir(), "sablonlar-"));
try {
  for (const t of TEMPLATES) {
    await buildXlsx(t, join(OUT_DIR, `${t.slug}.xlsx`));
    buildPdf(t.slug, buildHtml(t), join(OUT_DIR, `${t.slug}.pdf`), work);
    console.log(`✓ ${t.slug}`);
  }
  for (const c of CONTRACTS) {
    await buildDocx(c, join(CONTRACT_DIR, `${c.slug}.docx`));
    buildPdf(c.slug, buildContractHtml(c), join(CONTRACT_DIR, `${c.slug}.pdf`), work);
    console.log(`✓ ${c.slug}`);
  }
} finally {
  rmSync(work, { recursive: true, force: true });
}
