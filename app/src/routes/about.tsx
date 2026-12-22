import { createFileRoute } from "@tanstack/react-router";
import { ArrowUpLeft, Compass, Clapperboard, Fingerprint, Layers3, Megaphone, PenTool, Play } from "lucide-react";
import { SiteMenu } from "@/components/site/site-menu";
import { SocialIconRow } from "@/components/site/social-icons";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "معلومات فاطمة | فاطمة رياض" },
      { name: "description", content: "نبذة مهنية عن فاطمة رياض: الخبرة والقدرات والتعليم والتخصصات." },
    ],
  }),
  component: AboutPage,
});

const services = [
  { icon: Megaphone, title: "إدارة إعلامية وتواصل مؤسسي" },
  { icon: Clapperboard, title: "إنتاج محتوى بصري ورقمي" },
  { icon: PenTool, title: "تصميم وهوية بصرية" },
  { icon: Layers3, title: "استراتيجية المحتوى والمنصات" },
  { icon: Fingerprint, title: "التحقيق الرقمي وأمن المعلومات" },
];

const experience = [
  { name: "شام هيلث", role: "الإعلام والتحول الرقمي", detail: "مشاركة في تطوير الحضور الإعلامي، وتنظيم المحتوى، ودعم مسار التحول الرقمي في مستشفى الإمام الصادق التعليمي." },
  { name: "مؤسسة صدى العطاء الإنسانية", role: "رئاسة الإعلام والتحقيق الرقمي", detail: "إدارة العمل الإعلامي والتحقيق الرقمي، وصياغة الرسائل الاتصالية للمبادرات والأنشطة الإنسانية." },
  { name: "بلوري ميديا", role: "إدارة المحتوى والإنتاج", detail: "تخطيط المحتوى، الإشراف على التصوير والإنتاج المرئي، وتطوير المعالجات الإبداعية للعلامات والمؤسسات." },
];

const capabilities = [
  { no: "01", title: "القيادة الإعلامية", text: "تخطيط العمل الإعلامي، إدارة الأولويات، وتوحيد الرسالة المؤسسية." },
  { no: "02", title: "الاستراتيجية والمحتوى", text: "بناء الخطط التحريرية، إدارة المنصات، وصناعة سرد بصري متماسك." },
  { no: "03", title: "الإنتاج المرئي", text: "تصوير، إخراج، مونتاج، وتصميم مواد تخدم الهدف الاتصالي." },
  { no: "04", title: "التحقيق الرقمي", text: "بحث وتحليل للمحتوى والمصادر الرقمية، مع خلفية أكاديمية في أمن المعلومات." },
];

function AboutPage() {
  return (
    <main className="about-page" dir="rtl">
      <header className="dark-top">
        <a className="wordmark-light" href="/" aria-label="العودة إلى الصفحة الرئيسية">
          <span className="wordmark-mark">ف</span>
          <span>
            <b>فاطمة رياض</b>
            <small>Fatima Riyad</small>
          </span>
        </a>
        <nav className="dark-nav" aria-label="التنقل">
          <a href="/">الرئيسية</a>
          <a href="#about-bio" aria-current="location">عني</a>
          <a href="#experience">المسيرة</a>
          <a href="#work">الأعمال</a>
          <a href="/contact">تواصل</a>
        </nav>
        <SiteMenu current="about" tone="light" />
      </header>

      <section className="fr-hero" aria-labelledby="about-title">
        <div className="fr-hero-media">
          <img src="/assets/people/fatima-hero.png" alt="فاطمة رياض بجاكيت أسود وعيون تنظر إلى الأعلى في مكتب أحمر داكن" />
          <div className="fr-hero-shade" aria-hidden="true" />
        </div>
        <div className="fr-hero-copy">
          <p className="fr-script" aria-hidden="true">Fatima Riyad</p>
          <h1 id="about-title">فاطمـة رياض</h1>
          <p className="fr-tags">إعلامية | مديرة إعلام | منتجة محتوى</p>
          <p className="fr-lead">فاطمة رياض، مختصة في الإدارة الإعلامية وصناعة المحتوى والاتصال المؤسسي، تجمع بين الرؤية التحريرية والفهم التقني للعمل الرقمي.</p>
          <div className="fr-actions">
            <a className="fr-btn-solid" href="#experience">تعرّف على مسيرتي <ArrowUpLeft size={16} aria-hidden="true" /></a>
            <a className="fr-btn-line" href="https://www.instagram.com/reel/DTvU6-UCq7a/" target="_blank" rel="noopener noreferrer">
              <Play size={14} aria-hidden="true" /> شاهد الفيديو التعريفي
            </a>
          </div>
        </div>
      </section>

      <ul className="fr-services" aria-label="مجالات العمل">
        {services.map((item) => {
          const Glyph = item.icon;
          return (
            <li key={item.title}>
              <Glyph size={22} strokeWidth={1.5} aria-hidden="true" />
              <span>{item.title}</span>
            </li>
          );
        })}
      </ul>

      <section id="about-bio" className="fr-section" aria-labelledby="bio-title">
        <div className="fr-split">
          <div>
            <p className="fr-eyebrow">عني</p>
            <h2 id="bio-title">حضورٌ إعلامي<br /><em>يقوده المعنى.</em></h2>
          </div>
          <div className="fr-prose">
            <p>أتعامل مع الإعلام بوصفه منظومة متكاملة: رسالة واضحة، فريق منظم، محتوى مسؤول، وقياس مستمر للأثر. أؤمن أن المكتب الإعلامي الناجح لا يكتفي بنقل الحدث، بل يبني سياقه ويصون مصداقيته.</p>
            <blockquote>المهنية ليست في كثرة الظهور، بل في دقة الرسالة وأثرها.</blockquote>
            <SocialIconRow />
          </div>
        </div>
      </section>

      <section className="fr-section fr-band" aria-labelledby="capabilities-title">
        <p className="fr-eyebrow">القدرات</p>
        <h2 id="capabilities-title">من الرسالة <em>إلى الأثر.</em></h2>
        <ol className="fr-grid-4">
          {capabilities.map((item) => (
            <li key={item.title}>
              <span className="fr-no">{item.no}</span>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </li>
          ))}
        </ol>
      </section>

      <section id="experience" className="fr-section" aria-labelledby="experience-title">
        <p className="fr-eyebrow">المسار المهني</p>
        <h2 id="experience-title">خبرة تتشكل <em>بالممارسة.</em></h2>
        <ol className="fr-experience">
          {experience.map((item, index) => (
            <li key={item.name}>
              <span className="fr-no">0{index + 1}</span>
              <div>
                <h3>{item.name}</h3>
                <p className="fr-role">{item.role}</p>
                <p>{item.detail}</p>
              </div>
            </li>
          ))}
        </ol>
        <div className="fr-education">
          <span>التعليم والتخصص</span>
          <strong>جامعة بابل</strong>
          <p>قسم أمن المعلومات | تخصص الأمن السيبراني</p>
        </div>
      </section>

      <section id="work" className="fr-section fr-band" aria-labelledby="work-title">
        <p className="fr-eyebrow">الأعمال</p>
        <h2 id="work-title">من الفكرة <em>إلى الشاشة.</em></h2>
        <figure className="fr-work-figure">
          <img src="/assets/people/fatima-work.png" alt="فاطمة رياض تقف إلى جانب طاولة اجتماعات داكنة بجانب علم العراق" />
          <figcaption>
            <Compass size={16} aria-hidden="true" /> الإدارة الإعلامية والتخطيط المؤسسي
          </figcaption>
        </figure>
        <div className="fr-cta-row">
          <a className="fr-btn-solid" href="/contact">صفحة التواصل والأعمال <ArrowUpLeft size={16} aria-hidden="true" /></a>
        </div>
      </section>

      <footer className="fr-foot">
        <span>فاطمة رياض</span>
        <span>Fatima Riyad</span>
        <span>العراق</span>
      </footer>
    </main>
  );
}
