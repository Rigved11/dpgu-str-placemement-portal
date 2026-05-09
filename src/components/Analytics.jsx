import { useEffect, useState } from "react";
import axios from "axios";
import { useAuth } from "@/context/AuthContext";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Award, IndianRupee, TrendingUp, Building2 } from "lucide-react";
import {
  ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, CartesianGrid,
  PieChart, Pie, Cell, LineChart, Line, Legend
} from "recharts";

const COLORS = ["#CAA952", "#0F172A", "#3B82F6", "#10B981", "#EF4444", "#8B5CF6", "#F59E0B", "#06B6D4"];

const STATUS_COLORS = {
  applied: "#94A3B8",
  shortlisted: "#3B82F6",
  interview: "#F59E0B",
  offered: "#10B981",
  rejected: "#EF4444",
};

export default function Analytics() {
  const { API } = useAuth();
  const [data, setData] = useState(null);

  useEffect(() => {
    (async () => {
      try {
        const { data } = await axios.get(`${API}/admin/analytics`);
        setData(data);
      } catch (e) { console.error(e); }
    })();
  }, [API]);

  if (!data) {
    return <div className="text-sm text-slate-500 py-8">Loading analytics…</div>;
  }

  const overTime = data.apps_over_time.length > 0 ? data.apps_over_time : [{ date: new Date().toISOString().slice(0,10), count: 0 }];

  return (
    <div className="space-y-6" data-testid="analytics-panel">
      {/* Top KPI strip */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: "Avg. Package", value: `${data.avg_lpa} LPA`, icon: IndianRupee },
          { label: "Highest Package", value: `${data.max_lpa} LPA`, icon: Award },
          { label: "Top Recruiter", value: data.top_companies[0]?.company || "—", icon: Building2 },
          { label: "Most Active Status", value: (data.by_status.sort((a,b)=>b.count-a.count)[0]?.status) || "—", icon: TrendingUp },
        ].map((s, i) => (
          <Card key={i} className="border-slate-200 dark:border-slate-800 rounded-xl" data-testid={`analytics-kpi-${i}`}>
            <CardContent className="p-5">
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-xs uppercase tracking-[0.2em] text-slate-500 dark:text-slate-400">{s.label}</div>
                  <div className="mt-2 text-xl font-bold text-slate-900 dark:text-white truncate">{s.value}</div>
                </div>
                <s.icon className="h-5 w-5 text-[#CAA952]" strokeWidth={1.5} />
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        {/* Apps over time */}
        <Card className="border-slate-200 dark:border-slate-800 rounded-xl lg:col-span-2">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm uppercase tracking-[0.2em] text-slate-500 dark:text-slate-400">Applications · Last 30 days</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-72">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={overTime}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#cbd5e1" strokeOpacity={0.2} />
                  <XAxis dataKey="date" tick={{ fontSize: 11 }} stroke="#94a3b8" />
                  <YAxis tick={{ fontSize: 11 }} stroke="#94a3b8" allowDecimals={false} />
                  <Tooltip contentStyle={{ background: "#0F172A", border: "1px solid #1E293B", borderRadius: 8, color: "#F8FAFC" }} />
                  <Line type="monotone" dataKey="count" stroke="#CAA952" strokeWidth={2.5} dot={{ r: 3, fill: "#CAA952" }} activeDot={{ r: 5 }} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        {/* By status pie */}
        <Card className="border-slate-200 dark:border-slate-800 rounded-xl">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm uppercase tracking-[0.2em] text-slate-500 dark:text-slate-400">Application status</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-72">
              {data.by_status.length === 0 ? (
                <div className="h-full flex items-center justify-center text-sm text-slate-500">No applications yet</div>
              ) : (
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie data={data.by_status} dataKey="count" nameKey="status" innerRadius={50} outerRadius={85} paddingAngle={2}>
                      {data.by_status.map((entry, i) => <Cell key={i} fill={STATUS_COLORS[entry.status] || COLORS[i % COLORS.length]} />)}
                    </Pie>
                    <Tooltip contentStyle={{ background: "#0F172A", border: "1px solid #1E293B", borderRadius: 8, color: "#F8FAFC" }} />
                    <Legend wrapperStyle={{ fontSize: 11 }} />
                  </PieChart>
                </ResponsiveContainer>
              )}
            </div>
          </CardContent>
        </Card>

        {/* Top companies */}
        <Card className="border-slate-200 dark:border-slate-800 rounded-xl lg:col-span-2">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm uppercase tracking-[0.2em] text-slate-500 dark:text-slate-400">Top recruiters by applications</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-72">
              {data.top_companies.length === 0 ? (
                <div className="h-full flex items-center justify-center text-sm text-slate-500">No data yet</div>
              ) : (
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={data.top_companies} layout="vertical" margin={{ left: 20 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#cbd5e1" strokeOpacity={0.2} horizontal={false} />
                    <XAxis type="number" tick={{ fontSize: 11 }} stroke="#94a3b8" allowDecimals={false} />
                    <YAxis type="category" dataKey="company" tick={{ fontSize: 11 }} stroke="#94a3b8" width={100} />
                    <Tooltip contentStyle={{ background: "#0F172A", border: "1px solid #1E293B", borderRadius: 8, color: "#F8FAFC" }} />
                    <Bar dataKey="applications" fill="#CAA952" radius={[0, 6, 6, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              )}
            </div>
          </CardContent>
        </Card>

        {/* Placements by branch */}
        <Card className="border-slate-200 dark:border-slate-800 rounded-xl">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm uppercase tracking-[0.2em] text-slate-500 dark:text-slate-400">Placements by branch</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-72">
              {data.placements_by_branch.length === 0 ? (
                <div className="h-full flex items-center justify-center text-sm text-slate-500">No placements yet</div>
              ) : (
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={data.placements_by_branch}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#cbd5e1" strokeOpacity={0.2} />
                    <XAxis dataKey="branch" tick={{ fontSize: 10 }} stroke="#94a3b8" interval={0} angle={-15} textAnchor="end" height={50} />
                    <YAxis tick={{ fontSize: 11 }} stroke="#94a3b8" allowDecimals={false} />
                    <Tooltip contentStyle={{ background: "#0F172A", border: "1px solid #1E293B", borderRadius: 8, color: "#F8FAFC" }} />
                    <Bar dataKey="count" fill="#10B981" radius={[6, 6, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              )}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
