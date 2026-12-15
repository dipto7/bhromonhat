"use client";
import { useState } from "react";
import { CheckCircle2, ChevronDown, FileText, Phone, Send } from "lucide-react";
import { Btn, PageHead } from "@/components/ui";
import { agencies } from "@/lib/data";

const lbl = "block pb-[6px] text-[14px] font-medium leading-[22.4px]";
const ico = "pointer-events-none absolute left-[14px] top-[15px] text-n-500";

export default function Report() {
  const [what, setWhat] = useState("Price changed after confirming");
  const [sent, setSent] = useState(false);
  return (
    <>
      <PageHead crumbs={[["Report an agency"]]} title="Report an agency" sub="Overcharged, no-show, or someone asking for money in bhromonhat’s name? Tell us — we review every report within 48 hours." />
      <section className="container-x pb-12 pt-8 md:pb-[88px] md:pt-10">
        <div className="mx-auto max-w-[696px]">
          {sent ? (
            <div className="rounded-2xl border border-n-200 p-10 text-center"><CheckCircle2 size={48} className="mx-auto text-[#166534]" /><h2 className="mt-3 text-[22px] font-semibold">Report submitted</h2><p className="text-n-600">Our team will call you within 48 hours.</p><Btn href="/" className="mt-5">Back to home</Btn></div>
          ) : (
            <form onSubmit={(e) => { e.preventDefault(); setSent(true); }} className="grid gap-5 rounded-2xl border border-n-200 bg-white p-5 md:p-6">
              <label className="block"><span className={lbl}>Agency</span>
                <span className="relative block">
                  <select required defaultValue="" className="field plain invalid:text-[#7c8696]"><option value="" disabled>Select an agency…</option>{agencies.map((a) => <option key={a.slug} className="text-n-900">{a.name}</option>)}</select>
                  <ChevronDown size={18} className="pointer-events-none absolute right-[14px] top-[15px] text-n-500" />
                </span>
              </label>
              <fieldset><legend className={lbl}>What happened?</legend>
                <div className="flex flex-wrap gap-2">
                  {["Price changed after confirming", "Didn’t call back", "Trip not as described", "Asked for advance and disappeared", "Other"].map((o) => (
                    <label key={o} className={`inline-flex min-h-9 cursor-pointer items-center rounded-full border px-[14px] text-[14px] font-medium has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-primary-700 ${what === o ? "border-primary-700 bg-primary-700 text-white" : "border-n-300 bg-white"}`}>
                      <input type="radio" name="what" checked={what === o} onChange={() => setWhat(o)} className="sr-only" />{o}
                    </label>
                  ))}
                </div>
              </fieldset>
              <label className="block"><span className={lbl}>Request reference <span className="text-[12px] font-normal text-n-500">(optional)</span></span><span className="relative block"><FileText size={18} className={ico} /><input className="field" placeholder="e.g. BH-7K2QXA" /></span></label>
              <label className="block"><span className={lbl}>Details</span><textarea required rows={4} className="field plain min-h-[120px] resize-y" placeholder="Dates, amounts, what was promised…" /></label>
              <label className="block"><span className={lbl}>Your phone number</span><span className="relative block"><Phone size={18} className={ico} /><input required type="tel" className="field" placeholder="01XXX-XXXXXX" /></span></label>
              <div className="flex justify-end"><button type="submit" className="inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-full bg-primary-700 px-5 text-[15px] font-semibold text-white hover:bg-primary-800 sm:w-auto">Submit report <Send size={16} /></button></div>
            </form>
          )}
        </div>
      </section>
    </>
  );
}
