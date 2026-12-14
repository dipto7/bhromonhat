"use client";
import { useStore } from "@/components/Store";
import { Btn, PackageCard, PageHead } from "@/components/ui";
import { packages } from "@/lib/data";

export default function Saved() {
  const { saved } = useStore();
  const list = packages.filter((p) => saved.includes(p.slug));
  return (
    <>
      <PageHead crumbs={[["Saved"]]} title="Saved packages" sub="Packages you’ve hearted. Add up to 3 to compare, or open one to send a request.">
        <Btn href="/compare" variant="soft">Compare packages</Btn>
      </PageHead>
      <section className="container-x py-10">
        {list.length ? (
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">{list.map((p) => <PackageCard key={p.slug} p={p} />)}</div>
        ) : (
          <div className="rounded-2xl border border-dashed border-n-300 p-12 text-center text-n-600">
            No saved packages yet. Tap the heart on any package to keep it here.
            <div><Btn href="/packages" className="mt-4">Browse packages</Btn></div>
          </div>
        )}
      </section>
    </>
  );
}
