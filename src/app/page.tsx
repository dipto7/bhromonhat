import Link from "next/link";
import Image from "next/image";
import {
  Building, CircleCheck, Phone, Users, Heart, ShoppingBag, Flag, Sun, ChevronRight, Info, Search, Columns2, ArrowRight, Star, MessageSquare,
} from "lucide-react";
import HeroSearch from "@/components/HeroSearch";
import { AgencyCard, Btn, Faq, PackageCard, SectionHead } from "@/components/ui";
import { agencies, destinations, faqs, packages, tk } from "@/lib/data";

const groups = [
  { t: "Family", d: "Comfortable stays, easy days", n: 9, f: 8900, I: Users },
  { t: "Couple", d: "Resorts and quiet beaches", n: 8, f: 7600, I: Heart },
  { t: "Friends", d: "Fun plans, shared rooms", n: 12, f: 7600, I: Sun },
  { t: "Students", d: "Lowest prices for groups", n: 6, f: 6900, I: ShoppingBag },
  { t: "Adventure", d: "Treks, boats and forests", n: 7, f: 7800, I: Flag },
];

const reviews = [
  { q: "Everything on the included list was actually there. The jeep driver waited for us at Inani even when we were late. Hotel was clean, though the “sea view” is only from the corner.", n: "Tanvir Ahmed", i: "TA", r: 5, p: "Cox’s Bazar Standard Package · Nilachal Tours" },
  { q: "Good value for the price. The bus was on time both ways. I wish lunch was included — eating out near Kolatoli adds up quickly for a family of four.", n: "Sharmin Akter", i: "SA", r: 4, p: "Saint Martin Island Escape · Sea Pearl Travels" },
  { q: "I compared four packages side by side and picked the one that was cheaper with no return ship ticket surprise. Saved me a real headache.", n: "Nusrat Jahan", i: "NJ", r: 5, p: "Sylhet Tea Garden & Ratargul Tour · Shapla Holidays" },
];

const Stars = ({ n = 5 }: { n?: number }) => (
  <div className="flex gap-[2px]">
    {Array.from({ length: 5 }).map((_, i) => (
      <Star key={i} size={16} className={i < n ? "fill-star text-star" : "fill-n-300 text-n-300"} />
    ))}
  </div>
);

const seasonal = ["Best Nov – Mar", "Best Nov – Feb", "Best Jun – Oct (rivers), all year", "Best Oct – Mar", "Best Sep – Feb", "Best Oct – Mar"];

export default function Home() {
  return (
    <>
      {/* Hero */}
      <section className="mx-auto max-w-[1440px] px-4 pt-4 md:px-8">
        <div className="relative min-h-[520px] overflow-hidden rounded-3xl">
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
        <div className="container-x mt-[22px] flex flex-wrap items-center gap-2">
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
          { I: Building, t: "All agencies, one place", d: "Compare 7 verified agencies side by side instead of scrolling through dozens of Facebook pages." },
          { I: CircleCheck, t: "Included & excluded, spelled out", d: "Every package lists what’s covered and what isn’t — no surprises at the hotel desk." },
          { I: Phone, t: "Talk to the agency directly", d: "Your request goes straight to the agency. Price and payment are settled with them, not us." },
        ].map(({ I, t, d }, i) => (
          <div key={t} className={`flex gap-4 md:px-7 md:py-2 ${i ? "md:border-l md:border-n-200" : ""}`}>
            <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-primary-50 text-primary-700"><I size={20} /></span>
            <div>
              <h4 className="text-[15px] font-semibold leading-[21px]">{t}</h4>
              <p className="pt-1 text-[13.5px] leading-[21.6px] text-n-600">{d}</p>
            </div>
          </div>
        ))}
      </section>

      {/* Who's travelling */}
      <section className="container-x pt-12 md:pt-[88px]">
        <SectionHead title="Who’s travelling?" sub="Pick your group and we’ll show packages that suit it — from student budget trips to quiet couple resorts." />
        <div className="mt-7 grid grid-cols-2 gap-4 md:grid-cols-3 md:gap-5 lg:grid-cols-5">
          {groups.map(({ t, d, n, f, I }) => (
            <Link key={t} href="/packages" className="flex flex-col gap-[6px] rounded-2xl border border-n-200 bg-white p-5 transition hover:border-primary-700">
              <span className="mb-2 grid size-[52px] place-items-center rounded-[14px] bg-primary-50 text-primary-700"><I size={24} /></span>
              <b className="text-[17px]">{t}</b>
              <span className="text-[13px] text-n-600">{d}</span>
              <span className="text-[12px] text-n-500">{n} packages · from {tk(f)}</span>
            </Link>
          ))}
        </div>
      </section>

      {/* Popular destinations */}
      <section className="container-x py-12 md:py-[88px]">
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
      <section className="container-x pb-12 md:pb-[88px]">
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
      <section className="bg-n-100 py-12 md:py-[88px]">
        <div className="container-x">
          <SectionHead title="Popular tour packages" sub="Hand-picked from different agencies, so you can see how prices and inclusions compare." link={["View all packages", "/packages"]} />
          <p className="mt-2 inline-flex items-center gap-1 text-[12px] text-n-500"><Info size={14} /> Ratings, reviews and agency names are sample data</p>
          <div className="rail mt-7 md:grid-cols-2 lg:grid-cols-4">
            {["coxs-bazar-standard", "sylhet-tea-ratargul", "sundarbans-boat-safari", "saint-martin-escape"].map((s) => (
              <PackageCard key={s} p={packages.find((p) => p.slug === s)!} />
            ))}
          </div>
        </div>
      </section>

      {/* Popular agencies */}
      <section className="container-x py-12 md:py-[88px]">
        <SectionHead title="Popular agencies" sub="Agencies travellers book again and again. Open a profile to see every package they run." link={["View all agencies", "/agencies"]} />
        <div className="rail mt-7 md:grid-cols-2 lg:grid-cols-4">
          {["nilachal-tours", "shapla-holidays", "mangrove-explorers", "sea-pearl-travels"].map((s) => <AgencyCard key={s} a={agencies.find((a) => a.slug === s)!} />)}
        </div>
      </section>

      {/* Reviews */}
      <section className="bg-n-100 py-12 md:py-[88px]">
        <div className="container-x">
          <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
            <SectionHead title="What travellers say" sub="Real trips, booked through agencies on bhromonhat." />
            <div className="flex items-center gap-4 self-start rounded-2xl border border-n-200 bg-white px-[22px] py-4 sm:self-auto">
              <b className="text-[40px] font-bold leading-10 tracking-[-1.2px]">4.7</b>
              <div>
                <Stars />
                <span className="text-[12px] leading-[16.8px] text-n-500">Based on 1,071 reviews · Sample data</span>
              </div>
            </div>
          </div>
          <div className="rail mt-7 md:grid-cols-3">
            {reviews.map((r) => (
              <figure key={r.n} className="flex flex-col gap-[14px] rounded-2xl border border-n-200 bg-white p-6">
                <Stars n={r.r} />
                <blockquote className="text-[15px] leading-6">“{r.q}”</blockquote>
                <figcaption className="mt-auto flex items-center gap-3">
                  <span className="grid size-10 shrink-0 place-items-center rounded-full bg-primary-50 text-[14px] font-semibold text-primary-700">{r.i}</span>
                  <span><b className="block text-[14px] font-semibold leading-[22.4px]">{r.n}</b><span className="block text-[12px] leading-6 text-n-500">{r.p}</span></span>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="relative overflow-hidden bg-primary-900 py-16 text-white md:py-[88px]">
        <div className="absolute inset-0 bg-gradient-to-b from-[#0b255999] to-[#0b2559f2]" />
        <Image src="/img/d4.jpg" alt="" fill sizes="100vw" className="object-cover opacity-[.28]" />
        <div className="container-x relative">
          <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
            <div className="max-w-[520px]">
              <h2 className="text-[24px] font-semibold leading-[1.2] tracking-[-0.6px] md:text-[30px]">How it works</h2>
              <p className="pt-2 text-[15px] leading-6 text-white/80">Three steps from browsing to a confirmed trip. No online payment, no hidden fees.</p>
            </div>
            <Btn href="/packages" className="self-start sm:self-auto">Start searching <ArrowRight size={16} /></Btn>
          </div>
          <div className="mt-7 grid gap-5 md:grid-cols-3">
            {[
              { I: Search, t: "Search", d: "Pick a destination, dates and budget. We show packages from every listed agency." },
              { I: Columns2, t: "Compare", d: "Put up to 3 packages side by side — price, duration, inclusions and reviews." },
              { I: Phone, t: "Book with the agency", d: "Send a free booking request. The agency confirms the final price and payment with you." },
            ].map(({ I, t, d }, i) => (
              <div key={t} className="relative rounded-2xl border border-white/[.16] bg-white/[.09] p-6 backdrop-blur-[6px]">
                <span className="absolute right-6 top-6 text-[28px] font-semibold leading-[44.8px] text-white/[.28]">{i + 1}</span>
                <span className="grid size-12 place-items-center rounded-xl bg-primary-700"><I size={20} strokeWidth={1.6} /></span>
                <h3 className="pt-7 text-[18px] font-semibold leading-[25.2px] tracking-[-0.18px]">{t}</h3>
                <p className="pt-[6px] text-[14px] leading-[22.4px] text-white/[.78]">{d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="container-x grid gap-8 py-12 md:py-[88px] lg:grid-cols-2 lg:gap-10">
        <div>
          <h2 className="text-[24px] font-semibold leading-[1.2] tracking-[-0.6px] md:text-[30px]">Frequently asked questions</h2>
          <p className="pb-5 pt-[10px] text-[15px] leading-6 text-n-600">Quick answers about booking requests, payments and agencies. Can’t find yours?</p>
          <Btn href="/contact" variant="soft">Contact support <MessageSquare size={16} /></Btn>
        </div>
        <Faq items={faqs} />
      </section>

      {/* Agency CTA */}
      <section className="container-x pb-12 md:pb-[88px]">
        <div className="grid overflow-hidden rounded-3xl bg-primary-50 lg:grid-cols-[1.3fr_1fr]">
          <div className="flex flex-col items-start justify-start p-7 md:p-14">
            <span className="inline-flex h-6 items-center rounded-full bg-white px-[10px] text-[12px] font-semibold text-primary-700">Free to list · No commission on requests</span>
            <h2 className="pt-4 text-[26px] font-semibold leading-9 tracking-[-0.6px] md:text-[30px]">Are you a tour agency?</h2>
            <p className="max-w-[460px] pt-3 text-[15px] leading-6 text-n-600">Put your packages in front of travellers planning their next trip. Get booking requests by phone — you keep full control of price and payment.</p>
            <div className="flex flex-wrap items-center gap-[14px] pt-6">
              <Btn href="/join">Join as an agency <ArrowRight size={16} /></Btn>
              <span className="text-[12px] leading-[16.8px] text-n-500">Takes about 10 minutes</span>
            </div>
          </div>
          <div className="relative min-h-[260px] lg:aspect-[4/5]">
            <Image src="/img/d4.jpg" alt="Hills of Bandarban above the clouds" fill sizes="(max-width:1024px) 100vw, 512px" className="object-cover" />
          </div>
        </div>
      </section>
    </>
  );
}
