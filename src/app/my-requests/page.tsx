import Image from "next/image";
import Link from "next/link";
import { Calendar, Users, Wallet, Info } from "lucide-react";
import { Btn, PageHead } from "@/components/ui";
import { IMG } from "@/lib/data";

export const metadata = { title: "My booking requests — bhromonhat." };

const reqs = [
  { s: "Waiting for agency call", c: "bg-[#fffbeb] text-[#b45309]", ref: "BH-7K2QXA", t: "Cox’s Bazar Standard Package", a: "Nilachal Tours", d: "Tue, 12 Jan 2027", n: 2, p: "~৳25,000", img: IMG.coxs, act: [["Call agency", "tel:01711234567", "primary"], ["Cancel", "#", "outline"]] },
  { s: "Trip completed", c: "bg-ok-50 text-ok-600", ref: "BH-D4R8NE", t: "Sylhet Tea Garden & Ratargul Tour", a: "Shapla Holidays", d: "Sat, 21 Nov 2026", n: 3, p: "~৳26,700", img: IMG.sylhet, act: [["Write a review", "/my-requests/review", "primary"], ["Book again", "/packages/sylhet-tea-ratargul", "outline"]] },
  { s: "Trip done · reviewed", c: "bg-n-100 text-n-600", ref: "BH-P9MW4D", t: "Sundarbans Boat Safari", a: "Mangrove Explorers", d: "Sat, 3 Oct 2026", n: 4, p: "~৳56,800", img: IMG.sundarbans, act: [["Book again", "/packages/sundarbans-boat-safari", "outline"]] },
  { s: "Cancelled", c: "bg-bad-50 text-bad-600", ref: "BH-3TQ8LZ", t: "Kuakata Sunrise & Sunset", a: "Sunset Kuakata Tours", d: "Wed, 10 Feb 2027", n: 2, p: "~৳15,200", img: IMG.kuakata, act: [["Remove", "#", "outline"]] },
] as const;

export default function MyRequests() {
  return (
    <>
      <PageHead crumbs={[["My requests"]]} title="My booking requests" sub="Every request you’ve sent from this device. The agency calls you to confirm — payment happens with them." />
      <section className="container-x max-w-[960px] space-y-4 py-10">
        {reqs.map((r) => (
          <article key={r.ref} className={`flex flex-col gap-4 rounded-2xl border border-n-200 bg-white p-4 sm:flex-row ${r.s === "Cancelled" ? "opacity-70" : ""}`}>
            <div className="relative h-[140px] shrink-0 overflow-hidden rounded-xl sm:h-auto sm:w-[150px]"><Image src={r.img} alt="" fill sizes="150px" className="object-cover" /></div>
            <div className="flex flex-1 flex-col gap-2">
              <div className="flex flex-wrap items-center gap-2">
                <span className={`rounded-full px-3 py-1 text-[12px] font-semibold ${r.c}`}>{r.s}</span>
                <span className="text-[12px] text-n-500">Ref {r.ref}</span>
              </div>
              <b className="text-[17px]">{r.t}</b>
              <Link href="/agencies" className="text-[13px] font-medium text-primary-700">{r.a}</Link>
              <div className="flex flex-wrap gap-x-4 gap-y-1 text-[13px] text-n-600">
                <span className="inline-flex items-center gap-1"><Calendar size={14} />{r.d}</span>
                <span className="inline-flex items-center gap-1"><Users size={14} />{r.n}</span>
                <span className="inline-flex items-center gap-1"><Wallet size={14} />{r.p}</span>
              </div>
            </div>
            <div className="flex gap-2 sm:flex-col sm:justify-center">
              {r.act.map(([l, h, v]) => <Btn key={l} href={h} variant={v as "primary" | "outline"} className="flex-1 !min-h-10 !text-[14px]">{l}</Btn>)}
            </div>
          </article>
        ))}
        <p className="flex items-center gap-2 text-[13px] text-n-500"><Info size={14} /> Requests are stored in this browser only.</p>
      </section>
    </>
  );
}
