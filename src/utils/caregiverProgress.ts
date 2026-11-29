export const progressStates = ["Never signed in", "Signed in but not started", "In progress", "Complete"] as const;
export const accessStates = ["Ready", "No account", "No email on file", "Email mismatch", "Account not set up"] as const;
export interface ProgressSession {
  session_number: number; title: string; status: string; completed: boolean;
  video_percent: number; best_score: number | null; tries_used: number; completed_at: string | null; locked: boolean;
}
export interface CaregiverProgressRow {
  id: string; name: string; email: string | null; account_email: string | null;
  access_state: string; progress_status: string; completed: number; percent: number; hours: number;
  first_sign_in: string | null; last_sign_in: string | null; sign_ins: number; locked: number;
  sessions: ProgressSession[]; history: { at: string; source: string }[];
}
export interface CaregiverProgressData {
  generated_at: string; history_start: string | null; history_note: string; rows: CaregiverProgressRow[];
}
export const progressColumns = [
  ["name", "Name"], ["progress_status", "Progress status"], ["completed", "Sessions completed"],
  ["percent", "Percent complete"], ["hours", "In-service hours"], ["first_sign_in", "First sign-in"],
  ["last_sign_in", "Last sign-in"], ["sign_ins", "Sign-ins"], ["locked", "Quizzes locked"], ["access_state", "Sign-in access"],
] as const;
export type ProgressColumn = typeof progressColumns[number][0];
export function centralTime(value: string | null) {
  if (!value) return "—";
  return new Intl.DateTimeFormat("en-US", { timeZone: "America/Chicago", year: "numeric", month: "2-digit", day: "2-digit", hour: "numeric", minute: "2-digit" }).format(new Date(value)).replace(",", "");
}
export function sortProgress(rows: CaregiverProgressRow[], key: ProgressColumn, direction: "asc" | "desc") {
  return [...rows].sort((a, b) => {
    const x = a[key], y = b[key];
    if (x === null || y === null) return x === y ? a.name.localeCompare(b.name) : x === null ? 1 : -1;
    const delta = typeof x === "number" && typeof y === "number" ? x - y
      : key === "first_sign_in" || key === "last_sign_in" ? Date.parse(String(x)) - Date.parse(String(y))
      : String(x).localeCompare(String(y));
    return delta ? delta * (direction === "asc" ? 1 : -1) : a.name.localeCompare(b.name);
  });
}
export function progressTotals(rows: CaregiverProgressRow[]) {
  return { active: rows.length, never: rows.filter(r => r.progress_status === "Never signed in").length,
    notStarted: rows.filter(r => r.progress_status === "Signed in but not started").length,
    inProgress: rows.filter(r => r.progress_status === "In progress").length,
    complete: rows.filter(r => r.progress_status === "Complete").length,
    average: rows.length ? Math.round(rows.reduce((sum, r) => sum + r.completed * 100 / 12, 0) / rows.length) : 0 };
}
export function progressCsv(rows: CaregiverProgressRow[]) {
  // Formula protection for office exports, including names beginning with =, +, - or @.
  const escape = (value: unknown) => `"${String(value ?? "").replace(/^[=+@-]/, "'$&").replace(/"/g, '""')}"`;
  return [[escape("#"), ...progressColumns.map(([, label]) => escape(label + (label.includes("sign-in") ? " (Central Time)" : "")))].join(","),
    ...rows.map((row, index) => [escape(index + 1), ...progressColumns.map(([key]) => escape(key === "first_sign_in" || key === "last_sign_in" ? centralTime(row[key]) : key === "completed" ? `${row.completed} of 12` : key === "hours" ? `${row.hours} of 12` : key === "percent" ? `${row.percent}%` : row[key]))].join(","))].join("\r\n");
}
export function toggleProgressGroup(current: string, group: string) {
  return group === "all" || group === current ? "all" : group;
}
export function progressCsvFilename(status: string, now = new Date()) {
  const parts = new Intl.DateTimeFormat("en-US", { timeZone: "America/Chicago", year: "numeric", month: "2-digit", day: "2-digit" }).formatToParts(now);
  const part = (type: string) => parts.find(p => p.type === type)?.value;
  const group = status === "all" ? "active-caregivers" : status.toLowerCase().replace(/\s+/g, "-");
  return `${group}-${part("year")}-${part("month")}-${part("day")}.csv`;
}