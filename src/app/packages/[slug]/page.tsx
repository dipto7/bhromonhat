import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  MapPin, Share2, Images, Clock, Bus, BedDouble, Users, Sun, Star, CreditCard, CalendarX, Backpack, ArrowRight, CircleCheck, CircleX, Map as MapIcon,
} from "lucide-react";
import { Btn, Crumbs, Faq, PackageCard, Rating, SaveBtn, SectionHead, Verified } from "@/components/ui";
import CompareToggle from "./CompareToggle";
import BookingForm from "./BookingForm";
import { agencyOf, destOf, IMG, packageFaqs, packages, tk } from "@/lib/data";

export function generateStaticParams() {
  return packages.map((p) => ({ slug: p.slug }));
}

const days = [
  { t: "Dhaka → Cox’s Bazar", d: "Night AC bus leaves Arambagh at 10:30 PM. Reach Cox’s Bazar by morning, check in after breakfast and rest. Sunset at Laboni beach in the evening.", c: ["Breakfast", "Hotel check-in"] },
  { t: "Marine Drive, Himchari & Inani", d: "Private jeep along the Marine Drive. Stop at Himchari waterfall and hill viewpoint, then the coral stones at Inani beach. Back by 5 PM.", c: ["Breakfast", "Jeep tour"] },
  { t: "Free day & Burmese market", d: "Morning at leisure — try parasailing or just the beach. Afternoon visit to the Burmese market and Ramu Buddhist temple (optional, own cost).", c: ["Breakfast"] },
  { t: "Check-out & return", d: "Check out by 11 AM. Keep your bags at the hotel desk, enjoy the beach, and board the evening bus back to Dhaka.", c: ["Breakfast", "Return bus"] },
];

export default async function Details({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = packages.find((x) => x.slug === slug);
  if (!p) notFound();
  const a = agencyOf(p.agency);
  const d = destOf(p.dest);
  const gallery = [p.img, IMG.saint, IMG.sylhet, IMG.sundarbans, IMG.bandarban, IMG.kuakata, IMG.coxs].filter((v, i, s) => s.indexOf(v) === i).slice(0, 5);
  const others = packages.filter((x) => x.dest === p.dest && x.slug !== p.slug && x.agency !== p.agency).slice(0, 3);
  const tabs = ["Overview", "Itinerary", "Included / Not included", "Stay", "Policies", "Reviews", "FAQ"];
  const sec = "scroll-mt-32 border-b border-n-200 py-8";
  const h2 = "text-[22px] font-semibold leading-[26.4px] tracking-[-0.44px]";
  const tag = "inline-flex h-[26px] items-center rounded-[7px] bg-primary-50 px-[9px] text-[12.5px] font-medium text-primary-900";

  return (
    <>
      <div className="container-x pt-5">
        <Crumbs items={[["All packages", "/packages"], [d.name, `/destinations/${d.slug}`], [p.title]]} />
        <div className="flex flex-col gap-3 pt-[14px] md:flex-row md:items-end md:justify-between">
          <div>
            <h1 className="text-[26px] font-semibold leading-[1.28] tracking-[-0.64px] md:text-[32px]">{p.title} – {p.nights} Nights {p.nights + 1} Days</h1>
            <div className="flex flex-wrap items-center gap-x-[10px] gap-y-1 pt-[6px] text-[13px] leading-[20.8px] text-n-600">
              <Link href={`/agencies/${a.slug}`} className="inline-flex items-center gap-[6px] font-medium text-primary-700">
                <span className="relative size-5 overflow-hidden rounded-[6px]"><Image src={a.logo} alt="" fill sizes="20px" className="object-cover" /></span>{a.name} <Verified />
              </Link>
              <span className="text-n-300">·</span>
              <Rating r={p.rating} n={`${p.reviews} reviews`} dark />
              <span className="text-n-300">·</span>
              <span className="inline-flex items-center gap-1"><MapPin size={14} />Kolatoli, {d.name}</span>
              <span className="text-[12px] text-n-500">Sample data</span>
            </div>
          </div>
          <div className="flex gap-2">
            <button className="inline-flex min-h-9 items-center gap-[6px] rounded-full border border-n-300 bg-white px-[14px] text-[14px] font-semibold"><Share2 size={14} /> Share</button>
            <SaveBtn slug={p.slug} labelled />
          </div>
        </div>

        {/* Gallery */}
        <div className="grid grid-cols-2 gap-[10px] pt-[18px] md:h-[428px] md:grid-cols-4 md:grid-rows-2">
          {gallery.map((g, i) => (
            <div key={g} className={`relative overflow-hidden rounded-xl ${i === 0 ? "col-span-2 row-span-2 h-[240px] md:h-auto" : i < 3 ? "h-[96px] md:h-auto" : "hidden md:block"}`}>
              <Image src={g} alt={i === 0 ? p.title : ""} fill priority={i === 0} sizes={i === 0 ? "(max-width:768px) 100vw, 580px" : "290px"} className="object-cover" />
              {i === 4 && <span className="absolute bottom-[14px] right-[14px] inline-flex h-9 items-center gap-[6px] rounded-full bg-white px-[14px] text-[13px] font-semibold"><Images size={14} /> View all 5 photos</span>}
            </div>
          ))}
        </div>
      </div>

      <div className="container-x grid gap-10 pb-12 pt-7 md:pb-20 lg:grid-cols-[1fr_360px]">
        <div className="min-w-0">
          <nav className="no-scrollbar sticky top-[72px] z-20 -mx-4 flex overflow-x-auto border-b border-n-200 bg-white px-4 md:mx-0 md:px-0">
            {tabs.map((t, i) => (
              <a key={t} href={`#s${i}`} className={`shrink-0 border-b-2 px-4 py-[14px] text-[14px] font-medium ${i === 0 ? "border-primary-700 text-primary-700" : "border-transparent text-n-600 hover:text-n-900"}`}>{t}</a>
            ))}
          </nav>

          <section id="s0" className={sec}>
            <h2 className={h2}>Overview</h2>
            <p className="pt-3 text-[15.5px] leading-[26.35px] text-n-600">A relaxed no-rush trip to {d.name}. The longest natural sea beach in the world — sunsets, Marine Drive and Himchari. Good for couples, friends and families — {a.name} handles the transport, stay and daily plan, so all you need to do is pack.</p>
            <div className="grid grid-cols-2 gap-3 pt-4 md:grid-cols-4">
              {[[Clock, "Duration", `${p.nights} nights · ${p.nights + 1} days`], [Bus, "Transport", p.transport], [BedDouble, "Stay", "Hotel, 3-star"], [Users, "Group size", "2–20 travellers"]].map(([I, k, v]) => {
                const Ic = I as React.ElementType;
                return (
                  <div key={k as string} className="rounded-xl bg-n-100 p-[14px]">
                    <Ic size={18} strokeWidth={1.6} className="text-primary-700" />
                    <div className="pt-[18px] text-[12.5px] leading-5 text-n-500">{k as string}</div>
                    <b className="block text-[14.5px] font-semibold leading-[21px]">{v as string}</b>
                  </div>
                );
              })}
            </div>
            <div className="flex flex-wrap gap-2 pt-3 text-[12px] font-semibold">
              <span className="inline-flex h-[26px] items-center gap-1 rounded-full bg-[#e0f2fe] px-[10px] text-[#075985]"><Sun size={13} /> Best time: {d.best.replace("Best ", "")}</span>
              <span className="inline-flex h-[26px] items-center gap-1 rounded-full bg-n-100 px-[10px] text-n-600"><MapIcon size={13} /> {d.travel}</span>
            </div>
            <CompareToggle slug={p.slug} />
          </section>

          <section id="s1" className={sec}>
            <h2 className={h2}>Day-by-day plan</h2>
            <ol className="pt-4">
              {days.slice(0, p.nights + 1).map((x, i, arr) => (
                <li key={x.t} className="relative flex gap-4 pb-6 last:pb-0">
                  {i < arr.length - 1 && <span className="absolute bottom-0 left-[19px] top-10 w-[2px] bg-n-200" />}
                  <span className={`relative grid size-10 shrink-0 place-items-center rounded-full text-[13px] font-semibold ${i === 0 ? "bg-primary-700 text-white" : "bg-primary-50 text-primary-700"}`}>D{i + 1}</span>
                  <div className="pt-[2px]">
                    <h3 className="text-[16px] font-semibold leading-6"><span className="pr-1 text-[12.5px] font-medium text-primary-700">Day {i + 1}</span> {x.t}</h3>
                    <p className="pt-1 text-[14.5px] leading-[23.2px] text-n-600">{x.d}</p>
                    <div className="flex flex-wrap gap-[6px] pt-[10px]">{x.c.map((c) => <span key={c} className={tag}>{c}</span>)}</div>
                  </div>
                </li>
              ))}
            </ol>
          </section>

          <section id="s2" className={sec}>
            <h2 className={h2}>What’s included &amp; what’s not</h2>
            <div className="grid gap-4 pt-4 md:grid-cols-2">
              <div className="rounded-2xl border border-[#bfe5cb] bg-[#ecf7ef] p-5">
                <b className="flex items-center gap-2 text-[16px] font-semibold text-[#166534]"><CircleCheck size={18} /> Included <span className="text-[12px] font-medium text-n-500">5 items</span></b>
                <ul className="grid gap-[10px] pt-3 text-[14.5px] leading-[21px]">{["Hotel stay, 3 nights (twin sharing)", "Daily breakfast", p.transport, "Local sightseeing transport", "Tour coordinator on call 24/7"].map((t) => <li key={t} className="flex items-center gap-[10px]"><CircleCheck size={16} className="shrink-0 text-[#166534]" />{t}</li>)}</ul>
              </div>
              <div className="rounded-2xl border border-[#f6c9c9] bg-[#fdecec] p-5">
                <b className="flex items-center gap-2 text-[16px] font-semibold text-[#b91c1c]"><CircleX size={18} /> Not included <span className="text-[12px] font-medium text-n-500">5 items</span></b>
                <ul className="grid gap-[10px] pt-3 text-[14.5px] leading-[21px]">{["Lunch and dinner", "Entry tickets & optional activities", "Personal shopping & tips", "Room upgrade", "Anything not listed as included"].map((t) => <li key={t} className="flex items-center gap-[10px]"><CircleX size={16} className="shrink-0 text-[#b91c1c]" />{t}</li>)}</ul>
              </div>
            </div>
          </section>

          <section id="s3" className={sec}>
            <h2 className={h2}>Where you’ll stay</h2>
            <div className="mt-4 flex flex-col gap-6 rounded-2xl border border-n-200 bg-white p-3 sm:flex-row">
              <div className="relative h-[150px] shrink-0 overflow-hidden rounded-xl sm:w-[200px]"><Image src={IMG.coxs} alt="Hotel Sea Crown" fill sizes="200px" className="object-cover" /></div>
              <div className="py-1 pr-2">
                <h3 className="flex items-center gap-2 text-[18px] font-semibold leading-[25.2px] tracking-[-0.18px]">Hotel Sea Crown <span className="flex gap-[2px]">{[1, 2, 3, 4, 5].map((i) => <Star key={i} size={13} className={i <= 3 ? "fill-star text-star" : "fill-n-300 text-n-300"} />)}</span></h3>
                <p className="flex items-center gap-1 pt-1 text-[13px] leading-[20.8px] text-n-600"><MapPin size={14} /> Kolatoli Road · 2 min walk to the beach</p>
                <p className="pt-2 text-[13.5px] leading-[21.6px] text-n-600">Twin room, 2 per room. Check-in 12 PM, check-out 11 AM. A same-category stay may be arranged in peak season — the agency will confirm.</p>
                <div className="flex flex-wrap gap-[6px] pt-3">{["Partial sea view", "AC", "Free Wi-Fi", "Breakfast", "Lift", "24h reception"].map((x) => <span key={x} className={tag}>{x}</span>)}</div>
              </div>
            </div>
          </section>

          <section id="s4" className={sec}>
            <h2 className={h2}>Policies</h2>
            <div className="mt-4 divide-y divide-n-200 rounded-2xl border border-n-200 bg-white">
              {[[CreditCard, "Booking & payment", "The agency asks for 30% advance by bKash or bank transfer after confirming. The rest is paid before departure."],
                [CalendarX, "Cancellation", "Free cancellation up to 7 days before travel. 50% of the advance is refunded within 3–6 days; no refund within 72 hours."],
                [Users, "Children", "Under 5 travel free without a separate seat or bed. Ages 5–10 pay 70% of the adult price."],
                [Backpack, "What to bring", "National ID or birth certificate (required by hotels), sunscreen, light cotton clothes, and cash for local shopping."]].map(([I, t, x]) => {
                const Ic = I as React.ElementType;
                return (
                  <div key={t as string} className="flex gap-[14px] p-5">
                    <span className="grid size-10 shrink-0 place-items-center rounded-[10px] bg-n-100 text-n-600"><Ic size={18} strokeWidth={1.6} /></span>
                    <div><h3 className="text-[15px] font-semibold leading-6">{t as string}</h3><p className="text-[14px] leading-[22.4px] text-n-600">{x as string}</p></div>
                  </div>
                );
              })}
            </div>
          </section>

          <section id="s5" className={sec}>
            <div className="flex items-center justify-between"><h2 className={h2}>Reviews</h2><span className="text-[12px] text-n-500">Sample data</span></div>
            <div className="mt-4 grid gap-6 rounded-2xl bg-n-100 p-6 sm:grid-cols-[180px_1fr]">
              <div>
                <b className="block text-[52px] font-bold leading-[1.1] tracking-[-1.5px]">{p.rating}</b>
                <div className="flex gap-[2px] pt-2">{[1, 2, 3, 4, 5].map((i) => <Star key={i} size={16} className="fill-star text-star" />)}</div>
                <span className="block pt-3 text-[12px] text-n-500">{p.reviews} reviews</span>
              </div>
              <div className="grid content-center gap-2">
                {[[5, 92], [4, 26], [3, 6], [2, 3], [1, 1]].map(([st, c]) => (
                  <div key={st} className="flex items-center gap-3 text-[12px] text-n-600"><span className="w-7">{st} ★</span><span className="h-[6px] flex-1 overflow-hidden rounded-full bg-n-200"><span className="block h-full rounded-full bg-star" style={{ width: `${(c / 128) * 100}%` }} /></span><span className="w-6 text-right">{c}</span></div>
                ))}
              </div>
            </div>
            <div className="divide-y divide-n-200">
              {[["TA", "Tanvir Ahmed", "Travelled November 2026 · Verified booking", "Everything on the included list was actually there. The jeep driver waited for us at Inani even when we were late. Hotel was clean, though the “sea view” is only from the corner.", 5],
                ["SA", "Sharmin Akter", "Travelled October 2026 · Verified booking", "Good value for the price. The bus was on time both ways. I wish lunch was included — eating out near Kolatoli adds up quickly for a family of four.", 4]].map(([i, n, m, q, st]) => (
                <div key={n as string} className="py-5">
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-center gap-3"><span className="grid size-10 place-items-center rounded-full bg-primary-50 text-[14px] font-semibold text-primary-700">{i}</span><div><b className="block text-[14px] font-semibold leading-[22.4px]">{n}</b><span className="text-[12px] text-n-500">{m}</span></div></div>
                    <span className="flex gap-[2px]">{[1, 2, 3, 4, 5].map((k) => <Star key={k} size={14} className={k <= (st as number) ? "fill-star text-star" : "fill-n-300 text-n-300"} />)}</span>
                  </div>
                  <p className="pt-3 text-[14.5px] leading-[23.2px]">{q}</p>
                </div>
              ))}
            </div>
            <div className="border-t border-n-200 pt-5"><Btn variant="soft">Show more reviews</Btn></div>
          </section>

          <section id="s6" className="scroll-mt-32 py-8">
            <h2 className={`${h2} pb-4`}>Questions about this package</h2>
            <Faq items={packageFaqs} />
          </section>
        </div>

        <aside id="book" className="grid scroll-mt-24 content-start gap-4 lg:sticky lg:top-24 lg:self-start">
          <BookingForm title={p.title} price={p.price} nights={p.nights} transport={p.transport} agency={a.name} img={p.img} />
          <div className="rounded-2xl border border-n-200 bg-white p-[22px]">
            <div className="flex items-center gap-3">
              <div className="relative size-12 shrink-0 overflow-hidden rounded-xl"><Image src={a.logo} alt="" fill sizes="48px" className="object-cover" /></div>
              <div>
                <b className="flex items-center gap-[6px] text-[15px] font-semibold">{a.name} <Verified /></b>
                <span className="inline-flex items-center gap-1 text-[12.5px] text-n-500"><Rating r={a.rating} n={a.reviews} dark /> · {a.packages} packages</span>
              </div>
            </div>
            <span className="mt-3 inline-flex h-[26px] items-center gap-1 rounded-full bg-[#ecf7ef] px-[10px] text-[12px] font-semibold text-[#166534]"><Clock size={13} /> Usually replies within 1 hour</span>
            <Link href={`/agencies/${a.slug}`} className="mt-4 flex items-center justify-between border-t border-n-200 pt-4 text-[14px] font-semibold text-primary-700">View agency profile <ArrowRight size={16} /></Link>
            <Link href={`/agencies/${a.slug}`} className="flex items-center justify-between pt-3 text-[14px] font-semibold text-primary-700">All packages by this agency <ArrowRight size={16} /></Link>
          </div>
        </aside>
      </div>

      {others.length > 0 && (
        <section className="bg-n-100 py-12 md:py-[88px]">
          <div className="container-x">
            <SectionHead title={`Packages from other agencies in ${d.name}`} sub="Same destination, different agencies — compare before you send a request." link={[`All ${d.name} packages`, `/destinations/${d.slug}`]} />
            <div className="rail mt-7 md:grid-cols-2 lg:grid-cols-3">{others.map((o) => <PackageCard key={o.slug} p={o} />)}</div>
          </div>
        </section>
      )}
      <div className="fixed inset-x-0 bottom-0 z-40 flex items-center justify-between gap-3 border-t border-n-200 bg-white px-4 py-3 shadow-[0_-8px_24px_-16px_#0f1b2d40] lg:hidden">
        <div><span className="block text-[12px] text-n-500">From</span><b className="text-[18px] font-bold">{tk(p.price)}</b> <span className="text-[12px] text-n-500">/person</span></div>
        <a href="#book" className="inline-flex min-h-11 items-center rounded-full bg-primary-700 px-5 text-[15px] font-semibold text-white">Request to book</a>
      </div>
      <div className="h-[72px] lg:hidden" />
    </>
  );
}
