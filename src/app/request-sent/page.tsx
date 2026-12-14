import { CheckCircle2, Copy, ShieldAlert, Check } from "lucide-react";
import { Btn } from "@/components/ui";

export const metadata = { title: "Request sent — bhromonhat." };

export default function RequestSent() {
  const steps = [
    ["Request sent", "Nilachal Tours has your date, group size and phone number."],
    ["The agency calls you", "They confirm availability, the final price for 2 adults and the hotel."],
    ["Pay the agency directly", "Usually 30% advance by bKash or bank transfer. Ask for a money receipt."],
    ["Pack your bags", "Bring your NID or birth certificate — hotels ask for it at check-in."],
  ];
  return (
    <section className="bg-n-100 py-10 md:py-16">
      <div className="container-x max-w-[760px]">
        <div className="text-center">
          <span className="mx-auto grid size-16 place-items-center rounded-full bg-ok-50 text-ok-600"><CheckCircle2 size={34} /></span>
          <h1 className="mt-4 text-[28px] font-semibold tracking-[-0.6px] md:text-[36px]">Request sent to Nilachal Tours</h1>
          <p className="mt-2 text-[15px] text-n-600">They usually reply within 1 hour. Keep your phone close — they’ll call from 01711-234567.</p>
        </div>

        <div className="mt-8 rounded-2xl border border-n-200 bg-white">
          <div className="flex items-center justify-between border-b border-n-200 p-5">
            <div><span className="text-[12px] text-n-500">Reference</span><b className="block text-[18px] tracking-wider">BH-7K2QXA</b></div>
            <button className="inline-flex min-h-9 items-center gap-1 rounded-full border border-n-300 px-3 text-[13px] font-semibold"><Copy size={14} /> Copy</button>
          </div>
          <div className="p-5">
            <b className="text-[16px]">Cox’s Bazar Standard Package</b>
            <p className="text-[13px] text-n-600">Nilachal Tours · 3N · 4D · Cox&apos;s Bazar</p>
            <dl className="mt-4 grid grid-cols-2 gap-4 text-[14px] md:grid-cols-4">
              {[["Travel date", "Tue, 12 Jan 2027"], ["Travellers", "2 adults"], ["Estimated total", "৳25,000"], ["Paid on bhromonhat", "Nothing — pay the agency"]].map(([k, v]) => (
                <div key={k}><dt className="text-[12px] text-n-500">{k}</dt><dd className="font-semibold">{v}</dd></div>
              ))}
            </dl>
          </div>
        </div>

        <div className="mt-6 rounded-2xl border border-n-200 bg-white p-5 md:p-6">
          <h2 className="text-[20px] font-semibold">What happens next</h2>
          <ol className="mt-4 space-y-4">
            {steps.map(([t, d], i) => (
              <li key={t} className="flex gap-4">
                <span className={`grid size-8 shrink-0 place-items-center rounded-full text-[13px] font-bold ${i === 0 ? "bg-ok-600 text-white" : "bg-primary-50 text-primary-700"}`}>{i === 0 ? <Check size={15} /> : i + 1}</span>
                <div><b className="text-[15px]">{t}</b><p className="text-[14px] text-n-600">{d}</p></div>
              </li>
            ))}
          </ol>
        </div>

        <p className="mt-6 flex gap-2 rounded-xl border border-[#fde68a] bg-[#fffbeb] p-4 text-[13px] text-[#92400e]"><ShieldAlert size={18} className="shrink-0" /> Never pay anyone who contacts you claiming to be from bhromonhat. We never ask for money.</p>

        <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:justify-center">
          <Btn href="/my-requests">Go to my requests</Btn>
          <Btn href="/destinations/coxs-bazar" variant="outline">Compare other Cox&apos;s Bazar packages</Btn>
        </div>
      </div>
    </section>
  );
}
