import { Btn, Faq, PageHead } from "@/components/ui";
import { faqs, packageFaqs } from "@/lib/data";

export const metadata = { title: "Booking FAQ — bhromonhat." };

export default function FaqPage() {
  return (
    <>
      <PageHead crumbs={[["Booking FAQ"]]} title="Booking FAQ" sub="How requests, payments and agencies work on bhromonhat." />
      <section className="container-x max-w-[860px] space-y-10 py-10">
        <div><h2 className="mb-4 text-[20px] font-semibold">Booking &amp; payment</h2>
          <Faq items={[...faqs, { q: "Can I cancel a request?", a: "Yes, any time before you pay the agency. Open “My requests” and tap Cancel — the agency is told automatically." }]} /></div>
        <div><h2 className="mb-4 text-[20px] font-semibold">About packages</h2><Faq items={packageFaqs} first={false} /></div>
        <div className="flex flex-col items-start gap-3 rounded-2xl bg-primary-50 p-6 sm:flex-row sm:items-center sm:justify-between">
          <div><b className="text-[17px]">Still stuck?</b><p className="text-[14px] text-n-600">Contact us or call 09678-112233.</p></div>
          <Btn href="/contact">Contact us</Btn>
        </div>
      </section>
    </>
  );
}
