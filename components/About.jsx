import { site } from "@/lib/site";

const skills = ["Shopify Liquid", "JavaScript and React", "Shopify app development", "Storefront and Admin APIs", "Theme performance", "Checkout customization"];

export default function About() {
  return (
    <section id="about" className="bg-mint/50 py-20">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 md:grid-cols-2">
        <div>
          <h2 className="font-display text-3xl font-bold sm:text-4xl">A small team that answers quickly</h2>
          <p className="mt-5 max-w-md leading-relaxed text-ink/80">
            Starwebs Technology is a Shopify development studio based in {site.location}. You talk directly to the developer who builds your store, with clear scope, fixed timelines and free bug support after delivery.
          </p>
        </div>
        <ul className="flex flex-wrap content-start gap-3">
          {skills.map((s) => (
            <li key={s} className="rounded-full border border-ink/20 bg-paper px-4 py-2 text-sm font-medium">{s}</li>
          ))}
        </ul>
      </div>
    </section>
  );
}
