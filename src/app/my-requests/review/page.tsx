"use client";
import { useState } from "react";
import Image from "next/image";
import { Star, ImagePlus, CheckCircle2 } from "lucide-react";
import { Btn, PageHead } from "@/components/ui";
import { IMG } from "@/lib/data";

const LABEL = ["", "Poor", "Fair", "Good", "Very good", "Excellent"];

function Stars({ label, init }: { label: string; init: number }) {
  const [v, setV] = useState(init);
  return (
    <div className="flex flex-col gap-2 border-b border-n-200 py-4 sm:flex-row sm:items-center sm:justify-between">
      <span className="text-[15px] font-medium">{label}</span>
      <span className="flex items-center gap-3">
        <span className="flex">{[1, 2, 3, 4, 5].map((i) => (
          <button key={i} type="button" aria-label={`${i} stars`} onClick={() => setV(i)}><Star size={26} className={i <= v ? "fill-star text-star" : "text-n-300"} /></button>
        ))}</span>
        <span className="w-20 text-[13px] text-n-600">{LABEL[v]}</span>
      </span>
    </div>
  );
}

export default function WriteReview() {
  const [inc, setInc] = useState("Yes, all of it");
  const [done, setDone] = useState(false);
  const [text, setText] = useState("Our guide knew every tea estate by name and the trip to Ratargul was perfectly timed. Hotel was clean and close to the station.");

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
      <PageHead crumbs={[["My requests", "/my-requests"], ["Write a review"]]} title="How was your trip?" sub="Your review is shown on the package and on Shapla Holidays’ profile. It helps other travellers choose." />
      <form onSubmit={(e) => { e.preventDefault(); setDone(true); }} className="container-x max-w-[760px] py-10">
        <div className="flex items-center gap-4 rounded-2xl border border-n-200 p-4">
          <div className="relative size-16 shrink-0 overflow-hidden rounded-xl"><Image src={IMG.sylhet} alt="" fill sizes="64px" className="object-cover" /></div>
          <div><b className="text-[16px]">Sylhet Tea Garden &amp; Ratargul Tour</b><p className="text-[13px] text-n-600">Shapla Holidays · travelled Sat, 21 Nov 2026 · Ref BH-D4R8NE</p></div>
        </div>
        <div className="mt-6 rounded-2xl border border-n-200 px-5">
          <Stars label="Overall rating" init={5} />
          <Stars label="Value for money" init={4} />
          <Stars label="Agency communication" init={5} />
          <div className="py-4">
            <span className="text-[15px] font-medium">Was everything on the “included” list actually included?</span>
            <div className="mt-3 flex flex-wrap gap-2">
              {["Yes, all of it", "Partly", "No"].map((o) => (
                <button type="button" key={o} onClick={() => setInc(o)} className={`min-h-10 rounded-full border px-4 text-[14px] font-medium ${inc === o ? "border-primary-700 bg-primary-700 text-white" : "border-n-300"}`}>{o}</button>
              ))}
            </div>
          </div>
        </div>
        <label className="mt-6 block"><span className="label">Your review</span><textarea rows={5} value={text} onChange={(e) => setText(e.target.value)} className="input" /></label>
        <div className="mt-6"><span className="label">Photos (optional, up to 4)</span>
          <label className="flex cursor-pointer flex-col items-center gap-2 rounded-2xl border-2 border-dashed border-n-300 p-8 text-n-600 hover:border-primary-700">
            <ImagePlus size={28} /> <span className="text-[14px] font-medium">Add photos from your trip</span>
            <input type="file" accept="image/*" multiple className="hidden" />
          </label>
        </div>
        <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <span className="text-[13px] text-n-500">Posted as Nusrat J. · Verified booking</span>
          <Btn type="submit">Post review</Btn>
        </div>
      </form>
    </>
  );
}
