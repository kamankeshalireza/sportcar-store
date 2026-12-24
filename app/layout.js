import './globals.css';
import Header from '../components/Header';
import Link from 'next/link';

export const metadata = {
  title: '206VEX | فروشگاه لوازم اسپرت پژو ۲۰۶ و ۲۰۷',
  description: 'فروشگاه آنلاین لوازم اسپرت، بدنه و کابین پژو ۲۰۶ و ۲۰۷'
};

export default function Layout({ children }) {
  return (
    <html lang="fa" dir="rtl">
      <body>
        <Header />

        <main>{children}</main>

        <footer className="site-footer">
          <div className="wrap footer-inner">

            <Link className="brand footer-brand" href="/">
              <span className="brand-mark">V</span>
              <span>
                206VEX
                <small>فروشگاه لوازم اسپرت پژو ۲۰۶ و ۲۰۷</small>
              </span>
            </Link>

            <div className="footer-project-info">
              <p>طراح و دانشجو: مهدی نعیمی</p>
              <p>پروژه پایانی دوره کاردانی</p>
              <p>استاد پروژه: عطیه خانجانی</p>
            </div>

            <Link href="/contact">
              ارتباط با ما ←
            </Link>

          </div>
        </footer>
      </body>
    </html>
  );
}