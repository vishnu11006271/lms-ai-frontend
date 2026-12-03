import { useState } from "react";
import type { FormEvent } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowRight, BookOpen, GraduationCap, Sparkles } from "lucide-react";
import { useAuthStore } from "@/store/authStore";
import type { UserRole } from "@/types/auth";

const roleCopy: Record<UserRole, string> = {
  student: "Continue your learning journey",
  instructor: "Create meaningful learning experiences",
  admin: "Manage your learning community",
};

export function LoginPage() {
  const [role, setRole] = useState<UserRole>("student");
  const [name, setName] = useState("Alex Morgan");
  const signIn = useAuthStore((state) => state.signIn);
  const navigate = useNavigate();

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    signIn({ id: "demo-user", name: name.trim() || "Alex Morgan", email: "demo@vertexon.dev", role });
    navigate("/dashboard", { replace: true });
  };

  return (
    <div className="grid min-h-screen bg-white dark:bg-slate-950 lg:grid-cols-[1.05fr_0.95fr]">
      <section className="relative hidden overflow-hidden bg-slate-950 p-12 text-white lg:flex lg:flex-col lg:justify-between xl:p-16">
        <div className="absolute -right-32 -top-32 h-96 w-96 rounded-full bg-brand-600/30 blur-3xl" />
        <div className="absolute -bottom-40 -left-20 h-96 w-96 rounded-full bg-violet-600/20 blur-3xl" />
        <div className="relative flex items-center gap-3"><div className="grid h-11 w-11 place-items-center rounded-xl bg-brand-500"><GraduationCap size={24} /></div><span className="text-xl font-bold tracking-tight">vertexon</span></div>
        <div className="relative max-w-xl">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-2 text-xs font-medium text-indigo-200"><Sparkles size={14} /> A smarter way to learn</div>
          <h1 className="text-5xl font-semibold leading-[1.12] tracking-tight xl:text-6xl">Make room for your <span className="text-indigo-300">next big idea.</span></h1>
          <p className="mt-6 max-w-md text-lg leading-relaxed text-slate-300">One space for curious minds, inspiring teachers, and learning that moves you forward.</p>
          <div className="mt-12 flex items-center gap-4 rounded-2xl border border-white/10 bg-white/5 p-4 backdrop-blur"><div className="grid h-11 w-11 place-items-center rounded-xl bg-white/10"><BookOpen size={20} /></div><div><p className="text-sm font-semibold">Learn at your own pace</p><p className="mt-1 text-xs text-slate-400">Your goals. Your path. Your progress.</p></div></div>
        </div>
        <p className="relative text-xs text-slate-500">© 2026 Vertexon Learning Technologies</p>
      </section>
      <section className="flex items-center justify-center px-5 py-12 sm:px-10">
        <form onSubmit={submit} className="w-full max-w-md">
          <div className="mb-10 flex items-center gap-3 lg:hidden"><div className="grid h-10 w-10 place-items-center rounded-xl bg-brand-600 text-white"><GraduationCap /></div><span className="text-xl font-bold dark:text-white">vertexon</span></div>
          <p className="text-sm font-semibold text-brand-600">WELCOME TO VERTEXON</p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-slate-900 dark:text-white">Sign in to your space</h2>
          <p className="mt-2 text-sm text-slate-500">{roleCopy[role]}.</p>
          <div className="mt-8"><label htmlFor="name" className="mb-2 block text-sm font-medium text-slate-700 dark:text-slate-300">Your name</label><input id="name" value={name} onChange={(e) => setName(e.target.value)} className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none transition focus:border-brand-500 focus:ring-4 focus:ring-brand-500/10 dark:border-slate-700 dark:bg-slate-900 dark:text-white" placeholder="Enter your name" required /></div>
          <fieldset className="mt-6"><legend className="mb-3 text-sm font-medium text-slate-700 dark:text-slate-300">Continue as</legend><div className="grid grid-cols-3 gap-2">{(["student", "instructor", "admin"] as const).map((item) => <button key={item} type="button" onClick={() => setRole(item)} className={`rounded-xl border px-2 py-3 text-xs font-semibold capitalize transition sm:text-sm ${role === item ? "border-brand-500 bg-brand-50 text-brand-700 ring-2 ring-brand-500/10 dark:bg-brand-500/10 dark:text-brand-200" : "border-slate-200 text-slate-500 hover:border-slate-300 dark:border-slate-700"}`}>{item}</button>)}</div></fieldset>
          <button type="submit" className="mt-8 flex w-full items-center justify-center gap-2 rounded-xl bg-brand-600 px-4 py-3.5 text-sm font-semibold text-white shadow-lg shadow-brand-600/20 transition hover:bg-brand-700">Continue to dashboard <ArrowRight size={17} /></button>
          <p className="mt-5 text-center text-xs leading-relaxed text-slate-400">Demo sign-in for the frontend foundation. Production authentication will connect to the LMS API.</p>
        </form>
      </section>
    </div>
  );
}
