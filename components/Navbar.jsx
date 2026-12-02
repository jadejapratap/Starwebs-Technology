import { site } from "@/lib/site";

const links = [["Services", "#services"], ["Work", "#work"], ["About", "#about"], ["Contact", "#contact"]];

export default function Navbar() {
  return (
    <header className="sticky top-0 z-20 border-b border-ink/10 bg-paper/90 backdrop-blur">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4">
        <a href="#" className="font-display text-lg font-bold">{site.name}</a>
        <ul className="hidden gap-7 text-sm font-medium sm:flex">
          {links.map(([label, href]) => (
            <li key={href}><a href={href} className="hover:text-signal">{label}</a></li>
          ))}
        </ul>
        <a href="#contact" className="rounded-full bg-ink px-4 py-2 text-sm font-medium text-paper hover:bg-signal">Get a quote</a>
      </nav>
    </header>
  );
}
