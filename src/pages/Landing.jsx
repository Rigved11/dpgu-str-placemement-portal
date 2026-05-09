import { useEffect, useState } from "react";
import {
  ArrowRight,
  Award,
  Briefcase,
  Building2,
  GraduationCap,
  Mail,
  MapPin,
  PlayCircle,
  ShieldCheck,
  TrendingUp,
  Users,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import Header from "@/components/Header";
import axios from "axios";
import { useAuth } from "@/context/AuthContext";
import { useNavigate } from "react-router-dom";

const HERO = "https://images.unsplash.com/photo-1654443757328-7622d3938883?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjY2NzV8MHwxfHNlYXJjaHwyfHx1bml2ZXJzaXR5JTIwY2FtcHVzJTIwY29sbGVnZSUyMGJ1aWxkaW5nfGVufDB8fHx8MTc3ODI0NTQ5M3ww&ixlib=rb-4.1.0&q=85";
const ABOUT_IMG = "https://images.unsplash.com/photo-1758270705290-62b6294dd044?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDk1Nzh8MHwxfHNlYXJjaHwxfHxjb2xsZWdlJTIwc3R1ZGVudHMlMjBzdHVkeWluZyUyMHRvZ2V0aGVyfGVufDB8fHx8MTc3ODI0NTQ5M3ww&ixlib=rb-4.1.0&q=85";
const PLACEMENT_IMG = "https://images.unsplash.com/photo-1765366417030-16d9765d920a?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjA1NDh8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBjb3Jwb3JhdGUlMjBvZmZpY2UlMjB3b3Jrc3BhY2V8ZW58MHx8fHwxNzc4MjQ1NDk0fDA&ixlib=rb-4.1.0&q=85";

const RECRUITERS = ["TCS", "Infosys", "Wipro", "Accenture", "Cognizant", "L&T", "Tech Mahindra", "Capgemini", "HCL", "Deloitte", "ZS", "EY"];
const DEPARTMENTS = [
  { name: "Computer Engineering", icon: Briefcase, students: "240+" },
  { name: "Information Technology", icon: TrendingUp, students: "180+" },
  { name: "Mechanical Engineering", icon: Building2, students: "160+" },
  { name: "Civil Engineering", icon: Award, students: "120+" },
  { name: "Electronics & Telecom", icon: Users, students: "140+" },
  { name: "Electrical Engineering", icon: GraduationCap, students: "110+" },
];

export default function Landing() {
  const { user, API, demoMode, loginAs } = useAuth();
  const navigate = useNavigate();
  const [stats, setStats] = useState({ total_jobs: 0, total_students: 0, total_applications: 0, placements: 0 });

  useEffect(() => {
    axios.get(`${API}/stats`).then((r) => setStats(r.data)).catch(() => {});
  }, [API]);

  const handleLogin = async (role = "student") => {
    if (user) {
      navigate(user.role === "admin" ? "/admin" : "/dashboard");
      return;
    }
    if (demoMode) {
      const nextUser = await loginAs(role);
      navigate(nextUser.role === "admin" ? "/admin" : "/dashboard");
      return;
    }
    const redirectUrl = window.location.origin + "/dashboard";
    window.location.href = `https://auth.emergentagent.com/?redirect=${encodeURIComponent(redirectUrl)}`;
  };

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Header />

      <section className="relative isolate overflow-hidden">
        <div className="absolute inset-0 -z-10">
          <img src={HERO} alt="DPGU Campus" className="h-full w-full object-cover" />
          <div className="absolute inset-0 bg-slate-950/80" />
          <div className="absolute inset-0 bg-gradient-to-b from-slate-950/40 via-slate-950/70 to-slate-950" />
        </div>
        <div className="mx-auto max-w-7xl px-4 sm:px-6 pt-24 pb-32 lg:pt-36 lg:pb-44">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3 py-1 text-xs uppercase tracking-[0.2em] text-[#CAA952] backdrop-blur">
              <span className="h-1.5 w-1.5 rounded-full bg-[#CAA952]" /> DPGU - STR Campus - Placement Cell
            </div>
            <h1 className="mt-6 text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-white">
              Where DPGU STR Talent <span className="text-[#CAA952]">Meets Industry</span>
            </h1>
            <p className="mt-6 text-lg leading-relaxed text-slate-300 max-w-2xl">
              The official placement portal for D.Y. Patil Group University - STR. Discover roles from top recruiters,
              track applications, and present placement outcomes with a polished live dashboard.
            </p>
            <div className="mt-10 flex flex-wrap gap-4">
              {demoMode ? (
                <>
                  <Button
                    onClick={() => handleLogin("student")}
                    size="lg"
                    data-testid="hero-student-demo-btn"
                    className="h-12 bg-white text-slate-900 hover:bg-slate-100 px-6 gap-3 text-base"
                  >
                    <PlayCircle className="h-5 w-5" />
                    Launch Student Demo
                    <ArrowRight className="h-4 w-4" />
                  </Button>
                  <Button
                    onClick={() => handleLogin("admin")}
                    size="lg"
                    variant="outline"
                    data-testid="hero-admin-demo-btn"
                    className="h-12 border-white/25 bg-white/10 text-white hover:bg-white hover:text-slate-900 px-6 gap-3 text-base"
                  >
                    <ShieldCheck className="h-5 w-5" />
                    Admin Console
                  </Button>
                </>
              ) : (
                <Button
                  onClick={() => handleLogin()}
                  size="lg"
                  data-testid="hero-google-login-btn"
                  className="h-12 bg-white text-slate-900 hover:bg-slate-100 px-6 gap-3 text-base"
                >
                  <svg className="h-5 w-5" viewBox="0 0 24 24"><path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/><path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/><path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z"/><path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/></svg>
                  {user ? "Open Dashboard" : "Continue with Google"}
                  <ArrowRight className="h-4 w-4" />
                </Button>
              )}
              <a href="#about" className="inline-flex items-center text-sm font-medium text-white/80 hover:text-white transition-colors">
                Learn more about placements <ArrowRight className="ml-2 h-4 w-4" />
              </a>
            </div>
          </div>

          <div className="mt-20 grid grid-cols-2 lg:grid-cols-4 gap-4 max-w-5xl">
            {[
              { label: "Active Jobs", value: stats.total_jobs, suffix: "" },
              { label: "Registered Students", value: Math.max(stats.total_students, 950), suffix: "+" },
              { label: "Applications", value: Math.max(stats.total_applications, 0), suffix: "" },
              { label: "Avg. Package", value: 7.2, suffix: " LPA" },
            ].map((s, i) => (
              <div key={i} className="rounded-xl border border-white/10 bg-white/5 backdrop-blur p-6">
                <div className="text-3xl font-bold text-white">{s.value}{s.suffix}</div>
                <div className="mt-2 text-xs uppercase tracking-[0.2em] text-slate-400">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="about" className="py-20 lg:py-32 bg-background">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          <div>
            <div className="text-xs tracking-[0.2em] uppercase font-semibold text-[#CAA952]">About DPGU STR</div>
            <h2 className="mt-4 text-3xl sm:text-4xl font-semibold tracking-tight text-slate-900 dark:text-white">
              A campus that takes career outcomes seriously.
            </h2>
            <p className="mt-6 text-base leading-relaxed text-slate-600 dark:text-slate-300">
              D.Y. Patil Group University - STR campus has been shaping engineers, managers, and innovators for over two decades.
              The Training & Placement Cell partners with 200+ recruiters every year to bring real opportunities home.
            </p>
            <div className="mt-8 grid grid-cols-2 gap-6">
              <div>
                <div className="text-2xl font-bold text-slate-900 dark:text-white">94%</div>
                <div className="text-sm text-slate-500 dark:text-slate-400">Placement Rate (2024)</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-slate-900 dark:text-white">42 LPA</div>
                <div className="text-sm text-slate-500 dark:text-slate-400">Highest Package</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-slate-900 dark:text-white">200+</div>
                <div className="text-sm text-slate-500 dark:text-slate-400">Recruiting Partners</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-slate-900 dark:text-white">24/7</div>
                <div className="text-sm text-slate-500 dark:text-slate-400">Placement Cell Support</div>
              </div>
            </div>
          </div>
          <div className="relative">
            <div className="aspect-[4/5] overflow-hidden rounded-2xl">
              <img src={ABOUT_IMG} alt="DPGU students collaborating" className="h-full w-full object-cover" />
            </div>
            <div className="absolute -bottom-6 -left-6 hidden md:block w-56 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 shadow-lg">
              <div className="text-xs uppercase tracking-[0.2em] text-[#CAA952]">Class of 2025</div>
              <div className="mt-2 text-lg font-semibold text-slate-900 dark:text-white">650+ offers extended</div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-slate-50 dark:bg-slate-950/60">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="text-xs tracking-[0.2em] uppercase font-semibold text-[#CAA952]">Departments</div>
          <h2 className="mt-3 text-3xl sm:text-4xl font-semibold tracking-tight text-slate-900 dark:text-white">Engineering & Beyond</h2>
          <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {DEPARTMENTS.map((d) => (
              <div key={d.name} className="group rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 transition-all hover:-translate-y-0.5 hover:shadow-sm">
                <div className="flex items-start justify-between">
                  <div className="h-10 w-10 rounded-lg bg-[#CAA952]/10 flex items-center justify-center">
                    <d.icon className="h-5 w-5 text-[#CAA952]" strokeWidth={1.5} />
                  </div>
                  <span className="text-xs uppercase tracking-[0.2em] text-slate-500 dark:text-slate-400">{d.students}</span>
                </div>
                <h3 className="mt-4 text-lg font-semibold text-slate-900 dark:text-white">{d.name}</h3>
                <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">Active placement track with industry-aligned curriculum.</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 grid lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-5">
            <div className="text-xs tracking-[0.2em] uppercase font-semibold text-[#CAA952]">Top Recruiters</div>
            <h2 className="mt-3 text-3xl sm:text-4xl font-semibold tracking-tight text-slate-900 dark:text-white">
              Companies that hire from DPGU STR.
            </h2>
            <p className="mt-6 text-base text-slate-600 dark:text-slate-300">
              From Fortune 500 enterprises to fast-moving startups, students land roles at companies that matter.
            </p>
          </div>
          <div className="lg:col-span-7">
            <div className="aspect-[16/10] overflow-hidden rounded-2xl border border-slate-200 dark:border-slate-800">
              <img src={PLACEMENT_IMG} alt="Modern workspace" className="h-full w-full object-cover" />
            </div>
            <div className="mt-6 grid grid-cols-3 sm:grid-cols-4 gap-3">
              {RECRUITERS.map((r) => (
                <div key={r} className="rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 px-3 py-3 text-center text-sm font-medium text-slate-700 dark:text-slate-200">
                  {r}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-900 dark:bg-[#0F172A] text-white p-10 sm:p-14 lg:p-20 relative overflow-hidden">
            <div className="absolute -right-10 -top-10 h-64 w-64 rounded-full bg-[#CAA952]/20 blur-3xl" />
            <div className="relative max-w-2xl">
              <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight">Ready to start applying?</h2>
              <p className="mt-4 text-slate-300">Open the student dashboard, switch to admin analytics, and show the full placement workflow in under a minute.</p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Button onClick={() => handleLogin("student")} size="lg" data-testid="cta-student-demo-btn" className="h-12 bg-[#CAA952] text-[#0F172A] hover:bg-[#B49352] gap-2 px-6">
                  {demoMode ? "Student Demo" : user ? "Open Dashboard" : "Sign in with Google"} <ArrowRight className="h-4 w-4" />
                </Button>
                {demoMode && (
                  <Button onClick={() => handleLogin("admin")} size="lg" variant="outline" data-testid="cta-admin-demo-btn" className="h-12 border-white/20 bg-transparent text-white hover:bg-white hover:text-[#0F172A] gap-2 px-6">
                    Admin Demo <ShieldCheck className="h-4 w-4" />
                  </Button>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      <footer className="border-t border-slate-200 dark:border-slate-800 py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 grid sm:grid-cols-3 gap-8 text-sm">
          <div>
            <div className="font-semibold text-slate-900 dark:text-white">DPGU STR - Placement Cell</div>
            <p className="mt-2 text-slate-500 dark:text-slate-400">D.Y. Patil Group University, STR Campus</p>
          </div>
          <div className="flex items-start gap-2 text-slate-500 dark:text-slate-400">
            <MapPin className="h-4 w-4 mt-0.5" strokeWidth={1.5} /> STR Campus, Maharashtra, India
          </div>
          <div className="flex items-start gap-2 text-slate-500 dark:text-slate-400">
            <Mail className="h-4 w-4 mt-0.5" strokeWidth={1.5} /> placement@dpgu.edu.in
          </div>
        </div>
        <div className="mx-auto max-w-7xl px-4 sm:px-6 mt-8 text-xs text-slate-500 dark:text-slate-500">
          Copyright {new Date().getFullYear()} DPGU STR. All rights reserved.
        </div>
      </footer>
    </div>
  );
}
