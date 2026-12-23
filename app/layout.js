import './globals.css';
import Header from '../components/Header';
import Link from 'next/link';
export const metadata={title:'اسپرت‌کار | فروشگاه لوازم اسپرت پژو ۲۰۶ و ۲۰۷',description:'فروشگاه نمونه لوازم اسپرت، بدنه و کابین پژو ۲۰۶ و ۲۰۷'};
export default function Layout({children}){return <html lang="fa" dir="rtl"><body><Header/><main>{children}</main><footer className="site-footer"><div className="wrap footer-inner"><Link className="brand footer-brand" href="/"><span className="brand-mark">S</span><span>SPORTCAR<small>لوازم اسپرت ۲۰۶ و ۲۰۷</small></span></Link><p>پروژه آموزشی طراحی سایت · پیاده‌سازی با Next.js و JavaScript</p><Link href="/contact">ارتباط با ما ←</Link></div></footer></body></html>}
