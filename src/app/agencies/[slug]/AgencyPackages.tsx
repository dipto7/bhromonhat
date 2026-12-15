"use client";
import { useState } from "react";
import { PackageCard } from "@/components/ui";
import { destinations, type Pkg } from "@/lib/data";

export default function AgencyPackages({ list }: { list: Pkg[] }) {
  const [f, setF] = useState("all");
  const ds = destinations.filter((d) => list.some((p) => p.dest === d.slug));
  const shown = f === "all" ? list : list.filter((p) => p.dest === f);
  const pill = (on: boolean) => `min-h-9 shrink-0 rounded-full border px-[14px] text-[14px] font-medium ${on ? "border-primary-700 bg-primary-700 text-white" : "border-n-300 bg-white hover:border-primary-700"}`;
  return (
    <>
      <div className="flex flex-wrap gap-2 pt-4">
        <button onClick={() => setF("all")} className={pill(f === "all")}>All ({list.length})</button>
        {ds.map((d) => <button key={d.slug} onClick={() => setF(d.slug)} className={pill(f === d.slug)}>{d.name} ({list.filter((p) => p.dest === d.slug).length})</button>)}
      </div>
      <div className="grid gap-4 pt-4 sm:grid-cols-2 xl:grid-cols-3">{shown.map((p) => <PackageCard key={p.slug} p={p} />)}</div>
    </>
  );
}
