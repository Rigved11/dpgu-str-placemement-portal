import { useEffect, useState } from "react";
import axios from "axios";
import { useAuth } from "@/context/AuthContext";
import Header from "@/components/Header";
import Feed from "@/components/Feed";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Progress } from "@/components/ui/progress";
import {
  Building2, Briefcase, MapPin, IndianRupee, Calendar, ChevronRight, GraduationCap,
  Sparkles, Search, TrendingUp, Users, Plus
} from "lucide-react";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";
import { toast } from "sonner";
import { Link } from "react-router-dom";

const STATUS_COLORS = {
  applied: "bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-200",
  shortlisted: "bg-blue-100 text-blue-700 dark:bg-blue-950/50 dark:text-blue-300",
  interview: "bg-amber-100 text-amber-700 dark:bg-amber-950/50 dark:text-amber-300",
  offered: "bg-emerald-100 text-emerald-700 dark:bg-emerald-950/50 dark:text-emerald-300",
  rejected: "bg-rose-100 text-rose-700 dark:bg-rose-950/50 dark:text-rose-300",
};

function JobCard({ job, applied, onApply, compact = false }) {
  return (
    <Card data-testid={`job-card-${job.job_id}`} className="border-slate-200 dark:border-slate-800 rounded-xl transition-all hover:-translate-y-0.5 hover:shadow-sm">
      <CardContent className={compact ? "p-4" : "p-6"}>
        <div className="flex items-start gap-4">
          <div className={`${compact ? "h-10 w-10" : "h-12 w-12"} rounded-lg bg-[#CAA952]/10 flex items-center justify-center shrink-0`}>
            <Building2 className={`${compact ? "h-4 w-4" : "h-5 w-5"} text-[#CAA952]`} strokeWidth={1.5} />
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex items-start justify-between gap-3">
              <div>
                <h3 className="font-semibold text-slate-900 dark:text-white">{job.role}</h3>
                <p className="text-sm text-slate-500 dark:text-slate-400">{job.company}</p>
              </div>
              {applied ? (
                <Badge className="bg-emerald-100 text-emerald-700 dark:bg-emerald-950/50 dark:text-emerald-300 hover:bg-emerald-100">Applied</Badge>
              ) : (
                <Button onClick={() => onApply(job)} size="sm" className="bg-slate-900 text-white hover:bg-slate-800 dark:bg-white dark:text-slate-900 dark:hover:bg-slate-100" data-testid={`apply-btn-${job.job_id}`}>
                  Apply
                </Button>
              )}
            </div>
            <div className="mt-3 flex flex-wrap gap-x-5 gap-y-1.5 text-xs text-slate-500 dark:text-slate-400">
              <span className="flex items-center gap-1"><MapPin className="h-3.5 w-3.5" strokeWidth={1.5} />{job.location}</span>
              <span className="flex items-center gap-1"><IndianRupee className="h-3.5 w-3.5" strokeWidth={1.5} />{job.package_lpa} LPA</span>
              <span className="flex items-center gap-1"><Calendar className="h-3.5 w-3.5" strokeWidth={1.5} />By {new Date(job.deadline).toLocaleDateString()}</span>
              <span>Min CGPA {job.min_cgpa}</span>
            </div>
            {!compact && <p className="mt-3 text-sm text-slate-600 dark:text-slate-300 line-clamp-2">{job.description}</p>}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

export default function StudentDashboard() {
  const { user, API } = useAuth();
  const [jobs, setJobs] = useState([]);
  const [recommended, setRecommended] = useState([]);
  const [apps, setApps] = useState([]);
  const [classmates, setClassmates] = useState([]);
  const [trending, setTrending] = useState([]);
  const [completeness, setCompleteness] = useState({ percent: 0, missing: [] });
  const [search, setSearch] = useState("");
  const [pkgFilter, setPkgFilter] = useState("");
  const [selectedJob, setSelectedJob] = useState(null);
  const [coverNote, setCoverNote] = useState("");
  const [applying, setApplying] = useState(false);

  const loadData = async () => {
    try {
      const [j, a, r, cm, tc, pc] = await Promise.all([
        axios.get(`${API}/jobs`),
        axios.get(`${API}/applications/me`),
        axios.get(`${API}/jobs/recommended/me`),
        axios.get(`${API}/classmates`),
        axios.get(`${API}/trending-companies`),
        axios.get(`${API}/profile/completeness`),
      ]);
      setJobs(j.data);
      setApps(a.data);
      setRecommended(r.data);
      setClassmates(cm.data);
      setTrending(tc.data);
      setCompleteness(pc.data);
    } catch (e) { console.error(e); }
  };

  useEffect(() => {
    loadData();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const appliedJobIds = new Set(apps.map((a) => a.application.job_id));
  const filteredJobs = jobs.filter((j) => {
    const matchesSearch = !search.trim() || [j.company, j.role, j.location].some((s) => s?.toLowerCase().includes(search.toLowerCase()));
    const matchesPkg = !pkgFilter || j.package_lpa >= parseFloat(pkgFilter);
    return matchesSearch && matchesPkg;
  });

  const handleApplyOpen = (job) => { setSelectedJob(job); setCoverNote(""); };
  const handleApply = async () => {
    if (!selectedJob) return;
    setApplying(true);
    try {
      await axios.post(`${API}/applications`, { job_id: selectedJob.job_id, cover_note: coverNote });
      toast.success("Application submitted");
      setSelectedJob(null);
      loadData();
    } catch (e) {
      toast.error(e.response?.data?.detail || "Failed to apply");
    } finally {
      setApplying(false);
    }
  };

  const initials = user?.name?.split(" ").map((p) => p[0]).slice(0, 2).join("").toUpperCase();

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Header />
      <main className="mx-auto max-w-7xl px-4 sm:px-6 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* LEFT: Profile + completeness + classmates */}
          <aside className="lg:col-span-3 space-y-6">
            <Card data-testid="profile-card" className="border-slate-200 dark:border-slate-800 rounded-xl overflow-hidden">
              <div className="h-20 bg-gradient-to-br from-[#0F172A] to-[#1E293B]" />
              <CardContent className="-mt-10 pb-6">
                <Avatar className="h-20 w-20 border-4 border-white dark:border-slate-900">
                  <AvatarImage src={user?.picture} alt={user?.name} />
                  <AvatarFallback className="bg-[#0F172A] text-[#CAA952]">{initials}</AvatarFallback>
                </Avatar>
                <h2 className="mt-3 text-lg font-semibold text-slate-900 dark:text-white">{user?.name}</h2>
                <p className="text-xs text-slate-500 dark:text-slate-400">{user?.email}</p>
                <div className="mt-4 space-y-2 text-sm">
                  {user?.branch && <div className="flex items-center gap-2 text-slate-600 dark:text-slate-300"><GraduationCap className="h-4 w-4 text-[#CAA952]" strokeWidth={1.5} /> {user.branch}{user.year ? ` · ${user.year}` : ""}</div>}
                  {user?.cgpa && <div className="flex items-center gap-2 text-slate-600 dark:text-slate-300"><Sparkles className="h-4 w-4 text-[#CAA952]" strokeWidth={1.5} /> CGPA {user.cgpa}</div>}
                </div>

                <div className="mt-5 pt-4 border-t border-slate-100 dark:border-slate-800">
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-slate-500">Profile strength</span>
                    <span className="font-semibold text-slate-900 dark:text-white">{completeness.percent}%</span>
                  </div>
                  <Progress value={completeness.percent} className="mt-2 h-1.5" data-testid="profile-strength-bar" />
                  {completeness.percent < 100 && (
                    <Link to="/profile" className="mt-3 inline-flex items-center text-xs font-semibold text-[#CAA952] hover:underline" data-testid="complete-profile-link">
                      Complete profile <ChevronRight className="h-3 w-3 ml-0.5" />
                    </Link>
                  )}
                </div>
              </CardContent>
            </Card>

            <Card className="border-slate-200 dark:border-slate-800 rounded-xl">
              <CardHeader className="pb-2">
                <CardTitle className="text-xs uppercase tracking-[0.2em] text-slate-500 dark:text-slate-400 flex items-center gap-2"><Users className="h-3.5 w-3.5" strokeWidth={1.5} /> Classmates</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {classmates.length === 0 && <p className="text-xs text-slate-500">Update your branch in profile to see classmates.</p>}
                {classmates.slice(0, 5).map((c) => (
                  <div key={c.user_id} className="flex items-center gap-3" data-testid={`classmate-${c.user_id}`}>
                    <Avatar className="h-9 w-9"><AvatarImage src={c.picture} /><AvatarFallback className="text-xs">{c.name?.[0]}</AvatarFallback></Avatar>
                    <div className="min-w-0">
                      <div className="text-sm font-medium truncate">{c.name}</div>
                      <div className="text-xs text-slate-500 truncate">{c.branch || "Student"}{c.cgpa ? ` · CGPA ${c.cgpa}` : ""}</div>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>
          </aside>

          {/* CENTER: Tabs (Feed, Jobs, Recommended) */}
          <section className="lg:col-span-6">
            <Tabs defaultValue="feed" className="space-y-4">
              <TabsList className="grid grid-cols-3 w-full">
                <TabsTrigger value="feed" data-testid="tab-feed">Feed</TabsTrigger>
                <TabsTrigger value="jobs" data-testid="tab-all-jobs">All Jobs</TabsTrigger>
                <TabsTrigger value="recommended" data-testid="tab-recommended">Recommended</TabsTrigger>
              </TabsList>

              <TabsContent value="feed" className="space-y-4">
                <Feed />
              </TabsContent>

              <TabsContent value="jobs" className="space-y-4">
                <div className="flex gap-3">
                  <div className="relative flex-1">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" strokeWidth={1.5} />
                    <Input
                      value={search}
                      onChange={(e) => setSearch(e.target.value)}
                      placeholder="Search company, role, or location"
                      className="pl-9 h-11 rounded-xl"
                      data-testid="job-search-input"
                    />
                  </div>
                  <Input
                    value={pkgFilter}
                    onChange={(e) => setPkgFilter(e.target.value)}
                    placeholder="Min LPA"
                    type="number"
                    className="w-28 h-11 rounded-xl"
                    data-testid="job-pkg-filter"
                  />
                </div>
                <div className="space-y-4">
                  {filteredJobs.length === 0 && (
                    <Card className="border-dashed border-slate-200 dark:border-slate-800 rounded-xl">
                      <CardContent className="py-12 text-center">
                        <Briefcase className="h-8 w-8 mx-auto text-slate-400" strokeWidth={1.5} />
                        <p className="mt-3 text-sm text-slate-500 dark:text-slate-400">No openings match your filters.</p>
                      </CardContent>
                    </Card>
                  )}
                  {filteredJobs.map((j) => (
                    <JobCard key={j.job_id} job={j} applied={appliedJobIds.has(j.job_id)} onApply={handleApplyOpen} />
                  ))}
                </div>
              </TabsContent>

              <TabsContent value="recommended" className="space-y-4">
                {recommended.length === 0 ? (
                  <Card className="border-dashed border-slate-200 dark:border-slate-800 rounded-xl">
                    <CardContent className="py-12 text-center">
                      <Sparkles className="h-8 w-8 mx-auto text-[#CAA952]" strokeWidth={1.5} />
                      <p className="mt-3 text-sm font-medium">No recommendations yet</p>
                      <p className="mt-1 text-xs text-slate-500">Add your CGPA and branch to your <Link to="/profile" className="text-[#CAA952] underline">profile</Link> for tailored job suggestions.</p>
                    </CardContent>
                  </Card>
                ) : (
                  <>
                    <div className="text-xs text-slate-500">Based on your CGPA{user?.branch ? ` and ${user.branch}` : ""}</div>
                    {recommended.map((j) => (
                      <JobCard key={j.job_id} job={j} applied={appliedJobIds.has(j.job_id)} onApply={handleApplyOpen} />
                    ))}
                  </>
                )}
              </TabsContent>
            </Tabs>
          </section>

          {/* RIGHT: Tracker + trending */}
          <aside className="lg:col-span-3 space-y-6">
            <Card className="border-slate-200 dark:border-slate-800 rounded-xl">
              <CardHeader className="pb-2">
                <CardTitle className="text-xs uppercase tracking-[0.2em] text-slate-500 dark:text-slate-400">Application tracker</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {apps.length === 0 && <p className="text-sm text-slate-500 dark:text-slate-400">No applications yet.</p>}
                {apps.slice(0, 6).map((a) => (
                  <div key={a.application.application_id} data-testid={`tracker-${a.application.application_id}`} className="flex items-start gap-3 pb-3 border-b last:border-b-0 border-slate-100 dark:border-slate-800">
                    <div className="h-8 w-8 rounded bg-slate-100 dark:bg-slate-800 flex items-center justify-center shrink-0">
                      <Building2 className="h-4 w-4 text-slate-500 dark:text-slate-400" strokeWidth={1.5} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="text-sm font-medium text-slate-900 dark:text-white truncate">{a.job?.role || "Role"}</div>
                      <div className="text-xs text-slate-500 dark:text-slate-400 truncate">{a.job?.company}</div>
                      <Badge className={`mt-1.5 ${STATUS_COLORS[a.application.status]} hover:${STATUS_COLORS[a.application.status]}`}>{a.application.status}</Badge>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>

            <Card className="border-slate-200 dark:border-slate-800 rounded-xl">
              <CardHeader className="pb-2">
                <CardTitle className="text-xs uppercase tracking-[0.2em] text-slate-500 dark:text-slate-400 flex items-center gap-2"><TrendingUp className="h-3.5 w-3.5" strokeWidth={1.5} /> Trending companies</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {trending.length === 0 && <p className="text-xs text-slate-500">No data yet.</p>}
                {trending.map((t, i) => (
                  <div key={i} className="flex items-center justify-between" data-testid={`trending-${i}`}>
                    <div className="min-w-0">
                      <div className="text-sm font-medium truncate">{t.company}</div>
                      <div className="text-xs text-slate-500">{t.applications} applications · {t.package_lpa} LPA</div>
                    </div>
                    <div className="h-7 w-7 rounded-md bg-[#CAA952]/10 flex items-center justify-center text-xs font-semibold text-[#CAA952] shrink-0">#{i + 1}</div>
                  </div>
                ))}
              </CardContent>
            </Card>
          </aside>
        </div>
      </main>

      <Dialog open={!!selectedJob} onOpenChange={(o) => !o && setSelectedJob(null)}>
        <DialogContent className="sm:max-w-lg" data-testid="apply-dialog">
          <DialogHeader>
            <DialogTitle>Apply to {selectedJob?.role}</DialogTitle>
            <DialogDescription>{selectedJob?.company} · {selectedJob?.location} · {selectedJob?.package_lpa} LPA</DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            <p className="text-sm text-slate-600 dark:text-slate-300">{selectedJob?.description}</p>
            <div className="text-xs text-slate-500 dark:text-slate-400"><span className="font-semibold text-slate-700 dark:text-slate-200">Eligibility:</span> {selectedJob?.eligibility} · Min CGPA {selectedJob?.min_cgpa}</div>
            <Textarea data-testid="apply-cover-note" value={coverNote} onChange={(e) => setCoverNote(e.target.value)} placeholder="Optional cover note..." rows={4} />
          </div>
          <DialogFooter>
            <Button variant="ghost" onClick={() => setSelectedJob(null)} data-testid="apply-cancel-btn">Cancel</Button>
            <Button onClick={handleApply} disabled={applying} data-testid="apply-submit-btn" className="bg-[#CAA952] text-[#0F172A] hover:bg-[#B49352]">
              {applying ? "Submitting..." : "Submit Application"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
