/* Hosam Maher site: one renderer used for the pre-built pages and for live content from the admin panel. */
(function(G){
"use strict";
var T={
en:{nav:[['#systems','Services'],['#projects','Projects'],['#tools','Calculators'],['#experience','Experience'],['#skills','Skills']],contact:'Contact',sw:'العربية',swl:'ar',swh:'ar.html',home:'index.html',menu:'Menu',theme:'Switch light or dark',skip:'Skip to content',
role:'MEP Engineer (Electrical)',loc:'Based in 10th of Ramadan City, Egypt. Open to work in any location.',view:'See the projects',talk:'Discuss a project',cv:'Download CV',
yrs:'years of experience',beds:'hospital beds in my projects',area:'across N projects',mp:'major projects',
sys:'Inside the building',sysk:'Choose a service to see the systems it covers, traced through a hospital section from the street supply to the bedside.',
layers:[['22 kV ring main unit','22/0.4 kV transformer','Main distribution board','Standby generator, ATS and essential riser','Normal riser and floor panels','Sockets and bed-head units'],['Fire alarm detectors','CCTV cameras','Data outlets and ELV room','Access control readers at doors'],['DIALux calculation','Ward and corridor luminaires','External lighting'],['Ducts and pipes checked against cable routes','Shop drawings and submittals','BOQ and site inspection']],
lb:{rmu:'RMU 22 kV',tr:'Transformer',mdb:'MDB',gen:'Generator',ats:'ATS',rack:'ELV room',fp:'Floor panels',duct:'HVAC duct',pipe:'Plumbing',cctv:'CCTV'},
proj:'Major projects',projk:'Healthcare, laboratory and governmental work with Massoud Consulting Group (MCG).',open:'Project details',none:'No projects yet.',prev:'Previous photo',next:'Next photo',illus:'Building drawings are illustrative, not to scale',parts:'What the project includes',similar:'Discuss a similar project',close:'Close',photos:'photos',
fr:'Private projects',frk:'Freelance work for private clients.',cats:{res:'Residential',com:'Commercial',adm:'Offices',med:'Medical',ind:'Industrial',oth:'Other'},allc:'All',more:'Show all',less:'Show fewer',
tools:'Quick electrical calculators',toolsk:'Two checks I run early in a design. Tap one to open it.',
t1:'Load and voltage drop',t2:'Lighting (lumen method)',
f:{kw:'Connected load',df:'Demand factor',pf:'Power factor',v:'Supply',len:'Cable length',s:'Cable size per phase',run:'Parallel runs',mat:'Conductor',src:'Supply comes from',L:'Room length',W:'Room width',lux:'Target level',lm:'Lumens per luminaire',uf:'Utilisation factor',mf:'Maintenance factor'},
srcs:['Public LV network, 3% / 5%','Own transformer, 6% / 8%'],cu:'Copper',al:'Aluminium',p3:'3-phase',p1:'1-phase',rooms:['Corridor, basic, 100 lux','Ward, general, 100 lux','Office, 500 lux','Examination room, general, 500 lux','Laboratory, 500 lux'],
r:{i:'Design current',cb:'Next standard breaker',kva:'Apparent load',vd:'Voltage drop',tr:'Transformer at 80% loading',n:'Luminaires needed',e:'Average level achieved',d:'Lumens to install'},
iz:'Cable capacity at 40 °C',best:'Smallest size for power loads',nob:'None: add parallel runs',pass:'Cable passes: capacity, breaker and voltage drop are in order',part:'Suitable for power loads only: the voltage drop is too high for lighting',f3:'Voltage drop is too high: use a larger cable or more runs',f1:'Cable is overloaded: it carries less than the design current',f2:'Breaker does not protect this cable: its rating is above the cable capacity',vdok:'Within A% for lighting and B% for other loads',vdmid:'Above A% for lighting, within B% for other loads',vdbad:'Above the B% limit',bad:'Enter a value above zero in every field. Factors go up to 1, and parallel runs must be a whole number.',alb:'Choose 16 mm² or larger for aluminium.',
note1:'Capacity: XLPE multicore on perforated tray, 40 °C, touching runs (IEC 60364-5-52). The voltage limit covers the whole route from the origin to the load, so add the drop of upstream cables. Short circuit and earth fault are not checked.',note2:'General lighting levels from EN 12464-1 (confirm against the edition your project uses); examination and treatment tasks need more. Uniformity and glare need a full DIALux study.',pre:'Preliminary figures only, not a design.',
exp:'Experience',edu:'Education',certs:'Certifications',langs:'Languages',info:'Good to know',tech:'Technical skills',role_:'My role',scope:'Scope and deliverables',grp:['Engineering','Software','Automation'],
lets:'Tell me about your project',letsk:'Write a few lines and send them by WhatsApp or email. The message opens ready in your app.',
n:'Your name',ty:'What do you need?',types:['Electrical design','Light current systems','Lighting design','Shop drawings or BOQ','Site supervision','A job opportunity','Something else'],msg:'Details',mph:'Building type, area, location and timing',wa:'Send on WhatsApp',em:'Send by email',need:'Write a few details first.',vcf:'Save my contact',copy:'Copy email',copied:'Email copied',hi:'Hello Hosam,',call:'Call',nm:'Name',sb:'Subject',cvWait:'Preparing the CV…',summary:'Professional summary',cvErr:'The CV could not be created. Check your connection and try again.'},
ar:{nav:[['#systems','الخدمات'],['#projects','المشاريع'],['#tools','الحاسبات'],['#experience','الخبرة'],['#skills','المهارات']],contact:'تواصل',sw:'English',swl:'en',swh:'index.html',home:'ar.html',menu:'القائمة',theme:'تبديل الوضع الفاتح والداكن',skip:'انتقل إلى المحتوى',
role:'مهندس MEP (كهرباء)',loc:'مقيم في العاشر من رمضان، مصر. مستعد للعمل في أي مكان.',view:'استعرض المشاريع',talk:'ناقش مشروعك',cv:'تحميل السيرة الذاتية',
yrs:'سنوات خبرة',beds:'سرير مستشفى في مشاريعي',area:'في N مشاريع',mp:'مشاريع كبرى',
sys:'داخل المبنى',sysk:'اختر خدمة لترى الأنظمة التي تغطيها على قطاع مستشفى، من شبكة الشارع حتى سرير المريض.',
layers:[['لوحة ربط حلقي 22 ك.ف','محول 22/0.4 ك.ف','لوحة التوزيع الرئيسية','المولد الاحتياطي و ATS وصاعد الطوارئ','الصاعد العادي ولوحات الأدوار','المخارج ووحدات رأس السرير'],['كواشف إنذار الحريق','كاميرات المراقبة','مخارج البيانات وغرفة التيار الخفيف','قارئات التحكم في الدخول عند الأبواب'],['حسابات DIALux','إنارة العنابر والممرات','الإنارة الخارجية'],['مراجعة الدكت والمواسير مع مسارات الكابلات','اللوحات التنفيذية والاعتمادات','المقايسات والمعاينة بالموقع']],
lb:{rmu:'RMU',tr:'المحول',mdb:'اللوحة الرئيسية',gen:'المولد',ats:'ATS',rack:'غرفة ELV',fp:'لوحات الأدوار',duct:'دكت التكييف',pipe:'الصحي',cctv:'كاميرا'},
proj:'أهم المشاريع',projk:'مشاريع صحية ومعملية وحكومية مع مجموعة مسعود الاستشارية (MCG).',open:'تفاصيل المشروع',none:'لا توجد مشاريع بعد.',prev:'الصورة السابقة',next:'الصورة التالية',illus:'رسومات المباني توضيحية وليست بمقياس رسم',parts:'مكونات المشروع',similar:'ناقش مشروعًا مشابهًا',close:'إغلاق',photos:'صور',
fr:'مشاريع خاصة',frk:'أعمال حرة نفذتها لعملاء من القطاع الخاص.',cats:{res:'سكني',com:'تجاري',adm:'إداري',med:'طبي',ind:'صناعي',oth:'أخرى'},allc:'الكل',more:'عرض الكل',less:'عرض أقل',
tools:'حاسبات كهربائية سريعة',toolsk:'حسابان أبدأ بهما أي تصميم. اضغط على الحاسبة لفتحها.',
t1:'الحمل وهبوط الجهد',t2:'الإنارة (طريقة اللومن)',
f:{kw:'الحمل المركب',df:'معامل الطلب',pf:'معامل القدرة',v:'التغذية',len:'طول الكابل',s:'مقطع الكابل لكل فاز',run:'عدد الكابلات المتوازية',mat:'الموصل',src:'مصدر التغذية',L:'طول الغرفة',W:'عرض الغرفة',lux:'مستوى الإضاءة المطلوب',lm:'لومن الكشاف الواحد',uf:'معامل الاستخدام',mf:'معامل الصيانة'},
srcs:['شبكة عامة، 3% و5%','محول خاص بالمبنى، 6% و8%'],cu:'نحاس',al:'ألومنيوم',p3:'3 فاز',p1:'1 فاز',rooms:['ممر، إضاءة أساسية، 100 لوكس','عنبر، إضاءة عامة، 100 لوكس','مكتب، 500 لوكس','غرفة كشف، إضاءة عامة، 500 لوكس','معمل، 500 لوكس'],
r:{i:'تيار التصميم',cb:'القاطع القياسي التالي',kva:'الحمل الظاهري',vd:'هبوط الجهد',tr:'المحول عند تحميل 80%',n:'عدد الكشافات',e:'متوسط الإضاءة الناتج',d:'إجمالي اللومن المطلوب'},
iz:'سعة الكابل عند 40°م',best:'أصغر مقطع لأحمال القوى',nob:'لا يوجد: زد عدد الكابلات',pass:'الكابل مناسب: السعة والقاطع وهبوط الجهد في الحدود',part:'مناسب لأحمال القوى فقط: هبوط الجهد مرتفع للإنارة',f3:'هبوط الجهد مرتفع: استخدم مقطعًا أكبر أو كابلات أكثر',f1:'الكابل محمل فوق طاقته: سعته أقل من تيار التصميم',f2:'القاطع لا يحمي هذا الكابل: تياره أعلى من سعة الكابل',vdok:'في حدود A% للإنارة وB% لباقي الأحمال',vdmid:'أعلى من A% للإنارة وفي حدود B% لباقي الأحمال',vdbad:'أعلى من الحد الأقصى B%',bad:'أدخل قيمة أكبر من صفر في كل خانة. المعاملات بحد أقصى 1، وعدد الكابلات رقم صحيح.',alb:'اختر 16 مم² أو أكبر للألومنيوم.',
note1:'السعة: كابل XLPE متعدد الأقطاب على حامل مثقب عند 40°م والكابلات متلاصقة (IEC 60364-5-52). حد هبوط الجهد يشمل المسار كله من نقطة التغذية حتى الحمل، فأضف هبوط الكابلات السابقة. لا تشمل الحسبة تيار القصر ولا العطل الأرضي.',note2:'مستويات الإضاءة العامة من EN 12464-1 (راجع الإصدار المعتمد في مشروعك)، ومهام الكشف والعلاج تحتاج أكثر. الانتظام والوهج يحتاجان دراسة DIALux كاملة.',pre:'أرقام مبدئية فقط وليست تصميمًا.',
exp:'الخبرة العملية',edu:'التعليم',certs:'الشهادات',langs:'اللغات',info:'معلومات إضافية',tech:'المهارات الفنية',role_:'دوري في المشروع',scope:'نطاق العمل والمخرجات',grp:['هندسية','برامج','تحكم آلي'],
lets:'حدثني عن مشروعك',letsk:'اكتب سطورًا قليلة وأرسلها على واتساب أو بالبريد. ستفتح الرسالة جاهزة في التطبيق.',
n:'الاسم',ty:'ماذا تحتاج؟',types:['تصميم كهرباء','أنظمة تيار خفيف','تصميم إنارة','لوحات تنفيذية أو مقايسات','إشراف على التنفيذ','فرصة عمل','شيء آخر'],msg:'التفاصيل',mph:'نوع المبنى والمساحة والموقع والمدة',wa:'أرسل على واتساب',em:'أرسل بالبريد',need:'اكتب بعض التفاصيل أولًا.',vcf:'احفظ جهة الاتصال',copy:'نسخ البريد',copied:'تم نسخ البريد',hi:'مرحبًا مهندس حسام،',call:'اتصال',nm:'الاسم',sb:'الموضوع',cvWait:'جارٍ تجهيز السيرة الذاتية…',summary:'نبذة مهنية',cvErr:'تعذّر تجهيز السيرة الذاتية. راجع الاتصال وحاول مرة أخرى.'}
};
var D,L='en',PH={};
function u(k){return T[L][k]}
function esc(s){return String(s==null?'':s).replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})}
var SK={'Electrical Power Distribution (MV/LV)':'توزيع القوى (جهد متوسط ومنخفض)','Load Calculations':'حسابات الأحمال','Panel Schedules':'جداول اللوحات','Lighting Design':'تصميم الإنارة','Light Current Systems':'أنظمة التيار الخفيف','Shop Drawings':'اللوحات التنفيذية','BOQ Preparation':'إعداد المقايسات','Site Supervision':'الإشراف على التنفيذ'};
function A(k){if(k==='skills'&&L==='ar')return (D.skills||[]).map(function(s){return SK[s]||s});if(L==='ar'){var v=D[k+'_ar'];if(v&&v.length)return v}return D[k]||''}
function PA(p,k){if(L==='ar'){var v=p[k+'_ar'];if(v&&v.length)return v}return p[k]||''}
function okId(i){return /^[A-Za-z0-9]{10,40}$/.test(i||'')}
function isFile(i){return /^images\/[\w\/-]+\.(webp|jpe?g|png)$/.test(i||'')}
function ph(i){var f=(G.LOCAL_PHOTOS||{})[i];if(f)return f;return okId(i)&&/^data:image\/[a-z+]+;base64,[A-Za-z0-9+\/=]+$/.test(PH[i]||'')?PH[i]:''}
function imgs(p){return (p.images||[]).map(ph).filter(Boolean).concat((p.gallery||[]).filter(isFile))}
function capt(s){var c=(G.PHOTO_CAPTIONS||{})[s];return c?c[L]||c.en:''}
function url(x){return /^(https?:|mailto:|tel:)/i.test(x||'')?esc(x):'#'}
function link(t){return (D.links||[]).filter(function(x){return (x.url||'').indexOf(t)===0})[0]}
function wa(){var n=String(D.whatsapp||(link('tel:')||{url:''}).url).replace(/\D/g,'');return n?'https://wa.me/'+n:''}
function email(){var m=link('mailto:');return m?m.url.slice(7):''}
function chips(l){return '<ul class="chips">'+(l||[]).map(function(s){return '<li>'+esc(s)+'</li>'}).join('')+'</ul>'}
function num(n){return Number(n).toLocaleString('en-US')}

/* ---------- drawings ---------- */
function skyline(){
  var s='',i,j,x=250,y0=700,fl=9,h=58,w=560;
  for(i=0;i<=fl;i++)s+='<path d="M'+x+' '+(y0-i*h)+'H'+(x+w)+'"/>';
  for(j=0;j<=8;j++)s+='<path d="M'+(x+j*70)+' '+y0+'V'+(y0-fl*h)+'"/>';
  s+='<path d="M60 700V410H250M60 468H250M60 526H250M60 584H250M60 642H250M155 700V410M810 700V352H980V700M810 410H980M810 468H980M810 526H980M810 584H980M810 642H980M895 352V700M0 700H1040"/>';
  var c='',k=0;
  for(i=0;i<fl;i++)for(j=0;j<8;j++){k=(k*7+i*3+j*5+3)%11;if(k<4)c+='<rect x="'+(x+j*70+10)+'" y="'+(y0-(i+1)*h+12)+'" width="50" height="26" style="--d:'+(k*1.3+j*.4).toFixed(1)+'s"/>'}
  return '<svg class="sky" viewBox="0 0 1040 700" preserveAspectRatio="xMidYMax slice" aria-hidden="true"><g class="ln">'+s+'</g><g class="win">'+c+'</g><path class="pulse" d="M1040 690H810V178H250V640"/></svg>';
}
function section(){
  var b=u('lb'),s='',X=200,R=690,E=726,G=430,F=66,n=5,i,j;
  function t(x,y,a,cl,an){return '<text class="lb '+(cl||'')+'" x="'+x+'" y="'+y+'" text-anchor="'+(an||'middle')+'">'+esc(a)+'</text>'}
  var top=G-n*F,bays=[250,360,470,580,R];
  s+='<path class="earth" d="M0 '+G+'H'+X+'V530H'+E+'V'+G+'H760V562H0Z"/>';
  s+='<g class="st"><path d="M0 '+G+'H760"/><path class="hv" d="M'+X+' 530H'+E+'V'+top+'H'+X+'Z"/>';
  for(i=1;i<=n;i++)s+='<path class="hv" d="M'+X+' '+(G-(i-1)*F)+'H'+E+'"/>';
  s+='<path d="M250 '+G+'V'+top+'M'+R+' '+G+'V'+top+'M648 '+G+'V530"/>';
  for(i=0;i<n;i++)for(j=1;j<4;j++)s+='<path d="M'+bays[j]+' '+(G-i*F)+'v-'+F+'"/>';
  for(i=0;i<n;i++)for(j=0;j<4;j++){var x=bays[j],y=G-i*F;
    if((i+j)%3===2)s+='<path d="M'+(x+22)+' '+y+'v-20h50v20M'+(x+34)+' '+(y-20)+'v-10h12v10"/>';
    else s+='<path d="M'+(x+20)+' '+(y-3)+'v-20M'+(x+20)+' '+(y-12)+'h52v9M'+(x+20)+' '+(y-16)+'h15l4 4"/>';
    s+='<path d="M'+(x+92)+' '+y+'v-34h13v34"/>'}
  s+='<path d="M300 '+top+'v-26h70v26M390 '+top+'v-26h70v26M318 '+(top-26)+'v-7h34v7M408 '+(top-26)+'v-7h34v7"/></g>';
  /* 3 coordination: ducts, pipes, light current and power each keep their own level */
  s+='<g class="ly l3">';
  for(i=0;i<n;i++){var yy=G-(i+1)*F;s+='<path class="duct" d="M262 '+(yy+8)+'H716"/><path class="pipe" d="M262 '+(yy+20)+'H'+(R-8)+'"/>'}
  s+='<path class="duct" d="M716 '+(G-F+4)+'V'+(top-14)+'H470"/><path class="pipe" d="M262 '+(G-3)+'V'+(top+20)+'"/>'+t(590,top-22,b.duct,'cd')+t(X-10,G-F*3+4,b.pipe,'cp','end')+'</g>';
  /* 2 lighting */
  s+='<g class="ly l2">';
  for(i=0;i<n;i++)for(j=0;j<4;j++){var lx=bays[j]+50,ly=G-(i+1)*F+7;s+='<path class="cone" d="M'+(lx-11)+' '+ly+'h22l28 56h-78z"/><path class="lamp" d="M'+(lx-13)+' '+ly+'h26"/>'}
  s+='<path class="cone" d="M94 312l-46 '+(G-312)+'h104z"/><path class="pole" d="M130 '+G+'V308H94"/><path class="lamp" d="M84 309h22"/></g>';
  /* 1 light current: ELV room and riser on the far side from the power room */
  s+='<g class="ly l1"><path class="lc" d="M702 452V'+(top+14)+'"/>';
  for(i=0;i<n;i++){var cy=G-(i+1)*F+14;s+='<path class="lc" d="M702 '+cy+'H275"/>';for(j=0;j<4;j++)s+='<circle class="det" cx="'+(bays[j]+25)+'" cy="'+cy+'" r="4.500"/><path class="out" d="M'+(bays[j]+84)+' '+cy+'v24"/><rect class="rdr" x="'+(bays[j]+80)+'" y="'+(cy+24)+'" width="8" height="12" rx="2"/><path class="out" d="M'+(bays[j]+58)+' '+cy+'v20"/><rect class="outb" x="'+(bays[j]+53)+'" y="'+(cy+20)+'" width="10" height="9"/>'}
  s+='<rect class="eq1" x="664" y="452" width="50" height="64"/><path class="lc0" d="M671 466h36M671 478h36M671 490h36"/>'+t(692,552,b.rack,'cl')
   +'<path class="lc" d="M702 '+(top+14)+'H'+E+'V'+(top+34)+'"/><path class="cam" d="M'+E+' '+(top+34)+'h10l18 7-5 13-18-7z"/>'+t(E+4,top-10,b.cctv,'cl')+'</g>';
  /* 0 power: utility > RMU > transformer > MDB (normal riser); MDB and generator > ATS (essential riser) */
  s+='<g class="ly l0"><path class="pw" d="M0 484H272M306 484H349M397 484H424M484 484H508M536 484H562"/><path class="pw" d="M454 460V446H213V'+(top+30)+'"/><path class="pw es" d="M522 462V438H237V'+(top+30)+'"/>';
  for(i=0;i<n;i++){var py=G-(i+1)*F+32;s+='<path class="pw" d="M237 '+py+'H'+(R-90)+'"/><rect class="fp" x="206" y="'+(py-11)+'" width="38" height="22"/><path class="eqd" d="M225 '+(py-11)+'v22"/>';for(j=0;j<4;j++)s+='<path class="pw t" d="M'+(bays[j]+20)+' '+py+'v11"/><circle class="so" cx="'+(bays[j]+20)+'" cy="'+(py+12)+'" r="3.500"/>'}
  s+='<rect class="eq" x="272" y="460" width="34" height="48"/><path class="eqd" d="M280 472h18M280 484h18"/>'
   +'<circle class="eq" cx="364" cy="484" r="15"/><circle class="eqn" cx="382" cy="484" r="15"/>'
   +'<rect class="eq" x="424" y="460" width="60" height="48"/><path class="eqd" d="M444 460v48M464 460v48"/>'
   +'<rect class="eqe" x="508" y="462" width="28" height="44"/><path class="eqd" d="M514 494l8-20M522 474v-8M514 500h16"/>'
   +'<rect class="eqe" x="562" y="468" width="70" height="40"/><path class="eqd" d="M572 488h28M610 476v24M620 476v24"/>'
   +t(284,552,b.rmu,'cw')+t(373,552,b.tr,'cw')+t(454,552,b.mdb,'cw')+t(522,552,b.ats,'ce')+t(597,552,b.gen,'ce')+t(X-10,G-F*2+4,b.fp,'cw','end')+'</g>';
  return '<svg class="xray" viewBox="0 44 760 520" role="img" aria-label="'+esc(u('sys'))+'">'+s+'</svg>';
}
/* project massing: name en, name ar, x, y, w, d, floors, kind */
var MASS={
p1:[['Main building, 6 floors','المبنى الرئيسي، 6 أدوار',5,3,9,5,6],['Chillers and cooling towers','الشيلرات وأبراج التبريد',0,9,4,3,2,'c'],['Substation','محطة المحولات',0,5,2.6,2.6,1,'s'],['Underground tank, 800 m³','خزان أرضي 800 م³',6,10,4,3,0,'t'],['Residential buildings','المباني السكنية',12,10,2.4,3,4],['','',15.2,10,2.4,3,4]],
p2:[['Main building, 8 floors, 7,677 m²','المبنى الرئيسي، 8 أدوار، 7,677 م²',5,2,8,5.5,8],['Chillers building, 460 m²','مبنى الشيلرات، 460 م²',0,8,4,3,1.5,'c'],['Substation','محطة المحولات',0,4,2.6,2.6,1,'s'],['Underground tanks','خزانات أرضية',5,10,2.6,2.6,0,'t'],['','',8.4,10,2.6,2.6,0,'t'],['Residential buildings','المباني السكنية',12.4,9.6,2.6,3,4],['','',15.6,9.6,2.2,3,4]],
p3:[['Administration building','المبنى الإداري',4,1,8,4,4],['Autopsy building','مبنى التشريح',0,7,5,3.6,2],['Chemical and medical labs','المعامل الكيميائية والطبية',6.4,7,5,3.6,3],['Logistics building','المبنى اللوجستي',13.4,1,4,5,2],['Mosque','المسجد',13.4,8.4,3.4,3.4,1.4,'m']],
p4:[['Main building, G+3','المبنى الرئيسي، أرضي + 3',3.6,1,9,4.4,4],['Administration building, G+3','المبنى الإداري، أرضي + 3',13.8,1.6,4,4,4],['Storage building, G+1','المخازن، أرضي + 1',7,8,6,3.6,2],['Chillers building','مبنى الشيلرات',0,8,4,3,1.5,'c'],['Substation','محطة المحولات',0,4,2.4,2.6,1,'s'],['Underground tank','خزان أرضي',14.6,8.6,3,3,0,'t']]
};
function mass(p){return MASS[p.id]||[['','',4,2,8,5,3+(String(p.title||'').length%5)],['','',13.5,4,3,3,2],['','',4,9,5,2.6,1,'s']]}
function iso(p){
  var U=17,FH=15,ox=242,oy=74,m=mass(p).map(function(b,i){return {b:b,i:i}});
  function P(x,y,z){return ((x-y)*U*.866+ox).toFixed(1)+' '+((x+y)*U*.5-z+oy).toFixed(1)}
  function poly(a,c){return '<path class="'+c+'" d="M'+a.join('L')+'Z"/>'}
  var s='<g class="gr">',k;
  for(k=-1;k<=19;k+=2)s+='<path d="M'+P(k,-1,0)+'L'+P(k,15,0)+'"/>';
  for(k=-1;k<=15;k+=2)s+='<path d="M'+P(-1,k,0)+'L'+P(19,k,0)+'"/>';
  s+='</g>'+poly([P(-1,-1,0),P(19,-1,0),P(19,15,0),P(-1,15,0)],'fence');
  m.sort(function(a,b){return (a.b[2]+a.b[4]/2+a.b[3]+a.b[5]/2)-(b.b[2]+b.b[4]/2+b.b[3]+b.b[5]/2)});
  var owner=-1,own={};mass(p).forEach(function(b,i){if(b[0]||owner<0)owner=i;own[i]=owner});
  m.forEach(function(o){
    var b=o.b,x=b[2],y=b[3],X=x+b[4],Y=y+b[5],h=b[6]*FH,kd=b[7]||'',f,g='';
    if(kd==='t'){g=poly([P(x,y,0),P(X,y,0),P(X,Y,0),P(x,Y,0)],'tank')+'<path class="tk" d="M'+P(x,y+b[5]/2,0)+'L'+P(X,y+b[5]/2,0)+'"/>'}
    else{
      g=poly([P(x,Y,0),P(X,Y,0),P(X,Y,h),P(x,Y,h)],'fl')+poly([P(X,y,0),P(X,Y,0),P(X,Y,h),P(X,y,h)],'fr')+poly([P(x,y,h),P(X,y,h),P(X,Y,h),P(x,Y,h)],'ft');
      for(f=1;f<b[6];f++)g+='<path class="fln" d="M'+P(x,Y,f*FH)+'L'+P(X,Y,f*FH)+'L'+P(X,y,f*FH)+'"/>';
      if(!kd)for(f=0;f<Math.floor(b[6]);f++)for(k=0;k<Math.floor(b[4]);k++)if((k*k*5+f*f*3+k*f+o.i)%5<2)g+=poly([P(x+k+.25,Y,f*FH+4),P(x+k+.8,Y,f*FH+4),P(x+k+.8,Y,f*FH+11),P(x+k+.25,Y,f*FH+11)],'wn');
      var cx=(x+X)/2,cy=(y+Y)/2,q;
      if(kd==='c')for(k=0;k<3;k++){q=P(x+.8+k*1.2,cy,h+3).split(' ');g+='<ellipse class="fan" cx="'+q[0]+'" cy="'+q[1]+'" rx="7.5" ry="4.3"/>'}
      if(kd==='s'){q=P(cx,cy,h).split(' ');g+='<path class="bolt" d="M'+(+q[0]+2)+' '+(+q[1]-13)+'l-7 11h5l-3 9 8-12h-5z"/>'}
      if(kd==='m'){q=P(cx,cy,h).split(' ');g+='<path class="ft" d="M'+(+q[0]-17)+' '+q[1]+'a17 19 0 0 1 34 0a17 7 0 0 1-34 0z"/><path class="mn" d="M'+(+q[0]+27)+' '+(+q[1]+2)+'v-58l3.500-9 3.500 9v58z"/>'}
    }
    s+='<g class="bd" data-b="'+own[o.i]+'">'+g+'</g>';
  });
  return '<svg class="iso" viewBox="0 0 540 372" preserveAspectRatio="xMidYMid meet" aria-hidden="true">'+s+'</svg>';
}

/* ---------- page ---------- */
function facts(){
  var yr=/(\d+)\s*\+/.exec(D.bio||''),beds=0,area=0,na=0;
  D.projects.forEach(function(p){var m=/(\d[\d,]*)\s*beds/i.exec(p.desc||''),a=/^(?:\d[\d,]*\s*beds,\s*)?(\d[\d,]*)\s*m²/i.exec(p.desc||'');if(m)beds+=+m[1].replace(/,/g,'');if(a){area+=+a[1].replace(/,/g,'');na++}});
  var o=[];
  if(yr)o.push([yr[1]+'+',u('yrs')]);
  o.push([num(D.projects.length),u('mp')]);
  if(beds)o.push([num(beds),u('beds')]);
  if(area)o.push([num(area)+(L==='ar'?' م²':' m²'),na===1?(L==='ar'?'في مشروع واحد':'on one project'):u('area').replace('N',na)]);
  return o;
}
function keyf(p){var d=p.desc||'',b=/(\d[\d,]*)\s*beds/i.exec(d),a=/(\d[\d,]*)\s*m²/i.exec(d),f=/(\d+)-floor/i.exec(d),r=[];
  if(b)r.push([b[1],L==='ar'?'سرير':'beds']);
  if(a&&/^(?:\d[\d,]*\s*beds,\s*)?\d[\d,]*\s*m²/i.test(d))r.push([a[1],L==='ar'?'م²':'m²']);
  if(f)r.push([f[1],L==='ar'?'أدوار':'floors']);
  if(!f&&!b){var n=mass(p).filter(function(x){return x[0]}).length;if(n)r.push([n,L==='ar'?'مكونات رئيسية':'main elements'])}
  return '<div class="kf">'+r.map(function(x){return '<span><b>'+esc(x[0])+'</b> '+x[1]+'</span>'}).join('')+'</div>'}
function pcard(p,i){var im=imgs(p);
  return '<article class="pc"><div class="pv">'+(im.length?'<img src="'+im[0]+'" alt="'+esc(capt(im[0])||PA(p,'title'))+'" loading="lazy">'+(im.length>1?'<span class="cnt">'+im.length+' '+(L==='ar'&&im.length>10?'صورة':u('photos'))+'</span>':''):iso(p))+'</div><div class="pb"><h3><button type="button" data-p="'+i+'">'+esc(PA(p,'title'))+'</button></h3>'+keyf(p)+'<span class="more" aria-hidden="true">'+u('open')+'</span></div></article>'}
/* private projects: one short row each, filtered by type */
var FC='',FA=false,FN=6;
function area(x){return x.area?x.area+(/^[\d,.]+$/.test(x.area)?(L==='ar'?'\u00a0م²':'\u00a0m²'):''):''}
function frow(o){var x=o.x,n=imgs(x).length,h='<span class="fm"><b>'+esc(PA(x,'title'))+'</b><span>'+[PA(x,'place'),PA(x,'work')].filter(Boolean).map(esc).join(' · ')+'</span></span><span class="fx">'+(n?'<span class="fp">'+n+' '+(L==='ar'&&n>10?'صورة':u('photos'))+'</span>':'')+[area(x),x.year].filter(Boolean).map(function(v){return '<span>'+esc(v)+'</span>'}).join('')+'</span>';
  return '<li>'+(n?'<button type="button" class="fr" data-fr="'+o.i+'">'+h+'</button>':'<div class="fr">'+h+'</div>')+'</li>'}
function flist(){var l=(D.freelance||[]).map(function(x,i){return {x:x,i:i}}),cs=Object.keys(u('cats')).filter(function(c){return l.some(function(o){return (o.x.cat||'oth')===c})});
  if(cs.indexOf(FC)<0)FC='';
  var v=l.filter(function(o){return !FC||(o.x.cat||'oth')===FC});
  return (cs.length>1?'<div class="fc">'+[''].concat(cs).map(function(c){return '<button type="button" data-fc="'+c+'" aria-pressed="'+(c===FC)+'">'+(c?u('cats')[c]:u('allc'))+'</button>'}).join('')+'</div>':'')
  +'<ul class="fl0">'+(FA?v:v.slice(0,FN)).map(frow).join('')+'</ul>'+(v.length>FN?'<button type="button" class="fa" data-fa>'+(FA?u('less'):u('more')+' ('+v.length+')')+'</button>':'')}
function fitem(x){return {title:PA(x,'title'),desc:[PA(x,'place'),PA(x,'work'),area(x),x.year].filter(Boolean).join(' · '),images:x.images,gallery:x.gallery,plain:1}}
function acc(tag,label,id){return '<'+tag+'><button type="button" data-acc aria-expanded="false" aria-controls="'+id+'">'+label+'</button></'+tag+'>'}
function tl(l){return l.map(function(x,i){var id='job'+i,more=x.desc||x.points&&x.points.length,h=esc(x.role);
  return '<div class="job'+(more?' acc':'')+'"><div class="jm"><span class="per">'+esc(x.period)+'</span></div><div>'+(more?acc('h3',h,id):'<h3>'+h+'</h3>')+'<p class="org">'+esc(x.org)+'</p>'+(more?'<div class="ab" id="'+id+'">'+(x.desc?'<p class="ds">'+esc(x.desc)+'</p>':'')+(x.points&&x.points.length?'<ul class="pts'+(x.points.length>5?' two':'')+'">'+x.points.map(function(p){return '<li>'+esc(p)+'</li>'}).join('')+'</ul>':'')+'</div>':'')+'</div></div>'}).join('')}
function groups(){var g=[[],[],[]];(A('skills')||[]).forEach(function(s){g[/PLC|TIA|XG5000|Control Expert|Automation|HMI|LabVIEW|تحكم/i.test(s)?2:/AutoCAD|Dialux|ETAP|Office|Revit|Excel|Navisworks/i.test(s)?1:0].push(s)});
  return g.map(function(l,i){return l.length?'<h3 class="sm">'+u('grp')[i]+'</h3>'+chips(l):''}).join('')}
function fld(k,v,un,o){return '<label class="fd" for="c-'+k+'"><span>'+u('f')[k]+'</span><span class="iw"><input id="c-'+k+'" type="number" inputmode="decimal" min="0" step="'+(o||'any')+'" value="'+v+'">'+(un?'<i>'+un+'</i>':'')+'</span></label>'}
function sel(k,l,v){return '<label class="fd'+(k==='lux'||k==='src'?' fu':'')+'" for="c-'+k+'"><span>'+u('f')[k]+'</span><select id="c-'+k+'">'+l.map(function(x){return '<option value="'+x[0]+'"'+(x[0]==v?' selected':'')+'>'+x[1]+'</option>'}).join('')+'</select></label>'}
var LOGO='<svg class="mk" viewBox="0 0 40 40" aria-hidden="true"><rect width="40" height="40" rx="9" fill="#f2a900"/><path d="M22.500 6L11 22.500h7.500L16.500 34 29 16.500h-7.800z" fill="#0b2a45"/></svg>';
function page(){
  var nm=esc(A('name')),w=wa(),tel=link('tel:'),t=T[L],pu=ph(D.photo)||esc(D.photoUrl||''),sv=A('services')||[],
  nav=t.nav.map(function(n){return '<a href="'+n[0]+'">'+n[1]+'</a>'}).join('');
  return '<a class="skip" href="#main">'+t.skip+'</a>'
  +'<header id="hd"><div class="w"><a class="logo" href="#home">'+(ph(D.logo)?'<img src="'+ph(D.logo)+'" alt="">':LOGO)+'<span>'+nm+'</span></a><nav id="nav">'+nav+'<a href="#contact">'+t.contact+'</a></nav><div class="hb"><button type="button" class="ic" id="th" aria-label="'+t.theme+'"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="8.500" fill="none" stroke="currentColor" stroke-width="2"/><path d="M12 3.500a8.500 8.500 0 0 1 0 17z" fill="currentColor"/></svg></button><a class="lng" id="lng" href="'+t.swh+'" hreflang="'+t.swl+'" lang="'+t.swl+'">'+t.sw+'</a><button type="button" class="ic mb" id="mb" aria-expanded="false" aria-controls="nav" aria-label="'+t.menu+'"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16" stroke="currentColor" stroke-width="2.200" stroke-linecap="round"/></svg></button></div></div></header>'
  +'<main id="main"><section class="hero" id="home">'+skyline()+'<div class="w hg"><div class="ht"><p class="role">'+t.role+'</p><h1>'+nm+'</h1><p class="lead">'+esc(A('tagline')||A('bio'))+'</p><p class="loc">'+t.loc+'</p><div class="act"><a class="btn" href="#projects">'+t.view+'</a><a class="btn gh" href="#contact">'+t.talk+'</a><button type="button" class="btn tx" data-cv>'+t.cv+'</button></div></div>'
  +'<div class="pf">'+(pu?'<img id="me" src="'+pu+'" width="896" height="1008" alt="'+nm+'" fetchpriority="high">':'')+'</div></div></section>'
  +'<section class="stats"><div class="w">'+facts().map(function(f){return '<div><b>'+(/\+$/.test(f[0])?'<bdi dir="ltr">'+esc(f[0])+'</bdi>':esc(f[0]))+'</b><span>'+f[1]+'</span></div>'}).join('')+'</div></section>'
  +'<section id="systems" class="sys"><div class="w"><h2>'+t.sys+'</h2><p class="k">'+t.sysk+'</p><div class="sx" data-l="0"><div class="tabs" role="tablist" aria-orientation="vertical" aria-label="'+t.nav[0][1]+'">'
  +sv.map(function(s,i){var ly=t.layers[i];return '<button type="button" role="tab" id="tb'+i+'" aria-controls="xp" tabindex="'+(i?-1:0)+'" aria-selected="'+(i===0)+'" data-s="'+(i>3?'n':i)+'"><b>'+esc(s.t)+'</b><span>'+esc(s.d)+'</span></button>'}).join('')+'</div><div class="xr" role="tabpanel" id="xp" aria-labelledby="tb0">'+section()+'<div class="lgd">'+t.layers.map(function(l,i){return '<ul class="g'+i+'">'+l.map(function(x){return '<li>'+x+'</li>'}).join('')+'</ul>'}).join('')+'</div></div></div></div></section>'
  +'<section id="projects"><div class="w"><h2>'+t.proj+'</h2><p class="k">'+t.projk+'</p>'+(D.projects.length?'<div class="pg">'+D.projects.map(function(p,i){return [p,i]}).sort(function(a,b){return (imgs(b[0]).length>0)-(imgs(a[0]).length>0)||a[1]-b[1]}).map(function(x){return pcard(x[0],x[1])}).join('')+'</div><p class="nt">'+t.illus+'</p>':'<p>'+t.none+'</p>')+'</div></section>'
  +((D.freelance||[]).length?'<section id="freelance"><div class="w"><h2>'+t.fr+'</h2><p class="k">'+t.frk+'</p><div id="fl">'+flist()+'</div></div></section>':'')
  +'<section id="tools" class="tint"><div class="w"><h2>'+t.tools+'</h2><p class="k">'+t.toolsk+'</p><div class="tg"><form class="calc" id="c1" novalidate><h3><button type="button" data-fold aria-expanded="false">'+t.t1+'</button></h3><div class="cb0"><div class="fg">'+fld('kw',250,'kW')+fld('df',.8,'')+fld('pf',.85,'')+sel('v',[[400,t.p3],[380,t.p3],[230,t.p1],[220,t.p1]].map(function(x){return [x[0],L==='ar'?x[0]+' ف، '+x[1]:x[0]+' V, '+x[1]]}),'380')+fld('len',80,'m')+sel('s',[1.5,2.5,4,6,10,16,25,35,50,70,95,120,150,185,240,300].map(function(x){return [x,x+(L==='ar'?' مم²':' mm²')]}),240)+fld('run',1,'',1)+sel('mat',[['cu',t.cu],['al',t.al]],'cu')+sel('src',[[0,t.srcs[0]],[1,t.srcs[1]]],1)+'</div><output id="o1" aria-live="polite"></output><p class="nt">'+t.note1+' '+t.pre+'</p></div></form>'
  +'<form class="calc" id="c2" novalidate><h3><button type="button" data-fold aria-expanded="false">'+t.t2+'</button></h3><div class="cb0"><div class="fg">'+fld('L',12,'m')+fld('W',8,'m')+sel('lux',t.rooms.map(function(r,i){return [i,r]}),4)+fld('lm',3600,'lm').replace('"fd"','"fd fu"')+fld('uf',.6,'')+fld('mf',.8,'')+'</div><output id="o2" aria-live="polite"></output><p class="nt">'+t.note2+' '+t.pre+'</p></div></form></div></div></section>'
  +'<section id="experience"><div class="w"><h2>'+t.exp+'</h2><p class="k wide">'+esc(A('bio'))+'</p>'+tl(A('experience')||[])+'</div></section>'
  +'<section id="skills" class="tint"><div class="w sk"><div class="acc">'+acc('h2',t.tech,'sk1')+'<div class="ab" id="sk1">'+groups()+'</div></div><div class="acc">'+acc('h2',t.edu,'sk2')+'<div class="ab" id="sk2">'+(A('education')||[]).map(function(x){return '<div class="ed"><h3>'+esc(x.role)+'</h3><p>'+esc(x.org)+' <span class="per">'+esc(x.period)+'</span></p><p>'+esc(x.desc)+'</p></div>'}).join('')+'<h3 class="sm">'+t.certs+'</h3>'+chips(A('certs'))+'<h3 class="sm">'+t.langs+'</h3>'+chips(A('languages'))+'<h3 class="sm">'+t.info+'</h3>'+chips(A('info'))+'</div></div></div></section>'
  +'<section id="contact" class="ct"><div class="w cg"><div><h2>'+t.lets+'</h2><p class="k">'+t.letsk+'</p><ul class="cl">'+(D.links||[]).map(function(l){return '<li><a href="'+url(l.url)+'"'+(/^http/.test(l.url)?' target="_blank" rel="noopener"':'')+'><bdi dir="ltr">'+esc(l.label)+'</bdi></a></li>'}).join('')+'</ul><div class="act"><button type="button" class="btn dk" data-vcf>'+t.vcf+'</button>'+(email()?'<button type="button" class="btn ln" data-copy>'+t.copy+'</button>':'')+'</div></div>'
  +'<form id="cf" novalidate><label for="m-n">'+t.n+'</label><input id="m-n" autocomplete="name"><label for="m-t">'+t.ty+'</label><select id="m-t">'+t.types.map(function(x){return '<option>'+x+'</option>'}).join('')+'</select><label for="m-m">'+t.msg+'</label><textarea id="m-m" rows="4" placeholder="'+t.mph+'"></textarea><p class="er" id="m-e" role="alert"></p><div class="act">'+(w?'<button type="submit" class="btn">'+t.wa+'</button>':'')+(email()?'<button type="button" class="btn ln" data-mail>'+t.em+'</button>':'')+'</div></form></div></section></main>'
  +'<footer><div class="w"><span>© '+new Date().getFullYear()+' '+nm+'</span><span>'+esc(A('title'))+'</span></div></footer>'
  +'<div class="bar">'+(w?'<a class="btn" href="'+w+'" target="_blank" rel="noopener">'+(L==='ar'?'واتساب':'WhatsApp')+'</a>':'')+(tel?'<a class="btn gh" href="'+url(tel.url)+'">'+t.call+'</a>':'')+'<button type="button" class="btn gh" data-cv>'+(L==='ar'?'السيرة الذاتية':'CV')+'</button></div>'
  +'<dialog id="dg" aria-labelledby="dgt"></dialog><div id="ts" role="status"></div>';
}
function capLine(im,j){var c=capt(im[j]);return (c?esc(c)+' ':'')+'<bdi dir="ltr">'+(j+1)+' / '+im.length+'</bdi>'}
function arrow(c,d,l){return '<button type="button" class="nv '+c+'" data-go="'+d+'" aria-label="'+l+'"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5l7 7-7 7" fill="none" stroke="currentColor" stroke-width="2.600" stroke-linecap="round" stroke-linejoin="round"/></svg></button>'}
function detail(p,j){
  var im=imgs(p),t=T[L],w=wa(),ms=p.plain?[]:mass(p),li=ms.map(function(b,k){return b[0]?'<li'+(im.length?'':' tabindex="0" data-h="'+k+'"')+'>'+esc(b[L==='ar'?1:0])+'</li>':''}).join('');
  return '<div class="dh"><h2 id="dgt">'+esc(PA(p,'title'))+'</h2><button type="button" class="ic" data-x aria-label="'+t.close+'"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" stroke="currentColor" stroke-width="2.200" stroke-linecap="round"/></svg></button></div><div class="dv">'+(im.length?'<img id="big" src="'+im[j||0]+'" alt="'+esc(capt(im[j||0])||PA(p,'title'))+'">'+(im.length>1?arrow('pv',-1,t.prev)+arrow('nx',1,t.next):''):iso(p))+'</div>'+(im.length?'<p class="cap" id="cap" aria-live="polite">'+capLine(im,j||0)+'</p>':'')
  +(im.length>1?'<div class="tn">'+im.map(function(s,k){return '<button type="button" data-t="'+k+'" aria-label="'+esc(capt(s)||(k+1))+'"'+(k===(j||0)?' aria-current="true"':'')+'><img src="'+s+'" alt="" loading="lazy"></button>'}).join('')+'</div>':'')
  +'<div class="db"><div>'+(p.plain?'':keyf(p))+(PA(p,'role')?'<h3 class="sm">'+t.role_+'</h3><p>'+esc(PA(p,'role'))+'</p>':'')+(PA(p,'scope').length?'<h3 class="sm">'+t.scope+'</h3><ul class="pts">'+PA(p,'scope').map(function(x){return '<li>'+esc(x)+'</li>'}).join('')+'</ul>':'')+'<p class="ds">'+esc(PA(p,'desc'))+'</p>'+chips(PA(p,'tags'))+'</div>'+(li?'<div><h3 class="sm">'+t.parts+'</h3><ul class="pl">'+li+'</ul></div>':'')+'</div>'
  +(im.length?'':'<p class="nt">'+t.illus+'</p>')+'<div class="act"><a class="btn" href="#contact" data-sim>'+t.similar+'</a></div>';
}
G.SITE={T:T,render:function(d,l,p){D=d;L=l||'en';PH=p||{};return page()},iso:iso};
if(typeof document==='undefined')return;

/* ---------- behaviour ---------- */
var $=function(s){return document.querySelector(s)},app=$('#app');
L=document.documentElement.lang==='ar'?'ar':'en';D=JSON.parse(JSON.stringify(G.DEFAULT_DATA));
function toast(s){var e=$('#ts');e.textContent=s;e.className='on';clearTimeout(toast.t);toast.t=setTimeout(function(){e.className=''},2600)}
var CB=[6,10,16,20,25,32,40,50,63,80,100,125,160,200,250,315,400,500,630,800,1000,1250,1600,2000,2500,3200,4000,5000,6300],TR=[100,160,200,250,315,400,500,630,800,1000,1250,1600,2000,2500];
function v(k){return parseFloat($('#c-'+k).value)}
function row(a,b,c){return '<div class="'+(c||'')+'"><span>'+a+'</span><b><bdi dir="ltr">'+b+'</bdi></b></div>'}
function nx(l,x){for(var i=0;i<l.length;i++)if(l[i]>=x-1e-9)return l[i];return null}
var SZ=[1.5,2.5,4,6,10,16,25,35,50,70,95,120,150,185,240,300],
AC={cu:[23,31,42,54,75,100,127,158,192,246,298,346,395,450,538,621],al:[0,0,0,0,0,77,97,120,146,187,227,263,304,347,409,471]},GP=[1,.88,.82,.77,.75,.73,.73,.72,.72];
function load(){var r=u('r'),kw=v('kw'),df=v('df'),pf=v('pf'),V=v('v'),len=v('len'),S=v('s'),n=v('run'),m=$('#c-mat').value,o=$('#o1'),lim=v('src')?[6,8]:[3,5];
  if(!(kw>0&&df>0&&df<=1&&pf>0&&pf<=1&&len>0&&n>=1&&n<=9&&n%1===0)){o.innerHTML='<p class="er">'+u('bad')+'</p>';return}
  var three=V>300,kva=kw*df/pf,I=kva*1000/(three?Math.sqrt(3)*V:V),cb=nx(CB,I),tr=nx(TR,kva/.8);
  function drop(q){return (three?Math.sqrt(3):2)*(I/n)*((m==='cu'?.0225:.036)*len/q*pf+.00008*len*Math.sqrt(1-pf*pf))}
  function cap(q){return AC[m][SZ.indexOf(q)]*.91*GP[n-1]*n}
  var iz=cap(S),dv=drop(S),pc=dv/V*100,c=pc<=lim[0]?'ok':pc<=lim[1]?'mid':'bad',best=SZ.filter(function(q){return cb&&cap(q)>=cb&&drop(q)/V*100<=lim[1]})[0];
  if(!iz){o.innerHTML='<p class="er">'+u('alb')+'</p>';return}
  var st=iz<I?'f1':!cb||iz<cb?'f2':c==='bad'?'f3':c==='mid'?'part':'pass',mm=L==='ar'?' مم²':' mm²';
  o.innerHTML=row(r.i,I.toFixed(I<100?1:0)+' A','big')+row(r.cb,cb?cb+' A':'> 6300 A')+row(u('iz'),Math.floor(iz)+' A')
   +'<p class="vr '+(st==='pass'?'go':st==='part'?'am':'no')+'">'+u(st)+'</p>'
   +'<div><span>'+u('best')+'</span><b>'+(best?best+mm:u('nob'))+'</b></div>'+row(r.kva,kva.toFixed(1)+' kVA')+(three&&kva>=50?row(r.tr,tr?tr+' kVA':'> 2500 kVA'):'')
   +'<div class="vd '+c+'"><span>'+r.vd+'</span><b><bdi dir="ltr">'+(pc>20?'> 20%':pc.toFixed(2)+'% ('+dv.toFixed(1)+' V)')+'</bdi></b><div class="mt"><i style="width:'+Math.min(100,pc/(lim[1]*1.4)*100).toFixed(1)+'%"></i></div><small>'+u(c==='ok'?'vdok':c==='mid'?'vdmid':'vdbad').replace('A%',lim[0]+'%').replace('B%',lim[1]+'%').replace('B%',lim[1]+'%')+'</small></div>'}
function light(){var r=u('r'),a=v('L'),b=v('W'),E=[100,100,500,500,500][v('lux')],lm=v('lm'),uf=v('uf'),mf=v('mf'),o=$('#o2');
  if(!(a>0&&b>0&&lm>0&&uf>0&&uf<=1&&mf>0&&mf<=1)){o.innerHTML='<p class="er">'+u('bad')+'</p>';return}
  var F=E*a*b/(uf*mf),n=Math.ceil(F/lm-1e-9),av=n*lm*uf*mf/(a*b),W=300,H=Math.max(70,Math.min(200,W*b/a)),c=Math.max(1,Math.round(Math.sqrt(n*a/b))),c2=n%c===0?c:n%(c+1)===0?c+1:c>1&&n%(c-1)===0?c-1:c,rw=Math.ceil(n/(c=c2)),s='',i,k=0,q;
  if(n<=400)for(i=0;i<rw;i++){q=Math.min(c,n-k);for(var j=0;j<q;j++,k++){var x=(j+.5)*W/q,y=(i+.5)*H/rw;s+='<circle class="gl" cx="'+x.toFixed(1)+'" cy="'+y.toFixed(1)+'" r="'+Math.min(26,W/c*.62,H/rw*.62).toFixed(1)+'"/><rect class="lu" x="'+(x-4).toFixed(1)+'" y="'+(y-2).toFixed(1)+'" width="8" height="4"/>'}}
  o.innerHTML=row(r.n,num(n),'big')+row(r.d,num(Math.round(F))+' lm')+row(r.e,Math.round(av)+' lux')+(s?'<svg class="room" viewBox="-4 -4 308 '+(H+8).toFixed(0)+'" aria-hidden="true"><rect class="rm" width="300" height="'+H.toFixed(0)+'"/>'+s+'</svg>':'')}
var spy;
function ready(){if('IntersectionObserver' in window){if(spy)spy.disconnect();spy=new IntersectionObserver(function(en){en.forEach(function(x){if(x.isIntersecting)document.querySelectorAll('#nav a').forEach(function(a){a.toggleAttribute('data-on',a.hash==='#'+x.target.id)})})},{rootMargin:'-45% 0px -50% 0px'});document.querySelectorAll('main section[id]').forEach(function(s){spy.observe(s)})}
  load();light();var m=$('#me');if(m){var f=function(){m.remove()};if(m.complete&&!m.naturalWidth)f();else m.onerror=f}}
function msg(){var t=T[L],x=$('#m-m').value.trim(),n=$('#m-n').value.trim();if(!x){$('#m-e').textContent=t.need;$('#m-m').focus();return null}$('#m-e').textContent='';return t.hi+'\n\n'+t.sb+': '+$('#m-t').value+'\n'+(n?t.nm+': '+n+'\n':'')+'\n'+x}
var CUR=null;
function openP(p,j){var d=$('#dg');CUR=p;d.innerHTML=detail(p,j);d.dataset.j=j||0;if(!d.open)d.showModal();d.scrollTop=0}
function showPhoto(j){var d=$('#dg'),im=imgs(CUR);if(im.length<2)return;j=(j+im.length)%im.length;d.dataset.j=j;
  var b=$('#big');b.src=im[j];b.alt=capt(im[j])||PA(CUR,'title');$('#cap').innerHTML=capLine(im,j);
  d.querySelectorAll('[data-t]').forEach(function(x){if(+x.dataset.t===j){x.setAttribute('aria-current','true');var t=x.parentNode,a=x.getBoundingClientRect(),c=t.getBoundingClientRect();t.scrollLeft+=a.left+a.width/2-c.left-c.width/2}else x.removeAttribute('aria-current')});
  new Image().src=im[(j+1)%im.length]}
/* the skills link should land on skills, not on closed headings */
function reveal(h){if(h==='#skills')document.querySelectorAll('#skills [data-acc]').forEach(function(b){b.setAttribute('aria-expanded',true)})}
function go(h){location.href=h}
document.addEventListener('click',function(e){
  var c=function(s){return e.target.closest(s)},b;
  if(e.target.id==='dg'){e.target.close();return}
  if(b=c('.pc'))return openP(D.projects[+b.querySelector('[data-p]').dataset.p]);
  if(b=c('[data-fr]'))return openP(fitem(D.freelance[+b.dataset.fr]));
  if(b=c('[data-fc]')){FC=b.dataset.fc;FA=false;$('#fl').innerHTML=flist();$('[data-fc="'+FC+'"]').focus({preventScroll:true});return}
  if(c('[data-fa]')){FA=!FA;$('#fl').innerHTML=flist();$('[data-fa]').focus({preventScroll:!FA});return}
  if(c('[data-x]'))return $('#dg').close();
  if(b=c('[data-t]'))return showPhoto(+b.dataset.t);
  if(b=c('[data-go]'))return showPhoto(+$('#dg').dataset.j+ +b.dataset.go);
  if(b=c('[data-sim]')){$('#dg').close();var p=CUR;$('#m-m').value=(L==='ar'?'مشروع مشابه لـ ':'A project similar to ')+PA(p,'title')+'. ';setTimeout(function(){$('#m-m').focus({preventScroll:true})},700);return}
  if(b=c('[data-s]')){document.querySelectorAll('[data-s]').forEach(function(x){x.setAttribute('aria-selected',x===b);x.tabIndex=x===b?0:-1});$('#xp').setAttribute('aria-labelledby',b.id);$('.sx').dataset.l=b.dataset.s;return}
  if(c('#mb')){var o=document.body.classList.toggle('mo');$('#mb').setAttribute('aria-expanded',o);return}
  if(c('#nav a')){document.body.classList.remove('mo');$('#mb').setAttribute('aria-expanded',false);reveal(c('#nav a').hash);return}
  if(b=c('[data-fold]')){b.setAttribute('aria-expanded',b.getAttribute('aria-expanded')!=='true');return}
  if(b=c('.job.acc h3,.job.acc .jm,.job.acc .org,[data-acc]')){b=b.closest('.acc').querySelector('[data-acc]');b.setAttribute('aria-expanded',b.getAttribute('aria-expanded')!=='true');return}
  if(c('#th')){var h=document.documentElement,dk=h.dataset.theme?h.dataset.theme==='dark':matchMedia('(prefers-color-scheme:dark)').matches;h.dataset.theme=dk?'light':'dark';try{localStorage.setItem('hm-theme',h.dataset.theme)}catch(x){}return}
  if(c('[data-cv]'))return cv();
  if(c('[data-vcf]'))return vcf();
  if(c('[data-copy]')){try{navigator.clipboard.writeText(email()).then(function(){toast(u('copied'))},function(){toast(email())})}catch(x){toast(email())}return}
  if(c('[data-mail]')){var m=msg();if(m)go('mailto:'+email()+'?subject='+encodeURIComponent($('#m-t').value)+'&body='+encodeURIComponent(m));return}
  if(b=c('#lng'))b.href=b.getAttribute('href').split('#')[0]+location.hash;
});
document.addEventListener('submit',function(e){e.preventDefault();if(e.target.id==='cf'){var m=msg();if(m){var a=document.createElement('a');a.href=wa()+'?text='+encodeURIComponent(m);a.target='_blank';a.rel='noopener';a.click()}}});
document.addEventListener('input',function(e){if(e.target.closest('#c1'))load();if(e.target.closest('#c2'))light()});
function hi(e){var l=e.target.closest&&e.target.closest('[data-h]'),d=$('#dg');if(!d||!d.open)return;var on=l&&e.type!=='focusout';d.querySelectorAll('.bd').forEach(function(g){g.classList.toggle('on',!!on&&g.dataset.b===l.dataset.h)});d.classList.toggle('hl',!!on)}
document.addEventListener('mouseover',hi);document.addEventListener('focusin',hi);
document.addEventListener('keydown',function(e){var d=$('#dg');
  if(e.key==='Escape'&&document.body.classList.contains('mo')){document.body.classList.remove('mo');$('#mb').setAttribute('aria-expanded',false);$('#mb').focus()}
  if(d&&d.open&&(e.key==='ArrowRight'||e.key==='ArrowLeft'))showPhoto(+d.dataset.j+((e.key==='ArrowRight')===(L!=='ar')?1:-1));
  if(e.target.getAttribute&&e.target.getAttribute('role')==='tab'&&/^Arrow/.test(e.key)){var t=[].slice.call(document.querySelectorAll('[role=tab]')),k=t.indexOf(e.target)+(/Down|Right/.test(e.key)?1:-1);k=(k+t.length)%t.length;e.preventDefault();t[k].focus();t[k].click()}});
var tx0=null;
document.addEventListener('touchstart',function(e){tx0=e.touches.length===1&&e.target.closest('.dv')?e.touches[0].clientX:null},{passive:true});
document.addEventListener('touchend',function(e){if(tx0===null)return;var dx=e.changedTouches[0].clientX-tx0;tx0=null;if($('#big')&&Math.abs(dx)>45)showPhoto(+$('#dg').dataset.j+((dx<0)===(L!=='ar')?1:-1))});
function save(b,n){var a=document.createElement('a');a.href=URL.createObjectURL(b);a.download=n;a.click();setTimeout(function(){URL.revokeObjectURL(a.href)},4000)}
function vcf(){var li=link('https://www.linkedin'),n=D.name.split(' '),l=['BEGIN:VCARD','VERSION:3.0','N:'+n.slice(1).join(' ')+';'+n[0]+';;;','FN:'+D.name,'TITLE:MEP Engineer'].concat((D.links||[]).filter(function(x){return /^tel:/.test(x.url)}).map(function(x){return 'TEL;TYPE=CELL:'+x.url.slice(4)}),email()?['EMAIL:'+email()]:[],li?['URL:'+li.url]:[],['END:VCARD']);save(new Blob([l.join('\r\n')],{type:'text/vcard'}),'Hosam_Maher.vcf')}
function cv(){
  if(G.makeCV)return makeCV();
  var s=document.createElement('script');s.src='cv.js?v=744ba5d4';s.onload=makeCV;s.onerror=function(){s.remove();toast(u('cvErr'))};document.head.appendChild(s)}
function makeCV(){toast(u('cvWait'));G.makeCV({D:D,ar:L==='ar',A:A,PA:PA,t:T[L]}).catch(function(e){console.error(e);toast(u('cvErr'))})}
/* called by load-site.js when the admin panel holds newer content */
var wait=null;
function swap(d,p){
  var keep={},f=document.activeElement&&document.activeElement.id,sel=$('[data-s][aria-selected=true]'),y=scrollY,sr=null,near=null,k;
  app.querySelectorAll('input[id],select[id],textarea[id]').forEach(function(e){keep[e.id]=e.tagName==='SELECT'?e.selectedIndex:e.value});
  if(f&&/^m-/.test(f))try{sr=[$('#'+f).selectionStart,$('#'+f).selectionEnd]}catch(x){}
  app.querySelectorAll('main section[id]').forEach(function(e){var r=e.getBoundingClientRect().top;if(r<=80)near=[e.id,r]});
  var fo=[].map.call(app.querySelectorAll('[data-fold],[data-acc]'),function(e){return e.getAttribute('aria-expanded')});
  sel=sel&&sel.id;D=d;PH=p||{};app.innerHTML=page();
  app.querySelectorAll('[data-fold],[data-acc]').forEach(function(e,i){if(fo[i]!=null)e.setAttribute('aria-expanded',fo[i])});
  for(k in keep){var e=document.getElementById(k);if(e){if(e.tagName==='SELECT')e.selectedIndex=keep[k];else e.value=keep[k]}}
  document.title=A('name')+(L==='ar'?' | مهندس MEP (كهرباء)':' | MEP Engineer (Electrical)');
  if(sel&&$('#'+sel)){document.querySelectorAll('[data-s]').forEach(function(x){var q=x.id===sel;x.setAttribute('aria-selected',q);x.tabIndex=q?0:-1});$('.sx').dataset.l=$('#'+sel).dataset.s;$('#xp').setAttribute('aria-labelledby',sel)}
  ready();
  if(y>0&&near&&$('#'+near[0])){var h=document.documentElement;h.style.scrollBehavior='auto';scrollTo(0,scrollY+$('#'+near[0]).getBoundingClientRect().top-near[1]);h.style.scrollBehavior=''}
  if(f&&document.getElementById(f)){var q=document.getElementById(f);q.focus({preventScroll:true});if(sr)try{q.setSelectionRange(sr[0],sr[1])}catch(x){}}
}
G.SITE.live=function(d,p){var dg=$('#dg');if(dg&&dg.open){wait=[d,p];dg.addEventListener('close',function(){if(wait){var w=wait;wait=null;swap(w[0],w[1])}},{once:true})}else swap(d,p)};
reveal(location.hash);ready();
})(typeof window==='undefined'?globalThis:window);
