"use client";
import Link from "next/link";
import Image from "next/image";
import { useState } from "react";
import {
  Heart, MapPin, Star, BadgeCheck, Moon, ChevronRight, ChevronDown, Plus, Clock, Bus,
  Hotel, Coffee, Car, UserRound, Ship, Utensils, Plane, Eye, Tent, ArrowRight, Package,
} from "lucide-react";
import { agencyOf, destOf, dur, tk, type Agency, type Pkg } from "@/lib/data";
import { useStore } from "./Store";

const incIcon: Record<string, React.ElementType> = {
  Hotel, Resort: Hotel, Breakfast: Coffee, Transport: Car, "Tour guide": UserRound, "Ship ticket": Ship,
  "All meals": Utensils, "Boat stay": Ship, "Airport pickup": Plane, Sightseeing: Eye, "Camp stay": Tent,
};

export function Chip({ label }: { label: string }) {
  const I = incIcon[label] ?? BadgeCheck;
  return (
    <span className="inline-flex h-[26px] items-center gap-[5px] rounded-[7px] bg-primary-50 px-[9px] text-[12.5px] font-medium text-primary-900">
      <I size={14} /> {label}
    </span>
  );
}

export function Rating({ r, n, big = false, dark = false }: { r: number; n?: number | string; big?: boolean; dark?: boolean }) {
  return (
    <span className={`inline-flex items-center gap-1 ${big ? "text-[14px]" : "text-[13px]"}`}>
      <Star size={14} className="fill-star text-star" />
      <b className={`font-semibold ${dark ? "text-n-900" : "text-n-600"}`}>{r}</b>
      {n !== undefined && <span className="text-n-500">({n})</span>}
    </span>
  );
}

export function Verified() {
  return <BadgeCheck size={16} className="fill-primary-700 text-white" aria-label="Verified agency" />;
}

export function SaveBtn({ slug, className = "", labelled = false }: { slug: string; className?: string; labelled?: boolean }) {
  const { saved, toggleSave } = useStore();
  const on = saved.includes(slug);
  if (labelled)
    return (
      <button onClick={() => toggleSave(slug)} aria-pressed={on} className={`inline-flex min-h-9 items-center gap-[6px] rounded-full border px-[14px] text-[14px] font-semibold ${on ? "border-primary-700 bg-primary-50 text-primary-700" : "border-n-300 bg-white"} ${className}`}>
        <Heart size={14} className={on ? "fill-primary-700" : ""} /> {on ? "Saved" : "Save"}
      </button>
    );
  return (
    <button
      aria-label={on ? "Remove from saved" : "Save package"}
      onClick={(e) => { e.preventDefault(); toggleSave(slug); }}
      className={`grid size-9 place-items-center rounded-full bg-white shadow-[0_1px_1px_#0f1b2d0f] ${className}`}
    >
      <Heart size={16} className={on ? "fill-[#e11d48] text-[#e11d48]" : "text-n-900"} />
    </button>
  );
}

/** Vertical package card (home, saved, guide, agency profile) */
export function PackageCard({ p }: { p: Pkg }) {
  const a = agencyOf(p.agency);
  return (
    <article className="flex flex-col overflow-hidden rounded-2xl border border-n-200 bg-white p-2 transition hover:shadow-[0_12px_30px_-12px_#0f1b2d33]">
      <div className="relative h-[180px] overflow-hidden rounded-xl bg-n-100">
        <Link href={`/packages/${p.slug}`}>
          <Image src={p.img} alt={p.title} fill sizes="(max-width:768px) 100vw, 300px" className="object-cover" />
        </Link>
        <span className="absolute left-[10px] top-[10px] inline-flex h-[26px] items-center gap-1 rounded-full bg-white px-[9px] text-[12px] font-semibold shadow-sm">
          <Moon size={14} /> {dur(p.nights)}
        </span>
        <SaveBtn slug={p.slug} className="absolute right-[10px] top-[10px]" />
      </div>
      <div className="flex flex-1 flex-col gap-[6px] px-2 pb-2 pt-3">
        <div className="flex items-center justify-between">
          <span className="inline-flex items-center gap-1 text-[13px] text-n-600"><MapPin size={14} /> {destOf(p.dest).name}</span>
          <Rating r={p.rating} n={p.reviews} />
        </div>
        <h3 className="text-[16px] font-semibold leading-[21.6px] tracking-[-0.16px]">
          <Link href={`/packages/${p.slug}`}>{p.title}</Link>
        </h3>
        <Link href={`/agencies/${a.slug}`} className="inline-flex items-center gap-1 text-[13px] font-medium text-primary-700">
          {a.name} <Verified />
        </Link>
        <div className="flex flex-wrap gap-[6px] pt-1">{p.includes.slice(0, 3).map((i) => <Chip key={i} label={i} />)}</div>
        <div className="mt-auto flex items-end justify-between border-t border-n-200 pt-[14px]">
          <div>
            <div className="text-[12px] text-n-500">Starts from</div>
            <div className="text-[20px] font-bold tracking-[-0.4px]">
              {tk(p.price)} <span className="text-[12px] font-normal text-n-500">/person</span>
            </div>
          </div>
          <Link href={`/packages/${p.slug}`} className="flex min-h-9 items-center rounded-full bg-primary-50 px-[14px] text-[14px] font-semibold text-primary-700 hover:bg-primary-100">
            Details
          </Link>
        </div>
      </div>
    </article>
  );
}

/** Horizontal package row (package list) */
export function PackageRow({ p }: { p: Pkg }) {
  const a = agencyOf(p.agency);
  const { compare, toggleCompare } = useStore();
  const inCmp = compare.includes(p.slug);
  return (
    <article className="grid gap-x-5 gap-y-3 rounded-2xl border border-n-200 bg-white p-2 sm:grid-cols-[200px_1fr] md:grid-cols-[180px_1fr_160px] lg:grid-cols-[200px_1fr_170px]">
      <div className="relative min-h-[170px] overflow-hidden rounded-xl bg-n-100">
        <Link href={`/packages/${p.slug}`}><Image src={p.img} alt={p.title} fill sizes="(max-width:640px) 100vw, 200px" className="object-cover" /></Link>
        <span className="absolute left-[10px] top-[10px] inline-flex h-[26px] items-center gap-1 rounded-full bg-white px-[9px] text-[12px] font-semibold shadow-[0_1px_1px_#0f1b2d0f]"><Moon size={14} /> {dur(p.nights)}</span>
        <SaveBtn slug={p.slug} className="absolute right-[10px] top-[10px]" />
      </div>
      <div className="flex min-w-0 flex-col gap-2 px-2 pb-1 sm:px-0 sm:py-[10px]">
        <Link href={`/agencies/${a.slug}`} className="inline-flex items-center gap-1 self-start text-[13px] font-medium leading-[20.8px] text-primary-700">{a.name} <Verified /></Link>
        <h3 className="text-[18px] font-semibold leading-[25.2px] tracking-[-0.18px]"><Link href={`/packages/${p.slug}`}>{p.title}</Link></h3>
        <div className="flex flex-wrap gap-x-[14px] gap-y-1 text-[13px] leading-[20.8px] text-n-600">
          <span className="inline-flex items-center gap-[5px]"><MapPin size={14} />{destOf(p.dest).name}</span>
          <span className="inline-flex items-center gap-[5px]"><Clock size={14} />{p.nights + 1} days</span>
          <span className="inline-flex items-center gap-[5px]"><Bus size={14} />{p.transport}</span>
        </div>
        <div className="flex flex-wrap gap-[6px]">{p.includes.map((i) => <Chip key={i} label={i} />)}</div>
        <label className="mt-auto inline-flex min-h-9 cursor-pointer items-center gap-[10px] self-start text-[14px] leading-[22.4px]">
          <input type="checkbox" checked={inCmp} onChange={() => toggleCompare(p.slug)} className="cbx" />
          {inCmp ? "Added to compare" : "Compare"}
        </label>
      </div>
      <div className="flex items-center justify-between gap-[10px] border-t border-n-200 px-2 pb-1 pt-3 sm:col-span-2 md:col-span-1 md:flex-col md:items-end md:justify-start md:border-l md:border-t-0 md:py-3 md:pl-4 md:pr-3 lg:pl-5">
        <div className="flex items-center gap-2 md:contents">
          <Rating r={p.rating} n={p.reviews} dark />
          <div className="md:text-right">
            <div className="text-[12px] leading-[19.2px] text-n-500">Starts from</div>
            <div className="text-[24px] font-bold leading-[38.4px] tracking-[-0.48px]">{tk(p.price)}</div>
            <div className="text-[12px] leading-[19.2px] text-n-500">per person</div>
          </div>
        </div>
        <Link href={`/packages/${p.slug}`} className="flex min-h-11 items-center rounded-full bg-primary-50 px-5 text-[15px] font-semibold text-primary-700 hover:bg-primary-100">
          View details
        </Link>
      </div>
    </article>
  );
}

export function AgencyCard({ a }: { a: Agency }) {
  return (
    <article className="flex flex-col overflow-hidden rounded-2xl border border-n-200 bg-white p-2">
      <div className="relative h-[120px] overflow-hidden rounded-xl">
        <Image src={a.img} alt="" fill sizes="(max-width:768px) 100vw, 300px" className="object-cover" />
      </div>
      <div className="relative h-[26px]">
        <span className="absolute -top-[30px] left-3 size-14 overflow-hidden rounded-[14px] border-[3px] border-white bg-white shadow-[0_1px_2px_0_#0f1b2d0f]">
          <Image src={a.logo} alt="" fill sizes="56px" className="object-cover" />
        </span>
      </div>
      <div className="flex flex-1 flex-col gap-2 px-[10px] pb-2 pt-[10px]">
        <h3 className="flex items-center gap-[6px] text-[16px] font-semibold leading-[22.4px] tracking-[-0.16px]"><Link href={`/agencies/${a.slug}`}>{a.name}</Link> <Verified /></h3>
        <p className="text-[13px] leading-[18.85px] text-n-600">{a.tagline}</p>
        <div className="flex items-center gap-2 text-[13px] leading-[18.85px] text-n-600">
          <Rating r={a.rating} n={`${a.reviews} reviews`} /> <span>·</span>
          <span className="inline-flex items-center gap-1"><Package size={14} /> {a.packages} {a.packages === 1 ? "package" : "packages"}</span>
        </div>
        <div className="flex flex-wrap gap-[6px] pb-2">
          {a.destinations.map((d) => (
            <span key={d} className="inline-flex h-[26px] items-center rounded-[7px] bg-primary-50 px-[9px] text-[12.5px] font-medium text-primary-900">{d}</span>
          ))}
        </div>
        <Link href={`/agencies/${a.slug}`} className="mt-auto flex min-h-9 items-center justify-center gap-2 rounded-full bg-primary-50 px-[14px] text-[14px] font-semibold text-primary-700 hover:bg-primary-100">
          Profile &amp; all packages <ArrowRight size={16} />
        </Link>
      </div>
    </article>
  );
}

export function SectionHead({ title, sub, link }: { title: string; sub?: string; link?: [string, string] }) {
  return (
    <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
      <div className="max-w-[520px]">
        <h2 className="text-[24px] font-semibold leading-[1.2] tracking-[-0.6px] md:text-[30px]">{title}</h2>
        {sub && <p className="pt-2 text-[15px] leading-6 text-n-600">{sub}</p>}
      </div>
      {link && (
        <Link href={link[1]} className="inline-flex items-center gap-[6px] text-[14px] font-semibold text-primary-700">
          {link[0]} <ArrowRight size={16} />
        </Link>
      )}
    </div>
  );
}

export function Crumbs({ items }: { items: [string, string?][] }) {
  return (
    <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-[6px] text-[13px] leading-[20.8px] text-n-600">
      <Link href="/" className="hover:text-n-900">Home</Link>
      {items.map(([l, h]) => (
        <span key={l} className="inline-flex items-center gap-[6px]">
          <ChevronRight size={14} className="text-n-500" />
          {h ? <Link href={h} className="hover:text-n-900">{l}</Link> : <span className="font-medium text-n-900">{l}</span>}
        </span>
      ))}
    </nav>
  );
}

export function PageHead({ crumbs, title, sub, children }: { crumbs: [string, string?][]; title: string; sub?: string; children?: React.ReactNode }) {
  return (
    <section className="border-b border-n-200 bg-n-100">
      <div className="container-x flex flex-col gap-5 pb-9 pt-5 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <Crumbs items={crumbs} />
          <h1 className="pt-[14px] text-[32px] font-semibold leading-[1.12] tracking-[-0.88px] md:text-[44px]">{title}</h1>
          {sub && <p className="max-w-[620px] pt-2 text-[16px] leading-[25.6px] text-n-600">{sub}</p>}
        </div>
        {children}
      </div>
    </section>
  );
}

export function Faq({ items, first = true }: { items: { q: string; a: string }[]; first?: boolean }) {
  const [open, setOpen] = useState<number | null>(first ? 0 : null);
  return (
    <div className="flex flex-col gap-3">
      {items.map((f, i) => {
        const on = open === i;
        return (
          <div key={f.q} className={`rounded-2xl border ${on ? "border-primary-100 bg-primary-50" : "border-n-200 bg-white"}`}>
            <button onClick={() => setOpen(on ? null : i)} aria-expanded={on} className="flex w-full items-center justify-between gap-4 px-5 py-[18px] text-left text-[15px] font-semibold leading-6">
              {f.q}
              <span className={`grid size-7 shrink-0 place-items-center rounded-full transition ${on ? "rotate-45 bg-primary-700 text-white" : "bg-n-100"}`}>
                <Plus size={16} />
              </span>
            </button>
            {on && <p className="px-5 pb-[18px] text-[14.5px] leading-[23.2px] text-n-600">{f.a}</p>}
          </div>
        );
      })}
    </div>
  );
}

export function Collapse({ title, children, defaultOpen = true }: { title: React.ReactNode; children: React.ReactNode; defaultOpen?: boolean }) {
  const [o, setO] = useState(defaultOpen);
  return (
    <div className="border-b border-n-200 py-4 last:border-0">
      <button onClick={() => setO(!o)} className="flex w-full items-center justify-between text-[14px] font-semibold">
        {title} <ChevronDown size={16} className={`transition ${o ? "rotate-180" : ""}`} />
      </button>
      {o && <div className="pt-3">{children}</div>}
    </div>
  );
}

export function Btn({ href, children, variant = "primary", className = "", ...rest }: { href?: string; children: React.ReactNode; variant?: "primary" | "soft" | "outline"; className?: string } & React.ButtonHTMLAttributes<HTMLButtonElement>) {
  const cls = `inline-flex min-h-11 items-center justify-center gap-2 rounded-full px-5 text-[15px] font-semibold transition ${
    variant === "primary" ? "bg-primary-700 text-white hover:bg-primary-800" : variant === "soft" ? "bg-primary-50 text-primary-700 hover:bg-primary-100" : "border border-n-300 bg-white text-n-900 hover:bg-n-100"
  } ${className}`;
  return href ? <Link href={href} className={cls}>{children}</Link> : <button className={cls} {...rest}>{children}</button>;
}
