"use client";
import { useState } from "react";
import { CheckCircle2 } from "lucide-react";
import { Btn, PageHead } from "@/components/ui";
import { agencies } from "@/lib/data";

export default function Report() {
  const [what, setWhat] = useState("Price changed after confirming");
  const [sent, setSent] = useState(false);
  return (
    <>
      <PageHead crumbs={[["Report an agency"]]} title="Report an agency" sub="Overcharged, no-show, or someone asking for money in our name? Tell us — we review every report within 48 hours." />
      <section className="container-x max-w-[760px] py-10">
        {sent ? (
          <div className="rounded-2xl border border-n-200 p-10 text-center"><CheckCircle2 size={48} className="mx-auto text-ok-600" /><h2 className="mt-3 text-[22px] font-semibold">Report submitted</h2><p className="text-n-600">Our team will call you within 48 hours.</p><Btn href="/" className="mt-5">Back to home</Btn></div>
        ) : (
          <form onSubmit={(e) => { e.preventDefault(); setSent(true); }} className="space-y-5 rounded-2xl border border-n-200 p-5 md:p-8">
            <label className="block"><span className="label">Agency</span><select className="input">{agencies.map((a) => <option key={a.slug}>{a.name}</option>)}</select></label>
            <fieldset><span className="label">What happened?</span>
              <div className="grid gap-2 sm:grid-cols-2">
                {["Price changed after confirming", "Didn’t call back", "Trip not as described", "Asked for advance and disappeared", "Other"].map((o) => (
                  <label key={o} className={`flex cursor-pointer items-center gap-2 rounded-xl border px-4 py-3 text-[14px] ${what === o ? "border-primary-700 bg-primary-50" : "border-n-300"}`}>
                    <input type="radio" name="what" checked={what === o} onChange={() => setWhat(o)} className="accent-primary-700" />{o}
                  </label>
                ))}
              </div>
            </fieldset>
            <label className="block"><span className="label">Request reference (optional)</span><input className="input" placeholder="e.g. BH-7K2QXA" /></label>
            <label className="block"><span className="label">Details</span><textarea required rows={5} className="input" placeholder="Dates, amounts, what was promised…" /></label>
            <label className="block"><span className="label">Your phone number</span><input required className="input" placeholder="01XXX-XXXXXX" /></label>
            <Btn type="submit" className="w-full sm:w-auto">Submit report</Btn>
          </form>
        )}
      </section>
    </>
  );
}
