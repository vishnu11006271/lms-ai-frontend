import { BookOpen, Sparkles } from "lucide-react";
import { useLocation } from "react-router-dom";

export function PlaceholderPage() {
  const { pathname } = useLocation();
  const title = pathname === "/courses" ? "My learning" : "People";
  return (
    <div className="grid min-h-[55vh] place-items-center rounded-2xl border border-dashed border-slate-300 bg-white p-8 text-center dark:border-slate-700 dark:bg-slate-900">
      <div className="max-w-sm">
        <div className="mx-auto grid h-14 w-14 place-items-center rounded-2xl bg-brand-50 text-brand-600 dark:bg-brand-500/10 dark:text-brand-300"><BookOpen size={24} /></div>
        <h1 className="mt-5 text-xl font-bold text-slate-900 dark:text-white">{title}</h1>
        <p className="mt-2 text-sm leading-relaxed text-slate-500">This workspace is part of the upcoming course and community phases.</p>
        <div className="mt-5 inline-flex items-center gap-2 rounded-full bg-slate-100 px-3 py-1.5 text-xs font-medium text-slate-500 dark:bg-slate-800"><Sparkles size={13} /> Coming in a future phase</div>
      </div>
    </div>
  );
}
