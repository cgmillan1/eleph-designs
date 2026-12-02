{
/* ================= state ================= */
let L="en",role="owner",view="dash",pid=null,ptab="sum",pf="all",sf="all",pmode="cards",q="",thread=null,subId="luis",sview="jobs",sjob=null,ffeed="all";
try{const s=localStorage.getItem("eleph-lang");if(s)L=s}catch(e){}
const T=(en,es)=>L==="es"?es:en;
const $=s=>document.querySelector(s);
const esc=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const money=n=>"$"+Math.round(n||0).toLocaleString("en-US");
const fdate=s=>s?new Date(s+"T12:00:00").toLocaleDateString(L==="es"?"es-MX":"en-US",{month:"short",day:"numeric"}):"";
const ftime=d=>{const m=Math.round((Date.now()-d)/60000);if(m<1)return T("now","ahora");if(m<60)return T(m+" min ago","hace "+m+" min");if(m<1440)return d.toLocaleTimeString(L==="es"?"es-MX":"en-US",{hour:"numeric",minute:"2-digit"});const n=Math.round(m/1440);return T(n+"d ago","hace "+n+" d")};
const IMG=f=>f.startsWith("blob:")||f.startsWith("data:")?f:"img/"+f+".jpg";

let LEADS=[
 {id:"l1",name:"Brooke Allen",phone:"801-555-0166",city:"Lehi",types:["wall"],when:["As soon as possible","Lo antes posible"],desc:"Two story entry wall, about 18 ft tall. Saw your sculpted wall on Instagram and want something like it.",at:ago(35),src:"web",st:"new",ph:["hero/before"]},
 {id:"l2",name:"Daniel Pérez",phone:"385-555-0119",city:"Spanish Fork",types:["fire","built"],when:["In 1 to 3 months","En 1 a 3 meses"],desc:"Quiero chimenea eléctrica con repisas a los lados en la sala del sótano. Pared de 16 pies.",at:ago(260),src:"ig",st:"new",ph:[]},
 {id:"l3",name:"Megan Ward",phone:"801-555-0181",city:"Draper",types:["paper"],when:["Just getting ideas","Solo buscando ideas"],desc:"Powder room, bold wallpaper with black wainscoting like the one you posted in September.",at:ago(1500),src:"web",st:"contacted",ph:[]}];
try{const w=JSON.parse(localStorage.getItem("eleph-leads")||"[]");w.forEach(x=>LEADS.unshift({...x,at:new Date(x.at),when:[x.when,x.when],src:"web",st:"new",ph:[]}))}catch(e){}
let MSGS=[
 {sub:"luis",job:1,from:"luis",text:["Panels are up at Ramirez. Starting shelves after lunch.","Ya quedaron los paneles en Ramirez. Empiezo las repisas después de comer."],img:"tv-wall-shelves",at:ago(95),read:true},
 {sub:"luis",job:1,from:"oscar",text:["Looks great. Client asked for 3000K LED on the shelves.","Se ve muy bien. El cliente pidió LED de 3000K en las repisas."],at:ago(80),read:true,sread:true},
 {sub:"andres",job:4,from:"andres",text:["Oscar, the wall behind the sink is wavy. I need a skim coat before I hang paper. Can I add half a day?","Oscar, la pared detrás del fregadero está ondulada. Necesito resanar antes del papel. ¿Puedo agregar medio día?"],at:ago(188),read:false},
 {sub:"andres",job:3,from:"andres",text:["Wainscoting is in at Peterson. Ceiling paint now.","Ya quedó el wainscoting en Peterson. Ahora pinto el techo."],img:"reel/pr_10-7",at:ago(42),read:false},
 {sub:"kevin",job:5,from:"oscar",text:["Kevin, Jensen is due today. Please send photos when the slats are done.","Kevin, Jensen se entrega hoy. Mándame fotos cuando acabes los listones."],at:ago(600),read:true,sread:false},
 {sub:"marco",job:7,from:"marco",text:["Insert is wired and tested. Shiplap tomorrow morning.","La chimenea ya está conectada y probada. Mañana temprano el shiplap."],at:ago(1490),read:true},
 {sub:"marco",job:8,from:"oscar",text:["Torres starts Thursday. Materials get delivered Wednesday afternoon.","Torres empieza el jueves. El material llega el miércoles en la tarde."],at:ago(300),read:true,sread:true}];
let EV=[
 {at:ago(42),sub:"andres",job:3,en:"sent a photo",es:"mandó una foto",img:"reel/pr_10-7"},
 {at:ago(55),sub:"kevin",job:6,en:"checked in and finished Install panel molding",es:"llegó y terminó Instalar moldura",img:"reel/lw_4"},
 {at:ago(95),sub:"luis",job:1,en:"finished Hang panels",es:"terminó Poner paneles",img:"tv-wall-shelves"},
 {at:ago(188),sub:"andres",job:4,en:"reported a problem",es:"reportó un problema"},
 {at:ago(260),sub:null,job:null,en:"New request from Instagram: Daniel Pérez, Spanish Fork",es:"Nueva solicitud de Instagram: Daniel Pérez, Spanish Fork"},
 {at:ago(468),sub:"luis",job:1,en:"checked in at 7:52",es:"llegó a las 7:52"},
 {at:ago(1490),sub:"marco",job:7,en:"finished Electrical for insert",es:"terminó Electricidad para la chimenea",img:"shiplap-fireplace"}];
const li=()=>L==="es"?1:0;
const J=id=>JOBS.find(j=>j.id===id);
const jn=j=>`${j.cl}, ${j.city}`;
const pct=j=>Math.round(j.steps.filter(s=>s.d).length/j.steps.length*100);
const lastPh=j=>j.ph[j.ph.length-1];
const lpDays=j=>Math.floor((Date.now()-lastPh(j).at)/864e5);
function health(j){const p=pct(j);
 if(j.st==="done")return["done","ok",T("Done","Terminado")];
 if(j.st==="new"&&!j.sub)return["unassigned","new",T("Not assigned","Sin asignar")];
 if(j.iss.some(i=>!i.r))return["issue","bad",T("Problem reported","Problema reportado")];
 if(j.st==="punch")return["punch","warn",T("Punch list open","Detalles pendientes")];
 if(j.day===0)return["soon","idle",T("Starts","Empieza")+" "+fdate(j.start)];
 if(j.due<dd(0)||(j.due===dd(0)&&p<75)||p+15<(j.day-1)/j.days*100)return["behind","warn",T("Behind schedule","Atrasado")];
 if(lpDays(j)>=2)return["nophoto","warn",T("No photos in 2 days","Sin fotos en 2 días")];
 return["ok","ok",T("On track","A tiempo")]}
const chip=j=>{const h=health(j);return`<span class="chip ${h[1]}">${esc(h[2])}</span>`};
const bar=j=>{const c=health(j)[1];return`<div class="prog"><i style="width:${pct(j)}%;background:${c==="bad"?"var(--bad)":c==="warn"?"var(--warn)":"var(--ok)"}"></i></div>`};
const av=(id,sm)=>{const s=S(id);return s?`<span class="av${sm?" sm":""}" style="background:${s.c}">${esc(s.n[0])}</span>`:`<span class="av${sm?" sm":""}" style="background:#121212">O</span>`};
const isAtt=j=>["issue","behind","nophoto","punch","unassigned"].includes(health(j)[0]);
const ownerUnread=()=>MSGS.filter(m=>m.from!=="oscar"&&!m.read).length;
const subUnread=id=>MSGS.filter(m=>m.sub===id&&m.from==="oscar"&&!m.sread).length;
const newLeads=()=>LEADS.filter(l=>l.st==="new").length;
const active=()=>JOBS.filter(j=>j.st==="active"||j.st==="punch");
function ev(sub,job,en,es,img){EV.unshift({at:new Date(),sub,job,en,es,img})}
function toast(m){const e=$("#toast");e.textContent=m;e.classList.add("show");clearTimeout(toast.h);toast.h=setTimeout(()=>e.classList.remove("show"),3000)}
const ICO={cam:'<svg viewBox="0 0 24 24"><path d="M4 8h3l2-3h6l2 3h3v11H4z"/><circle cx="12" cy="13" r="3.5"/></svg>',send:'<svg viewBox="0 0 24 24"><path d="M4 12l16-8-6 16-2-7z"/></svg>',jobs:'<svg viewBox="0 0 24 24"><rect x="4" y="5" width="16" height="15" rx="2"/><path d="M8 3v4M16 3v4M4 10h16"/></svg>',chat:'<svg viewBox="0 0 24 24"><path d="M4 5h16v11H9l-5 4z"/></svg>',img:'<svg viewBox="0 0 24 24"><rect x="3" y="5" width="18" height="14" rx="2"/><circle cx="9" cy="10" r="2"/><path d="M21 16l-5-5-8 8"/></svg>'};

/* ================= owner views ================= */
function nav(){const it=[["dash",T("Dashboard","Resumen")],["projects",T("Projects","Proyectos")],["leads",T("Requests","Solicitudes"),newLeads()],["crew",T("Subcontractors","Subcontratistas")],["inbox",T("Messages","Mensajes"),ownerUnread()],["pay",T("Sub payments","Pagos a subs"),owedJobs().length],["report",T("Weekly report","Reporte semanal")],["feed",T("Activity","Actividad")]];
 return it.map(([k,l,n])=>`<button data-v="${k}" aria-current="${view===k||(view==="project"&&k==="projects")}">${l}${n?`<span class="cnt">${n}</span>`:""}</button>`).join("")}
function dash(){
 const A=active(),att=JOBS.filter(isAtt),photosWk=JOBS.reduce((a,j)=>a+j.ph.filter(p=>Date.now()-p.at<7*864e5).length,0);
 const booked=JOBS.filter(j=>j.start>=dd(-30)).reduce((a,j)=>a+j.val,0),owed=A.reduce((a,j)=>a+j.pay,0);
 const k=(l,v,e,c,go)=>`<button class="kpi ${c||""}" data-v="${go}"><small>${l}</small><b>${v}</b><em>${e}</em></button>`;
 const alerts=[];
 if(newLeads())alerts.push(`<button class="alrow" data-v="leads"><span class="ic">📥</span><span><b>${T(newLeads()+" new requests","Nuevas solicitudes: "+newLeads())}</b><br><span class="why mute">${T("From the website and Instagram. Turn them into projects.","Del website e Instagram. Conviértelas en proyectos.")}</span></span><span class="lnk">${T("Review","Revisar")} →</span></button>`);
 if(ownerUnread())alerts.push(`<button class="alrow" data-v="inbox"><span class="ic">💬</span><span><b>${T(ownerUnread()+" unread messages","Mensajes sin leer: "+ownerUnread())}</b><br><span class="why mute">${T("From your subcontractors","De tus subcontratistas")}</span></span><span class="lnk">${T("Open","Abrir")} →</span></button>`);
 att.forEach(j=>{const h=health(j);alerts.push(`<button class="alrow" data-open="${j.id}"><img src="${IMG(lastPh(j).src)}" alt=""><span><b>${esc(jn(j))}</b> <span class="mute small">· ${esc(j.w[li()])}${j.sub?" · "+esc(S(j.sub).n):""}</span><br><span class="why">${h[0]==="issue"?esc(j.iss.find(i=>!i.r)[L]):esc(h[2])+(h[0]==="unassigned"?" · "+T("starts","empieza")+" "+fdate(j.start):"")}</span></span>${chip(j)}</button>`)});
 const prow=j=>`<button class="alrow" data-open="${j.id}"><img src="${IMG(lastPh(j).src)}" alt=""><span><span class="row"><b>${esc(jn(j))}</b><span class="mute">${pct(j)}%</span></span>${bar(j)}<span class="row" style="margin-top:4px"><span class="mute">${esc(j.w[li()])} · ${j.sub?esc(S(j.sub).n):T("Unassigned","Sin asignar")}</span><span class="mute">${T("Due","Entrega")} ${fdate(j.due)}</span></span></span>${chip(j)}</button>`;
 const wk=JOBS.filter(j=>j.st!=="done").flatMap(j=>j.steps.filter(s=>!s.d&&s.due&&s.due<=dd(6)).map(s=>({s,j}))).sort((a,b)=>a.s.due.localeCompare(b.s.due)).slice(0,9);
 return`<div class="head"><div><h1>${T("Good afternoon, Oscar","Buenas tardes, Oscar")}</h1><span class="mute">${TODAY.toLocaleDateString(L==="es"?"es-MX":"en-US",{weekday:"long",month:"long",day:"numeric"})} · ${T("everything in one place","todo en un solo lugar")}</span></div><div class="tools"><button class="btn g" data-v="inbox">${T("Message crew","Mensaje al equipo")}</button><button class="btn" data-new>+ ${T("New project","Nuevo proyecto")}</button></div></div>
 <div class="kpis">${k(T("Active projects","Proyectos activos"),A.length,T("on the walls now","en obra ahora"),"","projects")}${k(T("New requests","Solicitudes nuevas"),newLeads(),T("waiting for a reply","esperando respuesta"),newLeads()?"warn":"","leads")}${k(T("Need attention","Necesitan atención"),att.length,T("see the list below","ver la lista abajo"),att.length?"bad":"ok","projects")}${k(T("Photos this week","Fotos esta semana"),photosWk,T("sent by the crew","mandadas por el equipo"),"","feed")}${k(T("Booked last 30 days","Vendido en 30 días"),money(booked),T("in contracts","en contratos"),"","projects")}${k(T("Owed to subs","Por pagar a subs"),money(owed),T("on active jobs","en trabajos activos"),"","crew")}</div>
 <div class="grid">
  <section class="card c8"><div class="th"><h2>${T("Needs your attention","Necesita tu atención")}</h2><span class="mute small">${alerts.length}</span></div>${alerts.join("")||`<p class="mute">${T("Everything is on track.","Todo va a tiempo.")}</p>`}</section>
  <section class="card c4"><div class="th"><h2>${T("Crew today","Equipo hoy")}</h2><button class="lnk" data-v="crew">${T("All","Todos")} →</button></div>${SUBS.map(s=>{const js=active().filter(j=>j.sub===s.id&&j.day>0),cur=js.find(j=>j.inAt)||js[0],un=MSGS.filter(m=>m.sub===s.id&&m.from!=="oscar"&&!m.read).length;return`<div class="ct">${av(s.id)}<div><b>${esc(s.n)}</b>${un?` <span class="cnt">${un}</span>`:""}<br><span class="small mute"><i class="dot" style="background:${cur&&cur.inAt?"var(--ok)":"#b9b3a9"}"></i>${cur?(cur.inAt?T("On site at ","En obra en ")+esc(cur.cl):T("Today: ","Hoy: ")+esc(cur.cl)):T("No job today","Sin trabajo hoy")}${cur?" · "+esc(ftime(lastPh(cur).at)):""}</span></div><button class="btn g sm" data-msg="${s.id}">${T("Message","Mensaje")}</button></div>`}).join("")}</section>
  <section class="card c8"><div class="th"><h2>${T("Project progress","Avance de proyectos")}</h2><button class="lnk" data-v="projects">${T("All projects","Todos los proyectos")} →</button></div>${JOBS.filter(j=>j.st!=="done").map(prow).join("")}</section>
  <section class="card c4"><div class="th"><h2>${T("Next 7 days","Próximos 7 días")}</h2></div><ul class="wk">${wk.map(({s,j})=>`<li><time class="${s.due<dd(0)?"late":""}">${s.due===dd(0)?T("Today","Hoy"):fdate(s.due)}</time><div><b>${esc(s[L])}</b><br><span class="small mute">${esc(jn(j))} · ${j.sub?esc(S(j.sub).n):T("Unassigned","Sin asignar")}</span></div></li>`).join("")}</ul></section>
  <section class="card c7"><div class="th"><h2>${T("Work booked by month","Trabajo vendido por mes")}</h2><span class="small mute">${T("Contracts signed","Contratos firmados")}</span></div><div class="fig" id="chart"></div></section>
  <section class="card c5"><div class="th"><h2>${T("Latest from the crew","Lo último del equipo")}</h2><button class="lnk" data-v="feed">${T("Activity","Actividad")} →</button></div>${feedList(EV.slice(0,6))}</section>
 </div>`}
function feedList(list){return`<ul class="feed">${list.map(e=>`<li>${e.sub?av(e.sub,1):'<span class="av sm" style="background:var(--wood)">★</span>'}<span>${e.sub?`<b>${esc(S(e.sub).n)}</b> `:""}${esc(L==="es"?e.es:e.en)}${e.job?` · <button class="lnk" data-open="${e.job}">${esc(jn(J(e.job)))}</button>`:""}<time>${ftime(e.at)}</time></span>${e.img?`<img src="${IMG(e.img)}" alt="" data-lb="${IMG(e.img)}">`:"<span></span>"}</li>`).join("")}</ul>`}
function drawChart(){const el=$("#chart");if(!el)return;const D=[["Jul",18400],["Aug",22100],["Sep",19800],["Oct",26500],["Nov",31200],[L==="es"?"Dic":"Dec",JOBS.filter(j=>j.start>=dd(0)||j.st==="new").reduce((a,j)=>a+j.val,0)]].map(([m,v])=>[L==="es"?({Jul:"Jul",Aug:"Ago",Sep:"Sep",Oct:"Oct",Nov:"Nov"}[m]||m):m,v]);
 const draw=()=>{const W=el.clientWidth,H=el.clientHeight,mx=Math.max(...D.map(d=>d[1]))*1.15,bw=Math.min(64,W/D.length*.55),gap=W/D.length;
  el.innerHTML=`<svg viewBox="0 0 ${W} ${H}">${[0,.5,1].map(f=>`<line x1="0" x2="${W}" y1="${(H-24)*(1-f)+2}" y2="${(H-24)*(1-f)+2}" stroke="#ddd7cd"/>`).join("")}${D.map(([m,v],i)=>{const h=(H-30)*v/mx,x=gap*i+(gap-bw)/2,y=H-24-h;return`<rect x="${x}" y="${y}" width="${bw}" height="${h}" rx="6" fill="${i===D.length-1?"#c98d59":"#9a643a"}"/><text x="${x+bw/2}" y="${y-6}" text-anchor="middle" font-size="12" font-weight="700" fill="#151413">${W<420?Math.round(v/1000)+"k":money(v)}</text><text x="${x+bw/2}" y="${H-6}" text-anchor="middle" font-size="12" fill="#67615a">${m}</text>`}).join("")}</svg>`};
 draw();if(!drawChart.ro){drawChart.ro=new ResizeObserver(()=>{const e=$("#chart");if(e&&e.clientWidth)drawChart()})}drawChart.ro.disconnect();drawChart.ro.observe(el)}
function projects(){
 const ST=[["all",T("All","Todos")],["new",T("New","Nuevos")],["active",T("In progress","En obra")],["punch",T("Punch list","Detalles")],["done",T("Done","Terminados")]];
 const m=j=>(pf==="all"||j.st===pf)&&(sf==="all"||(sf==="none"?!j.sub:j.sub===sf))&&(jn(j)+j.w[li()]+(j.sub?S(j.sub).n:"")).toLowerCase().includes(q.toLowerCase());
 const shown=JOBS.filter(m),un=id=>MSGS.filter(x=>x.job===id&&x.from!=="oscar"&&!x.read).length;
 const card=j=>`<button class="pcard" data-open="${j.id}">${un(j.id)?`<span class="badge">${un(j.id)}</span>`:""}<img src="${IMG(lastPh(j).src)}" alt=""><div class="pb"><span class="small mute">${esc(j.city)}</span><h3>${esc(j.cl)} · ${esc(j.w[li()])}</h3><span>${chip(j)} <span class="chip idle">${j.sub?esc(S(j.sub).n):T("Unassigned","Sin asignar")}</span></span>${bar(j)}<span class="small mute">${pct(j)}% · ${j.day?T(`Day ${j.day} of ${j.days}`,`Día ${j.day} de ${j.days}`):T("Starts ","Empieza ")+fdate(j.start)}</span><dl><dt>${T("Contract","Contrato")}</dt><dd>${money(j.val)}</dd><dt>${T("Sub payout","Pago al sub")}</dt><dd>${money(j.pay)}</dd><dt>${T("Due","Entrega")}</dt><dd>${fdate(j.due)}</dd></dl></div></button>`;
 const cols=[...SUBS.map(s=>[s.id,s.n,s.tr[li()]]),["none",T("Unassigned","Sin asignar"),T("Assign these","Asígnalos")]];
 return`<div class="head"><div><h1>${T("Projects","Proyectos")}</h1><span class="mute">${T("Every wall, who has it and how far along it is","Cada pared, quién la tiene y qué tan avanzada va")}</span></div><div class="tools"><input class="search" id="q" type="search" placeholder="${T("Search client, city or sub","Buscar cliente, ciudad o sub")}" value="${esc(q)}"><div class="seg" style="background:#dcd6cc"><button data-pm="cards" aria-pressed="${pmode==="cards"}" style="color:inherit">${T("Cards","Tarjetas")}</button><button data-pm="board" aria-pressed="${pmode==="board"}" style="color:inherit">${T("By sub","Por sub")}</button></div><button class="btn" data-new>+ ${T("New project","Nuevo proyecto")}</button></div></div>
 <div class="filters">${ST.map(([k,l])=>`<button data-pf="${k}" aria-pressed="${pf===k}">${l}<span class="cnt">${JOBS.filter(j=>k==="all"||j.st===k).length}</span></button>`).join("")}</div>
 ${pmode==="cards"?`<div class="filters">${[["all",T("Everyone","Todos")],...SUBS.map(s=>[s.id,s.n]),["none",T("Unassigned","Sin asignar")]].map(([k,l])=>`<button data-sf="${k}" aria-pressed="${sf===k}">${esc(l)}<span class="cnt">${JOBS.filter(j=>k==="all"||(k==="none"?!j.sub:j.sub===k)).length}</span></button>`).join("")}</div><div class="pgrid">${shown.map(card).join("")||`<p class="mute">${T("No projects here.","No hay proyectos aquí.")}</p>`}</div>`
 :`<div class="board">${cols.map(([id,n,tr])=>{const js=shown.filter(j=>id==="none"?!j.sub:j.sub===id);return`<section class="col"><div class="who">${id==="none"?'<span class="av" style="background:#121212">?</span>':av(id)}<div><h3>${esc(n)}</h3><span class="small mute">${esc(tr)} · ${js.length}</span></div></div>${js.map(j=>`<button class="mini" data-open="${j.id}"><span class="row"><b>${esc(jn(j))}</b>${chip(j)}</span><span class="small mute">${esc(j.w[li()])}</span>${bar(j)}<span class="small mute">${pct(j)}% · ${T("Due","Entrega")} ${fdate(j.due)}</span></button>`).join("")}</section>`}).join("")}</div>`}`}
function leads(){
 const L2=LEADS.filter(l=>l.st!=="archived");
 return`<div class="head"><div><h1>${T("Requests","Solicitudes")}</h1><span class="mute">${T("Quote requests from the website and Instagram land here. Turn one into a project and assign it.","Las cotizaciones del website e Instagram llegan aquí. Conviértelas en proyecto y asígnalas.")}</span></div></div>
 ${L2.map(l=>`<article class="card lead"><div><div class="row" style="justify-content:flex-start;gap:10px;flex-wrap:wrap"><h3>${esc(l.name)}</h3><span class="chip ${l.st==="new"?"new":l.st==="converted"?"ok":"idle"}">${l.st==="new"?T("New","Nueva"):l.st==="converted"?T("Project created","Proyecto creado"):T("Contacted","Contactado")}</span><span class="chip wood">${l.src==="ig"?"Instagram":T("Website","Website")}</span><span class="small mute">${esc(ftime(l.at))}</span></div>
 <p style="margin:6px 0">${esc(l.desc)}</p><span class="small mute">${[l.city,l.phone,(l.types||[]).map(t=>(SVC[t]||[t,t])[li()]).join(", "),l.when[li()]].filter(Boolean).map(esc).join(" · ")}</span>${l.ph.length?`<div class="lph">${l.ph.map(p=>`<img src="${IMG(p)}" alt="" data-lb="${IMG(p)}">`).join("")}</div>`:""}</div>
 <div class="acts">${l.st!=="converted"?`<button class="btn" data-conv="${l.id}">${T("Create project","Crear proyecto")}</button><button class="btn g" data-contact="${l.id}">${T("Text","Mandar texto")}</button><button class="btn g" data-arch="${l.id}">${T("Archive","Archivar")}</button>`:`<button class="btn g" data-open="${l.job}">${T("Open project","Abrir proyecto")}</button>`}</div></article>`).join("")||`<p class="mute">${T("No requests right now.","No hay solicitudes por ahora.")}</p>`}`}
function crew(){
 return`<div class="head"><div><h1>${T("Subcontractors","Subcontratistas")}</h1><span class="mute">${T("Who is working where, and what each one has assigned","Quién está trabajando dónde y qué tiene asignado cada uno")}</span></div><button class="btn" data-addsub>+ ${T("Add subcontractor","Agregar subcontratista")}</button></div>
 <div class="grid">${SUBS.map(s=>{const js=JOBS.filter(j=>j.sub===s.id),act=js.filter(j=>j.st!=="done"),done=js.filter(j=>j.st==="done").length,photos=js.reduce((a,j)=>a+j.ph.filter(p=>p.by===s.id).length,0),pay=act.reduce((a,j)=>a+j.pay,0);
 return`<section class="card c6"><div class="th"><div class="who">${av(s.id)}<div><h2>${esc(s.n)}</h2><span class="small mute">${esc(s.tr[li()])} · ${esc(s.ph)} · ${T("since ","desde ")}${s.since}</span></div></div><button class="btn sm" data-msg="${s.id}">${T("Message","Mensaje")}</button></div>
 <div class="money"><div><span class="small mute">${T("Active","Activos")}</span><b>${act.length}</b></div><div><span class="small mute">${T("Finished","Terminados")}</span><b>${done}</b></div><div><span class="small mute">${T("Photos sent","Fotos")}</span><b>${photos}</b></div><div><span class="small mute">${T("Owed","Por pagar")}</span><b>${money(pay)}</b></div></div>
 ${act.map(j=>`<button class="mini" data-open="${j.id}"><span class="row"><b>${esc(jn(j))}</b>${chip(j)}</span>${bar(j)}<span class="small mute">${esc(j.w[li()])} · ${pct(j)}% · ${T("Due","Entrega")} ${fdate(j.due)}</span></button>`).join("")||`<p class="mute">${T("Nothing assigned.","Nada asignado.")}</p>`}</section>`}).join("")}</div>`}
function chatBox(sub,jobOnly){
 const list=MSGS.filter(m=>m.sub===sub&&(!jobOnly||m.job===jobOnly));
 const jobs=JOBS.filter(j=>j.sub===sub&&j.st!=="done");
 return`<div class="msgs" id="msgs">${list.map(m=>`<div class="bub ${m.from==="oscar"?"mine":""}">${m.job&&!jobOnly?`<span class="tag">${esc(jn(J(m.job)))}</span>`:""}${m.img?`<img src="${IMG(m.img)}" alt="" data-lb="${IMG(m.img)}">`:""}${m.text?`<span>${esc(Array.isArray(m.text)?m.text[li()]:m.text)}</span>`:""}<small>${m.from==="oscar"?"Oscar":esc(S(m.from).n)} · ${ftime(m.at)}</small></div>`).join("")||`<p class="mute" style="margin:auto">${T("No messages yet.","Todavía no hay mensajes.")}</p>`}</div>
 <form class="comp" data-send="${sub}" data-job="${jobOnly||""}">${jobOnly?"":`<select name="job" style="max-width:150px;border-radius:999px" aria-label="${T("Project","Proyecto")}"><option value="">${T("General","General")}</option>${jobs.map(j=>`<option value="${j.id}">${esc(j.cl)}</option>`).join("")}</select>`}<label class="ibtn" title="${T("Photo","Foto")}">${ICO.cam}<input type="file" accept="image/*" name="img" hidden></label><input type="text" name="t" placeholder="${T("Write a message","Escribe un mensaje")}" autocomplete="off"><button class="ibtn" style="background:var(--wood);color:#fff" aria-label="${T("Send","Enviar")}">${ICO.send}</button></form>`}
function inbox(){
 thread=thread||SUBS[0].id;
 MSGS.filter(m=>m.sub===thread&&m.from!=="oscar").forEach(m=>m.read=true);
 return`<div class="head"><div><h1>${T("Messages","Mensajes")}</h1><span class="mute">${T("Talk with each subcontractor. Photos they send also land in the project.","Habla con cada subcontratista. Las fotos que mandan también quedan en el proyecto.")}</span></div><button class="btn g" data-bcast>${T("Message everyone","Mensaje a todos")}</button></div>
 <div class="chat"><div class="threads">${SUBS.map(s=>{const ms=MSGS.filter(m=>m.sub===s.id),last=ms[ms.length-1],un=ms.filter(m=>m.from!=="oscar"&&!m.read).length;return`<button class="thr" data-th="${s.id}" aria-current="${thread===s.id}">${av(s.id)}<span><b>${esc(s.n)}</b><p>${last?(last.from==="oscar"?T("You: ","Tú: "):"")+esc(last.img&&!last.text?T("Photo","Foto"):(Array.isArray(last.text)?last.text[li()]:last.text)):esc(s.tr[li()])}</p></span>${un?`<span class="cnt">${un}</span>`:`<span class="small mute">${last?ftime(last.at):""}</span>`}</button>`}).join("")}</div>
 <div class="conv"><div class="convh"><div class="who">${av(thread)}<div><b>${esc(S(thread).n)}</b><br><span class="small mute">${esc(S(thread).tr[li()])} · ${esc(S(thread).ph)}</span></div></div><button class="btn g sm" data-v="crew">${T("Jobs","Trabajos")}</button></div>${chatBox(thread)}</div></div>`}
function feed(){
 return`<div class="head"><div><h1>${T("Activity","Actividad")}</h1><span class="mute">${T("Everything the crew does, as it happens","Todo lo que hace el equipo, al momento")}</span></div></div>
 <div class="filters">${[["all",T("Everyone","Todos")],...SUBS.map(s=>[s.id,s.n])].map(([k,l])=>`<button data-ff="${k}" aria-pressed="${ffeed===k}">${esc(l)}</button>`).join("")}</div>
 <section class="card">${feedList(EV.filter(e=>ffeed==="all"||e.sub===ffeed))}</section>`}
function project(){
 const j=J(pid);if(!j){view="projects";return projects()}
 MSGS.filter(m=>m.job===j.id&&m.from!=="oscar").forEach(m=>m.read=true);
 const tabs=[["sum",T("Summary","Resumen")],["photos",T("Photos","Fotos")+` (${j.ph.length})`],["msgs",T("Messages","Mensajes")],["quote",T("Quote","Cotización")],["money",T("Money","Dinero")],["client",T("Client","Cliente")]];
 let body="";
 if(ptab==="sum")body=`<div class="grid"><section class="card c7"><div class="th"><h2>${T("Steps","Pasos")}</h2><span class="mute">${pct(j)}%</span></div>${bar(j)}<div>${j.steps.map((s,i)=>`<label class="check ${s.d?"done":""}"><input type="checkbox" data-step="${i}" ${s.d?"checked":""}><span>${esc(s[L])}</span>${s.due?`<time>${fdate(s.due)}</time>`:""}</label>`).join("")}</div><form class="comp" data-addstep style="padding:0;border:0"><input type="text" name="t" placeholder="${T("Add a step","Agregar un paso")}"><button class="btn sm">${T("Add","Agregar")}</button></form></section>
 <section class="card c5"><h2>${T("Problems","Problemas")}</h2>${j.iss.map((x,i)=>`<div class="issue ${x.r?"res":""}"><span>${esc(x[L]||x.en)}</span><span class="row"><span class="mute">${esc(S(x.by)?.n||"")} · ${ftime(x.at)}</span>${x.r?`<span class="chip ok">${T("Resolved","Resuelto")}</span>`:`<button class="btn g sm" data-res="${i}">${T("Mark resolved","Marcar resuelto")}</button>`}</span></div>`).join("")||`<p class="mute">${T("No problems reported.","Sin problemas reportados.")}</p>`}
 <h2>${T("Notes for the crew","Notas para el equipo")}</h2><p style="margin:0">${esc((j.notes||["",""])[li()])||`<span class="mute">${T("No notes.","Sin notas.")}</span>`}</p>
 <h2>${T("Latest photo","Última foto")}</h2><img src="${IMG(lastPh(j).src)}" alt="" style="border-radius:12px;max-height:260px;object-fit:cover;cursor:zoom-in" data-lb="${IMG(lastPh(j).src)}"><span class="small mute">${esc(lastPh(j).by==="oscar"?"Oscar":S(lastPh(j).by).n)} · ${ftime(lastPh(j).at)}</span></section></div>`;
 if(ptab==="photos")body=`<section class="card"><div class="th"><h2>${T("Photos","Fotos")}</h2><label class="btn sm">${ICO.cam.replace("<svg",'<svg width="18" height="18" style="fill:none;stroke:currentColor;stroke-width:2"')} ${T("Upload","Subir")}<input type="file" accept="image/*" multiple data-upl hidden></label></div><div class="gal">${j.ph.slice().reverse().map(p=>`<figure><img src="${IMG(p.src)}" alt="" data-lb="${IMG(p.src)}"><figcaption>${esc(p.by==="oscar"?"Oscar":S(p.by).n)} · ${ftime(p.at)}${p.cap[li()]?"<br>"+esc(p.cap[li()]):""}</figcaption></figure>`).join("")}</div></section>`;
 if(ptab==="msgs")body=j.sub?`<div class="chat" style="grid-template-columns:1fr"><div class="conv"><div class="convh"><div class="who">${av(j.sub)}<div><b>${esc(S(j.sub).n)}</b><br><span class="small mute">${T("Messages about this project","Mensajes de este proyecto")}</span></div></div></div>${chatBox(j.sub,j.id)}</div></div>`:`<section class="card"><p class="mute">${T("Assign a subcontractor first to message them.","Primero asigna un subcontratista para mandarle mensajes.")}</p></section>`;
 if(ptab==="quote"){const qq=quoteOf(j),tot=qTotal(qq),stc={draft:["idle",T("Draft","Borrador")],sent:["new",T("Sent, waiting for approval","Enviada, esperando aprobación")],approved:["ok",T("Approved","Aprobada")]}[qq.st];
 body=`<section class="card"><div class="th"><div><h2>${T("Quote","Cotización")} ${esc(qq.n)}</h2><span class="chip ${stc[0]}">${stc[1]}${qq.st==="approved"?` · ${esc(qq.by||"")} · ${fdate(qq.at)}`:""}</span></div><div class="tools"><button class="btn g" data-pdf>${T("Download PDF","Descargar PDF")}</button>${qq.st!=="approved"?`<button class="btn" data-qsend>${qq.st==="sent"?T("Send again","Mandar otra vez"):T("Send to client for approval","Mandar al cliente para aprobar")}</button>`:""}</div></div>
 <table><thead><tr><th>${T("Description","Descripción")}</th><th class="n" style="width:80px">${T("Qty","Cant.")}</th><th class="n" style="width:130px">${T("Price","Precio")}</th><th class="n" style="width:120px">${T("Total","Total")}</th><th style="width:44px"></th></tr></thead><tbody>${qq.lines.map((l,i)=>`<tr><td><input data-ql="${i}" data-qf="d" value="${esc(l.d[li()])}" ${qq.st==="approved"?"disabled":""} style="width:100%"></td><td class="n"><input type="number" min="0" data-ql="${i}" data-qf="q" value="${l.q}" ${qq.st==="approved"?"disabled":""} style="width:70px;text-align:right"></td><td class="n"><input type="number" min="0" data-ql="${i}" data-qf="p" value="${l.p}" ${qq.st==="approved"?"disabled":""} style="width:120px;text-align:right"></td><td class="n"><b>${money(l.q*l.p)}</b></td><td>${qq.st==="approved"?"":`<button class="btn g sm" data-qdel="${i}" aria-label="${T("Remove","Quitar")}">✕</button>`}</td></tr>`).join("")}</tbody>
 <tfoot><tr><td colspan="3" class="n"><b>${T("Total","Total")}</b></td><td class="n"><b style="font-size:20px">${money(tot)}</b></td><td></td></tr></tfoot></table>
 ${qq.st==="approved"?`<p class="small mute" style="margin:0">${T("Approved quotes are locked. To change the price, make a change order.","Las cotizaciones aprobadas quedan cerradas. Para cambiar el precio, haz una orden de cambio.")}</p>`:`<div class="tools"><button class="btn g sm" data-qadd>+ ${T("Add line","Agregar línea")}</button><span class="small mute">${T("The contract amount updates with the total.","El monto del contrato se actualiza con el total.")}</span></div>`}</section>`}
 if(ptab==="money")body=`<section class="card"><h2>${T("Money","Dinero")}</h2><div class="money"><div><span class="small mute">${T("Contract","Contrato")}</span><b>${money(j.val)}</b></div><div><span class="small mute">${T("Materials","Materiales")}</span><b>${money(j.mat)}</b></div><div><span class="small mute">${T("Sub payout","Pago al sub")}</span><b>${money(j.pay)}</b></div><div><span class="small mute">${T("Est. profit","Ganancia est.")}</span><b style="color:var(--ok)">${money(j.val-j.mat-j.pay)}</b></div></div>
 <div class="grid"><label class="c4">${T("Contract","Contrato")}<input type="number" min="0" data-mf="val" value="${j.val}"></label><label class="c4">${T("Materials","Materiales")}<input type="number" min="0" data-mf="mat" value="${j.mat}"></label><label class="c4">${T("Sub payout","Pago al sub")}<input type="number" min="0" data-mf="pay" value="${j.pay}"></label></div><p class="small mute" style="margin:0">${T("Subcontractors never see these numbers.","Los subcontratistas nunca ven estos números.")}</p></section>`;
 if(ptab==="client"){const url=clientUrl(j);body=`<section class="card"><h2>${T("Client","Cliente")}</h2><dl class="info"><dt>${T("Name","Nombre")}</dt><dd>${esc(j.cl)}</dd><dt>${T("Phone","Teléfono")}</dt><dd>${esc(j.phone)}</dd><dt>${T("Address","Dirección")}</dt><dd>${esc([j.addr,j.city].filter(Boolean).join(", "))}</dd><dt>${T("Wall","Pared")}</dt><dd>${esc(j.w[li()])}</dd><dt>${T("Dates","Fechas")}</dt><dd>${fdate(j.start)} → ${fdate(j.due)}</dd></dl></section>
 <section class="card"><div class="th"><h2>${T("Client progress page","Página de avance del cliente")}</h2><a class="btn sm" href="${url}" target="_blank" rel="noopener">${T("Open it","Abrirla")} ↗</a></div><p class="mute" style="margin:0">${T("The client sees progress, steps, photos and can approve the quote. Never your costs, sub payouts or profit.","El cliente ve el avance, los pasos y las fotos, y puede aprobar la cotización. Nunca ve tus costos, pagos a subs ni ganancia.")}</p><div class="tools"><input readonly value="${esc(url)}" style="flex:1;min-width:240px" aria-label="Link"><button class="btn g" data-copy="${esc(url)}">${T("Copy link","Copiar link")}</button><button class="btn" data-cupd>${T("Text it to the client","Mandarlo por texto")}</button></div></section>`}
 return`<div><button class="lnk" data-v="projects">← ${T("Projects","Proyectos")}</button></div>
 <section class="card phead"><img src="${IMG(lastPh(j).src)}" alt=""><div><span class="small mute">${esc([j.addr,j.city].filter(Boolean).join(", "))}</span><h1>${esc(j.cl)} · ${esc(j.w[li()])}</h1><div class="tools" style="margin-top:6px">${chip(j)}<span class="small mute">${j.day?T(`Day ${j.day} of ${j.days}`,`Día ${j.day} de ${j.days}`):T("Starts ","Empieza ")+fdate(j.start)} · ${T("Due","Entrega")} ${fdate(j.due)}</span></div></div>
 <div class="tools"><label>${T("Assigned to","Asignado a")}<select data-assign><option value="">${T("Not assigned","Sin asignar")}</option>${SUBS.map(s=>`<option value="${s.id}" ${j.sub===s.id?"selected":""}>${esc(s.n)} · ${esc(s.tr[li()])}</option>`).join("")}</select></label><label>${T("Status","Estado")}<select data-status>${[["new",T("New","Nuevo")],["active",T("In progress","En obra")],["punch",T("Punch list","Detalles")],["done",T("Done","Terminado")]].map(([k,l])=>`<option value="${k}" ${j.st===k?"selected":""}>${l}</option>`).join("")}</select></label></div></section>
 <div class="ptabs">${tabs.map(([k,l])=>`<button data-pt="${k}" aria-current="${ptab===k}">${l}</button>`).join("")}</div>${body}`}

function owedJobs(){return JOBS.filter(j=>j.sub&&j.pay>0&&(j.st==="done"||j.st==="punch")&&!PAID[j.id])}
function pay(){
 const rows=SUBS.map(s=>{const js=JOBS.filter(j=>j.sub===s.id&&j.pay>0),due=js.filter(j=>(j.st==="done"||j.st==="punch")&&!PAID[j.id]),act=js.filter(j=>j.st==="active"),paid=js.filter(j=>PAID[j.id]);return{s,js,due,act,paid}});
 const sum=a=>a.reduce((x,j)=>x+j.pay,0),allDue=rows.flatMap(r=>r.due),allAct=rows.flatMap(r=>r.act),allPaid=rows.flatMap(r=>r.paid);
 const stj=j=>PAID[j.id]?`<span class="chip ok">${T("Paid","Pagado")} ${fdate(PAID[j.id].at)} · ${esc(PAID[j.id].how)}</span>`:(j.st==="done"||j.st==="punch")?`<span class="chip warn">${T("Ready to pay","Listo para pagar")}</span>`:`<span class="chip idle">${T("Job in progress","En obra")} · ${pct(j)}%</span>`;
 return`<div class="head"><div><h1>${T("Sub payments","Pagos a subcontratistas")}</h1><span class="mute">${T("What you owe each sub, what is ready to pay and what you already paid.","Lo que le debes a cada sub, lo que ya puedes pagar y lo que ya pagaste.")}</span></div><button class="btn g" data-csv>${T("Download CSV","Descargar CSV")}</button></div>
 <div class="kpis" style="grid-template-columns:repeat(3,minmax(0,1fr))"><div class="kpi warn"><small>${T("Ready to pay now","Listo para pagar")}</small><b>${money(sum(allDue))}</b><em>${allDue.length} ${T("finished jobs","trabajos terminados")}</em></div><div class="kpi"><small>${T("Coming up","Por venir")}</small><b>${money(sum(allAct))}</b><em>${allAct.length} ${T("jobs in progress","trabajos en obra")}</em></div><div class="kpi ok"><small>${T("Paid","Pagado")}</small><b>${money(sum(allPaid))}</b><em>${allPaid.length} ${T("jobs","trabajos")}</em></div></div>
 <div class="grid">${rows.map(r=>`<section class="card c6"><div class="th"><div class="who">${av(r.s.id)}<div><h2>${esc(r.s.n)}</h2><span class="small mute">${esc(r.s.tr[li()])}</span></div></div><div style="text-align:right"><span class="small mute">${T("Ready to pay","Listo para pagar")}</span><br><b style="font-size:22px">${money(sum(r.due))}</b></div></div>
 <table><tbody>${r.js.map(j=>`<tr><td><button class="lnk" data-open="${j.id}">${esc(jn(j))}</button><br><span class="small mute">${esc(j.w[li()])}</span></td><td>${stj(j)}</td><td class="n"><b>${money(j.pay)}</b></td><td class="n">${!PAID[j.id]&&(j.st==="done"||j.st==="punch")?`<button class="btn sm" data-paid="${j.id}">${T("Mark paid","Marcar pagado")}</button>`:""}</td></tr>`).join("")||`<tr><td class="mute">${T("No jobs yet.","Sin trabajos todavía.")}</td></tr>`}</tbody></table></section>`).join("")}</div>`}
function weekData(){const wk=dd(-6);return{done:JOBS.filter(j=>j.st==="done"&&j.due>=wk||j.st==="punch"),act:JOBS.filter(j=>j.st==="active"),late:JOBS.filter(j=>["behind","issue"].includes(health(j)[0])),sold:JOBS.filter(j=>j.start>=wk||QUOTES[j.id]?.st==="approved"&&QUOTES[j.id].at>=wk),photos:JOBS.reduce((a,j)=>a+j.ph.filter(p=>Date.now()-p.at<7*864e5).length,0),leads:LEADS.filter(l=>Date.now()-l.at<7*864e5).length,due:owedJobs(),nextWk:JOBS.filter(j=>j.st!=="done"&&j.start>dd(0)&&j.start<=dd(7))}}
function reportText(){const d=weekData(),L1=x=>x.map(j=>`  • ${jn(j)} (${j.sub?S(j.sub).n:T("unassigned","sin asignar")})`).join("\n");
 return T(`Eleph Designs, week of ${fdate(dd(-6))} to ${fdate(dd(0))}
Finished or in punch list: ${d.done.length}
${L1(d.done)}
In progress: ${d.act.length}
Behind or with a problem: ${d.late.length}
${L1(d.late)}
New requests: ${d.leads}
Photos from the crew: ${d.photos}
Sold this week: ${money(d.sold.reduce((a,j)=>a+j.val,0))}
To pay subs now: ${money(d.due.reduce((a,j)=>a+j.pay,0))}
Starting next week: ${d.nextWk.map(j=>j.cl).join(", ")||"none"}`,`Eleph Designs, semana del ${fdate(dd(-6))} al ${fdate(dd(0))}
Terminados o en detalles: ${d.done.length}
${L1(d.done)}
En obra: ${d.act.length}
Atrasados o con problema: ${d.late.length}
${L1(d.late)}
Solicitudes nuevas: ${d.leads}
Fotos del equipo: ${d.photos}
Vendido esta semana: ${money(d.sold.reduce((a,j)=>a+j.val,0))}
Por pagar a subs ahora: ${money(d.due.reduce((a,j)=>a+j.pay,0))}
Empiezan la próxima semana: ${d.nextWk.map(j=>j.cl).join(", ")||"ninguno"}`)}
function report(){const d=weekData(),k=(l,v,c)=>`<div class="kpi ${c||""}"><small>${l}</small><b>${v}</b></div>`,lst=(a,empty)=>a.length?a.map(j=>`<button class="alrow" data-open="${j.id}"><img src="${IMG(lastPh(j).src)}" alt=""><span><b>${esc(jn(j))}</b><br><span class="small mute">${esc(j.w[li()])} · ${j.sub?esc(S(j.sub).n):T("Unassigned","Sin asignar")}</span></span>${chip(j)}</button>`).join(""):`<p class="mute">${empty}</p>`;
 return`<div class="head"><div><h1>${T("Weekly report","Reporte semanal")}</h1><span class="mute">${T("Week of","Semana del")} ${fdate(dd(-6))} → ${fdate(dd(0))}. ${T("Arrives every Monday at 7 am.","Llega cada lunes a las 7 am.")}</span></div><div class="tools"><button class="btn g" data-print>${T("Print","Imprimir")}</button><button class="btn" data-rcopy>${T("Copy for WhatsApp","Copiar para WhatsApp")}</button></div></div>
 <div class="kpis">${k(T("Finished","Terminados"),d.done.length,"ok")}${k(T("In progress","En obra"),d.act.length)}${k(T("Behind or problem","Atrasados o con problema"),d.late.length,d.late.length?"bad":"ok")}${k(T("Sold this week","Vendido esta semana"),money(d.sold.reduce((a,j)=>a+j.val,0)))}${k(T("New requests","Solicitudes nuevas"),d.leads)}${k(T("To pay subs","Por pagar a subs"),money(d.due.reduce((a,j)=>a+j.pay,0)),d.due.length?"warn":"")}</div>
 <div class="grid"><section class="card c6"><h2>${T("Needs you","Te necesita")}</h2>${lst(d.late,T("Nothing behind. Great week.","Nada atrasado. Buena semana."))}</section><section class="card c6"><h2>${T("Finished this week","Terminado esta semana")}</h2>${lst(d.done,T("Nothing finished yet.","Nada terminado todavía."))}</section>
 <section class="card c6"><h2>${T("Starting next week","Empieza la próxima semana")}</h2>${lst(d.nextWk,T("Nothing scheduled.","Nada programado."))}</section><section class="card c6"><h2>${T("Message preview","Vista del mensaje")}</h2><pre style="white-space:pre-wrap;margin:0;font:14px/1.5 Archivo,system-ui,sans-serif;background:var(--bg);padding:14px;border-radius:12px">${esc(reportText())}</pre></section></div>`}
function clientUrl(j){return new URL("cliente.html?p="+j.id,location.href).href}
async function quotePdf(j){const qq=quoteOf(j);
 if(!window.jspdf){await new Promise((r,x)=>{const sc=document.createElement("script");sc.src="https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js";sc.onload=r;sc.onerror=x;document.head.append(sc)})}
 const {jsPDF}=window.jspdf,d=new jsPDF({unit:"pt",format:"letter"}),W=612,M=50,ES=L==="es";let y=0;
 d.setFillColor(18,17,16);d.rect(0,0,W,96,"F");d.setFillColor(154,100,58);d.roundedRect(M,30,36,36,8,8,"F");
 d.setTextColor(236,231,223);d.setFont("helvetica","bold");d.setFontSize(20);d.text("ELEPH DESIGNS",M+48,54);d.setFont("helvetica","normal");d.setFontSize(10);d.text("Custom walls in Utah  ·  "+OSCAR.phone+"  ·  "+OSCAR.ig,M+48,70);
 d.setTextColor(21,20,18);d.setFont("helvetica","bold");d.setFontSize(22);d.text((ES?"Cotización ":"Quote ")+qq.n,M,140);
 d.setFont("helvetica","normal");d.setFontSize(11);d.setTextColor(100,95,88);d.text((ES?"Fecha: ":"Date: ")+fdate(qq.at||dd(0)),W-M,140,{align:"right"});
 y=172;d.setTextColor(21,20,18);d.setFont("helvetica","bold");d.text(ES?"Para":"For",M,y);d.setFont("helvetica","normal");d.text([j.cl,[j.addr,j.city].filter(Boolean).join(", "),j.phone].filter(Boolean),M,y+16);
 d.setFont("helvetica","bold");d.text(ES?"Trabajo":"Project",330,y);d.setFont("helvetica","normal");d.text(d.splitTextToSize(j.w[li()],230),330,y+16);
 y=250;d.setFillColor(236,231,223);d.rect(M,y,W-2*M,24,"F");d.setFont("helvetica","bold");d.setFontSize(10);d.text(ES?"DESCRIPCIÓN":"DESCRIPTION",M+10,y+16);d.text(ES?"CANT.":"QTY",400,y+16,{align:"right"});d.text(ES?"PRECIO":"PRICE",470,y+16,{align:"right"});d.text("TOTAL",W-M-10,y+16,{align:"right"});
 y+=40;d.setFont("helvetica","normal");d.setFontSize(11);
 qq.lines.forEach(l=>{const t=d.splitTextToSize(l.d[li()],300);d.text(t,M+10,y);d.text(String(l.q),400,y,{align:"right"});d.text(money(l.p),470,y,{align:"right"});d.text(money(l.q*l.p),W-M-10,y,{align:"right"});y+=t.length*14+10;d.setDrawColor(216,209,198);d.line(M,y-6,W-M,y-6);y+=6});
 y+=10;d.setFont("helvetica","bold");d.setFontSize(14);d.text("TOTAL",400,y,{align:"right"});d.setTextColor(154,100,58);d.text(money(qTotal(qq)),W-M-10,y,{align:"right"});
 d.setTextColor(100,95,88);d.setFont("helvetica","normal");d.setFontSize(10);y+=40;
 d.text(d.splitTextToSize(ES?"Incluye materiales, mano de obra y limpieza al terminar. Esta cotización es válida por 30 días. Cualquier cambio al alcance se hace con una orden de cambio firmada.":"Includes materials, labor and clean up when finished. This quote is valid for 30 days. Any change in scope is done with a signed change order.",W-2*M),M,y);
 y+=60;d.setDrawColor(21,20,18);d.line(M,y,M+220,y);d.line(330,y,W-M,y);d.setTextColor(21,20,18);
 d.text(qq.st==="approved"?(ES?"Aprobado por: ":"Approved by: ")+(qq.by||""):(ES?"Firma del cliente":"Client signature"),M,y+14);d.text(qq.st==="approved"?(ES?"Fecha: ":"Date: ")+fdate(qq.at):(ES?"Fecha":"Date"),330,y+14);
 d.save(`Eleph-${qq.n}-${j.cl}.pdf`)}
/* ================= sub (phone) ================= */
function subScreen(){
 const s=S(subId),mine=JOBS.filter(j=>j.sub===subId&&j.st!=="done"),j=sjob&&J(sjob);
 let main="";
 if(sview==="jobs"&&!j){main=`<div class="ph"><span style="color:#cfc9c0">${TODAY.toLocaleDateString(L==="es"?"es-MX":"en-US",{weekday:"long",month:"long",day:"numeric"})}</span><h1>${T("Hi ","Hola ")}${esc(s.n.split(" ")[0])}</h1><span style="font-size:14px;color:#cfc9c0">${T("Check off steps and send photos so Oscar sees how it is going.","Marca los pasos y manda fotos para que Oscar vea cómo va.")}</span></div>
 <div class="pbody"><h2>${T("My jobs","Mis trabajos")}</h2>${mine.map(x=>`<button class="jobbtn" data-sj="${x.id}"><img src="${IMG(lastPh(x).src)}" alt=""><span><b>${esc(jn(x))}</b><br><span class="small mute">${esc(x.w[li()])}</span>${bar(x)}<span class="row" style="margin-top:4px"><span>${pct(x)}%</span><span class="mute">${x.day?T(`Day ${x.day} of ${x.days}`,`Día ${x.day} de ${x.days}`):T("Starts ","Empieza ")+fdate(x.start)}</span></span></span></button>`).join("")||`<p class="mute">${T("No jobs assigned right now.","No tienes trabajos asignados ahora.")}</p>`}</div>`}
 else if(sview==="jobs"&&j){const left=j.steps.filter(x=>!x.d).length,p=pct(j),C=2*Math.PI*26;
 main=`<div class="ph"><button data-sback style="all:unset;cursor:pointer;color:#cfc9c0;font-weight:600;min-height:32px">‹ ${T("Back","Atrás")}</button><h1 style="font-size:24px">${esc(jn(j))}</h1><span style="color:#cfc9c0">${esc([j.w[li()],j.addr].filter(Boolean).join(" · "))}</span></div>
 <div class="pbody"><div class="ring"><svg viewBox="0 0 64 64"><circle cx="32" cy="32" r="26" fill="none" stroke="#ddd7cd" stroke-width="7"/><circle cx="32" cy="32" r="26" fill="none" stroke="#2f8a4e" stroke-width="7" stroke-linecap="round" stroke-dasharray="${C}" stroke-dashoffset="${C*(1-p/100)}" transform="rotate(-90 32 32)"/><text x="32" y="37" text-anchor="middle" font-weight="800" font-size="15" fill="#151413">${p}%</text></svg><div><b>${left?T(left+" steps left",`Faltan ${left} pasos`):T("All steps done","Todos los pasos listos")}</b><br><span class="small mute">${T("Due","Entrega")} ${fdate(j.due)}</span></div></div>
 ${(j.notes||["",""])[li()]?`<div class="issue res" style="border-color:var(--wood);background:color-mix(in srgb,var(--wood) 8%,transparent)"><b>${T("Note from Oscar","Nota de Oscar")}</b><span>${esc(j.notes[li()])}</span></div>`:""}
 <button class="big dk" data-ci>${j.inAt?T("Checked in at ","Llegaste a las ")+j.inAt:T("I'm on site","Ya llegué")}</button>
 ${j.steps.map((x,i)=>`<button class="stepbtn ${x.d?"done":""}" data-ss="${i}"><span class="bx">${x.d?"✓":""}</span>${esc(x[L])}</button>`).join("")}
 <label class="big wood">📷 ${T("Send a photo","Mandar foto")}<input type="file" accept="image/*" data-sup hidden></label>
 <div class="sthumbs">${j.ph.slice().reverse().map(x=>`<img src="${IMG(x.src)}" alt="">`).join("")}</div>
 <h3>${T("Need material","Necesito material")}</h3><div class="qchips">${(L==="es"?["Sellador","Pintura","Pegamento de papel","Tornillos","Moldura","Paneles MDF"]:["Caulk","Paint","Wallpaper paste","Screws","Trim","MDF panels"]).map(m=>`<button data-mat="${esc(m)}">${esc(m)}</button>`).join("")}</div>
 <h3>${T("Report a problem","Reportar un problema")}</h3><textarea id="pb" placeholder="${T("Example: outlet is in the way of the shelf","Ejemplo: el contacto estorba la repisa")}"></textarea><button class="big line" data-prob>${T("Send to Oscar","Enviar a Oscar")}</button>
 <button class="big line" data-sgo="${j.id}">💬 ${T("Message Oscar about this job","Mensaje a Oscar de este trabajo")}</button></div>`}
 else if(sview==="msgs"){MSGS.filter(m=>m.sub===subId&&m.from==="oscar").forEach(m=>m.sread=true);
 const list=MSGS.filter(m=>m.sub===subId),jobs=mine;
 main=`<div class="ph"><h1 style="font-size:24px">Oscar</h1><span style="color:#cfc9c0">Eleph Designs</span></div><div class="msgs">${list.map(m=>`<div class="bub ${m.from!=="oscar"?"mine":""}">${m.job?`<span class="tag">${esc(jn(J(m.job)))}</span>`:""}${m.img?`<img src="${IMG(m.img)}" alt="">`:""}${m.text?`<span>${esc(Array.isArray(m.text)?m.text[li()]:m.text)}</span>`:""}<small>${ftime(m.at)}</small></div>`).join("")}</div>
 <form class="comp" data-ssend style="position:sticky;bottom:0;background:var(--bg)"><select name="job" style="max-width:110px;border-radius:999px">${jobs.map(x=>`<option value="${x.id}" ${x.id===sjob?"selected":""}>${esc(x.cl)}</option>`).join("")}<option value="">${T("General","General")}</option></select><label class="ibtn">${ICO.cam}<input type="file" accept="image/*" name="img" hidden></label><input type="text" name="t" placeholder="${T("Message","Mensaje")}"><button class="ibtn" style="background:var(--wood);color:#fff">${ICO.send}</button></form>`}
 else{const all=mine.flatMap(x=>x.ph.filter(p=>p.by===subId).map(p=>({p,x})));main=`<div class="ph"><h1 style="font-size:24px">${T("My photos","Mis fotos")}</h1><span style="color:#cfc9c0">${T("Everything you sent, by job","Todo lo que mandaste, por trabajo")}</span></div><div class="pbody"><div class="gal">${all.reverse().map(({p,x})=>`<figure><img src="${IMG(p.src)}" alt=""><figcaption>${esc(x.cl)} · ${ftime(p.at)}</figcaption></figure>`).join("")||`<p class="mute">${T("No photos yet.","Todavía no hay fotos.")}</p>`}</div></div>`}
 const un=subUnread(subId);
 return`<div class="sscroll" id="ss">${main}</div><nav class="tabbar">${[["jobs",ICO.jobs,T("Jobs","Trabajos")],["msgs",ICO.chat,T("Oscar","Oscar")],["photos",ICO.img,T("Photos","Fotos")]].map(([k,ic,l])=>`<button data-sv="${k}" aria-current="${sview===k}">${ic}${l}${k==="msgs"&&un?`<span class="cnt">${un}</span>`:""}</button>`).join("")}</nav>`}

/* ================= render ================= */
function render(){
 document.documentElement.lang=L;
 $("#rO").textContent=T("Oscar (owner)","Oscar (dueño)");$("#rS").textContent=T("Subcontractor","Subcontratista");$(".note").textContent=T("Sample jobs and crew, for the demo","Trabajos y equipo de ejemplo, para el demo");
 document.querySelectorAll("[data-l]").forEach(b=>b.setAttribute("aria-pressed",b.dataset.l===L));
 $("#rO").setAttribute("aria-pressed",role==="owner");$("#rS").setAttribute("aria-pressed",role==="sub");
 $("#owner").classList.toggle("hide",role!=="owner");$("#nav").classList.toggle("hide",role!=="owner");$("#sub").classList.toggle("hide",role!=="sub");
 if(role==="owner"){
  syncApprovals();const v={dash,projects,leads,crew,inbox,feed,project,pay,report}[view]();$("#nav").innerHTML=nav();$("#owner").innerHTML=v;
  if(view==="dash")drawChart();
  const m=$("#msgs");if(m)m.scrollTop=m.scrollHeight;
 }else{
  $("#subPick").innerHTML=SUBS.map(s=>`<option value="${s.id}" ${s.id===subId?"selected":""}>${esc(s.n)} · ${esc(s.tr[li()])}</option>`).join("");
  $("#pickL").textContent=T("Viewing the app as","Viendo la app como");
  $("#screen").innerHTML=subScreen();
  const ss=$("#ss");if(sview==="msgs"&&ss)ss.scrollTop=ss.scrollHeight;
 }}
function go(v){view=v;if(v!=="project")ptab="sum";render();scrollTo({top:0})}
function openP(id){pid=+id;view="project";ptab="sum";render();scrollTo({top:0})}

/* ================= events ================= */
document.addEventListener("click",e=>{
 const t=e.target.closest("button,[data-lb],label");if(!t)return;const d=t.dataset;
 if(d.lb){$("#lbImg").src=d.lb;$("#lb").classList.add("open");return}
 if(d.l){L=d.l;try{localStorage.setItem("eleph-lang",L)}catch(_){}render();return}
 if(t.id==="rO"){role="owner";render();return}if(t.id==="rS"){role="sub";render();return}
 if(d.v){go(d.v);return}
 if(d.open){openP(d.open);return}
 if(d.new!==undefined){openNew();return}
 if(d.pf){pf=d.pf;render();return}if(d.sf){sf=d.sf;render();return}if(d.pm){pmode=d.pm;render();return}if(d.ff){ffeed=d.ff;render();return}
 if(d.pt){ptab=d.pt;render();return}
 if(d.th){thread=d.th;render();return}
 if(d.msg){thread=d.msg;go("inbox");setTimeout(()=>$('.comp input[name=t]')?.focus(),50);return}
 if(d.bcast!==undefined){const txt=prompt2();return}
 if(d.res){const j=J(pid);j.iss[+d.res].r=true;ev(null,j.id,"Oscar resolved a problem","Oscar resolvió un problema");render();return}
 if(d.conv){openNew(LEADS.find(l=>l.id===d.conv));return}
 if(d.contact){const l=LEADS.find(x=>x.id===d.contact);l.st="contacted";toast(T(`Demo: in the live app this opens a text to ${l.name} at ${l.phone}.`,`Demo: en la app real esto abre un texto a ${l.name} al ${l.phone}.`));render();return}
 if(d.arch){LEADS.find(x=>x.id===d.arch).st="archived";render();return}
 if(d.addsub!==undefined){openSub();return}
 if(d.cupd!==undefined){toast(T("Demo: the client gets a text with the progress link (photos and steps, no prices).","Demo: el cliente recibe un texto con el link de avance (fotos y pasos, sin precios)."));return}
 if(d.clink!==undefined){toast(T("Demo: client link copied.","Demo: link del cliente copiado."));return}
 if(d.copy){navigator.clipboard?.writeText(d.copy).then(()=>toast(T("Link copied","Link copiado")),()=>toast(d.copy));return}
 if(d.pdf!==undefined){quotePdf(J(pid)).catch(()=>toast(T("Could not load the PDF tool. Check the connection.","No se pudo cargar el PDF. Revisa la conexión.")));return}
 if(d.qsend!==undefined){const j=J(pid),qq=quoteOf(j);qq.st="sent";qq.at=dd(0);ev(null,j.id,`Quote ${qq.n} sent to ${j.cl}`,`Cotización ${qq.n} enviada a ${j.cl}`);toast(T(`Demo: ${j.cl} gets a text with the link to review and approve. Try it with "Open it" in the Client tab.`,`Demo: ${j.cl} recibe un texto con el link para revisarla y aprobarla. Pruébalo con "Abrirla" en la pestaña Cliente.`));render();return}
 if(d.qadd!==undefined){quoteOf(J(pid)).lines.push(QL("New item","Concepto nuevo",1,0));render();return}
 if(d.qdel){const j=J(pid),qq=quoteOf(j);qq.lines.splice(+d.qdel,1);j.val=qTotal(qq);render();return}
 if(d.paid){const how=T("Zelle","Zelle");PAID[+d.paid]={at:dd(0),how};const j=J(+d.paid);ev(null,j.id,`Paid ${S(j.sub).n} ${money(j.pay)}`,`Pagado a ${S(j.sub).n} ${money(j.pay)}`);toast(T(`Marked paid. ${S(j.sub).n} gets a notice.`,`Marcado como pagado. ${S(j.sub).n} recibe un aviso.`));render();return}
 if(d.csv!==undefined){const rows=[["Sub","Client","City","Job","Status","Payout","Paid on"]];JOBS.filter(j=>j.sub&&j.pay>0).forEach(j=>rows.push([S(j.sub).n,j.cl,j.city,j.w[0],j.st,j.pay,PAID[j.id]?.at||""]));const csv=rows.map(r=>r.map(c=>`"${String(c).replace(/"/g,'""')}"`).join(",")).join("\n");const a=document.createElement("a");a.href=URL.createObjectURL(new Blob([csv],{type:"text/csv"}));a.download="eleph-sub-payments.csv";document.body.append(a);a.click();a.remove();return}
 if(d.rcopy!==undefined){navigator.clipboard?.writeText(reportText()).then(()=>toast(T("Copied. Paste it in WhatsApp.","Copiado. Pégalo en WhatsApp.")),()=>toast(T("Select the preview text to copy it.","Selecciona el texto de la vista para copiarlo.")));return}
 if(d.print!==undefined){print();return}
 /* sub */
 if(d.sv){sview=d.sv;if(d.sv!=="jobs")sjob=sjob;render();return}
 if(d.sj){sjob=+d.sj;sview="jobs";render();$("#ss").scrollTop=0;return}
 if(d.sback!==undefined){sjob=null;render();return}
 if(d.sgo){sjob=+d.sgo;sview="msgs";render();return}
 if(d.ci!==undefined){const j=J(sjob);if(!j.inAt){const n=new Date();j.inAt=n.toLocaleTimeString("en-US",{hour:"numeric",minute:"2-digit"}).replace(/ [AP]M/,"");if(!j.day)j.day=1;ev(subId,j.id,"checked in","llegó a la obra");toast(T("Oscar can see you are on site.","Oscar ya ve que llegaste."));render()}return}
 if(d.ss){const j=J(sjob),x=j.steps[+d.ss];x.d=!x.d;if(x.d)ev(subId,j.id,"finished "+x.en,"terminó "+x.es);render();return}
 if(d.mat){const j=J(sjob);MSGS.push({sub:subId,job:j.id,from:subId,text:[`I need ${d.mat} at ${j.cl}.`,`Necesito ${d.mat} en ${j.cl}.`],at:new Date(),read:false});ev(subId,j.id,"needs "+d.mat,"necesita "+d.mat);toast(T("Sent to Oscar","Enviado a Oscar"));return}
 if(d.prob!==undefined){const v=$("#pb").value.trim();if(!v)return;const j=J(sjob);j.iss.push({en:v,es:v,by:subId,r:false,at:new Date()});MSGS.push({sub:subId,job:j.id,from:subId,text:[T("Problem: ","Problema: ")+v,T("Problem: ","Problema: ")+v],at:new Date(),read:false});ev(subId,j.id,"reported a problem","reportó un problema");toast(T("Sent to Oscar","Enviado a Oscar"));render();return}
});
document.addEventListener("change",e=>{const t=e.target,d=t.dataset;
 if(t.id==="subPick"){subId=t.value;sjob=null;sview="jobs";render();return}
 if(d.step!==undefined){const j=J(pid);j.steps[+d.step].d=t.checked;render();return}
 if(d.assign!==undefined){const j=J(pid),was=j.sub;j.sub=t.value||null;if(j.sub){if(j.st==="new")j.st="active";MSGS.push({sub:j.sub,job:j.id,from:"oscar",text:[`New job for you: ${jn(j)}, ${j.w[0]}. Starts ${fdate(j.start)}. Details are in the app.`,`Nuevo trabajo para ti: ${jn(j)}, ${j.w[1]}. Empieza el ${fdate(j.start)}. Los detalles están en la app.`],at:new Date(),read:true,sread:false});ev(null,j.id,`Assigned to ${S(j.sub).n}`,`Asignado a ${S(j.sub).n}`);toast(T(`${S(j.sub).n} was notified.`,`Se le avisó a ${S(j.sub).n}.`))}render();return}
 if(d.status!==undefined){J(pid).st=t.value;render();return}
 if(d.mf){J(pid)[d.mf]=Math.max(0,+t.value||0);render();return}
 if(d.ql!==undefined){const j=J(pid),qq=quoteOf(j),l=qq.lines[+d.ql];if(d.qf==="d")l.d=[t.value,t.value];else l[d.qf]=Math.max(0,+t.value||0);j.val=qTotal(qq);render();return}
 if(d.upl!==undefined){const j=J(pid);[...t.files].forEach(f=>j.ph.push({src:URL.createObjectURL(f),by:"oscar",at:new Date(),cap:["",""]}));render();return}
 if(d.sup!==undefined){const f=t.files[0];if(!f)return;const j=J(sjob),u=URL.createObjectURL(f);j.ph.push({src:u,by:subId,at:new Date(),cap:["",""]});MSGS.push({sub:subId,job:j.id,from:subId,img:u,at:new Date(),read:false});ev(subId,j.id,"sent a photo","mandó una foto",u);toast(T("Photo sent. Oscar can see it now.","Foto enviada. Oscar ya la puede ver."));render();return}
 if(t.name==="img"&&t.files[0]){const f=t.form;f.dataset.img=URL.createObjectURL(t.files[0]);f.querySelector("input[name=t]").placeholder=T("Photo ready, add a note or send","Foto lista, agrega nota o envía");return}
});
document.addEventListener("input",e=>{if(e.target.id==="q"){q=e.target.value;render();const n=$("#q");n.focus();n.setSelectionRange(q.length,q.length)}});
document.addEventListener("submit",e=>{const f=e.target;e.preventDefault();
 if(f.dataset.send!==undefined){const txt=f.t.value.trim(),img=f.dataset.img;if(!txt&&!img)return;const job=+(f.dataset.job||f.job?.value)||null;MSGS.push({sub:f.dataset.send,job,from:"oscar",text:txt?[txt,txt]:null,img,at:new Date(),read:true,sread:false});if(img&&job)J(job).ph.push({src:img,by:"oscar",at:new Date(),cap:["",""]});render();return}
 if(f.dataset.ssend!==undefined){const txt=f.t.value.trim(),img=f.dataset.img;if(!txt&&!img)return;const job=+f.job.value||null;MSGS.push({sub:subId,job,from:subId,text:txt?[txt,txt]:null,img,at:new Date(),read:false});if(img&&job){J(job).ph.push({src:img,by:subId,at:new Date(),cap:["",""]});ev(subId,job,"sent a photo","mandó una foto",img)}render();return}
 if(f.dataset.addstep!==undefined){const v=f.t.value.trim();if(!v)return;J(pid).steps.push(st(v,v,0,null));render();return}
 if(f.id==="fNew"){const fd=Object.fromEntries(new FormData(f));if(!fd.cl||!fd.city)return;const ty=fd.type;
  const j={id:Date.now(),cl:fd.cl,phone:fd.phone||"",city:fd.city,addr:fd.addr||"",w:[...SVC[ty]].map(x=>x),sub:fd.sub||null,st:fd.sub?"active":"new",start:fd.start||dd(3),due:"",days:+fd.days||3,day:0,val:+fd.val||0,pay:+fd.pay||0,mat:0,steps:[st("Measure and prep","Medir y preparar",0,fd.start),st("Build and install","Construir e instalar"),st("Finish and paint","Acabado y pintura"),st("Client walkthrough","Revisión con el cliente")],ph:[P(SVCIMG[ty],"oscar",0,"Design reference","Referencia del diseño")],iss:[],notes:[fd.notes||"",fd.notes||""]};
  const s=new Date(j.start+"T12:00:00");s.setDate(s.getDate()+j.days-1);j.due=s.toISOString().slice(0,10);
  j.steps[j.steps.length-1].due=j.due;JOBS.unshift(j);
  if(f.dataset.lead){const l=LEADS.find(x=>x.id===f.dataset.lead);l.st="converted";l.job=j.id}
  ev(null,j.id,"New project created"+(j.sub?" and assigned to "+S(j.sub).n:""),"Proyecto nuevo creado"+(j.sub?" y asignado a "+S(j.sub).n:""));
  if(j.sub)MSGS.push({sub:j.sub,job:j.id,from:"oscar",text:[`New job for you: ${jn(j)}. Starts ${fdate(j.start)}.`,`Nuevo trabajo para ti: ${jn(j)}. Empieza el ${fdate(j.start)}.`],at:new Date(),read:true,sread:false});
  $("#modal").classList.remove("open");toast(j.sub?T(`Project created. ${S(j.sub).n} was notified.`,`Proyecto creado. Se le avisó a ${S(j.sub).n}.`):T("Project created.","Proyecto creado."));openP(j.id);return}
 if(f.id==="fSub"){const fd=Object.fromEntries(new FormData(f));if(!fd.n)return;const cs=["#6b5b95","#b5651d","#2e7d6b","#7a7a2e"];SUBS.push({id:"s"+Date.now(),n:fd.n,c:cs[SUBS.length%4],ph:fd.ph||"",tr:[fd.tr||"",fd.tr||""],since:"2026"});$("#modal").classList.remove("open");toast(T("Subcontractor added. In the live app they get a login by text.","Subcontratista agregado. En la app real le llega su acceso por texto."));render();return}
 if(f.id==="fB"){const v=f.t.value.trim();if(!v)return;SUBS.forEach(s=>MSGS.push({sub:s.id,job:null,from:"oscar",text:[v,v],at:new Date(),read:true,sread:false}));$("#modal").classList.remove("open");toast(T("Sent to the whole crew.","Enviado a todo el equipo."));render();return}
});
function modal(html){const m=$("#modal");m.innerHTML=html;m.classList.add("open");m.querySelector("input,textarea")?.focus();m.querySelector("[data-x]").onclick=()=>m.classList.remove("open")}
function openNew(l){const ty=l?(l.types||["wall"])[0]:"wall";
 modal(`<form id="fNew" ${l?`data-lead="${l.id}"`:""}><h2 class="full">${l?T("Create project from request","Crear proyecto de la solicitud"):T("New project","Nuevo proyecto")}</h2>
 <label>${T("Client","Cliente")}<input name="cl" required value="${esc(l?l.name:"")}"></label><label>${T("Phone","Teléfono")}<input name="phone" value="${esc(l?.phone||"")}"></label>
 <label>${T("City","Ciudad")}<input name="city" required value="${esc(l?.city||"")}"></label><label>${T("Address","Dirección")}<input name="addr"></label>
 <label>${T("Type of work","Tipo de trabajo")}<select name="type">${Object.entries(SVC).map(([k,v])=>`<option value="${k}" ${k===ty?"selected":""}>${v[li()]}</option>`).join("")}</select></label>
 <label>${T("Assign to","Asignar a")}<select name="sub"><option value="">${T("Decide later","Decidir después")}</option>${SUBS.map(s=>`<option value="${s.id}">${esc(s.n)} · ${esc(s.tr[li()])}</option>`).join("")}</select></label>
 <label>${T("Start date","Fecha de inicio")}<input type="date" name="start" value="${dd(3)}"></label><label>${T("Work days","Días de trabajo")}<input type="number" name="days" min="1" max="30" value="3"></label>
 <label>${T("Contract $","Contrato $")}<input type="number" name="val" min="0" placeholder="4500"></label><label>${T("Sub payout $","Pago al sub $")}<input type="number" name="pay" min="0" placeholder="1500"></label>
 <label class="full">${T("Notes for the crew","Notas para el equipo")}<textarea name="notes">${esc(l?.desc||"")}</textarea></label>
 <div class="full tools" style="justify-content:flex-end"><button type="button" class="btn g" data-x>${T("Cancel","Cancelar")}</button><button class="btn">${T("Create and notify","Crear y avisar")}</button></div></form>`)}
function openSub(){modal(`<form id="fSub"><h2 class="full">${T("Add subcontractor","Agregar subcontratista")}</h2><label class="full">${T("Name","Nombre")}<input name="n" required></label><label>${T("Trade","Oficio")}<input name="tr" placeholder="${T("Tile, paint...","Azulejo, pintura...")}"></label><label>${T("Phone","Teléfono")}<input name="ph" type="tel"></label><div class="full tools" style="justify-content:flex-end"><button type="button" class="btn g" data-x>${T("Cancel","Cancelar")}</button><button class="btn">${T("Add","Agregar")}</button></div></form>`)}
function prompt2(){modal(`<form id="fB"><h2 class="full">${T("Message the whole crew","Mensaje a todo el equipo")}</h2><label class="full">${T("Message","Mensaje")}<textarea name="t" placeholder="${T("Example: No work Thursday, team meeting at 8 am.","Ejemplo: El jueves no hay trabajo, junta a las 8 am.")}"></textarea></label><div class="full tools" style="justify-content:flex-end"><button type="button" class="btn g" data-x>${T("Cancel","Cancelar")}</button><button class="btn">${T("Send to everyone","Enviar a todos")}</button></div></form>`)}
$("#lb").addEventListener("click",()=>$("#lb").classList.remove("open"));
addEventListener("keydown",e=>{if(e.key==="Escape"){$("#modal").classList.remove("open");$("#lb").classList.remove("open")}});
$("#modal").addEventListener("click",e=>{if(e.target.id==="modal")e.target.classList.remove("open")});
if(location.hash==="#sub")role="sub";
render();
}
