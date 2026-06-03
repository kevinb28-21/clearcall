import Link from "next/link";
import { brand } from "@/lib/copy";

const product = [
  { href: "/features", label: "Features" },
  { href: "/pricing", label: "Pricing" },
  { href: "/security", label: "Security" },
  { href: "/about", label: "About" },
];

const company = [
  { href: "/contact", label: "Contact" },
  { href: "/help", label: "Help center" },
];

const legal = [
  { href: "/privacy", label: "Privacy" },
  { href: "/terms", label: "Terms" },
];

export function MarketingFooter() {
  return (
    <footer className="relative z-10 border-t border-stone-800/60 bg-[#090a0c]/90">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-14 md:grid-cols-4">
        <div className="md:col-span-1">
          <p className="font-display text-lg font-bold text-white">{brand.name}</p>
          <p className="mt-2 text-sm leading-relaxed text-stone-500">{brand.subline}</p>
        </div>
        <div>
          <p className="font-mono-data text-xs uppercase tracking-widest text-stone-500">Product</p>
          <ul className="mt-4 space-y-2">
            {product.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="text-sm text-stone-400 hover:text-stone-200">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className="font-mono-data text-xs uppercase tracking-widest text-stone-500">Company</p>
          <ul className="mt-4 space-y-2">
            {company.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="text-sm text-stone-400 hover:text-stone-200">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className="font-mono-data text-xs uppercase tracking-widest text-stone-500">Legal</p>
          <ul className="mt-4 space-y-2">
            {legal.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="text-sm text-stone-400 hover:text-stone-200">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="border-t border-stone-800/40 px-4 py-6 text-center text-xs text-stone-600">
        © {new Date().getFullYear()} {brand.name}. Decision intelligence for operators who review what they ship.
      </div>
    </footer>
  );
}
