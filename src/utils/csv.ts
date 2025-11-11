import { Task } from "@/types";

export function toCSV(tasks: ReadonlyArray<Task>): string {
  // FIXED: CSV export
  // - Use a stable header order so columns are predictable
  // - Escape fields properly (quotes, commas, newlines) to avoid malformed CSV
  // This fixes the PDF-reported CSV corruption when notes or titles contained commas or quotes.
  const headers = [
    "id",
    "title",
    "revenue",
    "timeTaken",
    "priority",
    "status",
    "notes",
  ];
  const rows = tasks.map((t) => [
    t.id,
    t.title ?? "",
    String(Number.isFinite(t.revenue) ? t.revenue : ""),
    String(Number.isFinite(t.timeTaken) ? t.timeTaken : ""),
    t.priority,
    t.status,
    t.notes ?? "",
  ]);
  return [
    headers.join(","),
    ...rows.map((r) => r.map((c) => escapeCsv(String(c))).join(",")),
  ].join("\n");
}

function escapeCsv(v: string): string {
  // FIXED: Proper CSV escaping
  // - Double any internal quotes
  // - Wrap the field in quotes if it contains comma, quote or newline
  if (v.includes('"')) {
    v = v.replace(/"/g, '""');
  }
  if (v.includes(",") || v.includes("\n") || v.includes('"')) {
    return `"${v}"`;
  }
  return v;
}

export function downloadCSV(filename: string, content: string) {
  const blob = new Blob([content], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
}
