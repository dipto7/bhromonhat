"use client";
import { useState } from "react";
import { Phone, MessageCircle, Mail, MapPin, CheckCircle2, Send } from "lucide-react";
import { Btn, PageHead } from "@/components/ui";

export default function Contact() {
  const [who, setWho] = useState("Traveller");
  const [msg, setMsg] = useState("");
  const [sent, setSent] = useState(false);
  return (
    <>
      <PageHead crumbs={[["Contact"]]} title="Get in touch" sub="Questions about bhromonhat, listing your agency, or a problem with a trip — we usually reply the same day." />
      <section className="container-x grid gap-8 py-10 lg:grid-cols-[1fr_380px]">
        <form onSubmit={(e) => { e.preventDefault(); setSent(true); }} className="rounded-2xl border border-n-200 p-5 md:p-8">
          {sent ? (
            <div className="py-10 text-center"><CheckCircle2 size={48} className="mx-auto text-ok-600" /><h2 className="mt-3 text-[22px] font-semibold">Message sent</h2><p className="text-n-600">We’ll get back to you within a few hours.</p></div>
          ) : (<>
            <h2 className="text-[22px] font-semibold">Send us a message</h2>
            <div className="mt-5"><span className="label">I am a</span>
              <div className="inline-flex rounded-full bg-n-100 p-1">{["Traveller", "Tour agency"].map((x) => <button type="button" key={x} onClick={() => setWho(x)} className={`min-h-9 rounded-full px-5 text-[14px] font-medium ${who === x ? "bg-white shadow-sm" : "text-n-600"}`}>{x}</button>)}</div>
            </div>
            <div className="mt-5 grid gap-5 md:grid-cols-2">
              <label><span className="label">Full name</span><input required className="input" placeholder="e.g. Nusrat Jahan" /></label>
              <label><span className="label">Phone number</span><input required className="input" placeholder="+880 1XXX-XXXXXX" /></label>
              <label className="md:col-span-2"><span className="label">Email (optional)</span><input type="email" className="input" placeholder="you@example.com" /></label>
              <label className="md:col-span-2"><span className="label">Message</span><textarea required rows={5} maxLength={500} value={msg} onChange={(e) => setMsg(e.target.value)} className="input" placeholder="Tell us how we can help…" /><span className="mt-1 block text-right text-[12px] text-n-500">{msg.length} / 500</span></label>
            </div>
            <div className="mt-4 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <span className="text-[12px] text-n-500">By sending, you agree to be contacted about your message.</span>
              <Btn type="submit">Send message <Send size={16} /></Btn>
            </div>
          </>)}
        </form>
        <aside className="space-y-3">
          {[[Phone, "Hotline", "09678-112233", "Sat–Thu, 9 AM – 9 PM"], [MessageCircle, "WhatsApp", "+880 1810-112233", "Replies within 2 hours"], [Mail, "Email", "hello@bhromonhat.com", "For partnerships & press"], [MapPin, "Office", "House 27, Road 11, Banani, Dhaka 1213", "Visits by appointment"]].map(([I, t, v, s]) => {
            const Ic = I as React.ElementType;
            return (
              <div key={t as string} className="flex gap-4 rounded-2xl border border-n-200 p-4">
                <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-primary-50 text-primary-700"><Ic size={18} /></span>
                <div><span className="text-[12px] text-n-500">{t as string}</span><b className="block text-[15px]">{v as string}</b><span className="text-[12px] text-n-500">{s as string}</span></div>
              </div>
            );
          })}
          <div className="rounded-2xl bg-primary-50 p-5">
            <b className="text-[15px]">Question about a booking?</b>
            <p className="mt-1 text-[13px] text-n-600">Prices, dates and payments are handled by the agency. Your request page has their phone number.</p>
            <Btn href="/my-requests" variant="outline" className="mt-3 !min-h-10 !text-[14px]">Go to my requests</Btn>
          </div>
        </aside>
      </section>
    </>
  );
}
