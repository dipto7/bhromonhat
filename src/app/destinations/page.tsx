import Link from "next/link";
import Image from "next/image";
import { CalendarDays, Bus, Package, ArrowRight } from "lucide-react";
import { PageHead } from "@/components/ui";
import { destinations, tk } from "@/lib/data";

export const metadata = { title: "Destinations — bhromonhat." };

export default function Destinations() {
  return (
    <>
      <PageHead crumbs={[["Destinations"]]} title="Destinations" sub="Six places most travellers book. Pick one to see every package, the best time to go and how to get there." />
      <section className="container-x grid gap-6 py-10 sm:grid-cols-2 lg:grid-cols-3 md:py-14">
        {destinations.map((d) => (
          <article key={d.slug} className="flex flex-col overflow-hidden rounded-2xl border border-n-200 bg-white">
            <Link href={`/destinations/${d.slug}`} className="relative h-[220px]">
              <Image src={d.img} alt={d.name} fill sizes="(max-width:768px) 100vw, 400px" className="object-cover" />
            </Link>
            <div className="flex flex-1 flex-col gap-3 p-5">
              <h2 className="text-[20px] font-semibold">{d.name}</h2>
              <p className="text-[14px] leading-[22px] text-n-600">{d.blurb}</p>
              <ul className="space-y-2 text-[13px] text-n-600">
                <li className="flex items-center gap-2"><CalendarDays size={15} className="text-primary-700" />{d.best}</li>
                <li className="flex items-center gap-2"><Bus size={15} className="text-primary-700" />{d.travel}</li>
                <li className="flex items-center gap-2"><Package size={15} className="text-primary-700" />{d.packages} packages · {d.agencies} agencies</li>
              </ul>
              <div className="mt-auto flex items-center justify-between border-t border-n-200 pt-4">
                <div><b className="text-[20px]">{tk(d.from)}</b> <span className="text-[12px] text-n-500">from</span></div>
                <Link href={`/destinations/${d.slug}`} className="inline-flex min-h-10 items-center gap-1 rounded-full bg-primary-50 px-4 text-[14px] font-semibold text-primary-700 hover:bg-primary-100">
                  Guide &amp; packages <ArrowRight size={15} />
                </Link>
              </div>
            </div>
          </article>
        ))}
      </section>
    </>
  );
}
