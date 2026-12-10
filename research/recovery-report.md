# DAEM VISION: تقرير استعادة الكتالوج

## النتيجة الحالية

يضم الكتالوج 47 موديلًا فريدًا اجتاز التحقق من رقم الموديل، وصفحة المصنع أو مصدر رسمي، ومواصفات محددة المصدر، ووجود صورة محلية مطابقة. التوزيع 38 كاميرا و9 أجهزة إنتركم/جرس. لا توجد أقفال ذكية موثقة في هذه الدفعة.

هدف المشروع 113 موديلًا: 58 كاميرا و35 إنتركم/جرس و20 قفلًا. النقص الحالي 66 موديلًا. تعذرت مهام البحث a84–a113 بسبب نفاد الرصيد ولم تُعد محاولتها.

## السجلات والصور

السجل الذي يستخدمه الموقع هو `client/src/verified-products.ts`. ملف `research/verified-products-recovered.json` يحفظ نتائج الوكلاء المستعادة. لكل سجل صفحة مصنع وروابط مصادر وحقائق موثقة ورابط صفحة الصورة وحالة الحقوق ومسار الصورة المحلية.

سُجلت خمسة استبعادات في `research/excluded-products.json`. من بينها Tapo C325WB وأربعة موديلات ثبتت صفحاتها لكن لم تتوفر لها صورة محلية مطابقة صالحة.

| الشركة | الموديل | المصدر الرسمي |
| --- | --- | --- |
| Reolink | RLC-811A | صفحة المنتج [1] |
| TP-Link | Tapo C120 | صفحة المنتج [2] |
| Hikvision | DS-KH6320-WTE1 | صفحة المنتج [3] |
| Dahua | IPC-HFW3849T1-AS-PV | صفحة المنتج [4] |
| Aiphone | JO-DA | صفحة السلسلة [5] |
| Akuvox | X916 | صفحة المنتج [6] |

تتضمن سجلات المنتجات روابط المصادر والمواصفات الفردية. صفحات المصنع وأوراق البيانات الرسمية هي المرجع للمعلومات الفنية.

## حقوق الصور

تسجيل مصدر الصورة أو نسبتها إلى الشركة لا يمنح إذنًا لإعادة استخدامها. لا تثبت السجلات إذنًا تجاريًا عامًا؛ شروط TP-Link تقصر استخدام المحتوى على غير التجاري وتطلب موافقة للاستخدام التجاري [7]، وبيان Hikvision يحدد حقوق صور الموقع وشروط استخدامها [8]. يحفظ الموقع حالة الحقوق كما وردت ولا يصف الصور بأنها مرخصة تجاريًا.

## الفحوص والنشر

اجتاز المصدر `pnpm check` و`pnpm run build:render` و`git diff --check`. نجحت 16 اختبارات عبر 5 ملفات.

دُفع التغيير إلى `main` بالالتزام `bd8a89a`. إعداد خدمة Render هو النشر التلقائي من `main`، لكن آخر نشر حي ما زال على الالتزام السابق `a6d5a59`. مسار `/api/health` يجيب HTTP 200، بينما `/api/products` يجيب HTTP 200 لكنه ما زال يعيد 24 سجلًا قديمًا. لذلك لم يتأكد نشر التغييرات بعد.

## المراجع

[1]: https://reolink.com/product/rlc-811a/ "Reolink RLC-811A"
[2]: https://www.tp-link.com/us/home-networking/cloud-camera/tapo-c120/ "TP-Link Tapo C120"
[3]: https://www.hikvision.com/en/products/Video-Intercom-Products/IP-Series/Pro-Series/ds-kh6320-wte1/ "Hikvision DS-KH6320-WTE1"
[4]: https://www.dahuatech.com/products/network-products/network-cameras/WizSense-Series/TiOC/IPC-HFW3849T1-AS-PV=S4 "Dahua IPC-HFW3849T1-AS-PV"
[5]: https://www.aiphone.net/products/residential-intercom/jo_series/ "Aiphone JO series"
[6]: https://www.akuvox.com/productsDisp?pid=26 "Akuvox X916"
[7]: https://privacy.tp-link.com/web/official/terms-of-use?region=US "TP-Link terms of use"
[8]: https://www.hikvision.com/en/policies/website-image-copyright-statement/ "Hikvision website image copyright statement"
