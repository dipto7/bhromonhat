import Image from "next/image";
import Link from "next/link";
import { Calendar, Users, Wallet, Info, Building2, Phone, Star, Trash2 } from "lucide-react";
import { PageHead } from "@/components/ui";
import { IMG } from "@/lib/data";

export const metadata = { title: "My booking requests — bhromonhat." };

type Act = { l: string; h: string; v: "primary" | "soft" | "ghost"; I?: React.ElementType };
const reqs: { s: string; c: string; ref: string; t: string; slug: string; a: string; d: string; n: number; p: string; img: string; act: Act[] }[] = [
  { s: "Waiting for agency call", c: "bg-primary-50 text-primary-700", ref: "BH-7K2QXA", t: "Cox’s Bazar Standard Package", slug: "coxs-bazar-standard", a: "Nilachal Tours", d: "Tue, 12 Jan 2027", n: 2, p: "~৳25,000", img: IMG.coxs, act: [{ l: "Call agency", h: "tel:01711234567", v: "soft", I: Phone }, { l: "Cancel", h: "#", v: "ghost" }] },
  { s: "Trip completed", c: "bg-[#ecf7ef] text-[#166534]", ref: "BH-D4R8NE", t: "Sylhet Tea Garden & Ratargul Tour", slug: "sylhet-tea-ratargul", a: "Shapla Holidays", d: "Sat, 21 Nov 2026", n: 3, p: "~৳26,700", img: IMG.sylhet, act: [{ l: "Write a review", h: "/my-requests/review", v: "primary", I: Star }, { l: "Book again", h: "/packages/sylhet-tea-ratargul", v: "ghost" }] },
  { s: "Trip done · reviewed", c: "bg-[#ecf7ef] text-[#166534]", ref: "BH-P9MW4D", t: "Sundarbans Boat Safari", slug: "sundarbans-boat-safari", a: "Mangrove Explorers", d: "Sat, 3 Oct 2026", n: 4, p: "~৳56,800", img: IMG.sundarbans, act: [{ l: "Book again", h: "/packages/sundarbans-boat-safari", v: "soft" }] },
  { s: "Cancelled", c: "bg-[#fdecec] text-[#b91c1c]", ref: "BH-3TQ8LZ", t: "Kuakata Sunrise & Sunset", slug: "kuakata-sunrise-sunset", a: "Sunset Kuakata Tours", d: "Wed, 10 Feb 2027", n: 2, p: "~৳15,200", img: IMG.kuakata, act: [{ l: "Remove", h: "#", v: "ghost", I: Trash2 }] },
];

const btn = { primary: "bg-primary-700 text-white hover:bg-primary-800", soft: "bg-primary-50 text-primary-700 hover:bg-primary-100", ghost: "text-primary-700 hover:bg-primary-50" };

export default function MyRequests() {
  return (
    <>
      <PageHead crumbs={[["My requests"]]} title="My booking requests" sub="Every request you’ve sent from this device. The agency calls you to confirm — nothing is booked until you pay them." />
      <section className="container-x pb-12 pt-8 md:pb-[88px]">
        <div className="grid gap-4">
          {reqs.map((r) => (
            <article key={r.ref} className="grid grid-cols-[96px_1fr] items-center gap-x-[14px] gap-y-3 rounded-2xl border border-n-200 bg-white p-3 sm:grid-cols-[120px_1fr] sm:gap-x-[18px] lg:grid-cols-[120px_1fr_auto]">
              <div className="relative h-[96px] w-[96px] self-start overflow-hidden rounded-[10px] sm:h-[90px] sm:w-[120px] sm:self-center"><Image src={r.img} alt="" fill sizes="120px" className="object-cover" /></div>
              <div className="grid min-w-0 gap-[6px]">
                <div className="flex flex-wrap items-center gap-2">
                  <span className={`inline-flex h-6 items-center rounded-full px-[10px] text-[12px] font-semibold ${r.c}`}>{r.s}</span>
                  <span className="text-[12px] leading-[16.8px] text-n-500">Ref {r.ref}</span>
                </div>
                <h3 className="text-[16px] font-semibold leading-[22.4px] tracking-[-0.16px]"><Link href={`/packages/${r.slug}`}>{r.t}</Link></h3>
                <div className="flex flex-wrap gap-x-[14px] gap-y-1 text-[13px] leading-[20.8px] text-n-600">
                  <span className="inline-flex items-center gap-[5px]"><Building2 size={14} />{r.a}</span>
                  <span className="inline-flex items-center gap-[5px]"><Calendar size={14} />{r.d}</span>
                  <span className="inline-flex items-center gap-[5px]"><Users size={14} />{r.n}</span>
                  <span className="inline-flex items-center gap-[5px]"><Wallet size={14} />{r.p}</span>
                </div>
              </div>
              <div className="col-span-2 flex flex-wrap gap-2 lg:col-span-1 lg:justify-end">
                {r.act.map(({ l, h, v, I }) => (
                  <Link key={l} href={h} className={`inline-flex min-h-9 items-center justify-center gap-2 rounded-full px-[14px] text-[14px] font-semibold ${btn[v]}`}>{I && <I size={16} />}{l}</Link>
                ))}
              </div>
            </article>
          ))}
        </div>
        <p className="flex items-center gap-[6px] pt-4 text-[12.5px] leading-5 text-n-500"><Info size={14} /> Requests are stored in this browser only.</p>
      </section>
    </>
  );
}
