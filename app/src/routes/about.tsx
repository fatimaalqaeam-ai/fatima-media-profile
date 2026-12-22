import { createFileRoute } from "@tanstack/react-router";
import { ArrowUpLeft, Mail, Phone } from "lucide-react";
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

const disciplines = ["التصوير الفوتوغرافي والمرئي", "الإخراج والمونتاج", "التصميم والهوية البصرية", "إدارة المنصات والمحتوى", "التحقيق الرقمي وأمن المعلومات"];

function AboutPage() {
  return (
    <main className="about-page" dir="rtl">
      <header className="contact-top">
        <a className="wordmark-dark" href="/" aria-label="العودة إلى الصفحة الرئيسية">
          <span className="wordmark-mark">ف</span>
          <span>
            <b>فاطمة رياض</b>
            <small>ملف تنفيذي إعلامي</small>
          </span>
        </a>
        <SiteMenu current="about" />
      </header>

      <section className="about-hero section-pad" aria-labelledby="about-title">
        <div className="about-portrait">
          <img src="/assets/people/fatima-portrait.jpg" alt="فاطمة رياض بجاكيت داكن وقميص أبيض على خلفية حمراء" width={1440} height={1440} />
        </div>
        <div className="about-intro">
          <p className="eyebrow">معلومات فاطمة</p>
          <h1 id="about-title" className="contact-title">
            حضورٌ إعلامي<br />
            <em>يقوده المعنى.</em>
          </h1>
          <p className="about-lead">فاطمة رياض، مختصة في الإدارة الإعلامية وصناعة المحتوى والاتصال المؤسسي، تجمع بين الرؤية التحريرية والفهم التقني للعمل الرقمي.</p>
          <p className="about-text">أتعامل مع الإعلام بوصفه منظومة متكاملة: رسالة واضحة، فريق منظم، محتوى مسؤول، وقياس مستمر للأثر. أؤمن أن المكتب الإعلامي الناجح لا يكتفي بنقل الحدث، بل يبني سياقه ويصون مصداقيته.</p>
          <blockquote className="about-quote">المهنية ليست في كثرة الظهور، بل في دقة الرسالة وأثرها.</blockquote>
          <div className="about-contact">
            <a href="tel:+9647725247802" dir="ltr"><Phone size={16} aria-hidden="true" /> +964 772 524 7802</a>
            <a href="mailto:Fatemariyd98@gmail.com" dir="ltr"><Mail size={16} aria-hidden="true" /> Fatemariyd98@gmail.com</a>
          </div>
          <SocialIconRow />
        </div>
      </section>

      <section className="about-block section-pad" aria-labelledby="capabilities-title">
        <p className="eyebrow">القدرات</p>
        <h2 id="capabilities-title">من الرسالة<br /><em>إلى الأثر.</em></h2>
        <ol className="about-capabilities">
          {capabilities.map((item) => (
            <li key={item.title}>
              <span className="record-no">{item.no}</span>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="about-block about-dark section-pad" aria-labelledby="experience-title">
        <p className="eyebrow">المسار المهني</p>
        <h2 id="experience-title">خبرة تتشكل<br /><em>بالممارسة.</em></h2>
        <ol className="about-experience">
          {experience.map((item, index) => (
            <li key={item.name}>
              <span className="record-no">0{index + 1}</span>
              <div>
                <h3>{item.name}</h3>
                <p className="about-role">{item.role}</p>
                <p>{item.detail}</p>
              </div>
            </li>
          ))}
        </ol>
        <div className="about-education">
          <span>التعليم والتخصص</span>
          <strong>جامعة بابل</strong>
          <p>قسم أمن المعلومات | تخصص الأمن السيبراني</p>
        </div>
      </section>

      <section className="about-block section-pad" aria-labelledby="practice-title">
        <p className="eyebrow">التخصصات والمهارات</p>
        <h2 id="practice-title">رؤية تحريرية،<br /><em>وأدوات تنفيذ.</em></h2>
        <ul className="about-disciplines">
          {disciplines.map((item, index) => (
            <li key={item}>
              <span className="record-no">0{index + 1}</span>
              <span>{item}</span>
            </li>
          ))}
        </ul>
        <a className="about-cta" href="/contact">صفحة التواصل والأعمال <ArrowUpLeft size={16} aria-hidden="true" /></a>
      </section>

      <footer className="contact-foot">
        <span>فاطمة رياض</span>
        <span>EXECUTIVE MEDIA DOSSIER</span>
        <span>العراق</span>
      </footer>
    </main>
  );
}
