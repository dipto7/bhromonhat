"use client";
import { useState } from "react";
import Link from "next/link";
import { Phone, MessageCircle, Mail, MapPin, CheckCircle2, Send, User, Building2, Info, ArrowRight } from "lucide-react";
import { PageHead } from "@/components/ui";

const lbl = "block pb-[6px] text-[14px] font-medium leading-[22.4px]";
const ico = "pointer-events-none absolute left-[14px] top-[15px] text-n-500";

export default function Contact() {
  const [who, setWho] = useState("Traveller");
  const [msg, setMsg] = useState("");
  const [sent, setSent] = useState(false);
  return (
    <>
      <PageHead crumbs={[["Contact"]]} title="Get in touch" sub="Questions about bhromonhat, listing your agency, or a problem with a request? Send us a message — a real person replies within one working day." />
      <section className="container-x grid items-start gap-5 pb-12 pt-8 md:pb-[88px] md:pt-10 lg:grid-cols-[1fr_1fr]">
        <form onSubmit={(e) => { e.preventDefault(); setSent(true); }} className="rounded-2xl border border-n-200 bg-white p-5 md:p-8">
          {sent ? (
            <div className="py-10 text-center"><CheckCircle2 size={48} className="mx-auto text-[#166534]" /><h2 className="mt-3 text-[22px] font-semibold">Message sent</h2><p className="text-n-600">A real person will reply within one working day.</p></div>
          ) : (<>
            <h2 className="text-[22px] font-semibold leading-[28.6px] tracking-[-0.22px]">Send us a message</h2>
            <div className="pt-5"><span className={lbl}>I am a</span>
              <div className="flex gap-2">{([["Traveller", User], ["Tour agency", Building2]] as const).map(([x, I]) => <button type="button" key={x} onClick={() => setWho(x)} className={`inline-flex min-h-9 items-center gap-2 rounded-full border px-[14px] text-[14px] font-medium ${who === x ? "border-primary-700 bg-primary-700 text-white" : "border-n-300 bg-white"}`}><I size={15} />{x}</button>)}</div>
            </div>
            <div className="grid gap-5 pt-5 md:grid-cols-2">
              <label><span className={lbl}>Full name</span><span className="relative block"><User size={18} className={ico} /><input required className="field" placeholder="e.g. Nusrat Jahan" /></span></label>
              <label><span className={lbl}>Phone number</span><span className="relative block"><Phone size={18} className={ico} /><input required type="tel" className="field" placeholder="+880 1XXX-XXXXXX" /></span></label>
              <label className="md:col-span-2"><span className={lbl}>Email <span className="text-[12px] font-normal text-n-500">(optional)</span></span><span className="relative block"><Mail size={18} className={ico} /><input type="email" className="field" placeholder="you@example.com" /></span></label>
              <label className="md:col-span-2"><span className={lbl}>Message</span><textarea required rows={4} maxLength={500} value={msg} onChange={(e) => setMsg(e.target.value)} className="field plain min-h-[120px] resize-y" placeholder="Tell us how we can help…" /><span className="block pt-[6px] text-[12px] text-n-500">{msg.length} / 500</span></label>
            </div>
            <p className="pt-4 text-[12px] text-n-500">By sending, you agree to be contacted about your message.</p>
            <button type="submit" className="mt-4 inline-flex min-h-11 items-center gap-2 rounded-full bg-primary-700 px-5 text-[15px] font-semibold text-white hover:bg-primary-800">Send message <Send size={16} /></button>
          </>)}
        </form>
        <aside className="grid gap-3">
          {([[Phone, "Hotline", "09678-112233", "Sat–Thu, 9 AM – 9 PM"], [MessageCircle, "WhatsApp", "+880 1810-112233", "Replies within 2 hours"], [Mail, "Email", "hello@bhromonhat.com", "For partnerships & press"], [MapPin, "Office", "House 27, Road 11, Banani, Dhaka 1213", "Visits by appointment"]] as const).map(([I, t, v, s]) => (
            <div key={t} className="flex gap-[14px] rounded-2xl border border-n-200 bg-white p-[18px]">
              <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-primary-50 text-primary-700"><I size={18} /></span>
              <div className="min-w-0"><span className="block text-[12px] text-n-500">{t}</span><b className="block break-words pt-[2px] text-[17px] font-bold leading-6">{v}</b><span className="block pt-1 text-[12.5px] text-n-500">{s}</span></div>
            </div>
          ))}
          <div className="flex gap-3 rounded-2xl bg-[#e0f2fe] p-[18px] text-[#075985]">
            <Info size={18} className="mt-[2px] shrink-0" />
            <div>
              <b className="block text-[14px] font-semibold">Question about a booking?</b>
              <p className="pt-1 text-[13.5px] leading-[21px]">Prices, dates and payments are handled by the agency. Call them from the package page for the fastest answer.</p>
              <Link href="/my-requests" className="mt-2 inline-flex items-center gap-1 text-[14px] font-semibold text-primary-700">Go to my requests <ArrowRight size={14} /></Link>
            </div>
          </div>
        </aside>
      </section>
    </>
  );
}
