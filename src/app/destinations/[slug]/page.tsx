import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Bus, Send, TrainFront, CircleCheck, Info, ArrowRight, ChevronRight, Star, Sun } from "lucide-react";
import { PackageCard, Btn } from "@/components/ui";
import { agencies, destinations, packages, tk } from "@/lib/data";

export function generateStaticParams() {
  return destinations.map((d) => ({ slug: d.slug }));
}

const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const bestMonths: Record<string, number[]> = {
  "coxs-bazar": [0, 1, 2, 10, 11], "saint-martin": [0, 1, 10, 11], sylhet: [5, 6, 7, 8, 9],
  sundarbans: [0, 1, 2, 9, 10, 11], bandarban: [0, 1, 8, 9, 10, 11], kuakata: [0, 1, 2, 9, 10, 11],
};

export default async function Guide({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const d = destinations.find((x) => x.slug === slug);
  if (!d) notFound();
  const pk = packages.filter((p) => p.dest === slug);
  const ag = agencies.filter((a) => a.destinations.includes(d.name));
  const best = bestMonths[slug] ?? [];

  const things = ["Sunset at Laboni or Sugandha beach", "Jeep ride on the Marine Drive", "Himchari waterfall and hill viewpoint", "Coral stones at Inani beach", "Ramu Buddhist temples", "Parasailing and beach bikes"];
  const h2 = "text-[22px] font-semibold leading-[26.4px] tracking-[-0.44px]";

  return (
    <>
      <section className="mx-auto max-w-[1440px] px-4 pt-4 md:px-8">
        <div className="relative min-h-[340px] overflow-hidden rounded-3xl">
          <Image src={d.img} alt={d.name} fill priority sizes="100vw" className="object-cover" />
          <div className="absolute inset-0" style={{ backgroundImage: "linear-gradient(90deg, rgba(8,20,45,.78) 0%, rgba(8,20,45,.45) 45%, rgba(8,20,45,0) 75%), linear-gradient(0deg, rgba(8,20,45,.35) 0%, rgba(8,20,45,0) 40%)" }} />
          <div className="container-x relative py-10 text-white md:pb-12 md:pt-[58px]">
            <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-[6px] text-[13px] leading-[20.8px] text-white/80">
              <Link href="/" className="hover:text-white">Home</Link><ChevronRight size={14} />
              <Link href="/destinations" className="hover:text-white">Destinations</Link><ChevronRight size={14} />
              <span className="font-medium text-white">{d.name}</span>
            </nav>
            <h1 className="pt-[14px] text-[40px] font-semibold leading-[1.06] tracking-[-1.2px] md:text-[60px] md:tracking-[-1.8px]">{d.name}</h1>
            <p className="max-w-[520px] pt-[18px] text-[16px] leading-[1.6] text-white/[.88] md:text-[18px]">{d.blurb}</p>
            <div className="flex flex-wrap gap-2 pt-5">
              <span className="inline-flex h-[30px] items-center gap-1 rounded-full bg-[#ecf7ef] px-[10px] text-[12px] font-semibold text-[#166534]"><Sun size={14} /> Great time to go — {d.best.replace("Best", "best")}</span>
              <span className="inline-flex h-[30px] items-center rounded-full bg-white px-[10px] text-[12px] font-semibold text-primary-700">{d.packages} packages · from {tk(d.from)}</span>
            </div>
          </div>
        </div>
      </section>

      <div className="container-x grid gap-10 pb-12 pt-7 md:pb-20 lg:grid-cols-[1fr_360px]">
        <div className="min-w-0">
          <section className="border-b border-n-200 pb-8 pt-2">
            <h2 className={h2}>About {d.name}</h2>
            <p className="pt-4 text-[15.5px] leading-[26.35px] text-n-600">
              {slug === "coxs-bazar"
                ? "Cox’s Bazar is a 120 km unbroken sea beach running south to Teknaf. Most trips stay in Kolatoli or Sugandha and take a day along the Marine Drive to Himchari and Inani."
                : `${d.name} is one of the most booked trips in Bangladesh. ${d.blurb} Compare packages from verified agencies below and send a free request to the one that fits.`}
            </p>
            <div className="grid grid-cols-12 gap-[3px] pt-5 sm:gap-1" aria-label="Best months to visit">
              {months.map((m, i) => (
                <div key={m} className="grid gap-[6px]">
                  <span className={`h-[10px] rounded-[5px] ${best.includes(i) ? "bg-[#166534]" : "bg-n-200"}`} />
                  <span className={`text-center text-[9px] leading-4 sm:text-[12px] sm:leading-[19.2px] ${i === 11 ? "font-semibold text-n-900" : "text-n-500"}`}>{m}</span>
                </div>
              ))}
            </div>
            <p className="flex items-center gap-[6px] pt-2 text-[12px] leading-[16.8px] text-n-500"><span className="size-[10px] rounded-[3px] bg-[#166534]" /> Best months · outlined month is now</p>
          </section>

          <section className="border-b border-n-200 py-8">
            <h2 className={h2}>How to get there</h2>
            <div className="grid grid-cols-3 gap-2 pt-4 sm:gap-3">
              {[
                { I: Bus, t: "Bus from Dhaka", d: "10–11 hrs overnight · ৳1,200–2,500" },
                { I: Send, t: "Flight from Dhaka", d: "1 hr · ৳5,000–9,000" },
                { I: TrainFront, t: "Train from Dhaka", d: "9 hrs · Cox’s Bazar Express" },
              ].map(({ I, t, d: x }) => (
                <div key={t} className="rounded-xl bg-n-100 p-[10px] sm:p-[14px]">
                  <I size={20} strokeWidth={1.6} className="mb-[17px] text-primary-700" />
                  <span className="block text-[12px] leading-[19.2px] text-n-500">{t}</span>
                  <b className="block text-[12.5px] font-semibold leading-[17px] sm:text-[14px] sm:leading-[18.9px]">{x}</b>
                </div>
              ))}
            </div>
          </section>

          <section className="border-b border-n-200 py-8">
            <h2 className={h2}>Things to do</h2>
            <ul className="grid gap-[10px] pt-4 sm:grid-cols-2 md:grid-cols-3">
              {things.map((t) => (
                <li key={t} className="flex items-start gap-[10px] text-[14.5px] leading-[23.2px]"><CircleCheck size={16} className="mt-[3px] shrink-0 text-primary-700" />{t}</li>
              ))}
            </ul>
          </section>

          <section className="py-8">
            <div className="flex items-center justify-between gap-4">
              <h2 className={h2}>Packages to {d.name}</h2>
              <Link href="/packages" className="inline-flex shrink-0 items-center gap-[6px] text-[14px] font-semibold text-primary-700">Filter &amp; compare all <ArrowRight size={16} /></Link>
            </div>
            <div className="grid gap-5 pt-4 sm:grid-cols-2">
              {(pk.length ? pk : packages.slice(0, 4)).slice(0, 4).map((p) => <PackageCard key={p.slug} p={p} />)}
            </div>
            <div className="pt-4"><Btn href="/packages" variant="soft">See all {d.packages} packages</Btn></div>
          </section>
        </div>

        <aside className="grid gap-4 lg:sticky lg:top-24 lg:self-start">
          <div className="rounded-2xl border border-n-200 bg-white p-[22px]">
            <h3 className="text-[18px] font-semibold leading-[25.2px] tracking-[-0.18px]">Good to know</h3>
            <ul className="grid gap-[10px] pt-3">
              {["Book hotels early for December and long weekends", "Swim only where lifeguard flags are up", "Keep your NID — hotels ask for it"].map((t) => (
                <li key={t} className="flex items-start gap-[10px] text-[14.5px] leading-[23.2px]"><Info size={16} className="mt-[3px] shrink-0 text-primary-700" />{t}</li>
              ))}
            </ul>
          </div>
          <div className="rounded-2xl border border-n-200 bg-white p-[22px]">
            <h3 className="text-[18px] font-semibold leading-[25.2px] tracking-[-0.18px]">Agencies that go here</h3>
            <ul className="grid gap-3 pt-3">
              {[...ag].sort((x, y) => y.reviews - x.reviews).map((a) => (
                <li key={a.slug}>
                  <Link href={`/agencies/${a.slug}`} className="group flex items-center gap-3">
                    <span className="relative size-10 shrink-0 overflow-hidden rounded-[10px] bg-primary-50"><Image src={a.logo} alt="" fill sizes="40px" className="object-cover" /></span>
                    <span className="flex-1">
                      <b className="block text-[13px] font-bold leading-[18.85px] group-hover:text-primary-700">{a.name}</b>
                      <span className="inline-flex items-center gap-1 text-[13px] leading-[20.8px]"><Star size={14} className="fill-star text-star" /><b className="font-semibold">{a.rating}</b><span className="text-n-500">({a.reviews})</span></span>
                    </span>
                    <ChevronRight size={16} className="text-n-600" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <Btn href="/compare" className="min-h-[52px] w-full px-[26px] text-[16px]">Compare {d.name} packages</Btn>
        </aside>
      </div>
    </>
  );
}
