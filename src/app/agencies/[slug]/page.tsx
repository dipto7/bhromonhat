import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { MapPin, CalendarDays, MessageSquare, PhoneCall, Check, Phone, Mail, Building, Clock, ShieldCheck, Flag, Star } from "lucide-react";
import { Btn, Crumbs, PackageCard, Rating, Verified } from "@/components/ui";
import { agencies, packages } from "@/lib/data";

export function generateStaticParams() {
  return agencies.map((a) => ({ slug: a.slug }));
}

export default async function Agency({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const a = agencies.find((x) => x.slug === slug);
  if (!a) notFound();
  const pk = packages.filter((p) => p.agency === slug);
  const card = "rounded-2xl border border-n-200 bg-white p-5 md:p-6";

  return (
    <>
      <section className="relative h-[200px] md:h-[260px]">
        <Image src={a.img} alt="" fill priority sizes="100vw" className="object-cover" />
        <div className="absolute inset-0 bg-[#08142d66]" />
      </section>
      <div className="container-x">
        <div className="relative -mt-14 flex flex-col gap-4 rounded-2xl border border-n-200 bg-white p-5 shadow-sm md:flex-row md:items-end md:justify-between md:p-6">
          <div>
            <Crumbs items={[["Agencies", "/agencies"], [a.name]]} />
            <h1 className="mt-2 flex items-center gap-2 text-[28px] font-semibold md:text-[34px]">{a.name} <Verified /></h1>
            <span className="text-[12px] font-semibold text-primary-700">Verified agency</span>
            <p className="mt-1 text-[15px] text-n-600">{a.tagline} — small groups, clear prices, no hidden costs.</p>
            <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-[13px] text-n-600">
              <Rating r={a.rating} n={`${a.reviews} reviews`} /> · <span>{a.packages} packages</span> · <span className="inline-flex items-center gap-1"><CalendarDays size={13} />Since 2014</span> · <span className="inline-flex items-center gap-1"><MapPin size={13} />Kolatoli, Cox&apos;s Bazar</span>
            </div>
          </div>
          <div className="flex gap-2">
            <Btn href="/contact" variant="outline"><MessageSquare size={16} /> Send message</Btn>
            <Btn href="tel:01711234567"><PhoneCall size={16} /> Call now</Btn>
          </div>
        </div>
      </div>

      <div className="container-x grid gap-8 py-8 lg:grid-cols-[1fr_340px]">
        <div className="min-w-0 space-y-6">
          <section className={card}>
            <h2 className="text-[22px] font-semibold">About {a.name}</h2>
            <p className="mt-2 text-[15px] leading-[25px] text-n-600">We started with one microbus and a Cox’s Bazar weekend trip. Today we run small-group tours to the sea, the hills and the islands — with the same rule: tell travellers exactly what’s included before they pay anything.</p>
            <div className="mt-5 grid grid-cols-2 gap-3 md:grid-cols-4">
              {[["3,100+", "travellers hosted"], [String(a.packages), "active packages"], ["12 yrs", "in business"], ["TOAB", "licensed member"]].map(([v, k]) => (
                <div key={k} className="rounded-xl bg-n-100 p-4"><b className="text-[22px]">{v}</b><div className="text-[12px] text-n-500">{k}</div></div>
              ))}
            </div>
            <h3 className="mt-6 text-[16px] font-semibold">Services</h3>
            <div className="mt-3 flex flex-wrap gap-2">{["Hotel booking", "Bus & air tickets", "Saint Martin ship tickets", "Local guide", "Group & student tours", "Corporate trips", "Travel insurance help"].map((s) => <span key={s} className="inline-flex items-center gap-1 rounded-full border border-n-200 px-3 py-1 text-[13px]"><Check size={13} className="text-ok-600" />{s}</span>)}</div>
          </section>

          <section>
            <div className="flex items-end justify-between"><h2 className="text-[22px] font-semibold">All packages by {a.name}</h2><span className="text-[13px] text-n-500">{pk.length} packages</span></div>
            <div className="mt-4 grid gap-5 sm:grid-cols-2 xl:grid-cols-3">{(pk.length ? pk : packages.slice(0, 3)).map((p) => <PackageCard key={p.slug} p={p} />)}</div>
          </section>

          <section className={card}>
            <div className="flex items-center justify-between"><h2 className="text-[22px] font-semibold">Traveller reviews</h2><span className="text-[12px] text-n-500">Sample data</span></div>
            <div className="mt-4 grid gap-6 sm:grid-cols-[160px_1fr]">
              <div><b className="text-[48px] font-semibold leading-none">{a.rating}</b><div className="mt-1 flex">{[1, 2, 3, 4, 5].map((i) => <Star key={i} size={14} className="fill-star text-star" />)}</div><span className="text-[12px] text-n-500">{a.reviews} reviews</span></div>
              <div className="space-y-2">{[[5, 78], [4, 16], [3, 4], [2, 1.5], [1, 0.5]].map(([s, c]) => <div key={s} className="flex items-center gap-3 text-[12px]"><span className="w-7">{s} ★</span><span className="h-2 flex-1 rounded-full bg-n-200"><span className="block h-full rounded-full bg-star" style={{ width: `${c}%` }} /></span></div>)}</div>
            </div>
            <div className="mt-6 grid gap-4 md:grid-cols-2">
              {[["MH", "Mehedi Hasan", "Cox’s Bazar Standard Package", "They booked our ship tickets when everyone else said sold out. Called us twice before the trip to check everything."], ["FR", "Farzana Rahman", "Cox’s Bazar Couple Weekend", "Clear about what was included before we paid anything. The room had the sea view they promised."]].map(([i, n, p, q]) => (
                <figure key={n} className="rounded-xl bg-n-100 p-4">
                  <blockquote className="text-[14px] leading-[22px]">“{q}”</blockquote>
                  <figcaption className="mt-3 flex items-center gap-3"><span className="grid size-9 place-items-center rounded-full bg-white text-[12px] font-bold text-primary-700">{i}</span><span><b className="block text-[13px]">{n}</b><span className="text-[12px] text-n-500">{p}</span></span></figcaption>
                </figure>
              ))}
            </div>
          </section>
        </div>

        <aside className="space-y-4 lg:sticky lg:top-24 lg:self-start">
          <div className={card}>
            <h3 className="text-[16px] font-semibold">Contact</h3>
            <ul className="mt-3 space-y-3 text-[14px]">
              {[[Phone, "Phone", "01711-234567"], [Mail, "Email", `hello@${a.slug.replace(/-/g, "")}.com`], [Building, "Office", "House 12, Kolatoli Road, Cox's Bazar 4700"], [Clock, "Office hours", "Sat–Thu, 10 AM – 8 PM · Friday closed"]].map(([I, k, v]) => {
                const Ic = I as React.ElementType;
                return <li key={k as string} className="flex gap-3"><Ic size={16} className="mt-[2px] shrink-0 text-primary-700" /><span><span className="block text-[12px] text-n-500">{k as string}</span>{v as string}</span></li>;
              })}
            </ul>
            <Btn href="tel:01711234567" className="mt-4 w-full"><PhoneCall size={16} /> Call now</Btn>
          </div>
          <div className={card}>
            <h3 className="text-[16px] font-semibold">Destinations served</h3>
            <div className="mt-3 flex flex-wrap gap-2">{a.destinations.map((d) => <span key={d} className="rounded-full bg-primary-50 px-3 py-1 text-[13px] font-medium text-primary-900">{d}</span>)}</div>
          </div>
          <p className="flex gap-2 rounded-xl bg-ok-50 p-4 text-[13px] text-n-600"><ShieldCheck size={18} className="shrink-0 text-ok-600" /> Trade licence and TOAB membership checked by bhromonhat.</p>
          <Link href="/report" className="flex items-center gap-2 text-[13px] font-medium text-bad-600"><Flag size={14} /> Report this agency</Link>
        </aside>
      </div>
    </>
  );
}
