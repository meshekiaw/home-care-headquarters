import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { ArrowDown, ArrowUp, Download, RefreshCw } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/hooks/use-toast";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Progress } from "@/components/ui/progress";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle } from "@/components/ui/sheet";
import { accessStates, centralTime, progressColumns, progressCsv, progressCsvFilename, progressStates, progressTotals, sortProgress, toggleProgressGroup, type CaregiverProgressData, type CaregiverProgressRow, type ProgressColumn } from "@/utils/caregiverProgress";

export default function CaregiverProgressTab() {
  const [data, setData] = useState<CaregiverProgressData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("all");
  const [access, setAccess] = useState("all");
  const [sort, setSort] = useState<{ key: ProgressColumn; direction: "asc" | "desc" }>({ key: "name", direction: "asc" });
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const listRef = useRef<HTMLDivElement>(null);
  const { toast } = useToast();
  const load = useCallback(async () => {
    setLoading(true); setError("");
    try {
      const { data: result, error: failure } = await supabase.rpc("admin_caregiver_progress");
      if (failure) throw failure;
      setData(result as unknown as CaregiverProgressData);
    } catch (e) {
      const message = e instanceof Error ? e.message : "Unable to load caregiver progress. Please try again.";
      setError(message); setData(null); toast({ title: "Could not load progress", description: message, variant: "destructive" });
    } finally { setLoading(false); }
  }, [toast]);
  useEffect(() => { void load(); }, [load]);
  const rows = useMemo(() => sortProgress((data?.rows ?? []).filter(r => r.name.toLowerCase().includes(search.toLowerCase()) && (status === "all" || r.progress_status === status) && (access === "all" || r.access_state === access)), sort.key, sort.direction), [data, search, status, access, sort]);
  const selected = data?.rows.find(r => r.id === selectedId);
  const totals = progressTotals(data?.rows ?? []);
  const summaryGroups = [
    { label: "Active caregivers", status: "all", count: totals.active },
    ...progressStates.map((label, index) => ({ label, status: label, count: [totals.never, totals.notStarted, totals.inProgress, totals.complete][index] })),
  ];
  const selectGroup = (group: string) => {
    setStatus(current => toggleProgressGroup(current, group));
    requestAnimationFrame(() => listRef.current?.scrollIntoView({ behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth", block: "start" }));
  };
  const exportCsv = () => {
    const url = URL.createObjectURL(new Blob(["\ufeff", progressCsv(rows)], { type: "text/csv;charset=utf-8" }));
    const link = document.createElement("a"); link.href = url; link.download = progressCsvFilename(status); link.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    toast({ title: "CSV exported", description: `${rows.length} caregivers` });
  };
  const cell = (row: CaregiverProgressRow, key: ProgressColumn) => {
    if (key === "name") return <Button variant="link" className="h-auto min-h-11 p-0 text-left whitespace-normal" onClick={() => setSelectedId(row.id)}>{row.name}</Button>;
    if (key === "completed") return <span className="whitespace-nowrap">{row.completed} of 12 · {row.percent}%</span>;
    if (key === "percent") return <div className="w-28 space-y-1"><Progress value={row.percent} className="h-2" /><span>{row.percent}%</span></div>;
    if (key === "hours") return `${row.hours} of 12`;
    if (key === "first_sign_in" || key === "last_sign_in") return <span className="whitespace-nowrap">{centralTime(row[key])}</span>;
    return row[key];
  };
  return <div className="space-y-4">
    <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-6 gap-4 border-b py-4">
      {summaryGroups.map(group => <Button key={group.status} variant={status === group.status ? "secondary" : "ghost"} aria-pressed={status === group.status} aria-label={group.label} aria-controls="caregiver-progress-list" disabled={loading || !data} className={`h-auto min-h-24 w-full flex-col items-start gap-1 whitespace-normal px-3 py-3 text-left border ${status === group.status ? "border-primary ring-1 ring-primary" : "border-transparent"}`} onClick={() => selectGroup(group.status)}><span className="text-2xl font-semibold">{loading ? "—" : group.count}</span><span className="text-sm">{group.label}</span></Button>)}
      <div className="px-3 py-3"><p className="text-2xl font-semibold">{loading ? "—" : `${totals.average}%`}</p><p className="text-sm text-muted-foreground">Average complete</p></div>
    </div>
    <div className="flex flex-wrap gap-2">
      <Input aria-label="Search caregivers by name" placeholder="Search by name…" className="w-full sm:w-64" value={search} onChange={e => setSearch(e.target.value)} />
      <Select value={status} onValueChange={setStatus}><SelectTrigger aria-label="Progress status filter" className="w-full sm:w-60"><SelectValue /></SelectTrigger><SelectContent><SelectItem value="all">All progress statuses</SelectItem>{progressStates.map(s => <SelectItem key={s} value={s}>{s}</SelectItem>)}</SelectContent></Select>
      <Select value={access} onValueChange={setAccess}><SelectTrigger aria-label="Sign-in access filter" className="w-full sm:w-56"><SelectValue /></SelectTrigger><SelectContent><SelectItem value="all">All sign-in access states</SelectItem>{accessStates.map(s => <SelectItem key={s} value={s}>{s}</SelectItem>)}</SelectContent></Select>
      <Button variant="outline" aria-label="Refresh caregiver progress" title="Refresh caregiver progress" disabled={loading} onClick={() => void load()}><RefreshCw className={`h-4 w-4 ${loading ? "animate-spin" : ""}`} /></Button>
      <Button variant="outline" disabled={loading || !data} onClick={exportCsv}><Download className="mr-2 h-4 w-4" />Export CSV</Button>
    </div>
    <div ref={listRef} id="caregiver-progress-list" className="scroll-mt-4 space-y-4">
    {loading ? <p role="status" className="py-8">Loading caregiver progress…</p> : error ? <div role="alert" className="py-6 text-destructive">{error}<Button variant="outline" className="ml-2" onClick={() => void load()}>Try again</Button></div> : <>
      <h2 className="text-lg font-semibold" aria-live="polite">{status === "all" ? "Active caregivers" : status} — {rows.length} {rows.length === 1 ? "caregiver" : "caregivers"}</h2>
      <Table><TableHeader><TableRow><TableHead className="w-12">#</TableHead>{progressColumns.map(([key, label]) => <TableHead key={key} aria-sort={sort.key === key ? sort.direction === "asc" ? "ascending" : "descending" : "none"}><Button variant="ghost" className="min-h-11 h-auto px-2 text-left whitespace-nowrap" onClick={() => setSort({ key, direction: sort.key === key && sort.direction === "asc" ? "desc" : "asc" })}>{label}{sort.key === key && (sort.direction === "asc" ? <ArrowUp className="ml-1 h-3 w-3" /> : <ArrowDown className="ml-1 h-3 w-3" />)}</Button></TableHead>)}</TableRow></TableHeader>
        <TableBody>{rows.map((row, index) => <TableRow key={row.id} className="cursor-pointer" onClick={() => setSelectedId(row.id)}><TableCell className="tabular-nums">{index + 1}</TableCell>{progressColumns.map(([key]) => <TableCell key={key}>{cell(row, key)}</TableCell>)}</TableRow>)}{rows.length === 0 && <TableRow><TableCell colSpan={progressColumns.length + 1} className="text-center py-8">No caregivers match.</TableCell></TableRow>}</TableBody>
      </Table>
      <p className="text-sm text-muted-foreground">Central Time · {rows.length} caregivers · Updated {centralTime(data?.generated_at ?? null)}</p>
      <p className="text-sm text-muted-foreground">Known sign-in history{data?.history_start ? ` since ${centralTime(data.history_start)}` : " unavailable"}. {data?.history_note}</p>
    </>}
    </div>
    <Sheet open={!!selected} onOpenChange={open => { if (!open) setSelectedId(null); }}><SheetContent className="w-full sm:max-w-3xl overflow-y-auto"><SheetHeader><SheetTitle>{selected?.name}</SheetTitle><SheetDescription>In-service progress and known sign-in history</SheetDescription></SheetHeader>{selected && <div className="space-y-6 mt-6">
      <p>{selected.completed} of 12 sessions · {selected.hours} of 12 hours · {selected.access_state}</p>
      {selected.access_state === "Email mismatch" && <div className="text-sm break-all"><p>Email on her record: {selected.email}</p><p>Email on her sign-in account: {selected.account_email}</p></div>}
      <h3 className="font-semibold">Required in-service sessions</h3>
      <Table><TableHeader><TableRow>{["Session", "Status", "Video watched", "Best score", "Tries used", "Completed (Central Time)"].map(s => <TableHead key={s}>{s}</TableHead>)}</TableRow></TableHeader><TableBody>{selected.sessions.map(s => <TableRow key={s.session_number}><TableCell className="min-w-40">{s.session_number}. {s.title}</TableCell><TableCell>{s.status}</TableCell><TableCell>{s.video_percent}%</TableCell><TableCell>{s.best_score === null ? "—" : `${s.best_score}%`}</TableCell><TableCell>{s.tries_used}</TableCell><TableCell className="whitespace-nowrap">{centralTime(s.completed_at)}</TableCell></TableRow>)}</TableBody></Table>
      <h3 className="font-semibold">Sign-in history · Central Time</h3>
      {selected.history.length === 0 ? <p className="text-muted-foreground">No recorded sign-ins.</p> : <ul className="divide-y">{selected.history.map((event, index) => <li className="py-3 flex flex-wrap justify-between gap-2" key={`${event.at}-${index}`}><span>{centralTime(event.at)}</span><span className="text-sm text-muted-foreground">{event.source === "last_sign_in_only" ? "Past activity: only last sign-in available" : event.source === "retained_session" ? "Surviving past session" : "Verified sign-in"}</span></li>)}</ul>}
    </div>}</SheetContent></Sheet>
  </div>;
}