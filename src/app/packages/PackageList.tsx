"use client";
import { useMemo, useState } from "react";
import { MapPin, Calendar, Users, Search, SlidersHorizontal, ArrowUpDown, ChevronLeft, ChevronRight, ChevronDown, Heart, Sun, ShoppingBag, Flag, CircleX } from "lucide-react";
import { Collapse, PackageRow, PageHead } from "@/components/ui";
import { agencies, destinations, packages } from "@/lib/data";

const TYPES = ["Family", "Couple", "Friends", "Students", "Adventure"];
const TYPE_ICON: Record<string, React.ElementType> = { Family: Users, Couple: Heart, Friends: Sun, Students: ShoppingBag, Adventure: Flag };
const PER_PAGE = 6;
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
  const [page, setPage] = useState(1);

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

  const box = "flex cursor-pointer items-center justify-between py-[5px] text-[14px] leading-[22.4px]";
  const cb = "cbx";
  const pill = (on: boolean) => `inline-flex min-h-9 items-center gap-[6px] rounded-full border px-[14px] text-[14px] font-medium leading-[22.4px] ${on ? "border-primary-700 bg-primary-700 text-white" : "border-n-300 bg-white hover:border-primary-700"}`;
  const pages = Math.max(1, Math.ceil(list.length / PER_PAGE));
  const cur = Math.min(page, pages);
  const shown = list.slice((cur - 1) * PER_PAGE, cur * PER_PAGE);

  const filters = (
    <div>
      <Collapse title={<span className="flex items-center gap-2">Trip type {types.length > 0 && <span className="grid h-[18px] min-w-[18px] place-items-center rounded-full bg-primary-700 text-[11px] font-semibold text-white">{types.length}</span>}</span>}>
        <div className="flex flex-wrap gap-2">{TYPES.map((t) => { const I = TYPE_ICON[t]; return <button key={t} onClick={() => tog(t, types, setTypes)} className={pill(types.includes(t))}><I size={14} />{t}</button>; })}</div>
      </Collapse>
      <Collapse title="Destination">
        {destinations.map((d) => (
          <label key={d.slug} className={box}>
            <span className="flex items-center gap-[10px]"><input type="checkbox" className={cb} checked={dests.includes(d.slug)} onChange={() => tog(d.slug, dests, setDests)} />{d.name}</span>
            <span className="text-[13px] text-n-500">{packages.filter((p) => p.dest === d.slug && (!types.length || types.some((t) => p.types.includes(t)))).length}</span>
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
            <span className="flex items-center gap-[10px]"><input type="checkbox" className={cb} checked={incs.includes(i)} onChange={() => tog(i, incs, setIncs)} />{i === "Hotel" ? "Hotel / stay" : i}</span>
            <span className="text-n-500">{packages.filter((p) => p.includes.includes(i)).length}</span>
          </label>
        ))}
      </Collapse>
      <Collapse title="Agency">
        {(allAg ? agencies : agencies.slice(0, 4)).map((a) => (
          <label key={a.slug} className={box}>
            <span className="flex items-center gap-[10px]"><input type="checkbox" className={cb} checked={ags.includes(a.slug)} onChange={() => tog(a.slug, ags, setAgs)} />{a.name}</span>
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

  const field = "flex min-w-0 items-center gap-2 rounded-xl px-1 py-2 sm:gap-3 sm:px-3";
  const ic = "grid size-10 shrink-0 place-items-center rounded-full bg-primary-50 text-primary-700";
  const sel = "h-7 w-full appearance-none bg-transparent text-[15px] font-semibold outline-none";

  return (
    <>
      <PageHead crumbs={[["All packages"]]} title="All tour packages" sub="23 packages from 7 agencies across Bangladesh">
        <div className="grid w-full gap-[6px] grid-cols-3 rounded-2xl border border-n-200 bg-white p-[6px] shadow-[0_1px_1px_#0f1b2d0f] sm:grid-cols-[1fr_1fr_1fr_48px] lg:w-[640px]">
          <label className={field}><span className={ic}><MapPin size={16} /></span><span className="min-w-0 flex-1"><span className="block text-[12px] leading-[14.4px] text-n-500">Destination</span>
            <select className={sel} onChange={(e) => setDests(e.target.value ? [e.target.value] : [])}><option value="">Any</option>{destinations.map((d) => <option key={d.slug} value={d.slug}>{d.name}</option>)}</select></span></label>
          <label className={`${field} sm:border-l sm:border-n-200 sm:rounded-none`}><span className={ic}><Calendar size={16} /></span><span className="min-w-0 flex-1"><span className="block text-[12px] leading-[14.4px] text-n-500">Date</span><input type="date" className={`${sel} text-[13px]`} /></span></label>
          <label className={`${field} sm:border-l sm:border-n-200 sm:rounded-none`}><span className={ic}><Users size={16} /></span><span className="min-w-0 flex-1"><span className="block text-[12px] leading-[14.4px] text-n-500">Travellers</span>
            <select className={sel} defaultValue="2 adults">{["1 adult", "2 adults", "3 adults", "4 adults", "5+ adults"].map((x) => <option key={x}>{x}</option>)}</select></span></label>
          <button aria-label="Search" className="col-span-3 grid size-12 place-items-center self-center rounded-full bg-primary-700 text-white hover:bg-primary-800 sm:col-span-1 sm:h-[60px] sm:w-12"><Search size={20} /></button>
        </div>
      </PageHead>

      <div className="container-x grid gap-7 pb-12 pt-7 md:pb-20 lg:grid-cols-[270px_1fr]">
        <aside className="no-scrollbar hidden self-start overflow-y-auto rounded-2xl border border-n-200 bg-white px-5 py-5 lg:sticky lg:top-24 lg:block lg:max-h-[calc(100vh-120px)]">
          <div className="flex h-[38px] items-center justify-between border-b border-n-200 pb-4"><b className="text-[16px] font-semibold">Filters</b><button onClick={reset} className="text-[13px] font-semibold text-primary-700">Reset</button></div>
          {filters}
        </aside>

        <div className="min-w-0">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <b className="text-[18px] font-semibold tracking-[-0.18px]">{list.length} packages</b>
            <div className="flex items-center gap-2">
              <button onClick={() => setSheet(true)} className="inline-flex min-h-10 shrink-0 items-center gap-2 rounded-full border border-n-900 px-4 text-[14px] font-medium lg:hidden"><SlidersHorizontal size={15} /> Filters{types.length + dests.length > 0 && ` (${types.length + dests.length})`}</button>
              <label className="relative inline-flex min-h-11 flex-1 items-center gap-2 rounded-xl border border-n-300 bg-white pl-3 pr-9 text-[14px] sm:flex-none">
                <ArrowUpDown size={15} className="text-n-600" /><span className="text-n-600">Sort:</span>
                <ChevronDown size={16} className="pointer-events-none absolute right-3" />
                <select value={sort} onChange={(e) => setSort(e.target.value)} className="appearance-none bg-transparent font-medium outline-none sm:min-w-[110px]">{["Popularity", "Price: low to high", "Price: high to low", "Rating"].map((s) => <option key={s}>{s}</option>)}</select>
              </label>
            </div>
          </div>
          {(types.length > 0 || dests.length > 0) && (
            <div className="flex flex-wrap items-center gap-2 pb-4 pt-3">
              {types.map((t) => <button key={t} onClick={() => tog(t, types, setTypes)} className="inline-flex h-[30px] items-center gap-[6px] rounded-full bg-n-100 px-3 text-[13px] font-medium">{t} trips <CircleX size={14} className="text-n-600" /></button>)}
              {dests.map((t) => <button key={t} onClick={() => tog(t, dests, setDests)} className="inline-flex h-[30px] items-center gap-[6px] rounded-full bg-n-100 px-3 text-[13px] font-medium">{destinations.find((d) => d.slug === t)?.name} <CircleX size={14} className="text-n-600" /></button>)}
              <button onClick={reset} className="text-[13px] font-semibold text-primary-700">Clear all</button>
            </div>
          )}
          <div className="flex flex-col gap-4">
            {shown.map((p) => <PackageRow key={p.slug} p={p} />)}
            {!list.length && <div className="rounded-2xl border border-dashed border-n-300 p-10 text-center text-n-600">No packages match these filters. <button onClick={reset} className="font-semibold text-primary-700">Reset filters</button></div>}
          </div>
          {pages > 1 && (
            <nav aria-label="Pages" className="flex justify-center gap-2 pt-7">
              <button aria-label="Previous page" disabled={cur === 1} onClick={() => setPage(cur - 1)} className="grid size-10 place-items-center rounded-xl border border-n-200 bg-white disabled:text-n-300"><ChevronLeft size={16} /></button>
              {Array.from({ length: pages }, (_, i) => i + 1).map((n) => (
                <button key={n} onClick={() => setPage(n)} aria-current={n === cur ? "page" : undefined} className={`grid size-10 place-items-center rounded-xl text-[14px] font-semibold ${n === cur ? "bg-primary-700 text-white" : "border border-n-200 bg-white"}`}>{n}</button>
              ))}
              <button aria-label="Next page" disabled={cur === pages} onClick={() => setPage(cur + 1)} className="grid size-10 place-items-center rounded-xl border border-n-200 bg-white disabled:text-n-300"><ChevronRight size={16} /></button>
            </nav>
          )}
        </div>
      </div>

      {/* 22 Filters sheet — Mobile */}
      {sheet && (
        <div className="fixed inset-0 z-50 flex items-end bg-[#0f1b2d8c] lg:hidden" onClick={() => setSheet(false)}>
          <div role="dialog" aria-modal="true" aria-label="Filters" onClick={(e) => e.stopPropagation()} className="flex max-h-[86vh] w-full flex-col rounded-t-3xl bg-white">
            <div className="mx-5 flex items-center justify-between border-b border-n-200 py-4">
              <b className="text-[16px] font-semibold">Filters</b>
              <button onClick={reset} className="text-[14px] font-semibold text-primary-700">Reset</button>
            </div>
            <div className="flex-1 overflow-y-auto px-5">{filters}</div>
            <div className="grid grid-cols-2 gap-[10px] border-t border-n-200 p-4">
              <button onClick={() => setSheet(false)} className="min-h-11 rounded-full border border-primary-900 text-[15px] font-semibold text-primary-900">Close</button>
              <button onClick={() => setSheet(false)} className="min-h-11 rounded-full bg-primary-700 text-[15px] font-semibold text-white">Show {list.length} packages</button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
