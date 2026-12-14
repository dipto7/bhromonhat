"use client";
import { useMemo, useState } from "react";
import { MapPin, Calendar, Users, Search, SlidersHorizontal, X, ArrowUpDown, ChevronLeft, ChevronRight } from "lucide-react";
import { Collapse, PackageRow, PageHead } from "@/components/ui";
import { agencies, destinations, packages } from "@/lib/data";

const TYPES = ["Family", "Couple", "Friends", "Students", "Adventure"];
const INCS = ["Hotel", "All meals", "Transport", "Tour guide"];

export default function PackageList() {
  const [types, setTypes] = useState<string[]>(["Family"]);
  const [dests, setDests] = useState<string[]>([]);
  const [incs, setIncs] = useState<string[]>([]);
  const [ags, setAgs] = useState<string[]>([]);
  const [durs, setDurs] = useState<string[]>([]);
  const [maxP, setMaxP] = useState(20000);
  const [minR, setMinR] = useState(0);
  const [sort, setSort] = useState("Popularity");
  const [sheet, setSheet] = useState(false);
  const [allAg, setAllAg] = useState(false);

  const tog = (v: string, arr: string[], set: (x: string[]) => void) => set(arr.includes(v) ? arr.filter((x) => x !== v) : [...arr, v]);
  const reset = () => { setTypes([]); setDests([]); setIncs([]); setAgs([]); setDurs([]); setMaxP(20000); setMinR(0); };

  const list = useMemo(() => {
    let l = packages.filter((p) =>
      (!types.length || types.some((t) => p.types.includes(t))) &&
      (!dests.length || dests.includes(p.dest)) &&
      (!ags.length || ags.includes(p.agency)) &&
      (!incs.length || incs.every((i) => p.includes.includes(i) || (i === "Hotel" && p.includes.includes("Resort")))) &&
      (!durs.length || durs.some((d) => (d === "1–2 days" ? p.nights < 2 : d === "3–4 days" ? p.nights >= 2 && p.nights <= 3 : p.nights >= 4))) &&
      (maxP >= 20000 || p.price <= maxP) && p.rating >= minR
    );
    if (sort === "Price: low to high") l = [...l].sort((a, b) => a.price - b.price);
    if (sort === "Price: high to low") l = [...l].sort((a, b) => b.price - a.price);
    if (sort === "Rating") l = [...l].sort((a, b) => b.rating - a.rating);
    return l;
  }, [types, dests, ags, incs, durs, maxP, minR, sort]);

  const box = "flex cursor-pointer items-center justify-between py-[6px] text-[14px]";
  const pill = (on: boolean) => `inline-flex min-h-8 items-center rounded-full border px-3 text-[13px] font-medium ${on ? "border-primary-700 bg-primary-700 text-white" : "border-n-300 bg-white"}`;

  const filters = (
    <div>
      <Collapse title={<span className="flex items-center gap-2">Trip type {types.length > 0 && <span className="grid size-5 place-items-center rounded-full bg-primary-700 text-[11px] text-white">{types.length}</span>}</span>}>
        <div className="flex flex-wrap gap-2">{TYPES.map((t) => <button key={t} onClick={() => tog(t, types, setTypes)} className={pill(types.includes(t))}>{t}</button>)}</div>
      </Collapse>
      <Collapse title="Destination">
        {destinations.map((d) => (
          <label key={d.slug} className={box}>
            <span className="flex items-center gap-2"><input type="checkbox" className="size-4 accent-primary-700" checked={dests.includes(d.slug)} onChange={() => tog(d.slug, dests, setDests)} />{d.name}</span>
            <span className="text-n-500">{packages.filter((p) => p.dest === d.slug).length}</span>
          </label>
        ))}
      </Collapse>
      <Collapse title="Budget per person">
        <input type="range" min={5000} max={20000} step={500} value={maxP} onChange={(e) => setMaxP(+e.target.value)} className="w-full accent-primary-700" />
        <div className="mt-2 flex justify-between text-[13px]">
          <span><span className="block text-n-500">Min price</span>৳5,000</span>
          <span className="text-right"><span className="block text-n-500">Max price</span>{maxP >= 20000 ? "৳20,000+" : "৳" + maxP.toLocaleString("en-IN")}</span>
        </div>
      </Collapse>
      <Collapse title="Duration">
        <div className="flex flex-wrap gap-2">{["1–2 days", "3–4 days", "5+ days"].map((t) => <button key={t} onClick={() => tog(t, durs, setDurs)} className={pill(durs.includes(t))}>{t}</button>)}</div>
      </Collapse>
      <Collapse title="What’s included">
        {INCS.map((i) => (
          <label key={i} className={box}>
            <span className="flex items-center gap-2"><input type="checkbox" className="size-4 accent-primary-700" checked={incs.includes(i)} onChange={() => tog(i, incs, setIncs)} />{i === "Hotel" ? "Hotel / stay" : i}</span>
            <span className="text-n-500">{packages.filter((p) => p.includes.includes(i)).length}</span>
          </label>
        ))}
      </Collapse>
      <Collapse title="Agency">
        {(allAg ? agencies : agencies.slice(0, 4)).map((a) => (
          <label key={a.slug} className={box}>
            <span className="flex items-center gap-2"><input type="checkbox" className="size-4 accent-primary-700" checked={ags.includes(a.slug)} onChange={() => tog(a.slug, ags, setAgs)} />{a.name}</span>
            <span className="text-n-500">{packages.filter((p) => p.agency === a.slug).length}</span>
          </label>
        ))}
        {!allAg && <button onClick={() => setAllAg(true)} className="mt-1 text-[13px] font-semibold text-primary-700">Show 3 more agencies</button>}
      </Collapse>
      <Collapse title="Minimum rating">
        <div className="flex flex-wrap gap-2">{[0, 4.5, 4.7, 4.8].map((r) => <button key={r} onClick={() => setMinR(r)} className={pill(minR === r)}>{r ? `${r}+` : "Any"}</button>)}</div>
      </Collapse>
    </div>
  );

  const field = "flex flex-1 items-center gap-3 px-3 py-2";
  const ic = "grid size-9 shrink-0 place-items-center rounded-full bg-primary-50 text-primary-700";

  return (
    <>
      <PageHead crumbs={[["All packages"]]} title="All tour packages" sub="23 packages from 7 agencies across Bangladesh">
        <div className="flex w-full flex-col gap-1 rounded-2xl border border-n-200 bg-white p-2 sm:flex-row sm:items-center lg:w-[600px]">
          <label className={field}><span className={ic}><MapPin size={15} /></span><span className="flex-1"><span className="block text-[12px] text-n-500">Destination</span>
            <select className="w-full bg-transparent text-[14px] font-semibold outline-none" onChange={(e) => setDests(e.target.value ? [e.target.value] : [])}><option value="">Any</option>{destinations.map((d) => <option key={d.slug} value={d.slug}>{d.name}</option>)}</select></span></label>
          <label className={`${field} sm:border-l sm:border-n-200`}><span className={ic}><Calendar size={15} /></span><span className="flex-1"><span className="block text-[12px] text-n-500">Date</span><input type="date" className="w-full bg-transparent text-[13px] font-semibold outline-none" /></span></label>
          <label className={`${field} sm:border-l sm:border-n-200`}><span className={ic}><Users size={15} /></span><span className="flex-1"><span className="block text-[12px] text-n-500">Travellers</span>
            <select className="w-full bg-transparent text-[14px] font-semibold outline-none" defaultValue="2 adults">{["1 adult", "2 adults", "3 adults", "4 adults", "5+ adults"].map((x) => <option key={x}>{x}</option>)}</select></span></label>
          <button aria-label="Search" className="grid h-11 place-items-center rounded-full bg-primary-700 text-white sm:size-11"><Search size={18} /></button>
        </div>
      </PageHead>

      <div className="container-x grid gap-6 py-8 lg:grid-cols-[250px_1fr]">
        <aside className="hidden self-start rounded-2xl border border-n-200 px-4 py-2 lg:sticky lg:top-24 lg:block">
          <div className="flex items-center justify-between border-b border-n-200 py-3"><b>Filters</b><button onClick={reset} className="text-[13px] font-semibold text-primary-700">Reset</button></div>
          {filters}
        </aside>

        <div className="min-w-0">
          <div className="flex items-center justify-between gap-3">
            <b className="text-[16px]">{list.length} packages</b>
            <div className="flex items-center gap-2">
              <button onClick={() => setSheet(true)} className="inline-flex min-h-10 items-center gap-2 rounded-full border border-n-300 px-4 text-[14px] font-medium lg:hidden"><SlidersHorizontal size={15} /> Filters</button>
              <label className="inline-flex min-h-10 items-center gap-2 rounded-full border border-n-300 px-3 text-[14px]">
                <ArrowUpDown size={15} /><span className="hidden text-n-500 sm:inline">Sort:</span>
                <select value={sort} onChange={(e) => setSort(e.target.value)} className="bg-transparent font-medium outline-none">{["Popularity", "Price: low to high", "Price: high to low", "Rating"].map((s) => <option key={s}>{s}</option>)}</select>
              </label>
            </div>
          </div>
          {(types.length > 0 || dests.length > 0) && (
            <div className="mt-3 flex flex-wrap items-center gap-2">
              {types.map((t) => <button key={t} onClick={() => tog(t, types, setTypes)} className="inline-flex items-center gap-1 rounded-full bg-primary-50 px-3 py-1 text-[13px] font-medium text-primary-900">{t} trips <X size={13} /></button>)}
              {dests.map((t) => <button key={t} onClick={() => tog(t, dests, setDests)} className="inline-flex items-center gap-1 rounded-full bg-primary-50 px-3 py-1 text-[13px] font-medium text-primary-900">{destinations.find((d) => d.slug === t)?.name} <X size={13} /></button>)}
              <button onClick={reset} className="text-[13px] font-semibold text-primary-700">Clear all</button>
            </div>
          )}
          <div className="mt-4 flex flex-col gap-4">
            {list.map((p) => <PackageRow key={p.slug} p={p} />)}
            {!list.length && <div className="rounded-2xl border border-dashed border-n-300 p-10 text-center text-n-600">No packages match these filters. <button onClick={reset} className="font-semibold text-primary-700">Reset filters</button></div>}
          </div>
          <div className="mt-8 flex justify-center gap-2">
            <button aria-label="Previous" className="grid size-10 place-items-center rounded-full border border-n-200 text-n-500"><ChevronLeft size={16} /></button>
            <button className="grid size-10 place-items-center rounded-full bg-primary-700 font-semibold text-white">1</button>
            <button className="grid size-10 place-items-center rounded-full border border-n-200 font-semibold">2</button>
            <button aria-label="Next" className="grid size-10 place-items-center rounded-full border border-n-200"><ChevronRight size={16} /></button>
          </div>
        </div>
      </div>

      {/* 22 Filters sheet — Mobile */}
      {sheet && (
        <div className="fixed inset-0 z-50 flex items-end bg-black/40 lg:hidden" onClick={() => setSheet(false)}>
          <div onClick={(e) => e.stopPropagation()} className="flex max-h-[90vh] w-full flex-col rounded-t-3xl bg-white">
            <div className="flex items-center justify-between border-b border-n-200 px-5 py-4">
              <button onClick={reset} className="text-[14px] font-semibold text-primary-700">Reset</button>
              <b>Filters</b>
              <button aria-label="Close" onClick={() => setSheet(false)} className="grid size-9 place-items-center rounded-full bg-n-100"><X size={16} /></button>
            </div>
            <div className="flex-1 overflow-y-auto px-5">{filters}</div>
            <div className="border-t border-n-200 p-4">
              <button onClick={() => setSheet(false)} className="min-h-12 w-full rounded-full bg-primary-700 font-semibold text-white">Show {list.length} packages</button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
