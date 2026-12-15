import Link from "next/link";
import Image from "next/image";
import { Sun, Bus } from "lucide-react";
import { PageHead } from "@/components/ui";
import { destinations, tk } from "@/lib/data";

export const metadata = { title: "Destinations — bhromonhat." };

export default function Destinations() {
  return (
    <>
      <PageHead crumbs={[["Destinations"]]} title="Destinations" sub="Six places most travellers book. Pick one to see every agency and package that goes there." />
      <section className="container-x grid gap-5 pb-12 pt-8 sm:grid-cols-2 md:pb-[88px] md:pt-10 lg:grid-cols-3">
        {destinations.map((d) => (
          <article key={d.slug} className="flex flex-col overflow-hidden rounded-2xl border border-n-200 bg-white p-2">
            <Link href={`/destinations/${d.slug}`} className="relative block aspect-[4/3] overflow-hidden rounded-xl bg-n-100">
              <Image src={d.img} alt={d.name} fill sizes="(max-width:768px) 100vw, 380px" className="object-cover" />
            </Link>
            <div className="flex flex-1 flex-col gap-[6px] px-2 pb-2 pt-3">
              <h2 className="text-[20px] font-semibold leading-[27px] tracking-[-0.2px]"><Link href={`/destinations/${d.slug}`}>{d.name}</Link></h2>
              <p className="text-[13px] leading-[18.85px] text-n-600">{d.blurb}</p>
              <div className="flex flex-wrap gap-x-[14px] gap-y-1 pt-1 text-[13px] leading-[20.8px] text-n-600">
                <span className="inline-flex items-center gap-[5px]"><Sun size={14} />{d.best}</span>
                <span className="inline-flex items-center gap-[5px]"><Bus size={14} />{d.travel}</span>
              </div>
              <div className="mt-auto flex items-end justify-between border-t border-n-200 pt-[14px]">
                <div>
                  <div className="text-[12px] leading-[19.2px] text-n-500">{d.packages} packages · {d.agencies} agencies</div>
                  <div className="text-[20px] font-bold leading-8 tracking-[-0.4px]">{tk(d.from)} <span className="text-[12px] font-normal tracking-normal text-n-500">from</span></div>
                </div>
                <Link href={`/destinations/${d.slug}`} className="inline-flex min-h-9 items-center rounded-full bg-primary-50 px-[14px] text-[14px] font-semibold text-primary-700 hover:bg-primary-100">
                  Guide &amp; packages
                </Link>
              </div>
            </div>
          </article>
        ))}
      </section>
    </>
  );
}
