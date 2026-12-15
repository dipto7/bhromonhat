import { Map } from "lucide-react";
import { Btn } from "@/components/ui";

export default function NotFound() {
  return (
    <section className="container-x flex flex-col items-center pb-[88px] pt-10 text-center md:pt-14">
      <span className="grid size-[84px] place-items-center rounded-full bg-primary-50 text-primary-700"><Map size={36} strokeWidth={1.75} /></span>
      <h1 className="pt-[22px] text-[28px] font-semibold leading-[1.12] tracking-[-0.76px] md:text-[38px]">This page took a wrong turn</h1>
      <p className="max-w-[460px] pt-[10px] text-[16px] leading-[25.6px] text-n-600">The link may be old, or the package was removed by the agency.</p>
      <div className="flex flex-col gap-3 pt-6 sm:flex-row"><Btn href="/">Go home</Btn><Btn href="/packages" variant="outline">Browse packages</Btn></div>
    </section>
  );
}
