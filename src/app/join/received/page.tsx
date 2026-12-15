import { Check } from "lucide-react";
import { Btn } from "@/components/ui";

export const metadata = { title: "Application received — bhromonhat." };

const steps = [["Application sent", "We have your agency details and licence."], ["Verification call", "We check your trade licence and office address."], ["Add your packages", "You get a dashboard link to list packages with prices and inclusions."], ["Receive requests", "Travellers send requests; you call them and settle payment directly."]];

export default function Received() {
  return (
    <section className="container-x pb-12 pt-10 md:pb-[88px] md:pt-14">
      <div className="mx-auto max-w-[720px]">
        <span className="mx-auto grid size-[84px] place-items-center rounded-full bg-[#ecf7ef] text-[#166534]"><Check size={40} strokeWidth={2} /></span>
        <h1 className="pt-[22px] text-center text-[28px] font-semibold leading-[1.12] tracking-[-0.76px] md:text-[38px]">Application received</h1>
        <p className="mx-auto max-w-[720px] pt-[10px] text-center text-[16px] leading-[25.6px] text-n-600">Thanks, Rakib. Our partner team will call <b className="font-bold text-n-900">01822-345678</b> within 2 working days to verify Green Hill Tours’s licence.</p>
        <ol className="pt-8">
          {steps.map(([t, d], i) => (
            <li key={t} className="relative grid grid-cols-[36px_1fr] gap-[14px] pb-5">
              {i < steps.length - 1 && <span className="absolute left-[17px] top-[38px] h-[calc(100%-40px)] w-[2px] bg-n-200" />}
              <span className={`grid size-9 place-items-center rounded-full text-[14px] font-semibold ${i === 0 ? "bg-[#166534] text-white" : "bg-primary-50 text-primary-700"}`}>{i === 0 ? <Check size={16} /> : i + 1}</span>
              <div><h2 className="text-[16px] font-semibold leading-[22.4px]">{t}</h2><p className="pt-[2px] text-[14px] leading-[22.4px] text-n-600">{d}</p></div>
            </li>
          ))}
        </ol>
        <div className="flex flex-col justify-center gap-3 pt-3 sm:flex-row">
          <Btn href="/">Back to home</Btn>
          <Btn href="/join" variant="outline">Start a new application</Btn>
        </div>
      </div>
    </section>
  );
}
