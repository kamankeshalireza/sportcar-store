import {NextResponse} from 'next/server';
import {storageMode} from '../../../lib/store';
export const dynamic='force-dynamic';
export async function GET(){const mode=storageMode();return NextResponse.json({ok:true,service:'sportcar-api',storage:mode,persistent:mode==='upstash',message:mode==='upstash'?'اتصال ذخیره‌سازی پایدار پیکربندی شده است.':'حالت نمایشی حافظه فعال است؛ داده‌ها پایدار نیستند.'});}
