"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { Calendar, Users, User, Phone, Plus, Send, PhoneCall, Info, X, ShieldCheck } from "lucide-react";
import { dur, tk } from "@/lib/data";

export default function BookingForm({ title, price, nights, transport, agency }: { title: string; price: number; nights: number; transport: string; agency: string }) {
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
      <form onSubmit={submit} className="rounded-2xl border border-n-200 bg-white p-5 shadow-[0_12px_30px_-16px_#0f1b2d40]">
        <div className="text-[12px] text-n-500">Starts from</div>
        <div className="text-[28px] font-bold leading-tight">{tk(price)} <span className="text-[13px] font-normal text-n-500">/ person</span></div>
        <div className="mt-1 text-[12px] text-n-500">{dur(nights)} · {transport.split(" ")[0]} {transport.split(" ")[1]} · Hotel, 3-star</div>

        <div className="mt-4 space-y-3">
          <div><span className="label">Travel date</span>
            <div className="relative"><Calendar size={16} className="absolute left-3 top-[14px] text-n-500" /><input type="date" value={date} onChange={(e) => setDate(e.target.value)} className="input pl-9" /></div></div>
          <div><span className="label">Travellers</span>
            <div className="flex items-center justify-between rounded-xl border border-n-300 px-2 py-1">
              <button type="button" onClick={() => setN(Math.max(1, n - 1))} className="grid size-9 place-items-center rounded-full bg-n-100 text-lg">−</button>
              <span className="flex items-center gap-2 text-[15px] font-semibold"><Users size={15} />{n} {n === 1 ? "adult" : "adults"}</span>
              <button type="button" onClick={() => setN(Math.min(20, n + 1))} className="grid size-9 place-items-center rounded-full bg-n-100 text-lg">+</button>
            </div></div>
          <div><span className="label">Your name</span>
            <div className="relative"><User size={16} className="absolute left-3 top-[14px] text-n-500" /><input value={name} onChange={(e) => setName(e.target.value)} placeholder="e.g. Nusrat Jahan" className="input pl-9" /></div></div>
          <div><span className="label">Phone number</span>
            <div className="relative"><Phone size={16} className="absolute left-3 top-[14px] text-n-500" /><input value={phone} onChange={(e) => setPhone(e.target.value)} inputMode="tel" placeholder="01XXX-XXXXXX" className="input pl-9" /></div>
            <p className="mt-1 text-[12px] text-n-500">The agency will call you on this number</p></div>
          {showNote ? (
            <textarea value={note} onChange={(e) => setNote(e.target.value)} rows={3} placeholder="Children’s ages, room preference, pick-up point…" className="input" />
          ) : (
            <button type="button" onClick={() => setShowNote(true)} className="inline-flex items-center gap-1 text-[13px] font-semibold text-primary-700"><Plus size={14} /> Add a note for the agency</button>
          )}
        </div>

        <div className="mt-4 flex items-center justify-between border-t border-n-200 pt-4 text-[14px]">
          <span className="text-n-600">Estimate for {n} travellers</span><b className="text-[17px]">{tk(price * n)}</b>
        </div>
        {err && <p className="mt-2 text-[13px] text-bad-600">{err}</p>}
        <button className="mt-3 flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-primary-700 font-semibold text-white hover:bg-primary-800">Send booking request <Send size={16} /></button>
        <a href="tel:01711234567" className="mt-2 flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-primary-50 font-semibold text-primary-700"><PhoneCall size={16} /> Call the agency</a>
        <p className="mt-3 flex gap-2 rounded-xl bg-primary-50 p-3 text-[12px] leading-[18px] text-primary-900"><Info size={16} className="shrink-0" /> Free and non-binding. Your request goes to {agency}. They call you to confirm the final price and dates — nothing is charged now.</p>
      </form>

      {/* 06 Booking review — Dialog */}
      {review && (
        <div className="fixed inset-0 z-50 grid place-items-end bg-[#0f1b2d99] sm:place-items-center sm:p-4" onClick={() => setReview(false)}>
          <div role="dialog" aria-label="Review your request" onClick={(e) => e.stopPropagation()} className="w-full max-w-[520px] rounded-t-3xl bg-white p-6 sm:rounded-3xl">
            <div className="flex items-start justify-between">
              <div><h2 className="text-[22px] font-semibold">Review your request</h2><p className="text-[14px] text-n-600">Check the details before it goes to {agency}.</p></div>
              <button aria-label="Close" onClick={() => setReview(false)} className="grid size-9 place-items-center rounded-full bg-n-100"><X size={16} /></button>
            </div>
            <dl className="mt-5 divide-y divide-n-200 rounded-2xl border border-n-200 text-[14px]">
              {[["Package", title], ["Agency", agency], ["Travel date", new Date(date).toDateString()], ["Travellers", `${n} adults`], ["Name", name], ["Phone", phone], ...(note ? [["Note", note]] : []), ["Estimated total", tk(price * n)], ["Paid on bhromonhat", "Nothing — pay the agency"]].map(([k, v]) => (
                <div key={k} className="flex justify-between gap-4 px-4 py-3"><dt className="text-n-600">{k}</dt><dd className="text-right font-semibold">{v}</dd></div>
              ))}
            </dl>
            <p className="mt-4 flex gap-2 text-[12px] text-n-600"><ShieldCheck size={16} className="shrink-0 text-ok-600" /> Never pay anyone who contacts you claiming to be from bhromonhat.</p>
            <div className="mt-5 flex flex-col-reverse gap-2 sm:flex-row">
              <button onClick={() => setReview(false)} className="min-h-12 flex-1 rounded-full border border-n-300 font-semibold">Edit</button>
              <button onClick={() => router.push(`/request-sent?n=${n}`)} className="min-h-12 flex-1 rounded-full bg-primary-700 font-semibold text-white">Confirm &amp; send</button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
