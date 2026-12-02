import { services } from "@/lib/site";

export default function Services() {
  return (
    <section id="services" className="bg-ink py-20 text-paper">
      <div className="mx-auto max-w-6xl px-5">
        <h2 className="font-display text-3xl font-bold sm:text-4xl">What we do for your store</h2>
        <div className="mt-12 grid gap-x-12 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s) => (
            <div key={s.title} className="border-t border-paper/25 pt-5">
              <h3 className="font-display text-xl font-bold">{s.title}</h3>
              <p className="mt-2 leading-relaxed text-paper/70">{s.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
