import { projects } from "@/lib/site";

export default function Projects() {
  return (
    <section id="work" className="mx-auto max-w-6xl px-5 py-20">
      <h2 className="font-display text-3xl font-bold sm:text-4xl">Recent work</h2>
      <div className="mt-10 grid gap-6 md:grid-cols-3">
        {projects.map((p, i) => (
          <a key={p.name} href={p.href} className="group block overflow-hidden rounded-xl border border-ink/15 bg-white">
            <div className={`h-40 ${["bg-mint", "bg-sand", "bg-signal/20"][i % 3]}`} aria-hidden="true" />
            <div className="p-5">
              <p className="text-sm font-medium text-signal">{p.tag}</p>
              <h3 className="mt-1 font-display text-xl font-bold group-hover:underline">{p.name}</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink/70">{p.text}</p>
            </div>
          </a>
        ))}
      </div>
    </section>
  );
}
