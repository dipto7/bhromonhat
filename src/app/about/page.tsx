import { PageHead } from "@/components/ui";

export const metadata = { title: "About — bhromonhat." };

const blocks = [
  ["What we do", "bhromonhat lists tour packages from licensed agencies in one place, with the same layout for every package: price, duration, day-by-day plan, and — most important — what’s included and what isn’t."],
  ["What we don’t do", "We don’t take payments and we don’t mark up prices. When you send a booking request, it goes straight to the agency, who calls you to confirm. You pay them directly."],
  ["How we choose agencies", "Every agency shows a trade licence before going live. Agencies with TOAB membership get a blue verified tick. Travellers can report any agency, and we follow up on every report."],
];

export default function About() {
  return (
    <>
      <PageHead crumbs={[["About us"]]} title="About bhromonhat" sub="We built bhromonhat because planning a trip in Bangladesh meant scrolling through dozens of Facebook pages and comparing screenshots." />
      <section className="container-x pb-12 pt-8 md:pb-[88px] md:pt-10">
        <div className="grid max-w-[760px] gap-7">
          {blocks.map(([t, d]) => (
            <div key={t}>
              <h2 className="text-[22px] font-semibold leading-[28.6px] tracking-[-0.22px]">{t}</h2>
              <p className="pt-3 text-[16px] leading-[27.2px] text-n-600">{d}</p>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
