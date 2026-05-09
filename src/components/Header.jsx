import { Link, useNavigate } from "react-router-dom";
import { GraduationCap, LogOut, User as UserIcon, LayoutDashboard, ShieldCheck } from "lucide-react";
import ThemeToggle from "@/components/ThemeToggle";
import GlobalSearch from "@/components/GlobalSearch";
import NotificationsBell from "@/components/NotificationsBell";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useAuth } from "@/context/AuthContext";
import axios from "axios";

export default function Header() {
  const { user, setUser, API, demoMode, loginAs } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    try {
      await axios.post(`${API}/auth/logout`);
    } catch (e) {}
    setUser(null);
    navigate("/", { replace: true });
  };

  const handleLogin = async () => {
    if (demoMode) {
      const nextUser = await loginAs("student");
      navigate(nextUser.role === "admin" ? "/admin" : "/dashboard");
      return;
    }
    // REMINDER: DO NOT HARDCODE THE URL, OR ADD ANY FALLBACKS OR REDIRECT URLS, THIS BREAKS THE AUTH
    const redirectUrl = window.location.origin + "/dashboard";
    window.location.href = `https://auth.emergentagent.com/?redirect=${encodeURIComponent(redirectUrl)}`;
  };

  const initials = user?.name?.split(" ").map((p) => p[0]).slice(0, 2).join("").toUpperCase();

  return (
    <header className="sticky top-0 z-40 backdrop-blur-xl bg-white/80 dark:bg-[#0B1120]/80 border-b border-slate-200 dark:border-slate-800">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
        <Link to={user ? (user.role === "admin" ? "/admin" : "/dashboard") : "/"} className="flex items-center gap-2.5 shrink-0" data-testid="brand-link">
          <div className="h-9 w-9 rounded-lg bg-[#CAA952] flex items-center justify-center">
            <GraduationCap className="h-5 w-5 text-[#0F172A]" strokeWidth={2} />
          </div>
          <div className="leading-tight">
            <div className="font-bold text-slate-900 dark:text-white tracking-tight">DPGU STR</div>
            <div className="text-[10px] tracking-[0.2em] uppercase text-slate-500 dark:text-slate-400">Placement Portal</div>
          </div>
        </Link>
        {demoMode && (
          <div className="hidden lg:inline-flex items-center rounded-full border border-[#CAA952]/25 bg-[#CAA952]/10 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#8A6A18] dark:text-[#CAA952]">
            Exhibition demo
          </div>
        )}

        {user && <GlobalSearch />}

        <div className="flex items-center gap-1 sm:gap-2 shrink-0">
          <ThemeToggle />
          {user && <NotificationsBell />}
          {user ? (
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <button className="rounded-full focus:outline-none focus:ring-2 focus:ring-[#CAA952]" data-testid="user-menu-btn">
                  <Avatar className="h-9 w-9 border border-slate-200 dark:border-slate-800">
                    <AvatarImage src={user.picture} alt={user.name} />
                    <AvatarFallback className="bg-[#0F172A] text-[#CAA952] text-xs">{initials}</AvatarFallback>
                  </Avatar>
                </button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-56">
                <DropdownMenuLabel>
                  <div className="font-semibold">{user.name}</div>
                  <div className="text-xs text-muted-foreground">{user.email}</div>
                </DropdownMenuLabel>
                <DropdownMenuSeparator />
                {user.role === "admin" ? (
                  <DropdownMenuItem onClick={() => navigate("/admin")} data-testid="menu-admin">
                    <ShieldCheck className="mr-2 h-4 w-4" /> Admin Console
                  </DropdownMenuItem>
                ) : (
                  <DropdownMenuItem onClick={() => navigate("/dashboard")} data-testid="menu-dashboard">
                    <LayoutDashboard className="mr-2 h-4 w-4" /> Dashboard
                  </DropdownMenuItem>
                )}
                <DropdownMenuItem onClick={() => navigate("/profile")} data-testid="menu-profile">
                  <UserIcon className="mr-2 h-4 w-4" /> Profile
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem onClick={handleLogout} data-testid="menu-logout">
                  <LogOut className="mr-2 h-4 w-4" /> Sign Out
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          ) : (
            <Button onClick={handleLogin} data-testid="header-login-btn" className="bg-slate-900 text-white hover:bg-slate-800 dark:bg-white dark:text-slate-900 dark:hover:bg-slate-100">
              {demoMode ? "Student Demo" : "Sign in"}
            </Button>
          )}
        </div>
      </div>
    </header>
  );
}
