"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Heart, ClipboardList, Phone, Menu, X, House, List, Map as MapIcon, Building2, Columns2, FileText, MessageSquare, Palette } from "lucide-react";
import { useStore } from "./Store";

const nav = [
  { href: "/packages", label: "All packages" },
  { href: "/destinations", label: "Destinations" },
  { href: "/agencies", label: "Agencies" },
  { href: "/contact", label: "Contact" },
];

export function Logo({ light = false }: { light?: boolean }) {
  return (
    <Link href="/" aria-label="bhromonhat home" className={`text-[22px] font-bold tracking-[-0.66px] ${light ? "text-white" : "text-primary-900"}`}>
      bhromonhat<span className="font-black text-primary-700">.</span>
    </Link>
  );
}

function IconBadge({ href, label, count, children }: { href: string; label: string; count: number; children: React.ReactNode }) {
  return (
    <Link href={href} aria-label={label} className="relative grid size-10 place-items-center rounded-full border border-n-200 bg-white hover:bg-n-100">
      {children}
      {count > 0 && (
        <span className="absolute -top-[3px] left-[23px] grid h-[18px] min-w-[18px] place-items-center rounded-full bg-primary-700 px-[5px] text-[11px] font-semibold text-white">
          {count}
        </span>
      )}
    </Link>
  );
}

export default function Header() {
  const path = usePathname();
  const { saved } = useStore();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
  }, [open]);

  const active = (h: string) => path === h || path.startsWith(h + "/");

  return (
    <header className="sticky top-0 z-40 border-b border-n-200 bg-white">
      <div className="container-x flex h-[72px] items-center gap-6">
        <Logo />
        <nav className="hidden flex-1 justify-center lg:flex">
          <ul className="flex gap-1">
            {nav.map((n) => (
              <li key={n.href}>
                <Link
                  href={n.href}
                  className={`block rounded-full px-[14px] py-[9px] text-[15px] font-medium ${active(n.href) ? "bg-primary-50 text-primary-700" : "text-n-900 hover:bg-n-100"}`}
                >
                  {n.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className="ml-auto flex items-center gap-[10px] lg:ml-0">
          <a href="tel:09678112233" className="hidden items-center gap-2 px-[6px] text-[15px] font-medium xl:flex">
            <Phone size={16} /> 09678-112233
          </a>
          <IconBadge href="/saved" label="Saved packages" count={saved.length}>
            <Heart size={16} />
          </IconBadge>
          <IconBadge href="/my-requests" label="My booking requests" count={3}>
            <ClipboardList size={16} />
          </IconBadge>
          <Link href="/join" className="hidden min-h-11 items-center rounded-full bg-primary-50 px-5 text-[15px] font-semibold text-primary-700 hover:bg-primary-100 lg:flex">
            Join as an agency
          </Link>
          <button aria-label="Open menu" onClick={() => setOpen(true)} className="grid size-10 place-items-center rounded-full border border-n-200 lg:hidden">
            <Menu size={18} />
          </button>
        </div>
      </div>

      {/* 21 Menu open — Mobile */}
      {open && (
        <div className="fixed inset-0 z-50 bg-[#0f1b2d8c] lg:hidden" onClick={(e) => { if (e.target === e.currentTarget || (e.target as HTMLElement).closest("a")) setOpen(false); }}>
          <div role="dialog" aria-modal="true" aria-label="Menu" className="ml-auto flex h-full w-[340px] max-w-[87%] flex-col overflow-y-auto bg-white px-5 shadow-[-24px_0_60px_-16px_#0f1b2d47]">
            <div className="flex h-[80px] shrink-0 items-center justify-between">
              <Logo />
              <button aria-label="Close menu" onClick={() => setOpen(false)} className="grid size-10 place-items-center rounded-full border border-n-200">
                <X size={18} />
              </button>
            </div>
            <nav className="grid gap-1">
              {([["/", "Home", House], ["/packages", "All packages", List], ["/destinations", "Destinations", MapIcon], ["/agencies", "Agencies", Building2], ["/compare", "Compare", Columns2], ["/saved", "Saved", Heart], ["/my-requests", "My requests", FileText], ["/contact", "Contact", MessageSquare], ["/about", "Design system", Palette]] as const).map(([href, label, I]) => {
                const on = href === "/" ? path === "/" : active(href);
                return (
                  <Link key={label} href={href} aria-current={on ? "page" : undefined} className={`flex min-h-[54px] items-center gap-4 rounded-xl px-3 text-[17px] font-medium ${on ? "bg-primary-50 text-primary-700" : "text-n-900 hover:bg-n-100"}`}>
                    <I size={18} strokeWidth={1.75} /> {label}
                  </Link>
                );
              })}
            </nav>
            <div className="grid gap-3 py-5">
              <Link href="/join" className="flex min-h-11 items-center justify-center rounded-full bg-primary-700 text-[15px] font-semibold text-white">Join as an agency</Link>
              <a href="tel:09678112233" className="flex min-h-11 items-center justify-center gap-2 text-[15px] font-semibold text-primary-700"><Phone size={16} /> Call 09678-112233</a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
