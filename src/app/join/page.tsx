"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { Check, ArrowLeft, ArrowRight, Building2, FileText, ChevronDown, ShieldCheck, User, Phone, Mail } from "lucide-react";
import { PageHead } from "@/components/ui";

const STEPS = ["Agency details", "Contact person", "Trips & services", "Review & submit"];
const lbl = "block pb-[6px] text-[14px] font-medium leading-[22.4px]";

function F({ l, opt, p, d, hint, I }: { l: string; opt?: boolean; p?: string; d?: string; hint?: string; I?: React.ElementType }) {
  return (
    <label className="block">
      <span className={lbl}>{l} {opt && <span className="text-[12px] font-normal text-n-500">(optional)</span>}</span>
      <span className="relative block">
        {I && <I size={18} className="pointer-events-none absolute left-[14px] top-[15px] text-n-500" />}
        <input className={`field ${I ? "" : "plain"}`} placeholder={p} defaultValue={d} />
      </span>
      {hint && <span className="block pt-1 text-[12px] text-n-500">{hint}</span>}
    </label>
  );
}

export default function Join() {
  const router = useRouter();
  const [step, setStep] = useState(0);

  return (
    <>
      <PageHead crumbs={[["Join as an agency"]]} title="List your agency on bhromonhat" sub="Free to list. Travellers send requests to you by phone — you keep full control of price and payment." />
      <section className="container-x grid items-start gap-6 pb-12 pt-8 md:pb-[88px] lg:grid-cols-[280px_1fr] lg:gap-8">
        <aside className="rounded-2xl border border-n-200 bg-white p-3 lg:sticky lg:top-24">
          <ol className="no-scrollbar flex gap-1 overflow-x-auto lg:flex-col">
            {STEPS.map((s, i) => (
              <li key={s} className={`flex shrink-0 items-center gap-3 rounded-xl px-3 py-[10px] text-[14px] ${i === step ? "bg-primary-50 font-semibold text-primary-700" : "font-medium text-n-600"}`}>
                <span className={`grid size-7 shrink-0 place-items-center rounded-full text-[12.5px] font-semibold ${i < step ? "bg-[#166534] text-white" : i === step ? "bg-primary-700 text-white" : "border border-n-300 bg-white text-n-600"}`}>{i < step ? <Check size={14} /> : i + 1}</span>
                <span className={i === step ? "" : "hidden lg:inline"}>{s}</span>
              </li>
            ))}
          </ol>
          <p className="mt-3 hidden gap-2 rounded-xl bg-[#ecf7ef] px-3 py-[10px] text-[12.5px] leading-5 text-[#166534] lg:flex"><ShieldCheck size={15} className="mt-[2px] shrink-0" /> Your draft is saved on this device as you type.</p>
        </aside>

        <form onSubmit={(e) => { e.preventDefault(); if (step < 3) setStep(step + 1); else router.push("/join/received"); }} className="rounded-2xl border border-n-200 bg-white p-5 md:p-[22px] lg:px-[22px] lg:py-6">
          <span className="text-[12px] text-n-500">Step {step + 1} of 4</span>
          <h2 className="pt-1 text-[22px] font-semibold leading-[28.6px] tracking-[-0.22px]">{STEPS[step]}</h2>
          <div className="mt-3 h-1 rounded-full bg-n-200"><div className="h-full rounded-full bg-primary-700 transition-all" style={{ width: `${((step + 1) / 4) * 100}%` }} /></div>
          <div className="mt-6 grid gap-5 md:grid-cols-2">
            {step === 0 && (<>
              <div className="md:col-span-2"><F l="Agency name" d="Green Hill Tours" I={Building2} /></div>
              <label className="block"><span className={lbl}>Head office city</span>
                <span className="relative block">
                  <select className="field plain" defaultValue="Bandarban">{["Dhaka", "Chattogram", "Cox's Bazar", "Sylhet", "Khulna", "Bandarban"].map((c) => <option key={c}>{c}</option>)}</select>
                  <ChevronDown size={18} className="pointer-events-none absolute right-[14px] top-[15px] text-n-500" />
                </span>
              </label>
              <F l="Year started" d="2018" />
              <F l="Trade licence number" d="TRAD/BDB/004512/2025" I={FileText} />
              <F l="TOAB membership no." opt p="If you have one" />
            </>)}
            {step === 1 && (<>
              <F l="Full name" d="Rakib Hasan" I={User} /><F l="Designation" p="e.g. Owner, Manager" />
              <F l="Phone number" d="01822-345678" I={Phone} hint="Our partner team will call this number" /><F l="Email" p="you@agency.com" I={Mail} />
            </>)}
            {step === 2 && (<>
              <div className="md:col-span-2"><span className={lbl}>Destinations you run trips to</span>
                <div className="flex flex-wrap gap-2">{["Cox's Bazar", "Saint Martin", "Sylhet", "Sundarbans", "Bandarban", "Kuakata"].map((d) => <label key={d} className="inline-flex min-h-9 cursor-pointer items-center gap-2 rounded-full border border-n-300 px-[14px] text-[14px]"><input type="checkbox" className="cbx" />{d}</label>)}</div></div>
              <F l="Number of packages" p="e.g. 5" /><F l="Typical price range" p="e.g. ৳7,000 – ৳15,000" />
              <label className="block md:col-span-2"><span className={lbl}>Short description</span><textarea rows={4} className="field plain" placeholder="What kind of trips do you run?" /></label>
            </>)}
            {step === 3 && (
              <div className="space-y-3 text-[14px] md:col-span-2">
                {[["Agency", "Green Hill Tours · Bandarban · since 2018"], ["Licence", "TRAD/BDB/004512/2025"], ["Contact", "Rakib Hasan · 01822-345678"]].map(([k, v]) => <div key={k} className="flex flex-col justify-between gap-1 rounded-xl bg-n-100 p-4 sm:flex-row"><span className="text-n-600">{k}</span><b className="font-semibold">{v}</b></div>)}
                <label className="flex items-start gap-[10px] pt-2"><input type="checkbox" required className="cbx mt-[2px]" /> I confirm the details are correct and I agree to the listing terms.</label>
              </div>
            )}
          </div>
          <div className="mt-6 flex items-center justify-between gap-3 border-t border-n-200 pt-5">
            {step > 0 ? <button type="button" onClick={() => setStep(step - 1)} className="inline-flex min-h-11 items-center gap-2 rounded-full border border-primary-900 px-5 text-[15px] font-semibold text-primary-900"><ArrowLeft size={16} /> Back</button> : <span />}
            <button className="inline-flex min-h-11 items-center gap-2 rounded-full bg-primary-700 px-5 text-[15px] font-semibold text-white hover:bg-primary-800">{step < 3 ? "Continue" : "Submit application"} <ArrowRight size={16} /></button>
          </div>
        </form>
      </section>
    </>
  );
}
