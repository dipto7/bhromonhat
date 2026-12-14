"use client";
import { useRouter } from "next/navigation";
import { MapPin, Navigation, Calendar, Wallet, ArrowRight } from "lucide-react";
import { destinations } from "@/lib/data";

export default function HeroSearch() {
  const router = useRouter();
  const field = "flex items-center gap-3 rounded-xl px-3 py-2";
  const ic = "grid size-10 shrink-0 place-items-center rounded-full bg-primary-50 text-primary-700";
  const sel = "w-full appearance-none bg-transparent text-[15px] font-semibold outline-none";
  return (
    <form
      onSubmit={(e) => { e.preventDefault(); router.push("/packages"); }}
      className="grid gap-[6px] rounded-2xl border border-n-200 bg-white p-[10px] shadow-[0_24px_30px_-6px_#0f1b2d47] md:grid-cols-2 lg:grid-cols-[1fr_1fr_1fr_1fr_171px]"
    >
      <label className={field}>
        <span className={ic}><MapPin size={16} /></span>
        <span className="flex-1"><span className="block text-[12px] text-n-500">From</span>
          <select className={sel} defaultValue="Dhaka">{["Dhaka", "Chattogram", "Sylhet", "Khulna", "Rajshahi"].map((c) => <option key={c}>{c}</option>)}</select></span>
      </label>
      <label className={`${field} lg:border-l lg:border-n-200 lg:rounded-none`}>
        <span className={ic}><Navigation size={16} /></span>
        <span className="flex-1"><span className="block text-[12px] text-n-500">Where to</span>
          <select className={sel}><option>Any destination</option>{destinations.map((d) => <option key={d.slug}>{d.name}</option>)}</select></span>
      </label>
      <label className={`${field} lg:border-l lg:border-n-200 lg:rounded-none`}>
        <span className={ic}><Calendar size={16} /></span>
        <span className="flex-1"><span className="block text-[12px] text-n-500">Travel date</span>
          <input type="date" className={`${sel} text-[14px]`} /></span>
      </label>
      <label className={`${field} lg:border-l lg:border-n-200 lg:rounded-none`}>
        <span className={ic}><Wallet size={16} /></span>
        <span className="flex-1"><span className="block text-[12px] text-n-500">Budget</span>
          <select className={sel}><option>Any budget</option><option>Under ৳8,000</option><option>৳8,000 – ৳12,000</option><option>৳12,000 – ৳20,000</option><option>৳20,000+</option></select></span>
      </label>
      <button className="flex min-h-14 items-center justify-center gap-2 rounded-xl bg-primary-700 px-5 text-[15px] font-semibold text-white hover:bg-primary-800 md:col-span-2 lg:col-span-1">
        Find packages <ArrowRight size={16} />
      </button>
    </form>
  );
}
