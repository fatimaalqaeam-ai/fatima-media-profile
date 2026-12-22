import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { ArrowDownLeft, ArrowUpLeft, Aperture, Clapperboard, Compass, Fingerprint, Layers3, ShieldCheck, Menu, X, ChevronDown, ZoomIn } from "lucide-react";
import { SiteMenu } from "@/components/site/site-menu";
import { SocialIconRow } from "@/components/site/social-icons";

export const Route = createFileRoute("/")({ component: Index });

const experience = [
  { name: "شام هيلث", role: "الإعلام والتحول الرقمي", category: "media", detail: "مشاركة في تطوير الحضور الإعلامي، وتنظيم المحتوى، ودعم مسار التحول الرقمي في مستشفى الإمام الصادق التعليمي." },
  { name: "مؤسسة صدى العطاء الإنسانية", role: "رئاسة الإعلام والتحقيق الرقمي", category: "digital", detail: "إدارة العمل الإعلامي والتحقيق الرقمي، وصياغة الرسائل الاتصالية للمبادرات والأنشطة الإنسانية." },
  { name: "بلوري ميديا", role: "إدارة المحتوى والإنتاج", category: "media", detail: "تخطيط المحتوى، الإشراف على التصوير والإنتاج المرئي، وتطوير المعالجات الإبداعية للعلامات والمؤسسات." },
];

const capabilities = [
  { icon: Compass, title: "القيادة الإعلامية", text: "تخطيط العمل الإعلامي، إدارة الأولويات، وتوحيد الرسالة المؤسسية." },
  { icon: Layers3, title: "الاستراتيجية والمحتوى", text: "بناء الخطط التحريرية، إدارة المنصات، وصناعة سرد بصري متماسك." },
  { icon: Clapperboard, title: "الإنتاج المرئي", text: "تصوير، إخراج، مونتاج، وتصميم مواد تخدم الهدف الاتصالي." },
  { icon: Fingerprint, title: "التحقيق الرقمي", text: "بحث وتحليل للمحتوى والمصادر الرقمية، مع خلفية أكاديمية في أمن المعلومات." },
];

const gallery = [
  { src: "/assets/people/minister-address.png", alt: "تصور بصري تحريري مولّد لشخصية عامة عراقية في قاعة رسمية", label: "الحضور الرسمي والخطاب العام", type: "EDITORIAL CONCEPT" },
  { src: "/assets/people/minister-meeting.png", alt: "تصور بصري تحريري مولّد لمشهد اجتماع مؤسسي", label: "الحوار المؤسسي", type: "VISUAL STUDY" },
  { src: "/assets/people/minister-window.png", alt: "تصور بصري تحريري مولّد من الصورة المرجعية", label: "القيادة في الصورة", type: "EDITORIAL CONCEPT" },
];

const navItems = [
  { href: "#profile", label: "الملف" },
  { href: "#leadership", label: "الرؤية" },
  { href: "#experience", label: "الخبرة" },
  { href: "#archive", label: "الأرشيف" },
  { href: "#contact", label: "التواصل" },
];

function Index() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("top");
  const [experienceFilter, setExperienceFilter] = useState("all");
  const [expandedExperience, setExpandedExperience] = useState<string | null>(null);
  const [selectedPhoto, setSelectedPhoto] = useState<number | null>(null);

  useEffect(() => {
    const revealSelectors = [
      "#profile .section-index", "#profile .intro-grid", "#profile .portrait-strip",
      "#leadership .section-index", "#leadership .leadership-layout", "#leadership .capability-grid",
      "#experience .section-index", "#experience .experience-head", "#experience .experience-filters", "#experience .experience-list", "#experience .education-line",
      "#archive .section-index", "#archive .archive-head", "#archive .archive-gallery",
      "#craft .section-index", "#craft .craft-grid", "#contact h2", "#contact .contact-bottom",
    ];
    const elements = revealSelectors.flatMap((selector) => [...document.querySelectorAll<HTMLElement>(selector)]);
    elements.forEach((element) => element.setAttribute("data-reveal", ""));
    document.documentElement.classList.add("reveal-ready");
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08, rootMargin: "0px 0px -7% 0px" });
    elements.forEach((element) => observer.observe(element));
    return () => {
      observer.disconnect();
      document.documentElement.classList.remove("reveal-ready");
    };
  }, []);

  useEffect(() => {
    let frame = 0;
    const updateProgress = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const root = document.documentElement;
        const range = root.scrollHeight - window.innerHeight;
        const progress = range > 0 ? window.scrollY / range : 0;
        root.style.setProperty("--page-progress", String(Math.min(1, Math.max(0, progress))));
      });
    };
    updateProgress();
    window.addEventListener("scroll", updateProgress, { passive: true });
    window.addEventListener("resize", updateProgress);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", updateProgress);
      window.removeEventListener("resize", updateProgress);
    };
  }, []);

  useEffect(() => {
    const nodes = ["profile", "leadership", "experience", "archive", "craft", "contact"]
      .map((id) => document.getElementById(id))
      .filter((node): node is HTMLElement => Boolean(node));
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((entry) => entry.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible) setActiveSection(visible.target.id);
      },
      { rootMargin: "-18% 0px -58% 0px", threshold: [0.05, 0.2, 0.5] },
    );
    nodes.forEach((node) => observer.observe(node));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (selectedPhoto === null) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setSelectedPhoto(null);
      if (event.key === "ArrowLeft") setSelectedPhoto((current) => current === null ? null : (current + 1) % gallery.length);
      if (event.key === "ArrowRight") setSelectedPhoto((current) => current === null ? null : (current + gallery.length - 1) % gallery.length);
    };
    document.addEventListener("keydown", onKeyDown);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = "";
    };
  }, [selectedPhoto]);

  const visibleExperience = experience.filter((item) => experienceFilter === "all" || item.category === experienceFilter);

  return (
    <main className="portfolio" dir="rtl">
      <div className="site-progress" aria-hidden="true"><span /></div>
      <header className="site-nav">
        <a className="wordmark" href="#top" aria-label="فاطمة رياض، الصفحة الرئيسية" onClick={() => setMenuOpen(false)}>
          <span className="wordmark-mark">ف</span>
          <span><b>فاطمة رياض</b><small>ملف تنفيذي إعلامي</small></span>
        </a>
        <nav className={menuOpen ? "nav-links is-open" : "nav-links"} aria-label="التنقل الرئيسي">
          {navItems.map((item) => <a key={item.href} href={item.href} aria-current={activeSection === item.href.slice(1) ? "location" : undefined} onClick={() => setMenuOpen(false)}>{item.label}</a>)}
        </nav>
        <a className="nav-index" href="#profile">استعرض الملف <ArrowUpLeft size={15} /></a>
        <div className="menu-float"><SiteMenu current="home" /></div>
        <button className="menu-toggle" type="button" aria-label={menuOpen ? "إغلاق القائمة" : "فتح القائمة"} aria-expanded={menuOpen} onClick={() => setMenuOpen((open) => !open)}>{menuOpen ? <X size={21}/> : <Menu size={21}/>}</button>
      </header>

      <section id="top" className="lux-hero" aria-labelledby="lux-title">
        <div className="lux-media">
          <img src="/assets/people/fatima-hero.png" alt="فاطمة رياض بجاكيت أسود تنظر إلى الأعلى في مكتب أحمر داكن" />
          <div className="lux-shade" aria-hidden="true" />
        </div>
        <div className="lux-copy">
          <p className="lux-script" aria-hidden="true">Fatima Riyad</p>
          <h1 id="lux-title">فاطمـة رياض</h1>
          <p className="lux-tags">إعلامية | مديرة إعلام | منتجة محتوى</p>
          <p className="lux-lead">قيادة إعلامية، واستراتيجية محتوى، واتصال مؤسسي يصنع حضوراً واضحاً ومسؤولاً.</p>
          <div className="lux-actions">
            <a className="fr-btn-solid" href="#profile">استعرض الملف <ArrowUpLeft size={16} aria-hidden="true" /></a>
            <a className="fr-btn-line" href="/contact">تواصل معي</a>
          </div>
        </div>
      </section>

      <section className="intro section-pad" id="profile">
        <div className="section-index"><span>01 / PROFILE</span><span className="index-line" /></div>
        <div className="intro-grid">
          <div className="intro-heading"><p className="eyebrow">الملف المهني</p><h2>حضورٌ إعلامي<br/><em>يقوده المعنى.</em></h2></div>
          <div className="intro-copy"><p className="lead">فاطمة رياض، مختصة في الإدارة الإعلامية وصناعة المحتوى والاتصال المؤسسي، تجمع بين الرؤية التحريرية والفهم التقني للعمل الرقمي.</p><p>أتعامل مع الإعلام بوصفه منظومة متكاملة: رسالة واضحة، فريق منظم، محتوى مسؤول، وقياس مستمر للأثر. أؤمن أن المكتب الإعلامي الناجح لا يكتفي بنقل الحدث، بل يبني سياقه ويصون مصداقيته.</p><a className="text-link" href="#experience">اقرأ مسار الخبرة <ArrowDownLeft size={17}/></a></div>
        </div>
        <div className="portrait-strip">
          <div className="portrait-main"><img src="/assets/people/minister-portrait.jpg" alt="الصورة الرسمية المرجعية"/><span>PORTRAIT STUDY / 01</span></div>
          <div className="portrait-note"><span className="note-mark">“</span><p>المهنية ليست في كثرة الظهور، بل في دقة الرسالة وأثرها.</p><small>مبدأ تحريري</small></div>
          <div className="portrait-secondary"><img src="/assets/people/minister-window.png" alt="تصوير تحريري مولّد اعتماداً على الصورة المرجعية"/><span>EDITORIAL CONCEPT / 02</span></div>
        </div>
      </section>

      <section className="leadership section-pad" id="leadership">
        <div className="section-index light"><span>02 / DIRECTION</span><span className="index-line" /></div>
        <div className="leadership-layout"><div className="leadership-title"><p className="eyebrow">الرؤية والقيادة</p><h2>من الرسالة<br/>إلى <em>الأثر.</em></h2></div><div className="leadership-statement"><span className="giant-mark">ر</span><p>إدارة المكتب الإعلامي تعني بناء منظومة عمل تعرف ماذا تقول، ومتى تقوله، وكيف تحافظ على ثقة الجمهور.</p><div className="rule-red"/><small>اتصال مؤسسي مسؤول، وإدارة تحريرية منضبطة.</small></div></div>
        <div className="capability-grid">{capabilities.map((item, index) => { const Icon = item.icon; return <article className="capability" key={item.title}><span className="cap-no">0{index + 1}</span><Icon size={23} strokeWidth={1.4}/><h3>{item.title}</h3><p>{item.text}</p></article>; })}</div>
      </section>

      <section className="experience section-pad" id="experience">
        <div className="section-index"><span>03 / EXPERIENCE</span><span className="index-line" /></div>
        <div className="experience-head"><p className="eyebrow">المسار المهني</p><h2>خبرة تتشكل<br/><em>بالممارسة.</em></h2><p>تجارب في الإعلام المؤسسي، العمل الإنساني، الإنتاج الإبداعي، والتحول الرقمي.</p></div>
        <div className="experience-filters" role="group" aria-label="تصفية الخبرات">
          <button type="button" className={experienceFilter === "all" ? "filter-button active" : "filter-button"} aria-pressed={experienceFilter === "all"} onClick={() => setExperienceFilter("all")}>كل الخبرات</button>
          <button type="button" className={experienceFilter === "media" ? "filter-button active" : "filter-button"} aria-pressed={experienceFilter === "media"} onClick={() => setExperienceFilter("media")}>الإدارة الإعلامية</button>
          <button type="button" className={experienceFilter === "digital" ? "filter-button active" : "filter-button"} aria-pressed={experienceFilter === "digital"} onClick={() => setExperienceFilter("digital")}>التحقيق الرقمي</button>
        </div>
        <div className="experience-list" aria-live="polite">
          {visibleExperience.map((item) => <article className={expandedExperience === item.name ? "experience-row expanded" : "experience-row"} key={item.name}>
            <span className="exp-no">0{experience.indexOf(item) + 1}</span><div className="exp-title"><h3>{item.name}</h3><p className="exp-role">{item.role}</p></div>
            <button type="button" className="exp-toggle" aria-expanded={expandedExperience === item.name} onClick={() => setExpandedExperience((current) => current === item.name ? null : item.name)}><span>{expandedExperience === item.name ? "إخفاء التفاصيل" : "عرض التفاصيل"}</span><ChevronDown size={18}/></button>
            {expandedExperience === item.name && <p className="exp-detail">{item.detail}</p>}
          </article>)}
        </div>
        <div className="education-line"><span>التعليم والتخصص</span><strong>جامعة بابل</strong><p>قسم أمن المعلومات | تخصص الأمن السيبراني</p><ShieldCheck size={25}/></div>
      </section>

      <section className="archive section-pad" id="archive">
        <div className="section-index light"><span>04 / VISUAL ARCHIVE</span><span className="index-line" /></div>
        <div className="archive-head"><div><p className="eyebrow">التغطيات والبروتوكول الإعلامي</p><h2>الصورة تحفظ<br/><em>سياق الحكاية.</em></h2></div><p>نماذج بصرية مرتبطة بالهوية المؤسسية والحضور الرسمي. الصور المفاهيمية المولّدة موضّحة بوضوح، ولا تُعرض بوصفها توثيقاً لوقائع فعلية.</p></div>
        <div className="archive-gallery">
          {gallery.map((photo, index) => <button key={photo.src} type="button" className={`gallery-item gallery-item-${index + 1}`} onClick={() => setSelectedPhoto(index)} aria-label={`تكبير الصورة: ${photo.label}`}><img src={photo.src} alt={photo.alt}/><span className="gallery-zoom"><ZoomIn size={18}/></span><span className="gallery-caption"><small>{photo.type}</small><b>{photo.label}</b></span></button>)}
          <div className="archive-quote"><span>أرشيف بصري</span><p>كل لقطة تحتاج إلى سياق، وكل رسالة تحتاج إلى مسؤولية.</p><small>إطار العمل الإعلامي</small></div>
        </div>
        <p className="archive-disclaimer">تنويه: المشاهد المصممة أو المولّدة اعتماداً على الصور المرجعية هي تصورات تحريرية لأغراض العرض، وليست صوراً أرشيفية لأحداث أو اجتماعات حقيقية.</p>
      </section>

      <section className="craft section-pad" id="craft">
        <div className="section-index"><span>05 / PRACTICE</span><span className="index-line" /></div>
        <div className="craft-grid"><div><p className="eyebrow">التخصصات والمهارات</p><h2>رؤية تحريرية،<br/><em>وأدوات تنفيذ.</em></h2><p className="craft-lead">من صياغة الفكرة إلى تسليم المادة، أفهم مراحل الإنتاج وأربطها بالهدف الاتصالي.</p></div><div className="craft-list"><div><Aperture/><span>التصوير الفوتوغرافي والمرئي</span><small>01</small></div><div><Clapperboard/><span>الإخراج والمونتاج</span><small>02</small></div><div><Layers3/><span>التصميم والهوية البصرية</span><small>03</small></div><div><Compass/><span>إدارة المنصات والمحتوى</span><small>04</small></div><div><Fingerprint/><span>التحقيق الرقمي وأمن المعلومات</span><small>05</small></div></div></div>
      </section>

      <footer className="contact section-pad" id="contact"><div className="section-index light"><span>06 / CONTACT</span><span className="index-line" /></div><p className="eyebrow">للتواصل المهني</p><h2>لنصنع رسالة<br/><em>تستحق أن تُسمع.</em></h2><div className="home-contact"><div className="home-contact-details"><a href="tel:+9647725247802" dir="ltr">+964 772 524 7802</a><a href="mailto:Fatemariyd98@gmail.com" dir="ltr">Fatemariyd98@gmail.com</a><SocialIconRow /></div></div>
        <div className="contact-bottom"><p>هذا الملف موجّه للتعريف بالخبرة والرؤية المهنية في إدارة المكاتب الإعلامية والاتصال المؤسسي.</p><a className="contact-link" href="#top" aria-label="العودة إلى بداية الملف">العودة إلى بداية الملف <ArrowUpLeft size={18}/></a><a className="contact-link" href="/contact">صفحة التواصل والأعمال <ArrowUpLeft size={18}/></a></div><div className="footer-rule"><span>فاطمة رياض</span><span>EXECUTIVE MEDIA DOSSIER</span><span>العراق</span></div></footer>

      {selectedPhoto !== null && <div className="lightbox" role="dialog" aria-modal="true" aria-label="معرض الصور" onClick={() => setSelectedPhoto(null)}><button type="button" className="lightbox-close" aria-label="إغلاق الصورة" onClick={() => setSelectedPhoto(null)}><X size={24}/></button><button type="button" className="lightbox-step lightbox-prev" aria-label="الصورة السابقة" onClick={(event) => { event.stopPropagation(); setSelectedPhoto((selectedPhoto + gallery.length - 1) % gallery.length); }}><ArrowUpLeft size={22}/></button><figure onClick={(event) => event.stopPropagation()}><img src={gallery[selectedPhoto].src} alt={gallery[selectedPhoto].alt}/><figcaption><span>{gallery[selectedPhoto].type}</span>{gallery[selectedPhoto].label}</figcaption></figure><button type="button" className="lightbox-step lightbox-next" aria-label="الصورة التالية" onClick={(event) => { event.stopPropagation(); setSelectedPhoto((selectedPhoto + 1) % gallery.length); }}><ArrowDownLeft size={22}/></button></div>}
    </main>
  );
}
