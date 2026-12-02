import { apps, partnerUrl } from "@/lib/site";

export default function Apps() {
  return (
    <section id="apps" className="mx-auto max-w-6xl px-5 py-20">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h2 className="font-display text-3xl font-bold sm:text-4xl">Our apps on the Shopify App Store</h2>
          <p className="mt-4 max-w-xl leading-relaxed text-ink/75">
            Five live apps built and maintained by Starwebs. Install them on your store, or ask us to build one for your needs.
          </p>
        </div>
        <a href={partnerUrl} target="_blank" rel="noreferrer" className="rounded-full border border-ink/25 px-5 py-2.5 text-sm font-medium hover:border-ink">
          View all on Shopify App Store
        </a>
      </div>

      <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {apps.map((a) => (
          <a key={a.name} href={a.href} target="_blank" rel="noreferrer" className="group flex gap-4 rounded-xl border border-ink/15 bg-white p-5">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={a.icon} alt="" width={56} height={56} loading="lazy" className="h-14 w-14 shrink-0 rounded-xl" />
            <div>
              <h3 className="font-display text-lg font-bold group-hover:underline">{a.name}</h3>
              <p className="mt-1 text-sm leading-relaxed text-ink/70">{a.text}</p>
              <p className="mt-2 text-sm font-medium text-signal">
                {a.price}{a.rating ? `, rated ${a.rating}` : ""}
              </p>
            </div>
          </a>
        ))}
      </div>
    </section>
  );
}
