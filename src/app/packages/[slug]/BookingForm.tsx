"use client";
import { useState } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { Calendar, User, Phone, Plus, Minus, Send, PhoneCall, Info, X, Moon, Bus, BedDouble } from "lucide-react";
import { dur, tk } from "@/lib/data";

export default function BookingForm({ title, price, nights, transport, agency, img }: { title: string; price: number; nights: number; transport: string; agency: string; img: string }) {
  const router = useRouter();
  const [n, setN] = useState(2);
  const [date, setDate] = useState("2027-01-12");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [note, setNote] = useState("");
  const [showNote, setShowNote] = useState(false);
  const [review, setReview] = useState(false);
  const [err, setErr] = useState("");

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || phone.replace(/\D/g, "").length < 11) { setErr("Please add your name and an 11-digit phone number."); return; }
    setErr(""); setReview(true);
  };

  return (
    <>
      <form onSubmit={submit} className="rounded-2xl border border-n-200 bg-white p-[22px]">
        <div className="text-[12px] leading-[19.2px] text-n-500">Starts from</div>
        <div className="text-[30px] font-bold leading-[48px] tracking-[-0.6px]">{tk(price)} <span className="text-[13px] font-normal tracking-normal text-n-600">/ person</span></div>
        <div className="flex flex-wrap gap-x-[14px] pt-2 text-[13px] leading-[20.8px] text-n-600">
          <span className="inline-flex items-center gap-[5px]"><Moon size={14} />{dur(nights)}</span>
          <span className="inline-flex items-center gap-[5px]"><Bus size={14} />{transport.split(" ").slice(0, 2).join(" ")}</span>
          <span className="inline-flex items-center gap-[5px]"><BedDouble size={14} />Hotel, 3-star</span>
        </div>

        <div className="grid gap-[14px] pt-4">
          <label className="grid gap-[6px]"><span className="text-[14px] font-medium leading-[22.4px]">Travel date</span>
            <span className="relative"><Calendar size={20} strokeWidth={1.5} className="pointer-events-none absolute left-[14px] top-[14px] text-n-500" /><input type="date" value={date} onChange={(e) => setDate(e.target.value)} className="field" /></span></label>
          <div className="grid gap-[6px]"><span className="text-[14px] font-medium leading-[22.4px]">Travellers</span>
            <div className="flex h-12 items-center justify-between rounded-[10px] border border-n-200 bg-white px-1">
              <button type="button" aria-label="Fewer travellers" onClick={() => setN(Math.max(1, n - 1))} className="grid size-10 place-items-center rounded-lg hover:bg-n-100"><Minus size={16} /></button>
              <output className="text-[15px] font-semibold">{n} {n === 1 ? "adult" : "adults"}</output>
              <button type="button" aria-label="More travellers" onClick={() => setN(Math.min(20, n + 1))} className="grid size-10 place-items-center rounded-lg hover:bg-n-100"><Plus size={16} /></button>
            </div></div>
          <label className="grid gap-[6px]"><span className="text-[14px] font-medium leading-[22.4px]">Your name</span>
            <span className="relative"><User size={20} strokeWidth={1.5} className="pointer-events-none absolute left-[14px] top-[14px] text-n-500" /><input value={name} onChange={(e) => setName(e.target.value)} placeholder="e.g. Nusrat Jahan" autoComplete="name" className="field" /></span></label>
          <label className="grid gap-[6px]"><span className="text-[14px] font-medium leading-[22.4px]">Phone number</span>
            <span className="relative"><Phone size={20} strokeWidth={1.5} className="pointer-events-none absolute left-[14px] top-[14px] text-n-500" /><input value={phone} onChange={(e) => setPhone(e.target.value)} inputMode="tel" autoComplete="tel" placeholder="01XXX-XXXXXX" className="field" /></span>
            <span className="text-[12.5px] leading-5 text-n-500">The agency will call you on this number</span></label>
          <div>
            <button type="button" onClick={() => setShowNote(!showNote)} aria-expanded={showNote} className="inline-flex items-center gap-[6px] text-[14px] font-semibold leading-[22.4px] text-primary-700"><Plus size={16} className={`transition ${showNote ? "rotate-45" : ""}`} /> Add a note for the agency</button>
            {showNote && <textarea value={note} onChange={(e) => setNote(e.target.value)} rows={3} placeholder="Children’s ages, room preference, pick-up point…" className="field mt-2 min-h-[90px] !pl-[14px]" />}
          </div>
          <div className="flex items-center justify-between border-t border-dashed border-n-300 pt-[14px]">
            <span className="text-[14px] text-n-600">Estimate for {n} travellers</span><b className="text-[17px] font-bold">{tk(price * n)}</b>
          </div>
          {err && <p className="text-[13px] text-bad-600">{err}</p>}
          <button className="flex min-h-[52px] w-full items-center justify-center gap-2 rounded-full bg-primary-700 px-[26px] text-[16px] font-semibold text-white hover:bg-primary-800">Send booking request <Send size={16} /></button>
          <a href="tel:01711234567" className="flex min-h-11 w-full items-center justify-center gap-2 rounded-full bg-primary-50 px-5 text-[15px] font-semibold text-primary-700 hover:bg-primary-100">Call the agency <PhoneCall size={16} /></a>
          <p className="flex gap-[10px] rounded-xl bg-[#e0f2fe] px-[14px] py-3 text-[13px] leading-[19.5px] text-[#075985]"><Info size={16} className="mt-px shrink-0" /> Free and non-binding. Your request goes to {agency}; they’ll call to confirm the final price and payment. bhromonhat never charges you.</p>
        </div>
      </form>

      {/* 06 Booking review — Dialog */}
      {review && (
        <div className="fixed inset-0 z-50 grid place-items-end bg-[#0f1b2d8c] sm:place-items-center sm:p-4" onClick={() => setReview(false)}>
          <div role="dialog" aria-modal="true" aria-label="Review your request" onClick={(e) => e.stopPropagation()} className="flex max-h-[688px] w-full max-w-[560px] flex-col overflow-hidden rounded-t-3xl bg-white shadow-[0_24px_60px_-16px_#0f1b2d47] sm:rounded-3xl">
            <div className="flex items-center justify-between border-b border-n-200 px-5 py-[18px]">
              <h3 className="text-[18px] font-semibold leading-[25.2px] tracking-[-0.18px]">Review your request</h3>
              <button aria-label="Close" onClick={() => setReview(false)} className="grid size-10 place-items-center rounded-full border border-n-200 bg-white"><X size={20} /></button>
            </div>
            <div className="overflow-y-auto p-5">
              <div className="flex items-center gap-[14px]">
                <div className="relative h-16 w-[84px] shrink-0 overflow-hidden rounded-[10px]"><Image src={img} alt="" fill sizes="84px" className="object-cover" /></div>
                <div><b className="block text-[15px] font-bold leading-6">{title}</b><span className="text-[12px] leading-[16.8px] text-n-500">{agency} · {dur(nights)}</span></div>
              </div>
              <dl className="grid grid-cols-2 gap-x-6 gap-y-[14px] pt-4">
                {[["Travel date", new Date(date).toLocaleDateString("en-GB", { weekday: "short", day: "numeric", month: "short", year: "numeric" }).replace(/,/g, "").replace(/^(\w+)/, "$1,")], ["Travellers", `${n} ${n === 1 ? "adult" : "adults"}`], ["Name", name], ["Phone", phone], ["Estimated total", tk(price * n)], ["You pay now", "Nothing"], ...(note ? [["Note", note]] : [])].map(([k, v]) => (
                  <div key={k}><dt className="text-[12.5px] leading-5 text-n-500">{k}</dt><dd className={`pt-[2px] text-[14.5px] font-semibold leading-[23.2px] ${k === "You pay now" ? "text-[#166534]" : ""}`}>{v}</dd></div>
                ))}
              </dl>
              <p className="mt-4 flex gap-[10px] rounded-xl bg-[#e0f2fe] px-[14px] py-3 text-[13px] leading-[19.5px] text-[#075985]"><Info size={16} className="mt-px shrink-0" /> {agency} will call you within 1 hour during office hours to confirm price, rooms and payment.</p>
            </div>
            <div className="flex justify-end gap-[10px] border-t border-n-200 px-5 py-4">
              <button onClick={() => setReview(false)} className="min-h-11 rounded-full border border-primary-900 bg-white px-5 text-[15px] font-semibold text-primary-900">Edit</button>
              <button onClick={() => router.push(`/request-sent?n=${n}`)} className="inline-flex min-h-11 items-center gap-2 rounded-full bg-primary-700 px-5 text-[15px] font-semibold text-white hover:bg-primary-800">Confirm &amp; send <Send size={16} /></button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
