import {NextResponse} from 'next/server';
import {save} from './store';
const validText=(v,min,max)=>typeof v==='string'&&v.trim().length>=min&&v.trim().length<=max;
const validEmail=v=>validText(v,5,120)&&/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim());
export async function handle(request,kind){
 try{
  const body=await request.json();if(!body||typeof body!=='object'||Array.isArray(body))return NextResponse.json({message:'داده ارسالی معتبر نیست.'},{status:400});
  let data;
  if(kind==='club'&&validText(body.name,2,100)&&validEmail(body.email))data={name:body.name.trim(),email:body.email.trim().toLowerCase()};
  if(kind==='survey'&&['عالی','خوب','متوسط','ضعیف'].includes(body.rating)&&validText(body.comment,3,1000))data={rating:body.rating,comment:body.comment.trim()};
  if(kind==='contact'&&validText(body.name,2,100)&&validEmail(body.email)&&validText(body.message,3,1500))data={name:body.name.trim(),email:body.email.trim().toLowerCase(),message:body.message.trim()};
  if(!data)return NextResponse.json({message:'لطفاً همه فیلدها را با اطلاعات معتبر تکمیل کنید.'},{status:400});
  await save(kind,data);return NextResponse.json({ok:true,message:'اطلاعات ثبت شد.'},{status:201});
 }catch(error){
  if(error instanceof SyntaxError)return NextResponse.json({message:'ساختار درخواست نامعتبر است.'},{status:400});
  console.error(`[${kind} API]`,error.message);return NextResponse.json({message:'ذخیره اطلاعات انجام نشد. تنظیمات پایگاه داده را بررسی کنید.'},{status:500});
 }
}
