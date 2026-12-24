import Link from 'next/link';

export default function About() {
  return (
    <section className="wrap inner-page">
      <div className="about-layout">
        <div>
          <span className="eyebrow">ABOUT 206VEX</span>

          <h1>
            برای آن‌هایی که
            <br />
            <em>به جزئیات اهمیت می‌دهند.</em>
          </h1>

          <p>
            206VEX یک فروشگاه اینترنتی تخصصی با تمرکز بر لوازم جانبی،
            تزئینی و اسپرت پژو ۲۰۶ و ۲۰۷ است. هدف این مجموعه،
            ارائه تجربه خرید ساده، معرفی محصولات و دسترسی آسان
            به اطلاعات و مشخصات قطعات است.
          </p>

          <p>
            این وب‌سایت در قالب پروژه پایانی دوره کاردانی طراحی شده
            و با استفاده از Next.js و JavaScript پیاده‌سازی شده است.
            اطلاعات محصولات و قیمت‌ها در این نسخه جنبه نمایشی و آموزشی دارند.
          </p>

          <Link className="btn btn-primary" href="/products">
            دیدن محصولات <span>←</span>
          </Link>
        </div>

        <div className="about-photo">
          <img
            src="https://www.autopista.es/uploads/s1/44/70/95/7/imagegallery-50439-59dcd2b437c59.jpeg"
            alt="نمای داخلی کابین پژو ۲۰۶"
          />
          <span>BUILT AROUND YOUR DRIVE</span>
        </div>
      </div>

      <div className="values-grid">
        <div>
          <b>01</b>
          <h3>انتخاب شفاف</h3>
          <p>مدل‌های سازگار با هر محصول مشخص شده‌اند.</p>
        </div>

        <div>
          <b>02</b>
          <h3>تجربه ساده</h3>
          <p>جست‌وجو و فیلتر محصولات بدون پیچیدگی.</p>
        </div>

        <div>
          <b>03</b>
          <h3>ارتباط مستقیم</h3>
          <p>امکان ارتباط و ثبت پرسش درباره قطعات و سازگاری.</p>
        </div>
      </div>

      <div className="project-credit">
        <p>طراح و دانشجو: مهدی نعیمی</p>
        <p>پروژه پایانی دوره کاردانی</p>
        <p>استاد پروژه: عطیه خانجانی</p>
      </div>
    </section>
  );
}