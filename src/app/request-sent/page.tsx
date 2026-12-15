import Image from "next/image";
import { Check, Copy, ShieldAlert } from "lucide-react";
import { Btn } from "@/components/ui";
import { IMG } from "@/lib/data";

export const metadata = { title: "Request sent — bhromonhat." };

const steps = [
  ["Request sent", "Nilachal Tours has your date, group size and phone number."],
  ["The agency calls you", "They confirm availability, the final price for 2 and any changes you asked for."],
  ["Pay the agency directly", "Usually 30% advance by bKash or bank transfer. Ask for a money receipt."],
  ["Pack your bags", "Bring your NID or birth certificate — hotels ask for it at check-in."],
];

export default function RequestSent() {
  return (
    <section className="container-x pb-12 pt-10 md:pb-[88px] md:pt-14"><div className="mx-auto max-w-[720px]">
      <span className="mx-auto grid size-[84px] place-items-center rounded-full bg-[#ecf7ef] text-[#166534]"><Check size={40} strokeWidth={2} /></span>
      <h1 className="pt-[22px] text-center text-[28px] font-semibold leading-[1.12] tracking-[-0.76px] md:text-[38px]">Request sent to Nilachal Tours</h1>
      <p className="pt-[10px] text-center text-[16px] leading-[25.6px] text-n-600">They usually reply within 1 hour. Keep your phone nearby — they’ll call <b className="font-bold text-n-900">01711234567</b>.</p>
      <div className="flex justify-center pt-[18px]">
        <div className="inline-flex items-center gap-[10px] rounded-full bg-n-100 py-2 pl-4 pr-2 text-[14px] leading-[22.4px]">
          Reference <b className="font-bold tracking-[0.56px]">BH-7K2QXA</b>
          <button className="inline-flex min-h-9 items-center gap-2 rounded-full bg-white px-[14px] font-semibold text-primary-900"><Copy size={16} /> Copy</button>
        </div>
      </div>

      <div className="mt-8 rounded-2xl border border-n-200 bg-white">
        <div className="flex gap-4 border-b border-n-200 p-4">
          <div className="relative h-[72px] w-24 shrink-0 overflow-hidden rounded-[10px]"><Image src={IMG.coxs} alt="" fill sizes="96px" className="object-cover" /></div>
          <div>
            <b className="block text-[15px] font-bold leading-6">Cox’s Bazar Standard Package</b>
            <span className="block pt-1 text-[12px] leading-[16.8px] text-n-500">Nilachal Tours · 3N · 4D · Cox&apos;s Bazar</span>
          </div>
        </div>
        <dl className="grid grid-cols-2 gap-x-6 gap-y-[14px] px-5 py-[18px]">
          {[["Travel date", "Tue, 12 Jan 2027"], ["Travellers", "2 adults"], ["Estimated total", "৳25,000"], ["Paid on bhromonhat", "Nothing — pay the agency"]].map(([k, v], i) => (
            <div key={k}><dt className="text-[12.5px] leading-5 text-n-500">{k}</dt><dd className={`pt-[2px] text-[14.5px] font-semibold leading-[23.2px] ${i === 3 ? "text-[#166534]" : ""}`}>{v}</dd></div>
          ))}
        </dl>
      </div>

      <h3 className="pt-9 text-[18px] font-semibold leading-[25.2px] tracking-[-0.18px]">What happens next</h3>
      <ol className="pt-4">
        {steps.map(([t, d], i) => (
          <li key={t} className="relative grid grid-cols-[36px_1fr] gap-[14px] pb-5">
            {i < steps.length - 1 && <span className="absolute left-[17px] top-[38px] h-[calc(100%-40px)] w-[2px] bg-n-200" />}
            <span className={`grid size-9 place-items-center rounded-full text-[14px] font-semibold ${i === 0 ? "bg-[#166534] text-white" : "bg-primary-50 text-primary-700"}`}>{i === 0 ? <Check size={16} /> : i + 1}</span>
            <div><h4 className="text-[16px] font-semibold leading-[22.4px]">{t}</h4><p className="pt-[2px] text-[14px] leading-[22.4px] text-n-600">{d}</p></div>
          </li>
        ))}
      </ol>

      <p className="mt-2 flex gap-[10px] rounded-xl bg-[#fef3c7] px-[14px] py-3 text-[13px] leading-[19.5px] text-[#92400e]"><ShieldAlert size={16} className="mt-px shrink-0" /> Never pay anyone who contacts you claiming to be from bhromonhat. We never ask for money.</p>

      <div className="flex flex-col justify-center gap-3 pt-7 sm:flex-row">
        <Btn href="/my-requests">Go to my requests</Btn>
        <Btn href="/destinations/coxs-bazar" variant="outline">Compare other Cox&apos;s Bazar packages</Btn>
      </div>
    </div></section>
  );
}
