import Image from "next/image";
import { Compass, Ban, ShieldCheck } from "lucide-react";
import { Btn, PageHead } from "@/components/ui";

export const metadata = { title: "About — bhromonhat." };

export default function About() {
  return (
    <>
      <PageHead crumbs={[["About us"]]} title="About bhromonhat" sub="We built bhromonhat because planning a trip in Bangladesh meant scrolling dozens of Facebook pages, calling five agencies and still not knowing what was included." />
      <section className="container-x grid gap-10 py-12 lg:grid-cols-2">
        <div className="relative min-h-[320px] overflow-hidden rounded-3xl"><Image src="/img/d1.jpg" alt="Saint Martin island" fill sizes="(max-width:1024px) 100vw, 600px" className="object-cover" /></div>
        <div className="space-y-4">
          {[[Compass, "What we do", "bhromonhat lists tour packages from licensed agencies across Bangladesh, side by side, with every inclusion spelled out. You send a free request; the agency calls you."],
            [Ban, "What we don’t do", "We don’t take payments and we don’t mark up prices. The price you see is the agency’s price, and you pay them directly."],
            [ShieldCheck, "How we choose agencies", "Every agency shows a trade licence before going live. We follow up on every report and remove agencies that break the rules."]].map(([I, t, d]) => {
            const Ic = I as React.ElementType;
            return (
              <div key={t as string} className="flex gap-4 rounded-2xl border border-n-200 p-5">
                <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-primary-50 text-primary-700"><Ic size={20} /></span>
                <div><h2 className="text-[17px] font-semibold">{t as string}</h2><p className="mt-1 text-[14px] leading-[22px] text-n-600">{d as string}</p></div>
              </div>
            );
          })}
          <div className="flex gap-3 pt-2"><Btn href="/packages">Browse packages</Btn><Btn href="/contact" variant="outline">Contact us</Btn></div>
        </div>
      </section>
    </>
  );
}
