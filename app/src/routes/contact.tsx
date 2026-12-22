import { createFileRoute } from "@tanstack/react-router";
import { ArrowUpLeft, Mail, Phone } from "lucide-react";
import { SiteMenu } from "@/components/site/site-menu";
import { SocialIconRow } from "@/components/site/social-icons";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "التواصل | فاطمة رياض" },
      { name: "description", content: "صفحة التواصل المهني مع فاطمة رياض، وروابط الحسابات وأعمال مختارة." },
    ],
  }),
  component: ContactPage,
});

const contactRecords = [
  {
    label: "الهاتف",
    value: "+964 772 524 7802",
    href: "tel:+9647725247802",
    icon: Phone,
    ltr: true,
  },
  {
    label: "البريد الإلكتروني",
    value: "Fatemariyd98@gmail.com",
    href: "mailto:Fatemariyd98@gmail.com",
    icon: Mail,
    ltr: true,
  },
  {
    label: "إنستغرام",
    value: "@of_0a",
    href: "https://www.instagram.com/of_0a/",
    icon: null,
    ltr: true,
  },
  {
    label: "فيسبوك",
    value: "الحساب الشخصي",
    href: "https://www.facebook.com/share/1A5wrYYKTc/",
    icon: null,
    ltr: false,
  },
];

const works = [
  { platform: "فيسبوك", href: "https://www.facebook.com/share/1CytvbQz1Q/" },
  { platform: "فيسبوك", href: "https://www.facebook.com/share/1CjUDxiMXc/" },
  { platform: "إنستغرام", href: "https://www.instagram.com/p/DCRcFVbs1_i/" },
  { platform: "إنستغرام", href: "https://www.instagram.com/reel/DTvU6-UCq7a/" },
];

function ContactPage() {
  return (
    <main className="contact-page" dir="rtl">
      <header className="contact-top">
        <a className="wordmark-dark" href="/" aria-label="العودة إلى الصفحة الرئيسية">
          <span className="wordmark-mark">ف</span>
          <span>
            <b>فاطمة رياض</b>
            <small>ملف تنفيذي إعلامي</small>
          </span>
        </a>
        <SiteMenu current="contact" tone="light" />
      </header>

      <section className="contact-hero section-pad" aria-labelledby="contact-title">
        <div className="contact-portrait">
          <div className="contact-frame" aria-hidden="true" />
          <img
            src="/assets/people/fatima-portrait.jpg"
            alt="فاطمة رياض بجاكيت داكن وقميص أبيض على خلفية حمراء"
            width={1440}
            height={1440}
          />
          <span className="contact-caption">PROFESSIONAL CONTACT / 01</span>
        </div>

        <div className="contact-intro">
          <p className="eyebrow">للتواصل المهني</p>
          <h1 id="contact-title" className="contact-title">
            لنصنع رسالة<br />
            <em>تستحق أن تُسمع.</em>
          </h1>
          <p className="contact-lead">
            للتعاون الإعلامي والاتصال المؤسسي والإنتاج المرئي، يمكنك الوصول إليّ مباشرة عبر القنوات التالية.
          </p>

          <SocialIconRow />

          <ol className="contact-records" aria-label="وسائل التواصل">
            {contactRecords.map((record, index) => {
              const Glyph = record.icon;
              const external = record.href.startsWith("http");
              return (
                <li key={record.label} className="contact-record">
                  <span className="record-no">0{index + 1}</span>
                  <div className="record-body">
                    <span className="record-label">{record.label}</span>
                    <a
                      href={record.href}
                      className="record-value"
                      dir={record.ltr ? "ltr" : "rtl"}
                      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                    >
                      {Glyph ? <Glyph size={16} strokeWidth={1.6} aria-hidden="true" /> : null}
                      {record.value}
                    </a>
                  </div>
                </li>
              );
            })}
          </ol>
        </div>
      </section>

      <section className="contact-works section-pad" aria-labelledby="works-title">
        <div className="works-head">
          <p className="eyebrow">أعمال مختارة</p>
          <h2 id="works-title">
            من الفكرة<br />
            <em>إلى الشاشة.</em>
          </h2>
        </div>
        <ul className="works-grid">
          {works.map((work, index) => (
            <li key={work.href}>
              <a
                href={work.href}
                className="work-card"
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`عمل ${index + 1} على ${work.platform}، يفتح في نافذة جديدة`}
              >
                <span className="work-no">0{index + 1}</span>
                <span className="work-platform">{work.platform}</span>
                <span className="work-open">
                  فتح العمل <ArrowUpLeft size={15} />
                </span>
              </a>
            </li>
          ))}
        </ul>
      </section>

      <footer className="contact-foot">
        <span>فاطمة رياض</span>
        <span>EXECUTIVE MEDIA DOSSIER</span>
        <span>العراق</span>
      </footer>
    </main>
  );
}
