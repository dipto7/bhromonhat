"use client";
import { useStore } from "@/components/Store";

export default function CompareToggle({ slug }: { slug: string }) {
  const { compare, toggleCompare } = useStore();
  const on = compare.includes(slug);
  return (
    <label className="mt-4 inline-flex cursor-pointer items-center gap-2 text-[14px] font-medium">
      <input type="checkbox" checked={on} onChange={() => toggleCompare(slug)} className="size-[18px] accent-primary-700" />
      {on ? "Added to compare" : "Add to compare"}
    </label>
  );
}
