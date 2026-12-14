import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Bus, Plane, TrainFront, Check, Info, ArrowRight } from "lucide-react";
import { Crumbs, PackageCard, Rating, SectionHead, Verified, Btn } from "@/components/ui";
import { agencies, destinations, packages } from "@/lib/data";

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

  return (
    <>
      <section className="relative h-[340px] md:h-[420px]">
        <Image src={d.img} alt={d.name} fill priority sizes="100vw" className="object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#08142dd9] via-[#08142d55] to-transparent" />
        <div className="container-x relative flex h-full flex-col justify-end pb-10 text-white">
          <div className="[&_*]:!text-white/90"><Crumbs items={[["Destinations", "/destinations"], [d.name]]} /></div>
          <h1 className="mt-3 text-[36px] font-semibold tracking-[-1px] md:text-[52px]">{d.name}</h1>
          <p className="mt-2 max-w-[560px] text-[16px] text-white/90">{d.blurb}</p>
        </div>
      </section>

      <div className="container-x grid gap-10 py-10 md:py-14 lg:grid-cols-[1fr_340px]">
        <div className="min-w-0 space-y-12">
          <section>
            <h2 className="text-[24px] font-semibold">About {d.name}</h2>
            <p className="mt-3 text-[15px] leading-[26px] text-n-600">
              {slug === "coxs-bazar"
                ? "Cox’s Bazar is a 120 km unbroken sea beach running from the town down to Teknaf. Most people stay around Kolatoli and Sugandha, spend a day on the Marine Drive to Himchari and Inani, and watch the sunset on the beach every evening."
                : `${d.name} is one of the most booked trips in Bangladesh. ${d.blurb} Compare packages from verified agencies below and send a free request to the one that fits.`}
            </p>
            <div className="mt-6 rounded-2xl border border-n-200 p-5">
              <div className="grid grid-cols-6 gap-2 sm:grid-cols-12">
                {months.map((m, i) => (
                  <span key={m} className={`grid h-10 place-items-center rounded-lg text-[13px] font-medium ${best.includes(i) ? "bg-primary-700 text-white" : "bg-n-100 text-n-600"} ${i === 11 ? "ring-2 ring-n-900 ring-offset-2" : ""}`}>{m}</span>
                ))}
              </div>
              <p className="mt-3 text-[12px] text-n-500">Best months · outlined month is now</p>
            </div>
          </section>

          <section>
            <h2 className="text-[24px] font-semibold">How to get there</h2>
            <div className="mt-4 grid gap-4 sm:grid-cols-3">
              {[
                { I: Bus, t: "Bus from Dhaka", d: "10–11 hrs overnight · ৳1,200–2,500" },
                { I: Plane, t: "Flight from Dhaka", d: "1 hr · ৳5,000–9,000" },
                { I: TrainFront, t: "Train from Dhaka", d: "9 hrs · Cox’s Bazar Express" },
              ].map(({ I, t, d: x }) => (
                <div key={t} className="rounded-2xl border border-n-200 p-5">
                  <span className="grid size-10 place-items-center rounded-xl bg-primary-50 text-primary-700"><I size={18} /></span>
                  <b className="mt-3 block text-[15px]">{t}</b>
                  <span className="text-[13px] text-n-600">{x}</span>
                </div>
              ))}
            </div>
          </section>

          <section>
            <h2 className="text-[24px] font-semibold">Things to do</h2>
            <ul className="mt-4 grid gap-3 sm:grid-cols-2">
              {["Sunset at Laboni or Sugandha beach", "Jeep ride on the Marine Drive", "Himchari waterfall and hill viewpoint", "Coral stones at Inani beach", "Ramu Buddhist temples", "Parasailing and beach bikes"].map((t) => (
                <li key={t} className="flex items-center gap-3 rounded-xl bg-n-100 px-4 py-3 text-[14px]"><Check size={16} className="text-ok-600" />{t}</li>
              ))}
            </ul>
          </section>

          <section>
            <SectionHead title={`Packages to ${d.name}`} link={["Filter & compare all", "/packages"]} />
            <div className="mt-6 grid gap-5 sm:grid-cols-2">
              {(pk.length ? pk : packages.slice(0, 4)).slice(0, 4).map((p) => <PackageCard key={p.slug} p={p} />)}
            </div>
            <div className="mt-6 text-center"><Btn href="/packages" variant="outline">See all {d.packages} packages</Btn></div>
          </section>
        </div>

        <aside className="space-y-6 lg:sticky lg:top-24 lg:self-start">
          <div className="rounded-2xl border border-n-200 p-5">
            <h3 className="flex items-center gap-2 text-[16px] font-semibold"><Info size={16} /> Good to know</h3>
            <ul className="mt-3 space-y-3 text-[14px] text-n-600">
              {["Book hotels early for December and long weekends", "Swim only where lifeguard flags are up", "Keep your NID — hotels ask for it"].map((t) => <li key={t} className="flex gap-2"><Check size={16} className="mt-[2px] shrink-0 text-primary-700" />{t}</li>)}
            </ul>
          </div>
          <div className="rounded-2xl border border-n-200 p-5">
            <h3 className="text-[16px] font-semibold">Agencies that go here</h3>
            <ul className="mt-3 divide-y divide-n-200">
              {ag.map((a) => (
                <li key={a.slug}>
                  <Link href={`/agencies/${a.slug}`} className="flex items-center justify-between py-3 text-[14px] font-medium hover:text-primary-700">
                    <span className="inline-flex items-center gap-1">{a.name} <Verified /></span>
                    <Rating r={a.rating} n={a.reviews} />
                  </Link>
                </li>
              ))}
            </ul>
            <Btn href="/compare" variant="soft" className="mt-3 w-full">Compare {d.name} packages <ArrowRight size={15} /></Btn>
          </div>
        </aside>
      </div>
    </>
  );
}
