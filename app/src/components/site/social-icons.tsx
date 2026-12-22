import type { SVGProps } from "react";

type IconProps = SVGProps<SVGSVGElement>;

export function FacebookGlyph(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" focusable="false" {...props}>
      <path d="M14 8V6.2c0-.9.2-1.5 1.6-1.5H18V1h-3.2C11.8 1 10.5 2.8 10.5 5.5V8H8v4h2.5v11H14V12h2.9l.4-4H14z" />
    </svg>
  );
}

export function InstagramGlyph(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true" focusable="false" {...props}>
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4.2" />
      <circle cx="17.3" cy="6.7" r="0.9" fill="currentColor" stroke="none" />
    </svg>
  );
}

export const SOCIAL_LINKS = {
  instagram: { label: "إنستغرام", handle: "@of_0a", href: "https://www.instagram.com/of_0a/" },
  facebook: { label: "فيسبوك", handle: "الحساب الشخصي", href: "https://www.facebook.com/share/1A5wrYYKTc/" },
} as const;

export function SocialIconRow() {
  const items = [
    { key: "instagram", label: SOCIAL_LINKS.instagram.label, href: SOCIAL_LINKS.instagram.href, Glyph: InstagramGlyph },
    { key: "facebook", label: SOCIAL_LINKS.facebook.label, href: SOCIAL_LINKS.facebook.href, Glyph: FacebookGlyph },
  ];
  return (
    <ul className="social-row" aria-label="حسابات التواصل الاجتماعي">
      {items.map(({ key, label, href, Glyph }) => (
        <li key={key}>
          <a className="social-btn" href={href} target="_blank" rel="noopener noreferrer" aria-label={`${label}، يفتح في نافذة جديدة`}>
            <Glyph width={20} height={20} />
          </a>
        </li>
      ))}
    </ul>
  );
}
