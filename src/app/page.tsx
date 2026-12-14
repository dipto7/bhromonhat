import Link from "next/link";
import Image from "next/image";
import {
  Building2, ListChecks, PhoneCall, Users, Heart, PartyPopper, GraduationCap, Mountain, Sun, ChevronRight, Info, Search, Scale, Handshake, ArrowRight, Star,
} from "lucide-react";
import HeroSearch from "@/components/HeroSearch";
import { AgencyCard, Btn, Faq, PackageCard, SectionHead } from "@/components/ui";
import { agencies, destinations, faqs, packages, tk } from "@/lib/data";

const groups = [
  { t: "Family", d: "Comfortable stays, easy days", n: 9, f: 8900, I: Users },
  { t: "Couple", d: "Resorts and quiet beaches", n: 8, f: 7600, I: Heart },
  { t: "Friends", d: "Fun plans, shared rooms", n: 12, f: 7600, I: PartyPopper },
  { t: "Students", d: "Lowest prices for groups", n: 6, f: 6900, I: GraduationCap },
  { t: "Adventure", d: "Treks, boats and forests", n: 7, f: 7800, I: Mountain },
];

const reviews = [
  { q: "Everything on the included list was actually there. The jeep driver waited for us and the hotel was exactly as shown.", n: "Tanvir Ahmed", i: "TA", p: "Cox’s Bazar Standard Package · Nilachal Tours" },
  { q: "Good value for the price. The bus was on time both ways and the agency called the day before to confirm.", n: "Sharmin Akter", i: "SA", p: "Saint Martin Island Escape · Sea Pearl Travels" },
  { q: "I compared four packages side by side and picked the one with the guide included. Saved me a whole evening of calls.", n: "Nusrat Jahan", i: "NJ", p: "Sylhet Tea Garden & Ratargul Tour · Shapla Holidays" },
];

const seasonal = ["Best Nov – Mar", "Best Nov – Feb", "Best Jun – Oct (rivers), all year", "Best Oct – Mar", "Best Sep – Feb", "Best Oct – Mar"];

export default function Home() {
  return (
    <>
      {/* Hero */}
      <section className="mx-auto max-w-[1440px] px-4 pt-4 md:px-8">
        <div className="relative min-h-[480px] overflow-hidden rounded-3xl">
          <Image src="/img/hero.jpg" alt="Sunset over Cox's Bazar beach" fill priority sizes="100vw" className="object-cover" />
          <div className="absolute inset-0" style={{ backgroundImage: "linear-gradient(90deg, rgba(8,20,45,.78) 0%, rgba(8,20,45,.45) 45%, rgba(8,20,45,0) 75%), linear-gradient(0deg, rgba(8,20,45,.35) 0%, rgba(8,20,45,0) 40%)" }} />
          <div className="container-x relative pb-[120px] pt-10 md:pt-12">
            <span className="inline-flex items-center gap-2 rounded-full bg-white/15 py-[5px] pl-[5px] pr-3 text-[13px] text-white backdrop-blur-md">
              <b className="rounded-full bg-primary-700 px-[9px] py-[3px] text-[12px]">New</b> 7 agencies · 6 destinations · 23 packages
            </span>
            <h1 className="mt-6 max-w-[640px] text-[36px] font-semibold leading-[1.06] tracking-[-1.2px] text-white md:text-[60px] md:tracking-[-1.8px]">
              Every tour package in Bangladesh, compared in one place.
            </h1>
            <p className="mt-[18px] max-w-[520px] text-[16px] leading-[1.6] text-white/90 md:text-[18px]">
              Browse trips from verified agencies, see exactly what’s included, and send your booking request straight to the agency.
            </p>
          </div>
        </div>
        <div className="relative z-10 mx-auto -mt-[90px] max-w-[1176px] px-2 md:-mt-14 md:px-0">
          <HeroSearch />
        </div>
        <div className="container-x no-scrollbar mt-[22px] flex items-center gap-2 overflow-x-auto">
          <span className="shrink-0 text-[13px] text-n-600">Popular right now:</span>
          {destinations.map((d) => (
            <Link key={d.slug} href={`/destinations/${d.slug}`} className="flex min-h-8 shrink-0 items-center rounded-full border border-n-300 bg-white px-[14px] text-[13px] font-medium hover:border-primary-700">
              {d.name}
            </Link>
          ))}
        </div>
      </section>

      {/* Value props */}
      <section className="container-x grid gap-6 pt-12 md:grid-cols-3 md:gap-0">
        {[
          { I: Building2, t: "All agencies, one place", d: "Compare 7 verified agencies side by side instead of scrolling through dozens of Facebook pages." },
          { I: ListChecks, t: "Included & excluded, spelled out", d: "Every package lists what’s covered and what isn’t — no surprises at the hotel desk." },
          { I: PhoneCall, t: "Talk to the agency directly", d: "Your request goes straight to the agency. Price and payment are settled with them, not us." },
        ].map(({ I, t, d }, i) => (
          <div key={t} className={`flex gap-4 md:px-7 md:py-2 ${i ? "md:border-l md:border-n-200" : ""}`}>
            <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-primary-50 text-primary-700"><I size={20} /></span>
            <div>
              <h4 className="text-[15px] font-semibold">{t}</h4>
              <p className="pt-1 text-[13.5px] leading-[21.6px] text-n-600">{d}</p>
            </div>
          </div>
        ))}
      </section>

      {/* Who's travelling */}
      <section className="container-x pt-16 md:pt-[88px]">
        <SectionHead title="Who’s travelling?" sub="Pick your group and we’ll show packages that suit it — from student budget trips to quiet couple resorts." />
        <div className="no-scrollbar -mx-4 mt-7 flex gap-4 overflow-x-auto px-4 md:mx-0 md:grid md:grid-cols-3 md:gap-5 md:px-0 lg:grid-cols-5">
          {groups.map(({ t, d, n, f, I }) => (
            <Link key={t} href="/packages" className="flex min-w-[200px] flex-col gap-[6px] rounded-2xl border border-n-200 bg-white p-5 transition hover:border-primary-700">
              <span className="mb-2 grid size-[52px] place-items-center rounded-[14px] bg-primary-50 text-primary-700"><I size={24} /></span>
              <b className="text-[17px]">{t}</b>
              <span className="text-[13px] text-n-600">{d}</span>
              <span className="text-[12px] text-n-500">{n} packages · from {tk(f)}</span>
            </Link>
          ))}
        </div>
      </section>

      {/* Popular destinations */}
      <section className="container-x py-16 md:py-[88px]">
        <SectionHead title="Popular destinations" sub="From the longest sea beach to the mangrove forest — pick a place and see every agency that goes there." link={["All destinations", "/destinations"]} />
        <div className="mt-7 grid grid-cols-2 gap-4 sm:grid-cols-3 md:gap-5 lg:grid-cols-6">
          {destinations.map((d) => (
            <Link key={d.slug} href={`/destinations/${d.slug}`} className="group relative h-[224px] overflow-hidden rounded-2xl">
              <Image src={d.img} alt={d.name} fill sizes="(max-width:768px) 50vw, 200px" className="object-cover transition duration-500 group-hover:scale-105" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#08142dcc] to-transparent to-55%" />
              <div className="absolute bottom-4 left-4 text-white">
                <b className="block text-[17px] font-semibold">{d.name}</b>
                <span className="text-[13px] opacity-85">{d.packages} packages</span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Where to go in December */}
      <section className="container-x pb-16 md:pb-[88px]">
        <div className="grid items-center gap-8 rounded-3xl bg-primary-50 p-6 md:p-11 lg:grid-cols-[380px_1fr]">
          <div>
            <span className="inline-flex h-6 items-center gap-1 rounded-full bg-[#e0f2fe] px-[10px] text-[12px] font-semibold text-[#075985]"><Sun size={14} /> Best time to go</span>
            <h2 className="pt-[14px] text-[26px] font-semibold tracking-[-0.6px] md:text-[30px]">Where to go in December</h2>
            <p className="pt-[10px] text-[15px] leading-6 text-n-600">Every destination is in season right now. Book early — December is busy, and hotels fill up first.</p>
          </div>
          <div className="grid gap-[10px] sm:grid-cols-2">
            {destinations.map((d, i) => (
              <Link key={d.slug} href={`/destinations/${d.slug}`} className="flex items-center gap-3 rounded-[14px] bg-white py-2 pl-2 pr-[14px] hover:shadow-md">
                <Image src={d.img} alt="" width={56} height={56} className="size-14 rounded-[10px] object-cover" />
                <span className="flex-1">
                  <b className="block text-[15px]">{d.name}</b>
                  <span className="text-[12px] text-n-500">{seasonal[i]} · from {tk(d.from)}</span>
                </span>
                <ChevronRight size={16} />
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Popular tour packages */}
      <section className="bg-n-100 py-16 md:py-[88px]">
        <div className="container-x">
          <SectionHead title="Popular tour packages" sub="Hand-picked from different agencies, so you can see how prices and inclusions compare." link={["View all packages", "/packages"]} />
          <p className="mt-2 inline-flex items-center gap-1 text-[12px] text-n-500"><Info size={14} /> Ratings, reviews and agency names are sample data</p>
          <div className="mt-7 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {["coxs-bazar-standard", "sylhet-tea-ratargul", "sundarbans-boat-safari", "saint-martin-escape"].map((s) => (
              <PackageCard key={s} p={packages.find((p) => p.slug === s)!} />
            ))}
          </div>
        </div>
      </section>

      {/* Popular agencies */}
      <section className="container-x py-16 md:py-[88px]">
        <SectionHead title="Popular agencies" sub="Agencies travellers book again and again. Open a profile to see every package they run." link={["View all agencies", "/agencies"]} />
        <div className="mt-7 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {["nilachal-tours", "shapla-holidays", "mangrove-explorers", "sea-pearl-travels"].map((s) => <AgencyCard key={s} a={agencies.find((a) => a.slug === s)!} />)}
        </div>
      </section>

      {/* Reviews */}
      <section className="bg-n-100 py-16 md:py-[88px]">
        <div className="container-x">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <SectionHead title="What travellers say" sub="Real trips, booked through agencies on bhromonhat." />
            <div className="flex items-center gap-3">
              <b className="text-[40px] font-semibold leading-none">4.7</b>
              <div>
                <div className="flex text-star">{Array.from({ length: 5 }).map((_, i) => <Star key={i} size={16} className="fill-star" />)}</div>
                <span className="text-[12px] text-n-500">Based on 1,071 reviews · Sample data</span>
              </div>
            </div>
          </div>
          <div className="mt-7 grid gap-5 md:grid-cols-3">
            {reviews.map((r) => (
              <figure key={r.n} className="flex flex-col gap-4 rounded-2xl border border-n-200 bg-white p-6">
                <div className="flex text-star">{Array.from({ length: 5 }).map((_, i) => <Star key={i} size={14} className="fill-star" />)}</div>
                <blockquote className="flex-1 text-[15px] leading-6">“{r.q}”</blockquote>
                <figcaption className="flex items-center gap-3 border-t border-n-200 pt-4">
                  <span className="grid size-10 place-items-center rounded-full bg-primary-50 text-[13px] font-bold text-primary-700">{r.i}</span>
                  <span><b className="block text-[14px]">{r.n}</b><span className="text-[12px] text-n-500">{r.p}</span></span>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="relative overflow-hidden bg-primary-900 py-16 text-white md:py-[88px]">
        <Image src="/img/d4.jpg" alt="" fill sizes="100vw" className="object-cover opacity-20" />
        <div className="container-x relative">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h2 className="text-[26px] font-semibold tracking-[-0.6px] md:text-[30px]">How it works</h2>
              <p className="pt-2 text-[15px] text-white/80">Three steps from browsing to a confirmed trip. No payment on bhromonhat.</p>
            </div>
            <Btn href="/packages">Start searching <ArrowRight size={16} /></Btn>
          </div>
          <div className="mt-8 grid gap-5 md:grid-cols-3">
            {[
              { I: Search, t: "Search", d: "Pick a destination, dates and budget. We show packages from every verified agency." },
              { I: Scale, t: "Compare", d: "Put up to 3 packages side by side — price, duration, hotel and what’s included." },
              { I: Handshake, t: "Book with the agency", d: "Send a free booking request. The agency confirms the price and you pay them directly." },
            ].map(({ I, t, d }, i) => (
              <div key={t} className="rounded-2xl border border-white/15 bg-white/10 p-6 backdrop-blur">
                <div className="flex items-center justify-between">
                  <span className="grid size-11 place-items-center rounded-xl bg-white/15"><I size={20} /></span>
                  <span className="text-[13px] font-semibold text-white/60">0{i + 1}</span>
                </div>
                <h3 className="pt-5 text-[17px] font-semibold">{t}</h3>
                <p className="pt-1 text-[14px] leading-[22px] text-white/80">{d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="container-x grid gap-8 py-16 md:py-[88px] lg:grid-cols-[1fr_1.2fr]">
        <div>
          <h2 className="text-[26px] font-semibold tracking-[-0.6px] md:text-[30px]">Frequently asked questions</h2>
          <p className="pt-2 text-[15px] text-n-600">Quick answers about booking requests, payments and agencies. Can’t find yours? We’re a call away.</p>
          <Btn href="/contact" variant="outline" className="mt-5">Contact support</Btn>
        </div>
        <Faq items={faqs} />
      </section>

      {/* Agency CTA */}
      <section className="container-x pb-16 md:pb-[88px]">
        <div className="grid overflow-hidden rounded-3xl border border-n-200 bg-white lg:grid-cols-2">
          <div className="flex flex-col justify-center gap-4 p-8 md:p-12">
            <span className="text-[12px] font-semibold uppercase tracking-wider text-primary-700">Free to list · No commission on requests</span>
            <h2 className="text-[28px] font-semibold tracking-[-0.6px] md:text-[34px]">Are you a tour agency?</h2>
            <p className="text-[15px] leading-6 text-n-600">Put your packages in front of travellers planning their next trip. They send requests, you call them back and settle the price your way.</p>
            <div className="flex flex-wrap items-center gap-4">
              <Btn href="/join">Join as an agency <ArrowRight size={16} /></Btn>
              <span className="text-[13px] text-n-500">Takes about 10 minutes</span>
            </div>
          </div>
          <div className="relative min-h-[280px]">
            <Image src="/img/d4.jpg" alt="Hills of Bandarban" fill sizes="(max-width:1024px) 100vw, 600px" className="object-cover" />
          </div>
        </div>
      </section>
    </>
  );
}
