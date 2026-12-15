import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { MapPin, Clock, MessageSquare, Phone, Check, Mail, ShieldCheck, Flag, Star, Package, BadgeCheck } from "lucide-react";
import { agencies, destinations, packages } from "@/lib/data";
import AgencyPackages from "./AgencyPackages";

export function generateStaticParams() {
  return agencies.map((a) => ({ slug: a.slug }));
}

const bars: [number, number][] = [[5, 243], [4, 50], [3, 12], [2, 5], [1, 2]];
const quotes = [
  ["MH", "Mehedi Hasan", "Cox’s Bazar Standard Package", "They booked our ship tickets when everyone else said sold out. The coordinator was with us the whole time."],
  ["FR", "Farzana Rahman", "Cox’s Bazar Couple Weekend", "Clear about what was included before we paid anything. No surprise charges at the hotel. Booking again."],
];

function Stars({ size = 14 }: { size?: number }) {
  return <span className="flex gap-[2px]">{[1, 2, 3, 4, 5].map((i) => <Star key={i} size={size} className="fill-star text-star" />)}</span>;
}

export default async function Agency({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const a = agencies.find((x) => x.slug === slug);
  if (!a) notFound();
  const order = destinations.map((d) => d.slug);
  const pk = packages.filter((p) => p.agency === slug).sort((x, y) => order.indexOf(x.dest) - order.indexOf(y.dest));
  const sec = "border-b border-n-200 py-8";
  const h2 = "text-[22px] font-semibold leading-[28.6px] tracking-[-0.22px]";
  const total = bars.reduce((s, [, c]) => s + c, 0);

  return (
    <>
      <div className="container-x pt-4">
        <div className="relative h-[180px] overflow-hidden rounded-3xl md:h-[300px]">
          <Image src={a.img} alt="" fill priority sizes="(min-width:1280px) 1176px, 100vw" className="object-cover" />
        </div>
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div className="flex flex-col gap-3 md:flex-row md:gap-5">
            <div className="relative -mt-14 ml-4 size-[96px] shrink-0 overflow-hidden rounded-2xl border-4 border-white bg-white shadow-[0_8px_24px_-12px_#0f1b2d40] md:-mt-[56px] md:ml-6 md:size-[120px]">
              <Image src={a.logo} alt={`${a.name} logo`} fill sizes="120px" className="rounded-xl object-cover" />
            </div>
            <div className="relative md:pt-5">
              <h1 className="flex flex-wrap items-center gap-3 text-[28px] font-semibold leading-[1.15] tracking-[-0.72px] md:text-[36px]">
                {a.name}
                <span className="inline-flex h-6 items-center gap-1 rounded-full bg-primary-50 px-[10px] text-[12px] font-semibold tracking-normal text-primary-700"><BadgeCheck size={14} className="fill-primary-700 text-white" /> Verified agency</span>
              </h1>
              <p className="pt-2 text-[15px] leading-6 text-n-600">{a.tagline} — small groups, honest pricing.</p>
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1 pt-2 text-[13.5px] text-n-600">
                <span className="inline-flex items-center gap-1"><Star size={14} className="fill-star text-star" /><b className="font-semibold text-n-900">{a.rating}</b> ({a.reviews} reviews)</span>
                <span className="text-n-300">·</span>
                <span className="inline-flex items-center gap-1"><Package size={14} />{a.packages} packages</span>
                <span className="text-n-300">·</span>
                <span className="inline-flex items-center gap-1"><Clock size={14} />Since 2014</span>
                <span className="text-n-300">·</span>
                <span className="inline-flex items-center gap-1"><MapPin size={14} />Kolatoli, Cox&apos;s Bazar</span>
                <span className="text-[12px] text-n-500">Sample data</span>
              </div>
            </div>
          </div>
          <div className="flex shrink-0 gap-2 md:pr-6">
            <Link href="/contact" className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-primary-50 px-5 text-[15px] font-semibold text-primary-700 hover:bg-primary-100 md:flex-none">Send message <MessageSquare size={16} /></Link>
            <a href="tel:01711234567" className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-primary-700 px-5 text-[15px] font-semibold text-white hover:bg-primary-800">Call now <Phone size={16} /></a>
          </div>
        </div>
      </div>

      <div className="container-x grid gap-10 pb-12 pt-4 md:pb-[88px] lg:grid-cols-[1fr_360px]">
        <div className="min-w-0">
          <section className={`${sec} pt-6`}>
            <h2 className={h2}>About {a.name}</h2>
            <p className="pt-3 text-[16px] leading-[26.4px] text-n-600">We started with one microbus and a Cox’s Bazar weekend trip for university friends. Ten years later we run small-group tours to the sea, the hills of Bandarban and Saint Martin, with our own coordinators on every trip. We keep groups under 20 and tell you upfront what’s not included.</p>
            <div className="grid grid-cols-2 gap-3 pt-5 md:grid-cols-4">
              {[["3,100+", "travellers hosted"], [String(a.packages), "active packages"], ["12 yrs", "in business"], ["TOAB", "licensed member"]].map(([v, k]) => (
                <div key={k} className="rounded-xl bg-n-100 px-4 py-[18px]"><b className="block text-[22px] font-bold leading-7">{v}</b><span className="block pt-2 text-[12.5px] text-n-500">{k}</span></div>
              ))}
            </div>
          </section>

          <section className={sec}>
            <h2 className={h2}>Services</h2>
            <div className="flex flex-wrap gap-2 pt-4">
              {["Hotel booking", "Bus & air tickets", "Saint Martin ship tickets", "Local guide", "Group & student tours", "Corporate trips", "Travel insurance help"].map((s) => (
                <span key={s} className="inline-flex min-h-9 items-center gap-2 rounded-full border border-n-300 px-[14px] text-[14px]"><Check size={14} className="text-n-600" />{s}</span>
              ))}
            </div>
          </section>

          <section className={sec}>
            <div className="flex items-end justify-between gap-4"><h2 className={h2}>All packages by {a.name}</h2><span className="shrink-0 text-[13px] text-n-500">{pk.length} packages</span></div>
            <AgencyPackages list={pk.length ? pk : packages.slice(0, 3)} />
          </section>

          <section className="py-8">
            <div className="flex items-center justify-between"><h2 className={h2}>Traveller reviews</h2><span className="text-[12.5px] text-n-500">Sample data</span></div>
            <div className="mt-4 grid gap-6 rounded-2xl bg-n-100 p-6 sm:grid-cols-[180px_1fr]">
              <div>
                <b className="block text-[52px] font-bold leading-none tracking-[-1px]">{a.rating}</b>
                <div className="pt-4"><Stars /></div>
                <span className="block pt-4 text-[12.5px] text-n-500">{a.reviews} reviews</span>
              </div>
              <div className="grid content-center gap-3">
                {bars.map(([s, c]) => (
                  <div key={s} className="flex items-center gap-3 text-[13px] text-n-600">
                    <span className="w-6 shrink-0">{s} ★</span>
                    <span className="h-[6px] flex-1 rounded-full bg-n-200"><span className="block h-full rounded-full bg-star" style={{ width: `${(c / total) * 100}%` }} /></span>
                    <span className="w-8 shrink-0">{c}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="grid gap-5 pt-4 md:grid-cols-2">
              {quotes.map(([i, n, p, q]) => (
                <figure key={n} className="rounded-2xl border border-n-200 bg-white p-6">
                  <Stars />
                  <blockquote className="pt-5 text-[15px] leading-6">“{q}”</blockquote>
                  <figcaption className="flex items-center gap-3 pt-4">
                    <span className="grid size-10 place-items-center rounded-full bg-primary-50 text-[14px] font-semibold text-primary-700">{i}</span>
                    <span><b className="block text-[14px] font-semibold">{n}</b><span className="text-[12.5px] text-n-500">{p}</span></span>
                  </figcaption>
                </figure>
              ))}
            </div>
          </section>
        </div>

        <aside className="grid content-start gap-4 lg:sticky lg:top-24 lg:self-start lg:pt-6">
          <div className="rounded-2xl border border-n-200 bg-white p-[22px]">
            <h3 className="text-[18px] font-semibold leading-[25.2px]">Contact</h3>
            <ul className="pt-2">
              {([[Phone, "Phone", "01711-234567"], [Mail, "Email", `hello@${a.slug.replace(/-/g, "")}.com`], [MapPin, "Office", "House 12, Kolatoli Road, Cox's Bazar 4700"], [Clock, "Office hours", "Sat–Thu, 10 AM – 8 PM · Friday closed"]] as const).map(([I, k, v], idx) => (
                <li key={k} className={`flex gap-3 py-3 ${idx < 3 ? "border-b border-n-200" : ""}`}>
                  <span className="grid size-10 shrink-0 place-items-center rounded-[10px] bg-primary-50 text-primary-700"><I size={18} /></span>
                  <span className="min-w-0"><span className="block text-[12px] text-n-500">{k}</span><span className="block break-words text-[15px] leading-[23px]">{v}</span></span>
                </li>
              ))}
            </ul>
            <a href="tel:01711234567" className="mt-3 inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-full bg-primary-700 text-[15px] font-semibold text-white hover:bg-primary-800">Call now <Phone size={16} /></a>
          </div>
          <div className="rounded-2xl border border-n-200 bg-white p-[22px]">
            <h3 className="text-[18px] font-semibold leading-[25.2px]">Destinations served</h3>
            <div className="flex flex-wrap gap-2 pt-4">{a.destinations.map((d) => <span key={d} className="inline-flex min-h-9 items-center gap-[6px] rounded-full border border-n-300 px-[14px] text-[14px]"><MapPin size={14} className="text-n-600" />{d}</span>)}</div>
          </div>
          <p className="flex gap-2 rounded-xl bg-[#ecf7ef] px-4 py-3 text-[13px] leading-5 text-[#166534]"><ShieldCheck size={16} className="mt-[2px] shrink-0" /> Trade licence and TOAB membership checked by bhromonhat in March 2026.</p>
          <Link href="/report" className="flex min-h-9 items-center justify-center gap-2 text-[14px] font-semibold text-primary-700"><Flag size={14} /> Report this agency</Link>
        </aside>
      </div>
    </>
  );
}
