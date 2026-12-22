import { ChevronDown } from "lucide-react";

export const SITE_PAGES = [
  { href: "/", label: "الملف الرئيسي", key: "home" },
  { href: "/about", label: "معلومات فاطمة", key: "about" },
  { href: "/contact", label: "التواصل والأعمال", key: "contact" },
] as const;

export function SiteMenu({ current, tone = "dark" }: { current: (typeof SITE_PAGES)[number]["key"]; tone?: "dark" | "light" }) {
  const currentLabel = SITE_PAGES.find((page) => page.key === current)?.label ?? "الصفحات";
  return (
    <details className={`site-menu site-menu-${tone}`}>
      <summary>
        <span>{currentLabel}</span>
        <ChevronDown size={15} aria-hidden="true" />
      </summary>
      <ul>
        {SITE_PAGES.map((page) => (
          <li key={page.key}>
            <a href={page.href} aria-current={page.key === current ? "page" : undefined}>
              {page.label}
            </a>
          </li>
        ))}
      </ul>
    </details>
  );
}
