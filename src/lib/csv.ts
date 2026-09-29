/**
 * Celula CSV segura: escapa aspas e neutraliza "CSV injection" (valores que o
 * Excel executaria como formula, ex.: um nome comecando com "=").
 */
export function csvCell(value: unknown): string {
  let text = value === null || value === undefined ? "" : String(value);
  if (/^[=+\-@\t\r]/.test(text)) text = `'${text}`;
  return `"${text.replace(/"/g, '""')}"`;
}

/** CSV completo com BOM (acentos corretos no Excel) e quebras de linha CRLF. */
export function toCsv(header: string[], rows: unknown[][]): string {
  const lines = [header, ...rows].map((row) => row.map(csvCell).join(","));
  return "﻿" + lines.join("\r\n");
}
