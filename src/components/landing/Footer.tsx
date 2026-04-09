import Link from "next/link";
import { ScrollReveal } from "./ScrollReveal";

export function Footer() {
  return (
    <footer className="border-t border-brand-sky/15 bg-slate-950 py-12">
      <ScrollReveal>
        <div className="mx-auto flex w-full max-w-7xl flex-col items-center justify-between gap-8 px-8 md:flex-row">
          <div className="text-center md:text-left">
            <div className="mb-2 text-lg font-bold text-brand-sky">LocatMed</div>
            <p className="text-xs uppercase tracking-widest text-slate-500">
              © {new Date().getFullYear()} LocatMed — La santé de vos proches
              n&apos;attend pas
            </p>
          </div>
          <div className="flex flex-wrap justify-center gap-8">
            <Link
              href="#"
              className="text-xs uppercase tracking-widest text-slate-500 transition-colors hover:text-brand-sky"
              data-cursor-hover
            >
              Confidentialité
            </Link>
            <Link
              href="#"
              className="text-xs uppercase tracking-widest text-slate-500 transition-colors hover:text-brand-sky"
              data-cursor-hover
            >
              Conditions
            </Link>
            <Link
              href="/login"
              className="text-xs uppercase tracking-widest text-slate-500 transition-colors hover:text-brand-sky"
              data-cursor-hover
            >
              Espace pro
            </Link>
          </div>
        </div>
      </ScrollReveal>
    </footer>
  );
}
