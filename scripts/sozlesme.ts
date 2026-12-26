// Sözleşme kataloğundan Word dosyası ve PDF'e basılacak HTML üretir.
// `scripts/sablonlar.ts` tarafından kullanılır.

import { writeFileSync } from "node:fs";
import {
  AlignmentType,
  BorderStyle,
  Document,
  Footer,
  HeadingLevel,
  Packer,
  PageNumber,
  Paragraph,
  Table,
  TableCell,
  TableLayoutType,
  TableRow,
  TextRun,
  WidthType,
} from "docx";
import { CONSUMER_NOTICE, CONTRACT_NOTICE, type Contract, type ContractTable } from "../src/lib/contracts.ts";

const FONT = "Arial";
const INK = "141E2B";
const LINE = "9AA3AD";
/** A4 (11906 twip) eksi iki yanda 1134 twip (2 cm) kenar boşluğu. */
const CONTENT_WIDTH = 9638;

export const esc = (value: string) =>
  value.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;").replaceAll('"', "&quot;");

const docTitle = (c: Contract) => c.shortTitle.toLocaleUpperCase("tr");
const source = (c: Contract) => `Güncel sürüm: imalathanem.com/sozlesmeler/${c.slug}`;
const notices = (c: Contract) => [CONTRACT_NOTICE, ...(c.consumer ? [CONSUMER_NOTICE] : [])];

const border = { style: BorderStyle.SINGLE, size: 4, color: LINE };
const borders = { top: border, bottom: border, left: border, right: border };

function wordTable(widths: number[], rows: { cells: string[]; header?: boolean; height?: number }[], boldFirst = false): Table {
  const total = widths.reduce((sum, w) => sum + w, 0);
  const columnWidths = widths.map((w) => Math.round((w / total) * CONTENT_WIDTH));
  return new Table({
    width: { size: CONTENT_WIDTH, type: WidthType.DXA },
    columnWidths,
    layout: TableLayoutType.FIXED,
    rows: rows.map(
      (row) =>
        new TableRow({
          tableHeader: row.header,
          cantSplit: true,
          height: { value: row.height ?? 400, rule: "atLeast" },
          children: row.cells.map(
            (text, i) =>
              new TableCell({
                borders,
                width: { size: columnWidths[i], type: WidthType.DXA },
                margins: { top: 60, bottom: 60, left: 100, right: 100 },
                shading: row.header ? { fill: "E9EDF1" } : undefined,
                children: [new Paragraph({ children: [new TextRun({ text, bold: row.header || (boldFirst && i === 0) })] })],
              }),
          ),
        }),
    ),
  });
}

const itemTable = (table: ContractTable) =>
  wordTable(
    table.columns.map((c) => c.width),
    [
      { cells: table.columns.map((c) => c.label), header: true },
      ...Array.from({ length: table.rows }, () => ({ cells: table.columns.map(() => "") })),
    ],
  );

const gap = () => new Paragraph({ spacing: { after: 80 }, children: [] });
const heading = (text: string) =>
  new Paragraph({ heading: HeadingLevel.HEADING_1, keepNext: true, children: [new TextRun(text)] });

export async function buildDocx(c: Contract, file: string): Promise<void> {
  const doc = new Document({
    creator: "İmalathanem",
    title: c.shortTitle,
    styles: {
      // Word varsayılanı okur; telefon ve macOS önizlemesi yalnızca Normal stilini dikkate alır.
      paragraphStyles: [{ id: "Normal", name: "Normal", quickFormat: true, run: { font: FONT, size: 21, color: INK } }],
      default: {
        document: { run: { font: FONT, size: 21, color: INK, language: { value: "tr-TR" } } },
        heading1: {
          run: { font: FONT, size: 23, bold: true, color: INK },
          paragraph: { spacing: { before: 240, after: 100 } },
        },
        title: {
          run: { font: FONT, size: 30, bold: true, color: INK },
          paragraph: { alignment: AlignmentType.CENTER, spacing: { after: 160 } },
        },
      },
    },
    sections: [
      {
        properties: {
          page: { size: { width: 11906, height: 16838 }, margin: { top: 1134, bottom: 1134, left: 1134, right: 1134 } },
        },
        footers: {
          default: new Footer({
            children: [
              new Paragraph({
                alignment: AlignmentType.RIGHT,
                children: [new TextRun({ size: 16, children: [PageNumber.CURRENT, " / ", PageNumber.TOTAL_PAGES] })],
              }),
            ],
          }),
        },
        children: [
          new Paragraph({ heading: HeadingLevel.TITLE, children: [new TextRun(docTitle(c))] }),
          heading("1. Taraflar"),
          ...c.parties.flatMap((party) => [
            wordTable(
              [32, 68],
              [{ cells: [party.name, ""], header: true }, ...party.fields.map((field) => ({ cells: [field, ""] }))],
              true,
            ),
            gap(),
          ]),
          ...c.clauses.flatMap((clause, i) => [
            heading(`${i + 2}. ${clause.heading}`),
            ...clause.items.map(
              (item, j) =>
                new Paragraph({
                  spacing: { after: 90, line: 276 },
                  indent: { left: 620, hanging: 620 },
                  tabStops: [{ type: "left", position: 620 }],
                  children: [new TextRun(`${i + 2}.${j + 1}.\t${item}`)],
                }),
            ),
            ...(clause.table ? [gap(), itemTable(clause.table)] : []),
          ]),
          gap(),
          wordTable(
            c.parties.map(() => 1),
            [
              { cells: c.parties.map((p) => `${p.name} (ad soyad, imza)`), header: true },
              { cells: c.parties.map(() => ""), height: 1300 },
            ],
          ),
          new Paragraph({
            spacing: { before: 300, after: 60 },
            children: [new TextRun({ text: "Kullanım notu (imzadan önce bu bölümü silin)", bold: true, size: 17 })],
          }),
          ...[...notices(c), source(c)].map(
            (text) => new Paragraph({ spacing: { after: 60 }, children: [new TextRun({ text, size: 17 })] }),
          ),
        ],
      },
    ],
  });
  writeFileSync(file, await Packer.toBuffer(doc));
}

export function buildContractHtml(c: Contract): string {
  const table = (t: ContractTable) => {
    const total = t.columns.reduce((sum, col) => sum + col.width, 0);
    return `<table><colgroup>${t.columns.map((col) => `<col style="width:${((col.width / total) * 100).toFixed(2)}%">`).join("")}</colgroup>
<thead><tr>${t.columns.map((col) => `<th>${esc(col.label)}</th>`).join("")}</tr></thead>
<tbody>${`<tr>${"<td></td>".repeat(t.columns.length)}</tr>`.repeat(t.rows)}</tbody></table>`;
  };
  const clauses = c.clauses
    .map(
      (clause, i) => `<section><h2>${i + 2}. ${esc(clause.heading)}</h2>
${clause.items.map((item, j) => `<p class="item"><b>${i + 2}.${j + 1}.</b><span>${esc(item)}</span></p>`).join("")}${clause.table ? table(clause.table) : ""}</section>`,
    )
    .join("");
  return `<!doctype html>
<html lang="tr"><head><meta charset="utf-8"><title>${esc(c.shortTitle)}</title>
<style>
  @page { size: A4; margin: 17mm 18mm; @bottom-right { content: counter(page) " / " counter(pages); font: 8pt Arial, sans-serif; color: #4f5e70; } }
  * { box-sizing: border-box; }
  body { margin: 0; font: 10pt/1.45 Arial, sans-serif; color: #141e2b; }
  h1 { font-size: 15pt; text-align: center; margin: 0 0 5mm; }
  h2 { font-size: 11pt; margin: 5mm 0 1.5mm; break-after: avoid; }
  .item { display: flex; margin: 0 0 1.5mm; break-inside: avoid; }
  .item b { flex: 0 0 11mm; font-weight: 400; }
  table { width: 100%; border-collapse: collapse; table-layout: fixed; margin: 2mm 0 3mm; }
  tr { break-inside: avoid; }
  th, td { border: 1px solid #9aa3ad; padding: 1.2mm 2mm; text-align: left; height: 7.5mm; }
  thead th { background: #e9edf1; }
  .sign { break-inside: avoid; margin-top: 7mm; }
  .sign td { height: 26mm; }
  .notice { break-inside: avoid; margin-top: 6mm; border-top: 1px solid #9aa3ad; padding-top: 2mm; font-size: 8pt; color: #4f5e70; }
  .notice p { margin: 0 0 1mm; }
</style></head><body>
<h1>${esc(docTitle(c))}</h1>
<h2>1. Taraflar</h2>
${c.parties.map((p) => `<table class="party"><colgroup><col style="width:32%"><col></colgroup><thead><tr><th colspan="2">${esc(p.name)}</th></tr></thead><tbody>${p.fields.map((f) => `<tr><th>${esc(f)}</th><td></td></tr>`).join("")}</tbody></table>`).join("")}
${clauses}
<table class="sign"><thead><tr>${c.parties.map((p) => `<th>${esc(p.name)} (ad soyad, imza)</th>`).join("")}</tr></thead><tbody><tr>${"<td></td>".repeat(c.parties.length)}</tr></tbody></table>
<div class="notice">${[...notices(c), source(c)].map((n) => `<p>${esc(n)}</p>`).join("")}</div>
</body></html>`;
}
