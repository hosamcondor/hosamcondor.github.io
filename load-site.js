// Loads the content saved from admin.html and refreshes the page only if it differs from what is shown.
import {firebaseConfig} from "./firebase-config.js";
const V="https://www.gstatic.com/firebasejs/10.14.1/";
const ok=i=>/^[A-Za-z0-9]{10,40}$/.test(i);
const stable=v=>JSON.stringify(v,(k,x)=>x&&typeof x==="object"&&!Array.isArray(x)?Object.fromEntries(Object.entries(x).sort((a,b)=>a[0]<b[0]?-1:1)):x);
async function go(){
  if(!firebaseConfig.apiKey||firebaseConfig.apiKey.startsWith("YOUR_")) return;
  const [{initializeApp},{getFirestore,doc,getDoc}]=await Promise.all([import(V+"firebase-app.js"),import(V+"firebase-firestore.js")]);
  const db=getFirestore(initializeApp(firebaseConfig));
  const s=await getDoc(doc(db,"site","main"));
  if(!s.exists()||!s.data().json) return;
  const next=window.mergeData(JSON.parse(s.data().json));
  const ids=[next.photo,next.logo].concat(...next.projects.map(p=>p.images||[])).filter(i=>ok(i)&&!window.PH[i]);
  await Promise.all([...new Set(ids)].map(async id=>{
    try{const r=await getDoc(doc(db,"photos",id));if(r.exists())window.PH[id]=r.data().data}catch(e){}
  }));
  if(ids.length||stable(next)!==stable(window.DATA)){window.DATA=next;window.render()}
  const L=next.logo;
  if(ok(L)&&window.PH[L]) document.querySelectorAll('link[rel="icon"]').forEach(k=>{k.removeAttribute("type");k.href=window.PH[L]});
}
go().catch(e=>console.warn("Using built-in content:",e));
