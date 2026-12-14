"use client";
import Image from "next/image";
import Link from "next/link";
import { Check, X, Star, BadgeCheck, Trash2 } from "lucide-react";
import { useStore } from "@/components/Store";
import { Btn, PageHead } from "@/components/ui";
import { agencyOf, destOf, packages, tk } from "@/lib/data";

export default function Compare() {
  const { compare, toggleCompare, clearCompare } = useStore();
  const list = compare.map((s) => packages.find((p) => p.slug === s)!).filter(Boolean);
  const low = Math.min(...list.map((p) => p.price));
  const yes = (b: boolean) => (b ? <span className="inline-flex items-center gap-1 text-ok-600"><Check size={16} /> Yes</span> : <span className="inline-flex items-center gap-1 text-n-500"><X size={16} /> No</span>);

  const rows: [string, (p: (typeof list)[number]) => React.ReactNode][] = [
    ["Price / person", (p) => <span className="text-[18px] font-bold">{tk(p.price)} {p.price === low && list.length > 1 && <span className="ml-1 rounded-full bg-ok-50 px-2 py-[2px] text-[11px] font-semibold text-ok-600">Lowest</span>}</span>],
    ["Duration", (p) => `${p.nights} nights · ${p.nights + 1} days`],
    ["Rating", (p) => <span className="inline-flex items-center gap-1"><Star size={14} className="fill-star text-star" /><b>{p.rating}</b> <span className="text-n-500">({p.reviews})</span></span>],
    ["Destination", (p) => destOf(p.dest).name],
    ["Transport", (p) => p.transport],
    ["Stay", () => <span>Hotel, 3-star<br /><span className="text-[12px] text-n-500">Hotel Sea Crown</span></span>],
    ["Breakfast", (p) => yes(p.includes.includes("Breakfast"))],
    ["All meals", (p) => yes(p.includes.includes("All meals"))],
    ["Tour guide", (p) => yes(p.includes.includes("Tour guide"))],
    ["Not included", () => <span className="text-[13px] text-n-600">Lunch and dinner<br />Entry tickets &amp; optional activities</span>],
    ["Agency", (p) => { const a = agencyOf(p.agency); return <span><b className="inline-flex items-center gap-1">{a.name} <BadgeCheck size={15} className="fill-primary-700 text-white" /></b><br /><span className="text-[12px] text-n-500">Verified · {a.reply}</span></span>; }],
  ];

  return (
    <>
      <PageHead crumbs={[["Compare"]]} title="Compare packages" sub="Up to 3 packages side by side. The best value in each row is highlighted." />
      <section className="container-x py-10">
        {!list.length ? (
          <div className="rounded-2xl border border-dashed border-n-300 p-12 text-center">
            <p className="text-n-600">Nothing to compare yet. Tick “Compare” on any package.</p>
            <Btn href="/packages" className="mt-4">Browse packages</Btn>
          </div>
        ) : (
          <>
            <div className="overflow-x-auto rounded-2xl border border-n-200">
              <table className="w-full min-w-[720px] border-collapse text-left text-[14px]">
                <thead>
                  <tr className="bg-n-100">
                    <th className="w-[180px] p-4 align-bottom text-[13px] font-semibold text-n-600">Package</th>
                    {list.map((p) => (
                      <th key={p.slug} className="p-4 align-top font-normal">
                        <div className="relative mb-3 h-[120px] overflow-hidden rounded-xl"><Image src={p.img} alt="" fill sizes="300px" className="object-cover" /></div>
                        <Link href={`/packages/${p.slug}`} className="block text-[15px] font-semibold">{p.title}</Link>
                        <span className="text-[13px] text-primary-700">{agencyOf(p.agency).name}</span>
                        <button onClick={() => toggleCompare(p.slug)} className="mt-2 flex items-center gap-1 text-[13px] font-medium text-bad-600"><Trash2 size={13} /> Remove</button>
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {rows.map(([k, f]) => (
                    <tr key={k} className="border-t border-n-200">
                      <th className="bg-n-100/50 p-4 text-[13px] font-semibold text-n-600">{k}</th>
                      {list.map((p) => <td key={p.slug} className="p-4 align-top">{f(p)}</td>)}
                    </tr>
                  ))}
                  <tr className="border-t border-n-200">
                    <th className="p-4" />
                    {list.map((p) => <td key={p.slug} className="p-4"><Btn href={`/packages/${p.slug}`} className="w-full">View &amp; request</Btn></td>)}
                  </tr>
                </tbody>
              </table>
            </div>
            <div className="mt-4 flex flex-col gap-3 text-[13px] text-n-500 sm:flex-row sm:items-center sm:justify-between">
              <span>Prices are starting prices for 2 sharing. Sample data.</span>
              <button onClick={clearCompare} className="font-semibold text-primary-700">Clear all</button>
            </div>
          </>
        )}
      </section>
    </>
  );
}
