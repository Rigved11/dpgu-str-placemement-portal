import { useState } from "react";
import axios from "axios";
import { useAuth } from "@/context/AuthContext";
import Header from "@/components/Header";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { toast } from "sonner";
import { useNavigate } from "react-router-dom";

export default function Profile() {
  const { user, setUser, API } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({
    branch: user?.branch || "",
    year: user?.year || "",
    cgpa: user?.cgpa || "",
    skills: (user?.skills || []).join(", "),
    phone: user?.phone || "",
    resume_url: user?.resume_url || "",
  });
  const [saving, setSaving] = useState(false);

  const save = async () => {
    setSaving(true);
    try {
      const { data } = await axios.put(`${API}/profile`, {
        branch: form.branch,
        year: form.year,
        cgpa: form.cgpa ? parseFloat(form.cgpa) : null,
        skills: form.skills.split(",").map((s) => s.trim()).filter(Boolean),
        phone: form.phone,
        resume_url: form.resume_url,
      });
      setUser(data);
      toast.success("Profile updated");
      navigate(data.role === "admin" ? "/admin" : "/dashboard");
    } catch (e) {
      toast.error("Failed to update");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Header />
      <main className="mx-auto max-w-3xl px-4 sm:px-6 py-10">
        <div className="text-xs tracking-[0.2em] uppercase text-[#CAA952]">Your profile</div>
        <h1 className="mt-2 text-3xl font-semibold tracking-tight text-slate-900 dark:text-white">Academic & contact details</h1>
        <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">Recruiters use this information to evaluate your eligibility.</p>

        <Card className="mt-8 border-slate-200 dark:border-slate-800 rounded-xl">
          <CardHeader>
            <CardTitle className="text-base">Update profile</CardTitle>
          </CardHeader>
          <CardContent className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div>
              <Label>Branch</Label>
              <Input value={form.branch} onChange={(e) => setForm({ ...form, branch: e.target.value })} placeholder="e.g. Computer Engineering" data-testid="profile-branch" />
            </div>
            <div>
              <Label>Year</Label>
              <Input value={form.year} onChange={(e) => setForm({ ...form, year: e.target.value })} placeholder="e.g. Final Year" data-testid="profile-year" />
            </div>
            <div>
              <Label>CGPA</Label>
              <Input type="number" step="0.01" value={form.cgpa} onChange={(e) => setForm({ ...form, cgpa: e.target.value })} placeholder="e.g. 8.5" data-testid="profile-cgpa" />
            </div>
            <div>
              <Label>Phone</Label>
              <Input value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} data-testid="profile-phone" />
            </div>
            <div className="sm:col-span-2">
              <Label>Skills (comma separated)</Label>
              <Input value={form.skills} onChange={(e) => setForm({ ...form, skills: e.target.value })} placeholder="React, Python, MongoDB" data-testid="profile-skills" />
            </div>
            <div className="sm:col-span-2">
              <Label>Resume URL</Label>
              <Input value={form.resume_url} onChange={(e) => setForm({ ...form, resume_url: e.target.value })} placeholder="Drive / dropbox link" data-testid="profile-resume" />
            </div>
          </CardContent>
        </Card>

        <div className="mt-6 flex justify-end gap-3">
          <Button variant="ghost" onClick={() => navigate(-1)}>Cancel</Button>
          <Button onClick={save} disabled={saving} className="bg-[#CAA952] text-[#0F172A] hover:bg-[#B49352]" data-testid="profile-save-btn">
            {saving ? "Saving..." : "Save Profile"}
          </Button>
        </div>
      </main>
    </div>
  );
}
