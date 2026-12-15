"use client";
import { useState } from "react";
import { Search, ArrowUpDown, ChevronDown } from "lucide-react";
import { AgencyCard, PageHead } from "@/components/ui";
import { agencies, destinations } from "@/lib/data";

export default function Agencies() {
  const [q, setQ] = useState("");
  const [d, setD] = useState("All");
  const [sort, setSort] = useState("Top rated");
  let list = agencies.filter((a) => a.name.toLowerCase().includes(q.toLowerCase()) && (d === "All" || a.destinations.includes(d)));
  list = [...list].sort((a, b) => (sort === "Top rated" ? b.rating - a.rating : sort === "Most reviews" ? b.reviews - a.reviews : b.packages - a.packages));
  return (
    <>
      <PageHead crumbs={[["Agencies"]]} title="Tour agencies" sub="7 agencies, each checked for a trade licence. Open a profile to see their packages, office and reviews." />
      <section className="container-x pb-12 pt-8 md:pb-[88px]">
        <div className="flex flex-col gap-3 lg:flex-row lg:items-center">
          <label className="relative lg:w-[260px]"><Search size={18} className="absolute left-[14px] top-[15px] text-n-500" /><input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search agencies" aria-label="Search agencies" className="field w-full" /></label>
          <div className="no-scrollbar flex flex-1 gap-2 overflow-x-auto">
            {["All", ...destinations.map((x) => x.name)].map((x) => (
              <button key={x} onClick={() => setD(x)} className={`min-h-9 shrink-0 rounded-full border px-[14px] text-[13.5px] font-medium ${d === x ? "border-primary-700 bg-primary-700 text-white" : "border-n-300 bg-white"}`}>{x}</button>
            ))}
          </div>
          <label className="relative flex min-h-11 items-center rounded-xl border border-n-300 bg-white lg:w-[200px]">
            <ArrowUpDown size={16} className="pointer-events-none absolute left-3 text-n-500" />
            <select value={sort} onChange={(e) => setSort(e.target.value)} aria-label="Sort agencies" className="h-11 w-full appearance-none bg-transparent pl-9 pr-9 text-[14px] font-medium outline-none">{["Top rated", "Most reviews", "Most packages"].map((s) => <option key={s}>{s}</option>)}</select>
            <ChevronDown size={16} className="pointer-events-none absolute right-3 text-n-500" />
          </label>
        </div>
        <p className="mt-4 text-[13px] text-n-500">{list.length} agencies</p>
        <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">{list.map((a) => <AgencyCard key={a.slug} a={a} />)}</div>
      </section>
    </>
  );
}
