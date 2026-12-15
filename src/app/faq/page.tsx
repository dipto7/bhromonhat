import Link from "next/link";
import { Info } from "lucide-react";
import { Faq, PageHead } from "@/components/ui";
import { faqs, packageFaqs } from "@/lib/data";

export const metadata = { title: "Booking FAQ — bhromonhat." };

export default function FaqPage() {
  return (
    <>
      <PageHead crumbs={[["Booking FAQ"]]} title="Booking FAQ" sub="How requests, payments and agencies work on bhromonhat." />
      <section className="container-x pb-12 pt-8 md:pb-[88px]">
        <div className="mx-auto grid max-w-[796px] gap-9">
          <div><h2 className="pb-4 text-[22px] font-semibold leading-[28.6px] tracking-[-0.22px]">Booking &amp; payment</h2>
            <Faq items={[...faqs, { q: "Can I cancel a request?", a: "Yes, any time before you pay the agency. Open “My requests” and tap Cancel — the agency is told automatically." }]} /></div>
          <div><h2 className="pb-4 text-[22px] font-semibold leading-[28.6px] tracking-[-0.22px]">About packages</h2><Faq items={packageFaqs} first={false} /></div>
          <p className="flex items-center gap-[10px] rounded-xl bg-[#e0f2fe] px-4 py-[14px] text-[13.5px] text-[#075985]"><Info size={16} className="shrink-0" /> <span>Still stuck? <Link href="/contact" className="font-semibold text-primary-700 underline-offset-2 hover:underline">Contact us</Link> or call 09678-112233.</span></p>
        </div>
      </section>
    </>
  );
}
