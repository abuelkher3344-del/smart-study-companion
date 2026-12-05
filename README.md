# 🎓 رفيق الطالب الذكي — Smart Study Companion

تطبيق ويب تقدمي (**PWA**) تعليمي متكامل ومبهج للطلاب، مدعوم بالذكاء الاصطناعي (**Google Gemini AI**) وجاهز للتحويل والنشر كتطبيق أندرويد أصلي (**TWA / `.aab`**) على متجر **Google Play**.

- 🌐 **الرابط المباشر (GitHub Pages):** https://abuelkher3344-del.github.io/smart-study-companion/
- 💻 **مستودع GitHub:** https://github.com/abuelkher3344-del/smart-study-companion

---

## ✨ أبرز المميزات والأدوات

### 1. تخصيص تلقائي حسب المرحلة الدراسية
عند فتح التطبيق لأول مرة يختار الطالب مرحلته (**الابتدائية — المتوسطة/الإعدادية — الثانوية — الجامعية/الكلية**)، فيتكيّف أسلوب الشرح ومستوى الأسئلة والمفردات تلقائياً.

### 2. أدوات المذاكرة الذكية (AI Study Tools)
- **📝 ماسح الدروس والملخصات (Smart Summarizer):** ارفع صورة من الكتاب أو ملف PDF أو الصق النص لتحصل على:
  - ملخص منظم بنقاط رئيسية ومصطلحات مفتاحية.
  - **خريطة ذهنية تفاعلية (Interactive Mind Map)** مع التكبير والطي والتركيز على العقد.
  - وضعان للشرح: **"اشرح لي كأنني طفل" (ELI5)** و**"شرح أكاديمي معمق"**.
  - حفظ تلقائي للمراجعة بدون إنترنت + تحويل بضغطة زر إلى بطاقات أو اختبار.
- **🃏 بطاقات الاستذكار الذكية (Smart 3D Flashcards):** بطاقات تفاعلية بتقليب ثلاثي الأبعاد وتصنيف (**حفظتها / أحتاج مراجعتها**) محفوظة بالكامل للعمل بدون إنترنت.
- **🎯 صانع الاختبارات التجريبية (AI Quiz Generator):** اختبارات اختيار من متعدد (MCQ) وصح/خطأ مع تصحيح فوري ودرجة نهائية وشرح تفصيلي لسبب كل إجابة صحيحة.
- **🧮 حل المسائل خطوة بخطوة (Step-by-Step Solver):** حل مسائل الرياضيات والفيزياء والكيمياء من النص أو الصورة بالمعطيات والقانون وخطوات الحل المتسلسلة.
- **⏱️ مؤقت التركيز بومودورو وجدول المذاكرة:** مؤقت 25/5/15 مع **أصوات تركيز هادئة مدمجة تعمل بدون إنترنت** (مطر هادئ، ضوضاء دافئة، نسيم الغابة، موجات ألفا) ومخطط مهام يومي.

### 3. مركز الترجمة وأكاديمية اللغة الإنجليزية
- **🌍 مترجم فوري لـ 10 لغات:** العربية، الإنجليزية، الفرنسية، الإسبانية، الألمانية، التركية، الإيطالية، اليابانية، الصينية، الكورية مع نطق صوتي (TTS) ونسخ سريع.
- **📚 10 كلمات إنجليزية يومية:** مفردات مخصصة للمرحلة الدراسية مع النطق الصوتي (العادي والبطيء 0.6x) والأمثلة والترجمة.
- **✍️ مصحح القواعد والكتابة (Grammar Checker):** تصحيح الفقرات الإنجليزية مع تقييم وشرح كل قاعدة نحوية باللغة العربية.
- **💬 محادثة ذكية بالإنجليزية (AI Chat Tutor):** تدريب تفاعلي بالكتابة أو الميكروفون مع تصحيح لطيف وفوري لكل خطأ.

### 4. تجربة مستخدم متكاملة وتقنيات حديثة
- دعم كامل للغة العربية (**RTL**) والإنجليزية (**LTR**)، ووضع ليلي (**Dark Mode**) ونهاري.
- نظام تحفيز (**Gamification**): نقاط XP، مستويات، سلسلة أيام متتالية (Streak)، هدف يومي، وشارات إنجاز.
- تكامل رسمي عبر **`@google/genai`** مع أحدث نماذج **Gemini 4 Hydrogen** (ترقية محدثة عن `gemini-2.5-flash` القديم) + **وضع تجريبي ذكي تلقائي (Demo Mode)** للعمل الفوري دون مفتاح API.
- عمل كامل بدون إنترنت (**Offline PWA**) بفضل Service Worker وWorkbox و`localStorage`.

---

## ⚙️ إعداد مفتاح Gemini API
1. افتح التطبيق وانتقل إلى صفحة **الإعدادات (Settings)**.
2. احصل على مفتاح مجاني من [Google AI Studio](https://aistudio.google.com/apikey).
3. الصق المفتاح واضغط **حفظ المفتاح** ثم **اختبار الاتصال**.
4. يُحفظ المفتاح محلياً في `localStorage` داخل متصفحك فقط ولا يُرسل لأي خادم وسيط.
5. في حال عدم إدخال مفتاح، يعمل **الوضع التجريبي الذكي (Demo Mode)** تلقائياً لتجربة كل الأدوات دون توقف.

---

## 📱 خطوات توليد ملف `.aab` عبر PWABuilder ورفعه على Google Play Console

التطبيق مهيأ بالكامل بمعايير **Trusted Web Activity (TWA)** مع ملف `public/manifest.json` و13 أيقونة (بما في ذلك Maskable 192×192 و512×512) و`Service Worker` وملف `public/.well-known/assetlinks.json`.

### الخطوة 1: فحص التطبيق على PWABuilder
1. افتح موقع **[PWABuilder.com](https://www.pwabuilder.com/)**.
2. أدخل رابط التطبيق المباشر على GitHub Pages:
   ```
   https://abuelkher3344-del.github.io/smart-study-companion/
   ```
3. اضغط **Start** وانتظر اكتمال الفحص (تأكد من اجتياز فحص Manifest وService Worker وSecurity بنجاح).

### الخطوة 2: إعداد حزمة Android (TWA / `.aab`)
1. اضغط على **Package For Stores** ثم اختر **Android (Google Play)**.
2. اضبط الإعدادات التالية داخل نافذة Android Package Options:
   - **Package ID:** `io.github.abuelkher3344del.smartstudycompanion`
   - **App Name:** `رفيق الطالب الذكي`
   - **Launcher Name:** `رفيق الطالب`
   - **Host:** `abuelkher3344-del.github.io`
   - **Start URL:** `/smart-study-companion/`
   - **Theme Color:** `#4F46E5`
   - **Background Color:** `#0B1120`
   - **Display Mode:** `standalone`
   - **Signing Key:** اختر `New` (واحتفظ بملف `signing.keystore` وكلمات المرور في مكان آمن جداً للتحديثات المستقبلية!).
3. اضغط **Download Package** لتحميل ملف مضغوط يحتوي على:
   - ملف **`.aab`** الجاهز للرفع على Google Play.
   - ملف **`assetlinks.json`** وملف التوقيع **`signing.keystore`**.

### الخطوة 3: تفعيل Digital Asset Links (لإخفاء شريط المتصفح في الأندرويد)
1. افتح ملف `assetlinks.json` الموجود داخل الحزمة المحمّلة من PWABuilder وانسخ بصمة **`sha256_cert_fingerprints`** (أو انسخ بصمة App Signing من Google Play Console بعد رفع أول نسخة تجريبية: `Setup → App signing → SHA-256 certificate fingerprint`).
2. افتح الملف `public/.well-known/assetlinks.json` في هذا المستودع، واستبدل القيمة المؤقتة ببصمة الـ SHA-256 الحقيقية:
   ```json
   [
     {
       "relation": ["delegate_permission/common.handle_all_urls"],
       "target": {
         "namespace": "android_app",
         "package_name": "io.github.abuelkher3344del.smartstudycompanion",
         "sha256_cert_fingerprints": [
           "AA:BB:CC:...:YOUR_REAL_SHA256_FINGERPRINT"
         ]
       }
     }
   ]
   ```
3. ارفع التعديل إلى فرع `main` وسيقوم GitHub Actions بتحديث الموقع تلقائياً خلال دقيقة.

### الخطوة 4: الرفع والنشر على Google Play Console
1. سجّل الدخول إلى **[Google Play Console](https://play.google.com/console)**.
2. اضغط **Create App** واختر الاسم `رفيق الطالب الذكي` واللغة الافتراضية **العربية** وفئة **التعليم (Education)**.
3. أكمل بيانات بطاقة المتجر (الوصف، لقطات الشاشة، الأيقونة `public/icons/icon-512x512.png`، سياسة الخصوصية، وتصنيف المحتوى).
4. انتقل إلى **Testing → Closed Testing** (أو **Production**) ثم اضغط **Create new release**.
5. ارفع ملف **`.aab`** الذي أنشأته من PWABuilder ثم اضغط **Next → Rollout / Send for review**.

---

## 🛠️ التشغيل والتطوير المحلي

```bash
# تثبيت الحزم
npm install

# تشغيل خادم التطوير
npm run dev

# بناء نسخة الإنتاج (PWA)
npm run build

# معاينة نسخة الإنتاج محلياً
npm run preview
```
