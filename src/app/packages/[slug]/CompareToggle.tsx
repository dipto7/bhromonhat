"use client";
import { useStore } from "@/components/Store";

export default function CompareToggle({ slug }: { slug: string }) {
  const { compare, toggleCompare } = useStore();
  const on = compare.includes(slug);
  return (
    <label className="mt-4 inline-flex min-h-9 cursor-pointer items-center gap-[10px] text-[14px]">
      <input type="checkbox" checked={on} onChange={() => toggleCompare(slug)} className="cbx" />
      {on ? "Added to compare" : "Add to compare"}
    </label>
  );
}
