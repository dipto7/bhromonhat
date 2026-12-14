"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { Check, Save, ArrowLeft, ArrowRight } from "lucide-react";
import { PageHead } from "@/components/ui";

const STEPS = ["Agency details", "Contact person", "Trips & services", "Review & submit"];

function F({ l, p, d, hint }: { l: string; p?: string; d?: string; hint?: string }) {
  return (
    <label className="block"><span className="label">{l}</span><input className="input" placeholder={p} defaultValue={d} />{hint && <span className="mt-1 block text-[12px] text-n-500">{hint}</span>}</label>
  );
}

export default function Join() {
  const router = useRouter();
  const [step, setStep] = useState(0);

  return (
    <>
      <PageHead crumbs={[["Join as an agency"]]} title="List your agency on bhromonhat" sub="Free to list. Travellers send requests to you by phone — you settle the price and payment your way." />
      <section className="container-x grid gap-8 py-10 lg:grid-cols-[260px_1fr]">
        <aside>
          <ol className="flex gap-2 overflow-x-auto lg:flex-col lg:gap-1">
            {STEPS.map((s, i) => (
              <li key={s} className={`flex shrink-0 items-center gap-3 rounded-xl px-3 py-3 text-[14px] font-medium ${i === step ? "bg-primary-50 text-primary-700" : "text-n-600"}`}>
                <span className={`grid size-7 place-items-center rounded-full text-[12px] font-bold ${i < step ? "bg-ok-600 text-white" : i === step ? "bg-primary-700 text-white" : "bg-n-100"}`}>{i < step ? <Check size={14} /> : i + 1}</span>
                <span className={i === step ? "" : "hidden lg:inline"}>{s}</span>
              </li>
            ))}
          </ol>
          <p className="mt-4 hidden items-center gap-2 text-[12px] text-n-500 lg:flex"><Save size={14} /> Your draft is saved on this device as you type.</p>
        </aside>

        <form onSubmit={(e) => { e.preventDefault(); if (step < 3) setStep(step + 1); else router.push("/join/received"); }} className="rounded-2xl border border-n-200 p-5 md:p-8">
          <span className="text-[12px] font-semibold text-primary-700">Step {step + 1} of 4</span>
          <h2 className="mt-1 text-[22px] font-semibold">{STEPS[step]}</h2>
          <div className="mt-6 grid gap-5 md:grid-cols-2">
            {step === 0 && (<>
              <div className="md:col-span-2"><F l="Agency name" d="Green Hill Tours" /></div>
              <label className="block"><span className="label">Head office city</span><select className="input">{["Dhaka", "Chattogram", "Cox's Bazar", "Sylhet", "Khulna"].map((c) => <option key={c}>{c}</option>)}</select></label>
              <F l="Year started" d="2018" />
              <F l="Trade licence number" d="TRAD/BDB/004512/2025" />
              <F l="TOAB membership no. (optional)" p="If you have one" />
            </>)}
            {step === 1 && (<>
              <F l="Full name" d="Rakib Hasan" /><F l="Designation" p="e.g. Owner, Manager" />
              <F l="Phone number" d="01822-345678" hint="Our partner team will call this number" /><F l="Email" p="you@agency.com" />
            </>)}
            {step === 2 && (<>
              <div className="md:col-span-2"><span className="label">Destinations you run trips to</span>
                <div className="flex flex-wrap gap-2">{["Cox's Bazar", "Saint Martin", "Sylhet", "Sundarbans", "Bandarban", "Kuakata"].map((d) => <label key={d} className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-n-300 px-3 py-2 text-[14px]"><input type="checkbox" className="accent-primary-700" />{d}</label>)}</div></div>
              <F l="Number of packages" p="e.g. 5" /><F l="Typical price range" p="e.g. ৳7,000 – ৳15,000" />
              <label className="block md:col-span-2"><span className="label">Short description</span><textarea rows={4} className="input" placeholder="What kind of trips do you run?" /></label>
            </>)}
            {step === 3 && (
              <div className="space-y-3 text-[14px] md:col-span-2">
                {[["Agency", "Green Hill Tours · Dhaka · since 2018"], ["Licence", "TRAD/BDB/004512/2025"], ["Contact", "Rakib Hasan · 01822-345678"]].map(([k, v]) => <div key={k} className="flex justify-between rounded-xl bg-n-100 p-4"><span className="text-n-600">{k}</span><b>{v}</b></div>)}
                <label className="flex items-start gap-2 pt-2"><input type="checkbox" required className="mt-1 accent-primary-700" /> I confirm the details are correct and I agree to the listing terms.</label>
              </div>
            )}
          </div>
          <div className="mt-8 flex justify-between gap-3 border-t border-n-200 pt-6">
            <button type="button" disabled={!step} onClick={() => setStep(step - 1)} className="inline-flex min-h-11 items-center gap-2 rounded-full border border-n-300 px-5 font-semibold disabled:opacity-40"><ArrowLeft size={16} /> Back</button>
            <button className="inline-flex min-h-11 items-center gap-2 rounded-full bg-primary-700 px-6 font-semibold text-white">{step < 3 ? "Continue" : "Submit application"} <ArrowRight size={16} /></button>
          </div>
        </form>
      </section>
    </>
  );
}
