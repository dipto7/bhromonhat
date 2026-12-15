"use client";
import { useState } from "react";
import Image from "next/image";
import { Star, ImagePlus, CheckCircle2, Send } from "lucide-react";
import { Btn, PageHead } from "@/components/ui";
import { IMG } from "@/lib/data";

const LABEL = ["", "Poor", "Fair", "Good", "Very good", "Excellent"];

function Stars({ label, init }: { label: string; init: number }) {
  const [v, setV] = useState(init);
  return (
    <div className="grid gap-[6px]">
      <span className="text-[14px] font-medium leading-[22.4px]">{label}</span>
      <span className="flex items-center gap-[2px]" role="radiogroup" aria-label={label}>
        {[1, 2, 3, 4, 5].map((i) => (
          <button key={i} type="button" role="radio" aria-checked={i === v} aria-label={`${i} star${i > 1 ? "s" : ""}`} onClick={() => setV(i)} className="grid size-11 place-items-center rounded-[10px] hover:bg-n-100"><Star size={24} strokeWidth={1.5} className={i <= v ? "fill-star text-star" : "fill-n-200 text-n-200"} /></button>
        ))}
        <span className="pl-2 text-[14px] font-semibold leading-[19.6px]">{LABEL[v]}</span>
      </span>
    </div>
  );
}

export default function WriteReview() {
  const [inc, setInc] = useState("Yes, all of it");
  const [done, setDone] = useState(false);
  const [text, setText] = useState("Our guide knew every tea estate by name and the train tickets were ready when we arrived. The Ratargul boat ride was the highlight.");

  if (done)
    return (
      <section className="container-x max-w-[640px] py-20 text-center">
        <CheckCircle2 size={48} className="mx-auto text-ok-600" />
        <h1 className="mt-4 text-[28px] font-semibold">Thanks for your review!</h1>
        <p className="mt-2 text-n-600">It will appear on the package and on Shapla Holidays’ profile.</p>
        <Btn href="/my-requests" className="mt-6">Back to my requests</Btn>
      </section>
    );

  return (
    <>
      <PageHead crumbs={[["My requests", "/my-requests"], ["Write a review"]]} title="How was your trip?" sub="Your review is shown on the package and on Shapla Holidays’s profile." />
      <form onSubmit={(e) => { e.preventDefault(); setDone(true); }} className="container-x pb-12 pt-6 md:pb-[88px] md:pt-8">
        <div className="mx-auto max-w-[756px]">
          <div className="flex gap-4 rounded-2xl border border-n-200 bg-white p-4">
            <div className="relative h-[72px] w-24 shrink-0 overflow-hidden rounded-[10px]"><Image src={IMG.sylhet} alt="" fill sizes="96px" className="object-cover" /></div>
            <div className="min-w-0"><b className="block text-[15px] font-bold leading-6">Sylhet Tea Garden &amp; Ratargul Tour</b><p className="pt-1 text-[12px] leading-[16.8px] text-n-500">Shapla Holidays · travelled Sat, 21 Nov 2026 · Ref BH-D4R8NE</p></div>
          </div>
          <div className="mt-5 grid gap-[22px] rounded-2xl border border-n-200 bg-white p-4 sm:p-6">
            <Stars label="Overall rating" init={5} />
            <div className="grid gap-[22px] sm:grid-cols-2 sm:gap-4">
              <Stars label="Value for money" init={4} />
              <Stars label="Agency communication" init={5} />
            </div>
            <div className="grid gap-[6px]">
              <span className="text-[14px] font-medium leading-[22.4px]">Was everything on the “included” list actually included?</span>
              <div className="flex flex-wrap gap-2">
                {["Yes, all of it", "Partly", "No"].map((o) => (
                  <button type="button" key={o} onClick={() => setInc(o)} className={`min-h-9 rounded-full border px-[14px] text-[14px] font-medium ${inc === o ? "border-primary-700 bg-primary-700 text-white" : "border-n-300 bg-white"}`}>{o}</button>
                ))}
              </div>
            </div>
            <label className="grid gap-[6px]">
              <span className="text-[14px] font-medium leading-[22.4px]">Your review</span>
              <textarea value={text} onChange={(e) => setText(e.target.value)} className="min-h-[120px] w-full resize-y rounded-[10px] border border-transparent bg-primary-50 px-[14px] py-3 text-[16px] leading-[22.4px] outline-none focus:border-primary-700 focus:bg-white" />
            </label>
            <div className="grid gap-[6px]">
              <span className="text-[14px] font-medium leading-[22.4px]">Photos <span className="text-[12px] text-n-500">(optional, up to 4)</span></span>
              <label className="flex cursor-pointer flex-col items-center rounded-xl border border-dashed border-n-300 bg-n-100 p-[22px] hover:border-primary-700">
                <span className="mb-2 grid size-10 place-items-center rounded-full bg-primary-50 text-primary-700"><ImagePlus size={16} /></span>
                <span className="text-[13px] font-bold leading-[18.85px]">Add photos from your trip</span>
                <input type="file" accept="image/*" multiple className="hidden" />
              </label>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <span className="text-[12px] leading-[16.8px] text-n-500">Posted as Nusrat J. · Verified booking</span>
              <button type="submit" className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-primary-700 px-5 text-[15px] font-semibold text-white hover:bg-primary-800">Post review <Send size={16} /></button>
            </div>
          </div>
        </div>
      </form>
    </>
  );
}
