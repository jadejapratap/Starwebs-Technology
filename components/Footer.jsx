import { site } from "@/lib/site";

export default function Footer() {
  return (
    <footer className="border-t border-ink/10 py-8 text-center text-sm text-ink/60">
      © {new Date().getFullYear()} {site.name}. {site.location}.
    </footer>
  );
}
