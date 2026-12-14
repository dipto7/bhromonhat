import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  MapPin, Share2, Images, Clock, Bus, Hotel, Users, Sun, Check, X, Star, CreditCard, CalendarX, Baby, Backpack, ChevronRight,
} from "lucide-react";
import { Crumbs, Faq, PackageCard, Rating, SaveBtn, Verified, Chip } from "@/components/ui";
import CompareToggle from "./CompareToggle";
import BookingForm from "./BookingForm";
import { agencyOf, destOf, dur, IMG, packageFaqs, packages } from "@/lib/data";

export function generateStaticParams() {
  return packages.map((p) => ({ slug: p.slug }));
}

const days = [
  { t: "Dhaka → Cox’s Bazar", d: "Night AC bus leaves Arambagh at 10:30 PM. Reach Cox’s Bazar by morning, check in after breakfast and rest. Sunset at Laboni beach in the evening.", c: ["Breakfast", "Hotel check-in"] },
  { t: "Marine Drive, Himchari & Inani", d: "Private jeep along the Marine Drive. Stop at Himchari waterfall and hill viewpoint, then coral stones at Inani beach.", c: ["Breakfast", "Jeep tour"] },
  { t: "Free day & Burmese market", d: "Morning at leisure — try parasailing or just the beach. Afternoon at the Burmese market for shopping.", c: ["Breakfast"] },
  { t: "Check-out & return", d: "Check out by 11 AM. Keep your bags at the hotel desk, enjoy the beach, then board the night bus to Dhaka.", c: ["Breakfast", "Return bus"] },
];

export default async function Details({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = packages.find((x) => x.slug === slug);
  if (!p) notFound();
  const a = agencyOf(p.agency);
  const d = destOf(p.dest);
  const gallery = [p.img, IMG.saint, IMG.sylhet, IMG.sundarbans, IMG.kuakata].filter((v, i, s) => s.indexOf(v) === i).slice(0, 5);
  const others = packages.filter((x) => x.dest === p.dest && x.slug !== p.slug && x.agency !== p.agency).slice(0, 3);
  const tabs = ["Overview", "Itinerary", "Included / Not included", "Stay", "Policies", "Reviews", "FAQ"];
  const card = "rounded-2xl border border-n-200 bg-white p-5 md:p-6";

  return (
    <>
      <div className="container-x pt-6">
        <Crumbs items={[["All packages", "/packages"], [d.name, `/destinations/${d.slug}`], [p.title]]} />
        <div className="mt-3 flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
          <div>
            <h1 className="text-[26px] font-semibold leading-tight tracking-[-0.6px] md:text-[34px]">{p.title} – {p.nights} Nights {p.nights + 1} Days</h1>
            <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-[13px] text-n-600">
              <Link href={`/agencies/${a.slug}`} className="inline-flex items-center gap-1 font-medium text-primary-700">{a.name} <Verified /></Link>
              <Rating r={p.rating} n={`${p.reviews} reviews`} />
              <span className="inline-flex items-center gap-1"><MapPin size={14} />Kolatoli, {d.name}</span>
              <span className="rounded-full bg-n-100 px-2 py-[2px] text-[11px]">Sample data</span>
            </div>
          </div>
          <div className="flex gap-2">
            <button className="inline-flex min-h-10 items-center gap-2 rounded-full border border-n-300 px-4 text-[14px] font-medium"><Share2 size={15} /> Share</button>
            <SaveBtn slug={p.slug} className="!size-10 border border-n-300 !shadow-none" />
          </div>
        </div>

        {/* Gallery */}
        <div className="mt-5 grid h-[260px] grid-cols-4 grid-rows-2 gap-2 overflow-hidden rounded-2xl md:h-[400px]">
          <div className="relative col-span-4 row-span-2 md:col-span-2"><Image src={gallery[0]} alt={p.title} fill priority sizes="(max-width:768px) 100vw, 600px" className="object-cover" /></div>
          {gallery.slice(1, 5).map((g, i) => (
            <div key={g} className="relative hidden md:block">
              <Image src={g} alt="" fill sizes="300px" className="object-cover" />
              {i === 3 && <span className="absolute bottom-3 right-3 inline-flex items-center gap-1 rounded-full bg-white px-3 py-1 text-[12px] font-semibold"><Images size={14} /> View all 5 photos</span>}
            </div>
          ))}
        </div>
      </div>

      <div className="container-x grid gap-8 py-8 lg:grid-cols-[1fr_360px]">
        <div className="min-w-0 space-y-6">
          <nav className="no-scrollbar sticky top-[72px] z-20 -mx-4 flex gap-1 overflow-x-auto border-b border-n-200 bg-white px-4 md:mx-0 md:px-0">
            {tabs.map((t, i) => (
              <a key={t} href={`#s${i}`} className={`shrink-0 border-b-2 px-3 py-3 text-[14px] font-medium ${i === 0 ? "border-primary-700 text-primary-700" : "border-transparent text-n-600 hover:text-n-900"}`}>{t}</a>
            ))}
          </nav>

          <section id="s0" className={card}>
            <h2 className="text-[22px] font-semibold">Overview</h2>
            <p className="mt-2 text-[15px] leading-[25px] text-n-600">A relaxed no-rush trip to {d.name}. The longest natural sea beach in the world — sunsets, Marine Drive and Himchari. Good for couples, friends and families — {a.name} handles the transport, stay and daily plan, so you just need to pack.</p>
            <div className="mt-5 grid grid-cols-2 gap-3 md:grid-cols-4">
              {[[Clock, "Duration", `${p.nights} nights · ${p.nights + 1} days`], [Bus, "Transport", p.transport], [Hotel, "Stay", "Hotel, 3-star"], [Users, "Group size", "2–20 travellers"]].map(([I, k, v]) => {
                const Ic = I as React.ElementType;
                return (
                  <div key={k as string} className="rounded-xl bg-n-100 p-3">
                    <Ic size={16} className="text-primary-700" />
                    <div className="mt-2 text-[12px] text-n-500">{k as string}</div>
                    <b className="text-[14px]">{v as string}</b>
                  </div>
                );
              })}
            </div>
            <div className="mt-4 flex flex-wrap gap-2 text-[12px]">
              <span className="inline-flex items-center gap-1 rounded-full bg-[#e0f2fe] px-3 py-1 font-semibold text-[#075985]"><Sun size={13} /> {d.best}</span>
              <span className="inline-flex items-center gap-1 rounded-full bg-n-100 px-3 py-1 text-n-600"><Clock size={13} /> {d.travel}</span>
            </div>
            <CompareToggle slug={p.slug} />
          </section>

          <section id="s1" className={card}>
            <h2 className="text-[22px] font-semibold">Day-by-day plan</h2>
            <ol className="mt-4 space-y-5">
              {days.slice(0, p.nights + 1).map((x, i) => (
                <li key={x.t} className="relative flex gap-4">
                  <span className="grid size-9 shrink-0 place-items-center rounded-full bg-primary-700 text-[12px] font-bold text-white">D{i + 1}</span>
                  <div>
                    <b className="text-[15px]"><span className="font-normal text-n-500">Day {i + 1} · </span>{x.t}</b>
                    <p className="mt-1 text-[14px] leading-[22px] text-n-600">{x.d}</p>
                    <div className="mt-2 flex flex-wrap gap-2">{x.c.map((c) => <span key={c} className="rounded-md bg-n-100 px-2 py-[2px] text-[12px] text-n-600">{c}</span>)}</div>
                  </div>
                </li>
              ))}
            </ol>
          </section>

          <section id="s2" className={card}>
            <h2 className="text-[22px] font-semibold">What’s included &amp; what’s not</h2>
            <div className="mt-4 grid gap-4 md:grid-cols-2">
              <div className="rounded-xl border border-[#bbf7d0] bg-ok-50 p-4">
                <b className="flex items-center gap-2 text-[15px]"><span className="grid size-5 place-items-center rounded-full bg-ok-600 text-white"><Check size={12} /></span> Included <span className="text-[12px] font-normal text-n-500">5 items</span></b>
                <ul className="mt-3 space-y-2 text-[14px]">{["Hotel stay, 3 nights (twin sharing)", "Daily breakfast", p.transport, "Local sightseeing transport", "Tour coordinator on call 24/7"].map((t) => <li key={t} className="flex gap-2"><Check size={16} className="shrink-0 text-ok-600" />{t}</li>)}</ul>
              </div>
              <div className="rounded-xl border border-[#fecaca] bg-bad-50 p-4">
                <b className="flex items-center gap-2 text-[15px]"><span className="grid size-5 place-items-center rounded-full bg-bad-600 text-white"><X size={12} /></span> Not included <span className="text-[12px] font-normal text-n-500">5 items</span></b>
                <ul className="mt-3 space-y-2 text-[14px]">{["Lunch and dinner", "Entry tickets & optional activities", "Personal shopping & tips", "Room upgrade", "Anything not listed as included"].map((t) => <li key={t} className="flex gap-2"><X size={16} className="shrink-0 text-bad-600" />{t}</li>)}</ul>
              </div>
            </div>
          </section>

          <section id="s3" className={card}>
            <h2 className="text-[22px] font-semibold">Where you’ll stay</h2>
            <div className="mt-4 flex flex-col gap-4 sm:flex-row">
              <div className="relative h-[160px] shrink-0 overflow-hidden rounded-xl sm:w-[200px]"><Image src={IMG.coxs} alt="Hotel Sea Crown" fill sizes="200px" className="object-cover" /></div>
              <div>
                <b className="flex items-center gap-2 text-[16px]">Hotel Sea Crown <span className="flex text-star">{[1, 2, 3].map((i) => <Star key={i} size={13} className="fill-star" />)}</span></b>
                <p className="flex items-center gap-1 text-[13px] text-n-600"><MapPin size={13} /> Kolatoli Road · 2 min walk to the beach</p>
                <p className="mt-2 text-[14px] text-n-600">Twin room, 2 per room. Check-in 12 PM, check-out 11 AM. A same-category hotel may be used in peak season — the agency will tell you before you pay.</p>
                <div className="mt-3 flex flex-wrap gap-2">{["Partial sea view", "AC", "Free Wi-Fi", "Breakfast", "Lift", "24h reception"].map((x) => <Chip key={x} label={x} />)}</div>
              </div>
            </div>
          </section>

          <section id="s4" className={card}>
            <h2 className="text-[22px] font-semibold">Policies</h2>
            <div className="mt-4 divide-y divide-n-200">
              {[[CreditCard, "Booking & payment", "The agency asks for 30% advance by bKash or bank transfer after confirming on the phone. The rest is paid on the first day of the trip."],
                [CalendarX, "Cancellation", "Free cancellation up to 7 days before travel. 50% of the advance is refunded within 3–6 days; no refund within 72 hours."],
                [Baby, "Children", "Under 5 travel free without a separate seat or bed. Ages 5–10 pay 70% of the adult price."],
                [Backpack, "What to bring", "National ID or birth certificate (required by hotels), sunscreen, light cotton clothes and sandals for the beach."]].map(([I, t, x]) => {
                const Ic = I as React.ElementType;
                return (
                  <div key={t as string} className="flex gap-4 py-4 first:pt-0 last:pb-0">
                    <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-n-100"><Ic size={18} /></span>
                    <div><b className="text-[15px]">{t as string}</b><p className="mt-1 text-[14px] text-n-600">{x as string}</p></div>
                  </div>
                );
              })}
            </div>
          </section>

          <section id="s5" className={card}>
            <div className="flex items-center justify-between"><h2 className="text-[22px] font-semibold">Reviews</h2><span className="text-[12px] text-n-500">Sample data</span></div>
            <div className="mt-4 grid gap-6 sm:grid-cols-[160px_1fr]">
              <div><b className="text-[48px] font-semibold leading-none">{p.rating}</b><div className="mt-1 flex">{[1, 2, 3, 4, 5].map((i) => <Star key={i} size={14} className="fill-star text-star" />)}</div><span className="text-[12px] text-n-500">{p.reviews} reviews</span></div>
              <div className="space-y-2">
                {[[5, 92], [4, 26], [3, 6], [2, 3], [1, 1]].map(([s, c]) => (
                  <div key={s} className="flex items-center gap-3 text-[12px]"><span className="w-7">{s} ★</span><span className="h-2 flex-1 overflow-hidden rounded-full bg-n-200"><span className="block h-full rounded-full bg-star" style={{ width: `${(c / 128) * 100}%` }} /></span><span className="w-6 text-right text-n-500">{c}</span></div>
                ))}
              </div>
            </div>
            <div className="mt-6 divide-y divide-n-200">
              {[["TA", "Tanvir Ahmed", "Travelled November 2026 · Verified booking", "Everything on the included list was actually there. The jeep day was the highlight — the driver waited for us at every stop and the hotel was exactly as shown in the photos.", 5],
                ["SA", "Sharmin Akter", "Travelled October 2026 · Verified booking", "Good value for the price. The bus was on time both ways. I wish lunch was included — eating out near Kolatoli adds up quickly for a family of four.", 4]].map(([i, n, m, q, s]) => (
                <div key={n as string} className="py-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3"><span className="grid size-10 place-items-center rounded-full bg-primary-50 text-[13px] font-bold text-primary-700">{i}</span><div><b className="text-[14px]">{n}</b><div className="text-[12px] text-n-500">{m}</div></div></div>
                    <span className="flex">{Array.from({ length: s as number }).map((_, k) => <Star key={k} size={13} className="fill-star text-star" />)}</span>
                  </div>
                  <p className="mt-2 text-[14px] leading-[22px] text-n-600">{q}</p>
                </div>
              ))}
            </div>
            <button className="mt-2 min-h-10 rounded-full border border-n-300 px-4 text-[14px] font-semibold">Show more reviews</button>
          </section>

          <section id="s6" className={card}>
            <h2 className="mb-4 text-[22px] font-semibold">Questions about this package</h2>
            <Faq items={packageFaqs} />
          </section>
        </div>

        <aside className="space-y-4 lg:sticky lg:top-24 lg:self-start">
          <BookingForm title={p.title} price={p.price} nights={p.nights} transport={p.transport} agency={a.name} />
          <div className="rounded-2xl border border-n-200 p-4">
            <div className="flex items-center gap-3">
              <div className="relative size-12 overflow-hidden rounded-xl"><Image src={a.img} alt="" fill sizes="48px" className="object-cover" /></div>
              <div><b className="flex items-center gap-1 text-[15px]">{a.name} <Verified /></b><span className="text-[12px] text-n-500"><Rating r={a.rating} n={`${a.reviews}`} /> · {a.packages} packages</span></div>
            </div>
            <span className="mt-3 inline-block rounded-full bg-ok-50 px-3 py-1 text-[12px] font-medium text-ok-600">● Usually replies within 1 hour</span>
            <Link href={`/agencies/${a.slug}`} className="mt-3 flex items-center justify-between border-t border-n-200 pt-3 text-[14px] font-medium text-primary-700">View agency profile <ChevronRight size={16} /></Link>
            <Link href={`/agencies/${a.slug}`} className="flex items-center justify-between pt-2 text-[14px] font-medium text-primary-700">All packages by this agency <ChevronRight size={16} /></Link>
          </div>
        </aside>
      </div>

      {others.length > 0 && (
        <section className="bg-n-100 py-14">
          <div className="container-x">
            <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
              <div><h2 className="text-[24px] font-semibold md:text-[28px]">Packages from other agencies in {d.name}</h2><p className="text-[15px] text-n-600">Same destination, different agencies — compare before you send a request.</p></div>
              <Link href={`/destinations/${d.slug}`} className="text-[14px] font-semibold text-primary-700">All {d.name} packages →</Link>
            </div>
            <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">{others.map((o) => <PackageCard key={o.slug} p={o} />)}</div>
          </div>
        </section>
      )}
      <p className="sr-only">{dur(p.nights)}</p>
    </>
  );
}
