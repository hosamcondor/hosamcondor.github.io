// Sample private projects, shown only at ?demo=1 to try the section. Never part of the normal site or the CV.
const rows=[
["res","Private villa","فيلا سكنية","New Cairo","التجمع الخامس","Power and lighting design","تصميم كهرباء وإنارة","2023","450",3],
["med","Dental clinic","عيادة أسنان","Zagazig","الزقازيق","Power and light current design","تصميم كهرباء وتيار خفيف","2022","150",0],
["com","Restaurant","مطعم","Nasr City","مدينة نصر","Load calculations and shop drawings","حسابات أحمال ولوحات تنفيذية","2024","280",2],
["adm","Company offices","مقر إداري لشركة","Sheikh Zayed","الشيخ زايد","Lighting design and BOQ","تصميم إنارة وحصر كميات","2023","600",0],
["ind","Packaging factory","مصنع تغليف","10th of Ramadan City","العاشر من رمضان","Power distribution and panel schedules","توزيع قوى وجداول لوحات","2021","2,400",0],
["res","Apartment building","عمارة سكنية","Obour City","مدينة العبور","Electrical design and site supervision","تصميم كهرباء وإشراف على التنفيذ","2022","1,800",0],
["com","Clothing store","محل ملابس","Heliopolis","مصر الجديدة","Lighting design","تصميم إنارة","2024","120",0],
["res","Apartment finishing","تشطيب شقة","Maadi","المعادي","Electrical shop drawings","لوحات كهرباء تنفيذية","2020","210",0]];
export const freelance=rows.map((r,i)=>({id:"demo"+i,demo:1,cat:r[0],title:r[1]+" (sample)",title_ar:r[2]+" (تجريبي)",place:r[3],place_ar:r[4],work:r[5],work_ar:r[6],year:r[7],area:r[8],images:[],gallery:Array.from({length:r[9]},(_,k)=>`images/demo/${k+1}.webp`)}));
export function mark(){
  const ar=document.documentElement.lang==="ar",m=document.createElement("meta");m.name="robots";m.content="noindex";document.head.append(m);
  const d=document.createElement("p");d.id="demo-note";d.textContent=ar?"نسخة تجربة: المشاريع الخاصة هنا أمثلة وليست حقيقية":"Test view: the private projects here are samples, not real work";
  d.style.cssText="margin:0;padding:10px 16px;background:#f3a900;color:#0b2239;font-weight:700;text-align:center";document.body.prepend(d);
  document.querySelectorAll('a[href="ar.html"],a[href="index.html"]').forEach(a=>{a.href=a.getAttribute("href")+"?demo=1"});
  const f=document.getElementById("freelance");if(f&&(!location.hash||location.hash==="#freelance"))f.scrollIntoView();
}
