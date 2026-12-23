# اسپرت‌کار | فروشگاه نمونه لوازم اسپرت پژو ۲۰۶ و ۲۰۷

پروژه آموزشی پنج‌صفحه‌ای با Next.js App Router، JavaScript و CSS؛ بدون وردپرس.

## صفحات
- `/` خانه و معرفی فروشگاه
- `/products` کاتالوگ با جست‌وجو و فیلتر مدل ۲۰۶/۲۰۷ و دسته‌بندی
- `/about` درباره ما
- `/club` فرم عضویت و نظرسنجی
- `/contact` فرم تماس

## API
- `POST /api/club`
- `POST /api/survey`
- `POST /api/contact`
- `GET /api/health` برای بررسی وضعیت ذخیره‌سازی

هر سه فرم هم در مرورگر و هم در API اعتبارسنجی می‌شوند. در حالت پیش‌فرض، داده‌ها در حافظه فرایند Node نگهداری می‌شوند؛ این فقط برای اجرای محلی/دمو است و روی Vercel پایدار نیست.

## اجرای محلی
Node.js نسخه LTS را نصب کنید. در همین پوشه‌ای که `package.json` قرار دارد اجرا کنید:

```bash
npm install
npm run dev
```

سپس `http://localhost:3000` را باز کنید. برای بررسی انتشار:

```bash
npm run build
npm start
```

برای مشاهده وضعیت بک‌اند، `http://localhost:3000/api/health` را باز کنید.

## ذخیره‌سازی پایدار با Upstash Redis
1. در داشبورد Upstash یک دیتابیس Redis بسازید.
2. مقادیر REST URL و REST Token را دریافت کنید.
3. در اجرای محلی آن‌ها را در فایل `.env.local` قرار دهید (این فایل را به GitHub ارسال نکنید).
4. در Vercel وارد Project → Settings → Environment Variables شوید و دو متغیر زیر را برای Production (و در صورت نیاز Preview) اضافه کنید:
   - `UPSTASH_REDIS_REST_URL`
   - `UPSTASH_REDIS_REST_TOKEN`
5. یک Redeploy انجام دهید. پاسخ `/api/health` باید `persistent: true` و `storage: upstash` نشان دهد.

اطلاعات در کلیدهای `sportcar:club`، `sportcar:survey` و `sportcar:contact` به صورت فهرست Redis ذخیره می‌شوند. در Upstash می‌توانید از کنسول دیتابیس این کلیدها را ببینید. توکن را عمومی نکنید.

## GitHub و Vercel
از ریشه همین پروژه:

```bash
git init
git add .
git commit -m "Build Sportcar Next.js project"
git branch -M main
git remote add origin https://github.com/USERNAME/REPOSITORY.git
git push -u origin main
```

در Vercel گزینه Add New → Project را انتخاب کنید، مخزن GitHub را Import کنید، Framework را روی Next.js بگذارید و Deploy کنید. Build Command و Output Directory را روی مقدار پیش‌فرض بگذارید. پس از افزودن متغیرهای Upstash، دوباره Deploy کنید.

## نکته‌های پروژه
- قیمت‌ها، محصولات و سازگاری‌ها نمونه آموزشی هستند و فروش واقعی انجام نمی‌شود.
- تصاویر از منابع خارجی بارگذاری می‌شوند؛ برای استفاده تجاری، مجوز تصاویر را بررسی و تصاویر اختصاصی/دارای مجوز جایگزین کنید.
- به دلیل محدودیت ذخیره‌سازی موقت، برای ارائه آنلاین حتماً Upstash را تنظیم کنید.

## منابع تصاویر نمونه
تصاویر محصولات و خودرو از صفحات/تصاویر منابع زیر بارگذاری می‌شوند. این پروژه صرفاً آموزشی است؛ برای استفاده تجاری مجوز و شرایط استفاده هر تصویر را جداگانه بررسی کنید:
- رینگ پژو ۲۰۷: https://www.ebay.co.uk/itm/354301331621
- روکش صندلی پژو ۲۰۶: https://www.cappa.cz/en/15190-autopotahy-perfetto-hl-peugeot-206-cerna-cervena/
- اسپویلر پژو ۲۰۷: https://www.ultimatecustomsuk.com/products/motordrome-roof-spoiler-peugeot-207
- تصویر کابین ۲۰۶: https://www.autopista.es/el-peugeot-206-gti-las-fotos-del-pequeno-deportivo_33431_113.html
- کف‌پوش ۲۰۶: https://tapeteexclusive.com.br/products/tapetes-carpete-peugeot-206-1999-a-2009-preto-5-pecas
- جلوپنجره ۲۰۶: https://www.yakaequiper.com/en/grille-calandre-pare-choc-avant-peugeot-206-206cc-98-06-p-3927.html
- خودروی ۲۰۷ با رینگ: https://www.hoogendoornvelgen.nl/gemonteerde-auto/peugeot-207-wa-wc-wd-wk-borbet-lv4/
