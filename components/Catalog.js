'use client';
import {useMemo,useState} from 'react';
import {products} from '../lib/products';
import ProductCard from './ProductCard';
export default function Catalog(){
 const [model,setModel]=useState('همه'); const [category,setCategory]=useState('همه'); const [query,setQuery]=useState('');
 const list=useMemo(()=>products.filter(p=>(model==='همه'||p.models.includes(model))&&(category==='همه'||p.category===category)&&p.title.includes(query.trim())),[model,category,query]);
 return <><div className="catalog-tools"><label className="search-box"><span>⌕</span><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="جست‌وجوی نام محصول..."/></label><label>مدل خودرو<select value={model} onChange={e=>setModel(e.target.value)}>{['همه','۲۰۶','۲۰۷'].map(x=><option key={x}>{x}</option>)}</select></label><label>دسته‌بندی<select value={category} onChange={e=>setCategory(e.target.value)}>{['همه','بدنه','کابین','چرخ و لاستیک'].map(x=><option key={x}>{x}</option>)}</select></label></div><p className="result-count">{list.length} محصول در فروشگاه</p>{list.length?<div className="product-grid">{list.map(p=><ProductCard key={p.id} product={p}/>)}</div>:<div className="empty-state">محصولی با این مشخصات پیدا نشد.</div>}<p className="demo-note">قیمت‌ها و تصاویر صرفاً نمونه آموزشی هستند. برای سفارش واقعی، موجودی و سازگاری قطعه با تیپ خودرو باید تأیید شود.</p></>
}
