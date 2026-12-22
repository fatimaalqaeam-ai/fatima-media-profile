import type { ScrollScrubConnector, ScrollScrubScene, ScrollScrubTheme } from "@/components/scroll-scrub/scroll-scrub";

export const scrollScrubTheme: ScrollScrubTheme = {
  accent: "#B51F32",
  background: "#171416",
  ink: "#FFFFFF",
  muted: "#D5CED0",
};

/**
 * A four-chapter editorial film. The later chapters deliberately use
 * clearly identified visual concepts; they are not presented as documentary
 * records of real meetings or official events.
 */
export const scrollScrubScenes: ScrollScrubScene[] = [
  {
    id: "executive-opening",
    label: "الملف التنفيذي",
    kicker: "ملف مهني خاص | العراق",
    title: "الإعلام يبدأ من الرؤية",
    body: "فاطمة رياض. قيادة إعلامية، استراتيجية محتوى، واتصال مؤسسي يصنع حضوراً واضحاً ومسؤولاً.",
    tags: ["إدارة إعلامية", "اتصال مؤسسي", "استراتيجية رقمية"],
    clip: "/assets/world/scene-01.mp4",
    poster: "/assets/world/scene-01-poster.png",
    mobileClip: "/assets/world/scene-01-mobile.mp4",
    mobilePoster: "/assets/world/scene-01-mobile-poster.png",
    objectPosition: "50% 50%",
    mobileObjectPosition: "50% 42%",
    align: "right",
    scroll: 1.15,
    linger: 0.18,
  },
  {
    id: "editorial-direction",
    label: "الرؤية والقيادة",
    kicker: "تصور بصري تحريري",
    title: "القيادة تبدأ من قراءة المشهد",
    body: "تحويل التفاصيل إلى رؤية، وتوجيه الفريق نحو رسالة واضحة، بخطوات مدروسة وقرار مسؤول.",
    tags: ["إدارة الفريق", "التخطيط التحريري", "صناعة القرار"],
    clip: "/assets/world/cinematic/scene-02.mp4",
    poster: "/assets/world/cinematic/scene-02-poster.jpg",
    mobileClip: "/assets/world/cinematic/scene-02-mobile.mp4",
    mobilePoster: "/assets/world/cinematic/scene-02-mobile-poster.jpg",
    objectPosition: "50% 50%",
    mobileObjectPosition: "50% 44%",
    align: "left",
    scroll: 0.82,
    linger: 0.12,
  },
  {
    id: "institutional-presence",
    label: "الاتصال المؤسسي",
    kicker: "تصور بصري تحريري",
    title: "الثقة تُبنى بالحضور",
    body: "تنسيق الرسائل واللقاءات، وإدارة الصورة المؤسسية بمهنية تحترم الحدث وتحفظ سياقه.",
    tags: ["اتصال مؤسسي", "بروتوكول إعلامي", "إدارة التغطية"],
    clip: "/assets/world/cinematic/scene-03.mp4",
    poster: "/assets/world/cinematic/scene-03-poster.jpg",
    mobileClip: "/assets/world/cinematic/scene-03-mobile.mp4",
    mobilePoster: "/assets/world/cinematic/scene-03-mobile-poster.jpg",
    objectPosition: "50% 50%",
    mobileObjectPosition: "50% 42%",
    align: "right",
    scroll: 0.82,
    linger: 0.12,
  },
  {
    id: "visual-impact",
    label: "الأثر الإعلامي",
    kicker: "تصور بصري تحريري",
    title: "من الصورة إلى الأثر",
    body: "إنتاج بصري يختصر الفكرة، ويحفظ سياق الحدث، ويمنح الرسالة امتداداً يتجاوز لحظة النشر.",
    tags: ["إخراج", "سرد بصري", "أثر رقمي"],
    clip: "/assets/world/cinematic/scene-04.mp4",
    poster: "/assets/world/cinematic/scene-04-poster.jpg",
    mobileClip: "/assets/world/cinematic/scene-04-mobile.mp4",
    mobilePoster: "/assets/world/cinematic/scene-04-mobile-poster.jpg",
    objectPosition: "50% 50%",
    mobileObjectPosition: "50% 42%",
    align: "left",
    scroll: 0.82,
    linger: 0.12,
  },
];

export const scrollScrubConnectors: ScrollScrubConnector[] = [
  {
    clip: "/assets/world/cinematic/connector-01.mp4",
    poster: "/assets/world/cinematic/connector-01-poster.jpg",
    mobileClip: "/assets/world/cinematic/connector-01-mobile.mp4",
    mobilePoster: "/assets/world/cinematic/connector-01-mobile-poster.jpg",
    scroll: 0.28,
  },
  {
    clip: "/assets/world/cinematic/connector-02.mp4",
    poster: "/assets/world/cinematic/connector-02-poster.jpg",
    mobileClip: "/assets/world/cinematic/connector-02-mobile.mp4",
    mobilePoster: "/assets/world/cinematic/connector-02-mobile-poster.jpg",
    scroll: 0.28,
  },
  {
    clip: "/assets/world/cinematic/connector-03.mp4",
    poster: "/assets/world/cinematic/connector-03-poster.jpg",
    mobileClip: "/assets/world/cinematic/connector-03-mobile.mp4",
    mobilePoster: "/assets/world/cinematic/connector-03-mobile-poster.jpg",
    scroll: 0.28,
  },
];
