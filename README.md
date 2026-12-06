# EHSAN NAMI — Spatial Editorial Website

نسخه روشن و ادیتوریال EHSAN NAMI با تایپوگرافی فارسی و انگلیسی، گالری تصاویر و کتابخانه مشاغل.

## فایل‌ها
- `index.html` صفحه اصلی فارسی
- `style.css` طراحی تیره با رنگ بادمجانی، پنل‌های شیشه‌ای، ریسپانسیو و پوسته روشن
- `app.js` جست‌وجوی ۷۰۰ زمینه، ۱۰ قالب پیش‌نمایش متفاوت برای هر شغل، پیش‌نمایش زنده داخل صفحه، انتخاب طرح و فرم مشاوره
- `catalog.js` فهرست اولیه ۷۰۰ زمینه فعالیت
- `demos.js` ده جهت‌گیری بصری برای هر زمینه
- `admin.html` ساختار اولیه پنل مدیریت
- `customer.html` ساختار اولیه پنل مشتری
- `supabase.js` محل تنظیمات عمومی Supabase

## نصب
تمام فایل‌ها را مستقیماً در ریشه مخزن GitHub قرار دهید. پوشه‌ای لازم نیست. فایل اصلی `index.html` است.

## تصاویر
تصاویر بخش‌های طراحی محصول، معماری، رستوران و نمونه فضای کاری از منابع آنلاین مرتبط انتخاب شده‌اند و با URL مستقیم بارگذاری می‌شوند. برای انتشار تجاری پایدار، مجوز استفاده و شرایط hotlink هر منبع را بررسی کنید و در صورت نیاز تصاویر دارای مجوز را در مخزن خود میزبانی کنید.

منابع تصویری استفاده‌شده:
- Awwwards submission: https://assets.awwwards.com/awards/submissions/2024/02/65d78a9963b2e031508096.jpg
- Coohom interior design workspace: https://coohom-biz-sg-s3.coohom.com/ins/static/case/interior-design-expert-university-coruna-1774946336403778100.jpg
- Lux Studio product photography: https://images.squarespace-cdn.com/content/v1/568bea5540667a54498bf784/1718031763413-OUI8Y56JI5Z5JOHXGGEF/LuxStudioLondon_111SKIN-product-photography-MASTER_SERIES-ROSE_GOLD%2BKIT-RGB.jpg
- World Architecture interior: https://worldarchitecture.org/cdnimgfiles/extuploadc/0wacheadimagecapturinglightbymindesign.jpg
- Restaurant interior: https://images.squarespace-cdn.com/content/v1/554ae4a9e4b0d222db2afb69/1717445186638-L9MAA7IMQS87OO041RWH/Lala-PaolaQuevedo-25.jpg?format=2500w

## وضعیت قابلیت‌ها
کتابخانه شامل ۷۰۰ زمینه فعالیت است. با انتخاب هر شغل، ۱۰ قالب با چیدمان و رنگ‌بندی متفاوت ساخته می‌شود؛ هرکدام پیش‌نمایش کامل چندبخشی و قابل تعامل دارد و متن‌ها، خدمات، تصویر اصلی و دعوت به اقدام بر اساس حوزه شغلی تغییر می‌کنند. این‌ها ۷۰۰۰ فایل HTML مستقل نیستند؛ ۱۰ سیستم طراحی پویا هستند که برای هر شغل شخصی‌سازی می‌شوند. برای انتشار هر سایت به‌عنوان پروژه مستقل، مرحله توسعه و اتصال امکانات واقعی آن جداگانه انجام می‌شود.

فرم مشاوره فعلی در `localStorage` همان مرورگر ذخیره می‌کند. پنل‌ها، ورود امن، ذخیره مرکزی، اعلان‌ها و پرداخت تا زمان اتصال Supabase و پیاده‌سازی سمت سرور فعال نیستند. کلید `service_role` و هر رمز محرمانه را در فایل‌های عمومی GitHub قرار ندهید.
