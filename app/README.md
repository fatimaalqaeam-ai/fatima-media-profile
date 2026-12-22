# فاطمة رياض | الملف التنفيذي الإعلامي

موقع تعريفي مهني باللغة العربية، مصمم باتجاه RTL، ومتجاوب مع الهاتف والحاسوب.

## التشغيل المحلي

يتطلب Node.js 22+ وBun.

```bash
bun install --frozen-lockfile
bun run dev
```

فحوصات المشروع:

```bash
bun run check:ui
bun run typecheck
bun run build:dev
```

## الهوية والخطوط

- الألوان: العنابي والأحمر والأبيض والأسود والدرجات الرمادية فقط.
- الخطوط: Thmanyah Sans وThmanyah Serif Display وThmanyah Serif Text.
- تحميل CSS الخط من الحزمة المجتمعية التي أشار إليها صاحب المشروع:
  `https://cdn.jsdelivr.net/npm/@dawod/thmanyah-font-web/index.css`
- راجع ترخيص خط ثمانية قبل أي استخدام تجاري أو مؤسسي أو إعادة استضافة للخطوط:
  `https://font.thmanyah.com/licenses`

## بنية الملفات

- `src/routes/index.tsx`: الصفحة الرئيسية والتفاعلات.
- `src/routes/__root.tsx`: إعدادات HTML والخطوط والبيانات الوصفية.
- `src/styles.css`: الهوية البصرية والتجاوب والحركة.
- `src/scroll-scrub-scenes.ts`: إعداد مشهد الفيديو السينمائي.
- `src/components/scroll-scrub/`: محرك تمرير الفيديو.
- `src/lib/security-headers.server.ts`: سياسة أمن المحتوى.
- `src/app-meta.json`: عنوان الموقع وبيانات المشاركة.
- `public/assets/people/`: الصور المرجعية والمفاهيمية.
- `public/assets/world/`: فيديو المقدمة وملصقاته المكتبية والهاتفية.
- `public/favicon.svg`: أيقونة الموقع.

## ملاحظة على الصور

الصور التي تحمل وصف Editorial Concept أو Visual Study تصورات مولّدة من الصور المرجعية وليست توثيقاً فوتوغرافياً لأحداث حقيقية.
