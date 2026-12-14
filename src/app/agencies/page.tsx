"use client";
import { useState } from "react";
import { Search } from "lucide-react";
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
      <PageHead crumbs={[["Agencies"]]} title="Tour agencies" sub="7 agencies, each checked for a trade licence. Open a profile to see their packages, reviews and contact details." />
      <section className="container-x py-8">
        <div className="flex flex-col gap-3 lg:flex-row lg:items-center">
          <label className="relative lg:w-[300px]"><Search size={16} className="absolute left-4 top-[14px] text-n-500" /><input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search agencies" className="input rounded-full pl-10" /></label>
          <div className="no-scrollbar flex flex-1 gap-2 overflow-x-auto">
            {["All", ...destinations.map((x) => x.name)].map((x) => (
              <button key={x} onClick={() => setD(x)} className={`min-h-9 shrink-0 rounded-full border px-4 text-[13px] font-medium ${d === x ? "border-n-900 bg-n-900 text-white" : "border-n-300 bg-white"}`}>{x}</button>
            ))}
          </div>
          <select value={sort} onChange={(e) => setSort(e.target.value)} className="min-h-10 rounded-full border border-n-300 bg-white px-4 text-[14px] font-medium">{["Top rated", "Most reviews", "Most packages"].map((s) => <option key={s}>{s}</option>)}</select>
        </div>
        <p className="mt-6 text-[15px] font-semibold">{list.length} agencies</p>
        <div className="mt-4 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">{list.map((a) => <AgencyCard key={a.slug} a={a} />)}</div>
      </section>
    </>
  );
}
