import { CheckCircle2, Check } from "lucide-react";
import { Btn } from "@/components/ui";

export const metadata = { title: "Application received — bhromonhat." };

export default function Received() {
  const steps = [["Application sent", "We have your agency details and licence."], ["Verification call", "We check your trade licence and office address."], ["Add your packages", "You get a dashboard link to list packages with prices and inclusions."], ["Receive requests", "Travellers send requests; you call them and settle the price."]];
  return (
    <section className="bg-n-100 py-12 md:py-20">
      <div className="container-x max-w-[680px] text-center">
        <CheckCircle2 size={56} className="mx-auto text-ok-600" />
        <h1 className="mt-4 text-[28px] font-semibold md:text-[36px]">Application received</h1>
        <p className="mt-2 text-[15px] text-n-600">Thanks, Rakib. Our partner team will call 01822-345678 within 2 working days.</p>
        <ol className="mt-8 space-y-4 rounded-2xl border border-n-200 bg-white p-6 text-left">
          {steps.map(([t, d], i) => (
            <li key={t} className="flex gap-4">
              <span className={`grid size-8 shrink-0 place-items-center rounded-full text-[13px] font-bold ${i === 0 ? "bg-ok-600 text-white" : "bg-primary-50 text-primary-700"}`}>{i === 0 ? <Check size={15} /> : i + 1}</span>
              <div><b className="text-[15px]">{t}</b><p className="text-[14px] text-n-600">{d}</p></div>
            </li>
          ))}
        </ol>
        <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:justify-center">
          <Btn href="/">Back to home</Btn>
          <Btn href="/join" variant="outline">Start a new application</Btn>
        </div>
      </div>
    </section>
  );
}
