// Loads the content saved from admin.html and refreshes the page only if it differs from what is shown.
import {firebaseConfig} from "./firebase-config.js";
const V="https://www.gstatic.com/firebasejs/10.14.1/",demo=/[?&]demo=1/.test(location.search),ok=i=>/^[A-Za-z0-9]{10,40}$/.test(i||"");
async function saved(){
  try{
    if(!firebaseConfig.apiKey||firebaseConfig.apiKey.startsWith("YOUR_"))return;
    const [{initializeApp},{getFirestore,doc,getDoc}]=await Promise.all([import(V+"firebase-app.js"),import(V+"firebase-firestore.js")]);
    const db=getFirestore(initializeApp(firebaseConfig)),s=await getDoc(doc(db,"site","main"));
    if(!s.exists()||!s.data().json)return;
    const D=window.mergeData(JSON.parse(s.data().json)),PH={};
    const ids=[...new Set([D.photo,D.logo].concat(...D.projects.concat(D.freelance||[]).map(p=>p.images||[])).filter(i=>ok(i)&&!(window.LOCAL_PHOTOS||{})[i]))];
    await Promise.all(ids.map(async id=>{try{const r=await getDoc(doc(db,"photos",id));if(r.exists())PH[id]=r.data().data}catch(e){}}));
    const flat=o=>Array.isArray(o)?o.map(flat):o&&typeof o==="object"?Object.fromEntries(Object.keys(o).sort().filter(k=>o[k]!=null&&o[k]!==""&&!(Array.isArray(o[k])&&!o[k].length)).map(k=>[k,flat(o[k])])):o;
    if(!demo&&!Object.keys(PH).length&&JSON.stringify(flat(D))===JSON.stringify(flat(window.mergeData({}))))return;
    if(demo)return [D,PH];
    window.SITE.live(D,PH);
    if(PH[D.logo]){const k=document.querySelector('link[rel="icon"]');if(k)k.href=PH[D.logo]}
  }catch(e){console.warn("Showing the built-in content:",e)}
}
if(demo){
  const [d,s]=await Promise.all([import("./demo.js"),Promise.race([saved(),new Promise(r=>setTimeout(r,4000))])]),[D,PH]=s||[window.mergeData({}),{}];
  D.freelance=d.freelance;window.SITE.live(D,PH);d.mark();
}else saved();
