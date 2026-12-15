"use client";
import Image from "next/image";
import Link from "next/link";
import { CircleCheck, Minus, X, Star, Trash2 } from "lucide-react";
import { useStore } from "@/components/Store";
import { Btn, PageHead } from "@/components/ui";
import { agencyOf, destOf, packages, tk } from "@/lib/data";

export default function Compare() {
  const { compare, toggleCompare, clearCompare } = useStore();
  const list = compare.map((s) => packages.find((p) => p.slug === s)!).filter(Boolean);
  const low = Math.min(...list.map((p) => p.price));
  const yes = (b: boolean) => (b ? <span className="inline-flex items-center gap-[6px] text-[#166534]"><CircleCheck size={16} /> Yes</span> : <span className="inline-flex items-center gap-[6px] text-n-500"><Minus size={16} className="text-n-400" /> No</span>);

  const rows: [string, (p: (typeof list)[number]) => React.ReactNode][] = [
    ["Price / person", (p) => <span className={`inline-flex items-center gap-2 text-[18px] font-bold ${p.price === low && list.length > 1 ? "text-[#166534]" : ""}`}>{tk(p.price)} {p.price === low && list.length > 1 && <span className="rounded-full bg-[#ecf7ef] px-2 py-[2px] text-[11.5px] font-semibold text-[#166534]">Lowest</span>}</span>],
    ["Duration", (p) => `${p.nights} nights · ${p.nights + 1} days`],
    ["Rating", (p) => <span className="inline-flex items-center gap-1 text-[13px]"><Star size={14} className="fill-star text-star" /><b className="font-semibold">{p.rating}</b> <span className="text-n-500">({p.reviews})</span></span>],
    ["Destination", (p) => destOf(p.dest).name],
    ["Transport", (p) => p.transport],
    ["Stay", () => <span>Hotel, 3-star<br /><span className="text-[12px] text-n-500">Hotel Sea Crown</span></span>],
    ["Breakfast", (p) => yes(p.includes.includes("Breakfast"))],
    ["All meals", (p) => yes(p.includes.includes("All meals"))],
    ["Tour guide", (p) => yes(p.includes.includes("Tour guide"))],
    ["Not included", () => <span className="text-[13px] leading-5">Lunch and dinner<br />Entry tickets &amp; optional activities<br />Personal shopping &amp; tips</span>],
    ["Agency", (p) => { const a = agencyOf(p.agency); return <span><span className="inline-flex items-center gap-2">{a.name} <span className="rounded-full bg-primary-50 px-2 py-[1px] text-[11.5px] font-semibold text-primary-700">Verified</span></span><br /><span className="text-[12px] text-n-500">{a.reply}</span></span>; }],
  ];

  return (
    <>
      <PageHead crumbs={[["Compare"]]} title="Compare packages" sub="Up to 3 packages side by side. The best value in each row is highlighted." />
      <section className="container-x pb-12 pt-8 md:pb-[88px]">
        {!list.length ? (
          <div className="rounded-2xl border border-dashed border-n-300 p-12 text-center">
            <p className="text-n-600">Nothing to compare yet. Tick “Compare” on any package.</p>
            <Btn href="/packages" className="mt-4">Browse packages</Btn>
          </div>
        ) : (
          <>
            <div className="overflow-x-auto rounded-2xl border border-n-200">
              <table className="w-full min-w-[668px] table-fixed border-collapse text-left text-[14px]">
                <thead>
                  <tr>
                    <th className="w-[128px] bg-n-100 p-4 align-top text-[13px] font-medium text-n-600 md:w-[150px] lg:w-[170px]">Package</th>
                    {list.map((p) => (
                      <th key={p.slug} className="p-4 pb-5 align-top font-normal">
                        <div className="relative mb-[10px] aspect-[300/186] overflow-hidden rounded-xl"><Image src={p.img} alt="" fill sizes="300px" className="object-cover" /></div>
                        <Link href={`/packages/${p.slug}`} className="block text-[14px] font-semibold leading-[20px]">{p.title}</Link>
                        <span className="block pt-1 text-[12px] text-n-500">{agencyOf(p.agency).name}</span>
                        <button onClick={() => toggleCompare(p.slug)} className="mt-[6px] inline-flex min-h-7 items-center gap-1 text-[13px] font-semibold text-primary-700"><X size={14} /> Remove</button>
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {rows.map(([k, f]) => (
                    <tr key={k} className="border-t border-n-200">
                      <th className="bg-n-100 px-4 py-4 align-top text-[13px] font-medium text-n-600">{k}</th>
                      {list.map((p) => <td key={p.slug} className="px-4 py-4 align-top">{f(p)}</td>)}
                    </tr>
                  ))}
                  <tr className="border-t border-n-200">
                    <th className="bg-n-100 p-4" />
                    {list.map((p) => <td key={p.slug} className="px-4 py-3"><Btn href={`/packages/${p.slug}`} className="w-full">View &amp; request</Btn></td>)}
                  </tr>
                </tbody>
              </table>
            </div>
            <div className="mt-4 flex flex-col gap-3 text-[12.5px] text-n-500 sm:flex-row sm:items-center sm:justify-between">
              <span>Prices are starting prices for 2 sharing. Sample data.</span>
              <button onClick={clearCompare} className="inline-flex items-center gap-[6px] font-semibold text-primary-700"><Trash2 size={14} /> Clear all</button>
            </div>
          </>
        )}
      </section>
    </>
  );
}
