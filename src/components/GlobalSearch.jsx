import { useEffect, useRef, useState } from "react";
import axios from "axios";
import { Search, Briefcase, Building2, User as UserIcon } from "lucide-react";
import { Input } from "@/components/ui/input";
import { useAuth } from "@/context/AuthContext";

export default function GlobalSearch() {
  const { API, user } = useAuth();
  const [q, setQ] = useState("");
  const [results, setResults] = useState({ jobs: [], students: [], companies: [] });
  const [open, setOpen] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    if (!q.trim()) {
      setResults({ jobs: [], students: [], companies: [] });
      return;
    }
    const t = setTimeout(async () => {
      try {
        const { data } = await axios.get(`${API}/search`, { params: { q } });
        setResults(data);
      } catch (e) {}
    }, 250);
    return () => clearTimeout(t);
  }, [q, API]);

  useEffect(() => {
    const onClick = (e) => {
      if (ref.current && !ref.current.contains(e.target)) setOpen(false);
    };
    document.addEventListener("mousedown", onClick);
    return () => document.removeEventListener("mousedown", onClick);
  }, []);

  if (!user) return null;

  const has = results.jobs.length || results.students.length || results.companies.length;

  return (
    <div ref={ref} className="relative w-full max-w-md hidden md:block">
      <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" strokeWidth={1.5} />
      <Input
        value={q}
        onChange={(e) => { setQ(e.target.value); setOpen(true); }}
        onFocus={() => setOpen(true)}
        placeholder="Search jobs, companies, students..."
        className="pl-9 h-10 rounded-full bg-slate-100 dark:bg-slate-800 border-transparent focus-visible:ring-1 focus-visible:ring-[#CAA952]"
        data-testid="global-search-input"
      />
      {open && q.trim() && (
        <div className="absolute top-12 left-0 right-0 z-50 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-lg overflow-hidden">
          {!has && <div className="p-4 text-sm text-slate-500">No results</div>}
          {results.jobs.length > 0 && (
            <div>
              <div className="px-3 pt-3 pb-1 text-[10px] uppercase tracking-[0.2em] text-slate-500">Jobs</div>
              {results.jobs.slice(0, 5).map((j) => (
                <div key={j.job_id} className="px-3 py-2 flex items-center gap-3 hover:bg-slate-50 dark:hover:bg-slate-800 cursor-pointer" data-testid={`search-job-${j.job_id}`}>
                  <Briefcase className="h-4 w-4 text-[#CAA952]" strokeWidth={1.5} />
                  <div className="text-sm">
                    <div className="font-medium">{j.role}</div>
                    <div className="text-xs text-slate-500">{j.company} · {j.location}</div>
                  </div>
                </div>
              ))}
            </div>
          )}
          {results.companies.length > 0 && (
            <div>
              <div className="px-3 pt-3 pb-1 text-[10px] uppercase tracking-[0.2em] text-slate-500">Companies</div>
              {results.companies.slice(0, 5).map((c) => (
                <div key={c} className="px-3 py-2 flex items-center gap-3 hover:bg-slate-50 dark:hover:bg-slate-800 cursor-pointer">
                  <Building2 className="h-4 w-4 text-[#CAA952]" strokeWidth={1.5} />
                  <div className="text-sm font-medium">{c}</div>
                </div>
              ))}
            </div>
          )}
          {results.students.length > 0 && (
            <div>
              <div className="px-3 pt-3 pb-1 text-[10px] uppercase tracking-[0.2em] text-slate-500">Students</div>
              {results.students.slice(0, 5).map((s) => (
                <div key={s.user_id} className="px-3 py-2 flex items-center gap-3 hover:bg-slate-50 dark:hover:bg-slate-800 cursor-pointer">
                  <UserIcon className="h-4 w-4 text-[#CAA952]" strokeWidth={1.5} />
                  <div className="text-sm">
                    <div className="font-medium">{s.name}</div>
                    <div className="text-xs text-slate-500">{s.branch || "Student"}</div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
