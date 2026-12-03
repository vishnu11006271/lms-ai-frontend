import { NavLink, Outlet, useNavigate } from "react-router-dom";
import { BookOpen, LayoutDashboard, LogOut, Menu, Moon, Sun, Users, X, GraduationCap, Sparkles, Bell } from "lucide-react";
import { useState } from "react";
import { useAuthStore } from "@/store/authStore";
import { useTheme } from "@/components/theme/ThemeProvider";

const navItems = [
  { to: "/dashboard", label: "Overview", icon: LayoutDashboard, roles: ["student", "instructor", "admin"] },
  { to: "/courses", label: "My learning", icon: BookOpen, roles: ["student", "instructor"] },
  { to: "/people", label: "People", icon: Users, roles: ["admin"] },
];

export function AppLayout() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const user = useAuthStore((state) => state.session?.user);
  const signOut = useAuthStore((state) => state.signOut);
  const navigate = useNavigate();
  const { theme, toggleTheme } = useTheme();
  const role = user?.role ?? "student";
  const logout = () => { signOut(); navigate("/login", { replace: true }); };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 dark:bg-slate-950 dark:text-slate-100">
      {mobileOpen && <button aria-label="Close navigation overlay" className="fixed inset-0 z-30 bg-slate-950/40 lg:hidden" onClick={() => setMobileOpen(false)} />}
      <aside className={`fixed inset-y-0 left-0 z-40 flex w-64 flex-col border-r border-slate-200 bg-white transition-transform dark:border-slate-800 dark:bg-slate-900 lg:translate-x-0 ${mobileOpen ? "translate-x-0" : "-translate-x-full"}`}>
        <div className="flex h-20 items-center gap-3 px-6">
          <div className="grid h-10 w-10 place-items-center rounded-xl bg-brand-600 text-white"><GraduationCap size={22} /></div>
          <div><p className="font-bold tracking-tight">vertexon</p><p className="text-xs text-slate-500">LEARNING SPACE</p></div>
          <button className="ml-auto rounded-lg p-2 lg:hidden" onClick={() => setMobileOpen(false)} aria-label="Close menu"><X size={18} /></button>
        </div>
        <div className="mx-4 mb-5 rounded-xl bg-brand-50 p-3 dark:bg-brand-600/15"><div className="flex items-center gap-2 text-sm font-semibold text-brand-700 dark:text-brand-100"><Sparkles size={16} /> AI-powered learning</div><p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-400">Your next breakthrough starts here.</p></div>
        <nav className="flex-1 space-y-1 px-3"><p className="px-3 pb-2 pt-2 text-[10px] font-bold uppercase tracking-[0.16em] text-slate-400">Workspace</p>
          {navItems.filter((item) => item.roles.includes(role)).map(({ to, label, icon: Icon }) => <NavLink key={to} to={to} onClick={() => setMobileOpen(false)} className={({ isActive }) => `flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition ${isActive ? "bg-brand-50 text-brand-700 dark:bg-brand-600/15 dark:text-brand-200" : "text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800"}`}><Icon size={18} />{label}</NavLink>)}
        </nav>
        <div className="border-t border-slate-100 p-4 dark:border-slate-800"><div className="flex items-center gap-3 rounded-xl p-2"><div className="grid h-9 w-9 place-items-center rounded-full bg-violet-100 text-sm font-bold text-violet-700">{user?.name.slice(0, 1) ?? "V"}</div><div className="min-w-0 flex-1"><p className="truncate text-sm font-semibold">{user?.name}</p><p className="text-xs capitalize text-slate-500">{role}</p></div><button onClick={logout} aria-label="Sign out" className="rounded-lg p-2 text-slate-400 hover:bg-slate-100 hover:text-slate-700 dark:hover:bg-slate-800"><LogOut size={17} /></button></div></div>
      </aside>
      <div className="lg:pl-64">
        <header className="sticky top-0 z-20 flex h-20 items-center justify-between border-b border-slate-200/80 bg-white/85 px-4 backdrop-blur-xl dark:border-slate-800 dark:bg-slate-900/85 sm:px-8">
          <div className="flex items-center gap-3"><button className="rounded-lg p-2 hover:bg-slate-100 dark:hover:bg-slate-800 lg:hidden" onClick={() => setMobileOpen(true)} aria-label="Open menu"><Menu size={20} /></button><div><p className="text-sm font-semibold">Good to see you, {user?.name.split(" ")[0]} 👋</p><p className="hidden text-xs text-slate-500 sm:block">Keep building your momentum today.</p></div></div>
          <div className="flex items-center gap-2"><button className="rounded-xl p-2.5 text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800" aria-label="Notifications"><Bell size={18} /></button><button onClick={toggleTheme} className="rounded-xl p-2.5 text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800" aria-label="Toggle theme">{theme === "light" ? <Moon size={18} /> : <Sun size={18} />}</button><div className="ml-1 grid h-9 w-9 place-items-center rounded-full bg-brand-100 text-sm font-bold text-brand-700">{user?.name.slice(0, 1)}</div></div>
        </header>
        <main id="main-content" className="mx-auto w-full max-w-[1440px] p-4 sm:p-8"><Outlet /></main>
      </div>
    </div>
  );
}
