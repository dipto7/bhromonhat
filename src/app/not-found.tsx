import { Compass } from "lucide-react";
import { Btn } from "@/components/ui";

export default function NotFound() {
  return (
    <section className="container-x flex flex-col items-center py-24 text-center md:py-32">
      <span className="grid size-20 place-items-center rounded-full bg-primary-50 text-primary-700"><Compass size={36} /></span>
      <p className="mt-6 text-[14px] font-semibold text-primary-700">404</p>
      <h1 className="mt-2 text-[30px] font-semibold tracking-[-0.6px] md:text-[44px]">This page took a wrong turn</h1>
      <p className="mt-3 max-w-[460px] text-[15px] text-n-600">The link may be old, or the package was removed by the agency. Let’s get you back on the road.</p>
      <div className="mt-6 flex flex-col gap-3 sm:flex-row"><Btn href="/">Go home</Btn><Btn href="/packages" variant="outline">Browse packages</Btn></div>
    </section>
  );
}
