import { useEffect, useState } from "react";
import axios from "axios";
import { useAuth } from "@/context/AuthContext";
import Header from "@/components/Header";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Briefcase, Users, TrendingUp, Award, Plus, Trash2 } from "lucide-react";
import { toast } from "sonner";
import Analytics from "@/components/Analytics";

const STATUS_OPTIONS = ["applied", "shortlisted", "interview", "offered", "rejected"];
const STATUS_COLORS = {
  applied: "bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-200",
  shortlisted: "bg-blue-100 text-blue-700 dark:bg-blue-950/50 dark:text-blue-300",
  interview: "bg-amber-100 text-amber-700 dark:bg-amber-950/50 dark:text-amber-300",
  offered: "bg-emerald-100 text-emerald-700 dark:bg-emerald-950/50 dark:text-emerald-300",
  rejected: "bg-rose-100 text-rose-700 dark:bg-rose-950/50 dark:text-rose-300",
};

export default function AdminDashboard() {
  const { API } = useAuth();
  const [jobs, setJobs] = useState([]);
  const [apps, setApps] = useState([]);
  const [stats, setStats] = useState({ total_jobs: 0, total_students: 0, total_applications: 0, placements: 0 });
  const [showCreate, setShowCreate] = useState(false);
  const [form, setForm] = useState({
    company: "",
    role: "",
    description: "",
    package_lpa: "",
    location: "",
    eligibility: "",
    min_cgpa: "",
    deadline: "",
  });

  const load = async () => {
    try {
      const [j, a, s] = await Promise.all([
        axios.get(`${API}/jobs`),
        axios.get(`${API}/admin/applications`),
        axios.get(`${API}/stats`),
      ]);
      setJobs(j.data);
      setApps(a.data);
      setStats(s.data);
    } catch (e) {
      console.error(e);
    }
  };

  useEffect(() => {
    load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleCreate = async () => {
    try {
      await axios.post(`${API}/jobs`, {
        company: form.company,
        role: form.role,
        description: form.description,
        package_lpa: parseFloat(form.package_lpa),
        location: form.location,
        eligibility: form.eligibility,
        min_cgpa: parseFloat(form.min_cgpa || 0),
        deadline: form.deadline,
      });
      toast.success("Job posted");
      setShowCreate(false);
      setForm({ company: "", role: "", description: "", package_lpa: "", location: "", eligibility: "", min_cgpa: "", deadline: "" });
      load();
    } catch (e) {
      toast.error(e.response?.data?.detail || "Failed to create");
    }
  };

  const handleDelete = async (jobId) => {
    if (!window.confirm("Delete this job and all related applications?")) return;
    try {
      await axios.delete(`${API}/jobs/${jobId}`);
      toast.success("Job deleted");
      load();
    } catch (e) {
      toast.error("Failed to delete");
    }
  };

  const updateStatus = async (appId, status) => {
    try {
      await axios.put(`${API}/admin/applications/${appId}/status`, { status });
      toast.success("Status updated");
      load();
    } catch (e) {
      toast.error("Failed to update");
    }
  };

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Header />
      <main className="mx-auto max-w-7xl px-4 sm:px-6 py-8">
        <div className="flex items-center justify-between mb-8">
          <div>
            <div className="text-xs tracking-[0.2em] uppercase text-[#CAA952]">Admin Console</div>
            <h1 className="mt-1 text-3xl font-semibold tracking-tight text-slate-900 dark:text-white">Placement Cell</h1>
          </div>
          <Button onClick={() => setShowCreate(true)} className="bg-[#CAA952] text-[#0F172A] hover:bg-[#B49352] gap-2" data-testid="create-job-btn">
            <Plus className="h-4 w-4" /> Post Job
          </Button>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {[
            { label: "Active Jobs", value: stats.total_jobs, icon: Briefcase },
            { label: "Students", value: stats.total_students, icon: Users },
            { label: "Applications", value: stats.total_applications, icon: TrendingUp },
            { label: "Placements", value: stats.placements, icon: Award },
          ].map((s, i) => (
            <Card key={i} data-testid={`stat-${s.label.toLowerCase().replace(/\s/g, "-")}`} className="border-slate-200 dark:border-slate-800 rounded-xl">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <div className="text-xs uppercase tracking-[0.2em] text-slate-500 dark:text-slate-400">{s.label}</div>
                    <div className="mt-2 text-3xl font-bold text-slate-900 dark:text-white">{s.value}</div>
                  </div>
                  <div className="h-10 w-10 rounded-lg bg-[#CAA952]/10 flex items-center justify-center">
                    <s.icon className="h-5 w-5 text-[#CAA952]" strokeWidth={1.5} />
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <Tabs defaultValue="jobs" className="space-y-4">
          <TabsList>
            <TabsTrigger value="jobs" data-testid="tab-jobs">Job Postings</TabsTrigger>
            <TabsTrigger value="applications" data-testid="tab-applications">Applications</TabsTrigger>
            <TabsTrigger value="analytics" data-testid="tab-analytics">Analytics</TabsTrigger>
          </TabsList>

          <TabsContent value="jobs">
            <Card className="border-slate-200 dark:border-slate-800 rounded-xl">
              <CardHeader>
                <CardTitle className="text-base">All Jobs ({jobs.length})</CardTitle>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Company</TableHead>
                      <TableHead>Role</TableHead>
                      <TableHead>Package</TableHead>
                      <TableHead>Location</TableHead>
                      <TableHead>Deadline</TableHead>
                      <TableHead className="text-right">Action</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {jobs.length === 0 && (
                      <TableRow><TableCell colSpan={6} className="text-center text-slate-500 py-8">No jobs posted yet.</TableCell></TableRow>
                    )}
                    {jobs.map((j) => (
                      <TableRow key={j.job_id} data-testid={`row-job-${j.job_id}`}>
                        <TableCell className="font-medium">{j.company}</TableCell>
                        <TableCell>{j.role}</TableCell>
                        <TableCell>{j.package_lpa} LPA</TableCell>
                        <TableCell>{j.location}</TableCell>
                        <TableCell>{new Date(j.deadline).toLocaleDateString()}</TableCell>
                        <TableCell className="text-right">
                          <Button variant="ghost" size="icon" onClick={() => handleDelete(j.job_id)} data-testid={`delete-job-${j.job_id}`}>
                            <Trash2 className="h-4 w-4 text-rose-500" strokeWidth={1.5} />
                          </Button>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="applications">
            <Card className="border-slate-200 dark:border-slate-800 rounded-xl">
              <CardHeader>
                <CardTitle className="text-base">All Applications ({apps.length})</CardTitle>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Student</TableHead>
                      <TableHead>Company</TableHead>
                      <TableHead>Role</TableHead>
                      <TableHead>CGPA</TableHead>
                      <TableHead>Applied</TableHead>
                      <TableHead>Status</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {apps.length === 0 && (
                      <TableRow><TableCell colSpan={6} className="text-center text-slate-500 py-8">No applications.</TableCell></TableRow>
                    )}
                    {apps.map((a) => (
                      <TableRow key={a.application.application_id} data-testid={`row-app-${a.application.application_id}`}>
                        <TableCell>
                          <div className="font-medium text-slate-900 dark:text-white">{a.student?.name}</div>
                          <div className="text-xs text-slate-500">{a.student?.email}</div>
                        </TableCell>
                        <TableCell>{a.job?.company}</TableCell>
                        <TableCell>{a.job?.role}</TableCell>
                        <TableCell>{a.student?.cgpa || "—"}</TableCell>
                        <TableCell>{new Date(a.application.applied_at).toLocaleDateString()}</TableCell>
                        <TableCell>
                          <Select value={a.application.status} onValueChange={(v) => updateStatus(a.application.application_id, v)}>
                            <SelectTrigger className="w-36 h-8" data-testid={`status-select-${a.application.application_id}`}>
                              <SelectValue>
                                <Badge className={`${STATUS_COLORS[a.application.status]} hover:${STATUS_COLORS[a.application.status]}`}>{a.application.status}</Badge>
                              </SelectValue>
                            </SelectTrigger>
                            <SelectContent>
                              {STATUS_OPTIONS.map((s) => <SelectItem key={s} value={s}>{s}</SelectItem>)}
                            </SelectContent>
                          </Select>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="analytics">
            <Analytics />
          </TabsContent>
        </Tabs>
      </main>

      {/* Create Job Dialog */}
      <Dialog open={showCreate} onOpenChange={setShowCreate}>
        <DialogContent className="sm:max-w-2xl" data-testid="create-job-dialog">
          <DialogHeader>
            <DialogTitle>Post a new job</DialogTitle>
            <DialogDescription>Fill in details to publish a new opening for students.</DialogDescription>
          </DialogHeader>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <Label>Company</Label>
              <Input value={form.company} onChange={(e) => setForm({ ...form, company: e.target.value })} data-testid="form-company" />
            </div>
            <div>
              <Label>Role</Label>
              <Input value={form.role} onChange={(e) => setForm({ ...form, role: e.target.value })} data-testid="form-role" />
            </div>
            <div>
              <Label>Package (LPA)</Label>
              <Input type="number" step="0.1" value={form.package_lpa} onChange={(e) => setForm({ ...form, package_lpa: e.target.value })} data-testid="form-package" />
            </div>
            <div>
              <Label>Location</Label>
              <Input value={form.location} onChange={(e) => setForm({ ...form, location: e.target.value })} data-testid="form-location" />
            </div>
            <div>
              <Label>Min CGPA</Label>
              <Input type="number" step="0.1" value={form.min_cgpa} onChange={(e) => setForm({ ...form, min_cgpa: e.target.value })} data-testid="form-mincgpa" />
            </div>
            <div>
              <Label>Deadline</Label>
              <Input type="date" value={form.deadline} onChange={(e) => setForm({ ...form, deadline: e.target.value })} data-testid="form-deadline" />
            </div>
            <div className="sm:col-span-2">
              <Label>Eligibility</Label>
              <Input value={form.eligibility} onChange={(e) => setForm({ ...form, eligibility: e.target.value })} placeholder="e.g. CSE/IT, 2026 batch" data-testid="form-eligibility" />
            </div>
            <div className="sm:col-span-2">
              <Label>Description</Label>
              <Textarea value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} rows={4} data-testid="form-description" />
            </div>
          </div>
          <DialogFooter>
            <Button variant="ghost" onClick={() => setShowCreate(false)}>Cancel</Button>
            <Button onClick={handleCreate} data-testid="form-submit-btn" className="bg-[#CAA952] text-[#0F172A] hover:bg-[#B49352]">Publish</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
