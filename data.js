/* Shared sample data for the Eleph Crew demo: used by app.html and cliente.html */
const TODAY=new Date("2026-12-01T12:00:00");
const dd=n=>{const d=new Date(TODAY);d.setDate(d.getDate()+n);return d.toISOString().slice(0,10)};
const ago=m=>new Date(Date.now()-m*60000);
/* ================= data (sample) ================= */
const SUBS=[
 {id:"luis",n:"Luis M.",c:"#9a643a",ph:"801-555-0141",tr:["Built-ins and carpentry","Empotrados y carpintería"],since:"2023"},
 {id:"andres",n:"Andrés R.",c:"#3f6e8c",ph:"801-555-0178",tr:["Wallpaper","Papel tapiz"],since:"2024"},
 {id:"kevin",n:"Kevin T.",c:"#5f7d4a",ph:"385-555-0112",tr:["Paint, limewash and finish","Pintura, limewash y acabado"],since:"2022"},
 {id:"marco",n:"Marco S.",c:"#8a4b6e",ph:"801-555-0190",tr:["Electrical and fireplaces","Electricidad y chimeneas"],since:"2024"}];
const S=id=>SUBS.find(s=>s.id===id);
const st=(en,es,d=0,due=null)=>({en,es,d:!!d,due});
const P=(src,by,m,en,es)=>({src,by,at:ago(m),cap:[en||"",es||en||""]});
let JOBS=[
{id:1,cl:"Ramirez",phone:"801-555-0102",city:"Lehi",addr:"1452 W Grove Ln",w:["Media wall + linear fireplace","Pared de TV + chimenea lineal"],sub:"luis",st:"active",start:dd(-2),due:dd(2),days:5,day:3,val:9800,pay:3400,mat:1450,steps:[st("Frame the wall","Armar la estructura",1,dd(-2)),st("Run power for TV and fireplace","Corriente para TV y chimenea",1,dd(-2)),st("Hang panels","Poner paneles",1,dd(-1)),st("Build floating shelves","Hacer repisas flotantes",0,dd(0)),st("Install fireplace insert","Instalar chimenea",0,dd(1)),st("Caulk and paint","Sellar y pintar",0,dd(2)),st("Client walkthrough","Revisión con el cliente",0,dd(2))],ph:[P("install-dark-wall","luis",1500,"Framing done","Estructura lista"),P("tv-wall-shelves","luis",95,"Panels up, shelves next","Paneles listos, siguen repisas")],iss:[],notes:["Client wants warm white LED (3000K).","El cliente quiere LED blanco cálido (3000K)."],inAt:"7:52"},
{id:2,cl:"Nguyen",phone:"801-555-0120",city:"Draper",addr:"12 E Sky Ridge Dr",w:["Arched built-ins","Empotrados con arcos"],sub:"luis",st:"active",start:dd(-1),due:dd(5),days:6,day:2,val:14500,pay:5200,mat:2800,steps:[st("Cut and assemble cabinets","Cortar y armar gabinetes",1,dd(-1)),st("Build arches","Hacer los arcos",0,dd(1)),st("Install shelves","Instalar repisas",0,dd(2)),st("Paint","Pintar",0,dd(4)),st("Hardware and doors","Herrajes y puertas",0,dd(5))],ph:[P("arched-built-ins","luis",1440,"Design reference","Referencia del diseño")],iss:[],notes:["Paint color: Tricorn Black, satin.","Color: Tricorn Black, satinado."]},
{id:3,cl:"Peterson",phone:"385-555-0133",city:"South Jordan",addr:"10384 S Copper Ct",w:["Powder room wallpaper + wainscoting","Papel tapiz y wainscoting en medio baño"],sub:"andres",st:"active",start:dd(0),due:dd(1),days:2,day:1,val:3650,pay:1300,mat:780,steps:[st("Install wainscoting","Instalar wainscoting",1,dd(0)),st("Paint ceiling black","Pintar el techo negro",0,dd(0)),st("Hang wallpaper","Poner papel tapiz",0,dd(1)),st("Sconces and mirror","Lámparas y espejo",0,dd(1))],ph:[P("floral-powder","andres",40,"Wallpaper sample on the wall","Muestra del papel en la pared")],iss:[]},
{id:4,cl:"Morales",phone:"801-555-0161",city:"Eagle Mountain",addr:"3871 E Pony Express Pkwy",w:["Basement kitchenette wallpaper","Papel tapiz en cocineta del sótano"],sub:"andres",st:"active",start:dd(-1),due:dd(1),days:3,day:2,val:2900,pay:1050,mat:620,steps:[st("Remove outlet covers","Quitar tapas de contactos",1,dd(-1)),st("Prime walls","Primer en paredes",1,dd(-1)),st("Hang wallpaper","Poner papel tapiz",0,dd(0)),st("Reinstall covers","Volver a poner tapas",0,dd(1))],ph:[P("basement-wallpaper","andres",200,"","")],iss:[{en:"Wall behind the sink is not flat. Needs a skim coat before paper.",es:"La pared detrás del fregadero no está pareja. Necesita resanar antes del papel.",by:"andres",r:false,at:ago(190)}]},
{id:5,cl:"Jensen",phone:"801-555-0187",city:"Herriman",addr:"5120 W Rosecrest Rd",w:["Slat accent wall","Pared de listones"],sub:"kevin",st:"active",start:dd(-1),due:dd(0),days:2,day:2,val:3200,pay:1100,mat:540,steps:[st("Paint back wall black","Pintar fondo negro",1,dd(-1)),st("Install slats","Instalar listones",1,dd(0)),st("Touch up and caulk","Retocar y sellar",0,dd(0)),st("Client walkthrough","Revisión con el cliente",0,dd(0))],ph:[P("slat-wall","kevin",2900,"","")],iss:[]},
{id:6,cl:"Clark",phone:"385-555-0109",city:"Saratoga Springs",addr:"84 S Lake View Ter",w:["Limewash living room","Limewash en la sala"],sub:"kevin",st:"active",start:dd(0),due:dd(3),days:4,day:1,val:4800,pay:1700,mat:690,steps:[st("Install panel molding","Instalar moldura",1,dd(0)),st("Prime with mineral primer","Primer mineral",0,dd(1)),st("Limewash coat 1","Limewash capa 1",0,dd(2)),st("Limewash coat 2","Limewash capa 2",0,dd(3))],ph:[P("reel/lw_4","kevin",55,"Molding up","Moldura puesta")],iss:[]},
{id:7,cl:"Hansen",phone:"801-555-0115",city:"Orem",addr:"930 N 400 E",w:["Shiplap fireplace","Chimenea con shiplap"],sub:"marco",st:"active",start:dd(-3),due:dd(1),days:5,day:4,val:6900,pay:2400,mat:1900,steps:[st("Frame bump-out","Armar el frente",1,dd(-3)),st("Electrical for insert","Electricidad para la chimenea",1,dd(-2)),st("Shiplap boards","Tablas de shiplap",0,dd(-1)),st("Mantel","Repisa de madera",0,dd(0)),st("TV mount","Montar TV",0,dd(1)),st("Paint","Pintar",0,dd(1))],ph:[P("shiplap-fireplace","marco",1500,"Insert wired","Chimenea conectada")],iss:[]},
{id:8,cl:"Torres",phone:"801-555-0153",city:"Riverton",addr:"2245 W 13400 S",w:["Modern fireplace wall","Pared moderna con chimenea"],sub:"marco",st:"active",start:dd(2),due:dd(6),days:4,day:0,val:8400,pay:2900,mat:2100,steps:[st("Frame wall","Armar la estructura",0,dd(2)),st("Electrical","Electricidad",0,dd(3)),st("Drywall and finish","Tablaroca y acabado",0,dd(4)),st("Fireplace insert","Chimenea",0,dd(5)),st("Paint","Pintar",0,dd(6))],ph:[P("fireplace-modern","marco",4300,"Design approved","Diseño aprobado")],iss:[]},
{id:9,cl:"Walker",phone:"385-555-0177",city:"Provo",addr:"1610 N Canyon Rd",w:["Sculpted accent wall","Pared de acento esculpida"],sub:null,st:"new",start:dd(4),due:dd(9),days:5,day:0,val:11200,pay:0,mat:1800,steps:[st("Measure and layout","Medir y trazar",0,dd(4)),st("Cut and install pattern","Cortar e instalar el diseño",0,dd(6)),st("Caulk and paint","Sellar y pintar",0,dd(8)),st("Client walkthrough","Revisión con el cliente",0,dd(9))],ph:[P("hero/after","oscar",2000,"Design to build","Diseño a construir")],iss:[]},
{id:10,cl:"Bennett",phone:"801-555-0128",city:"American Fork",addr:"77 E Main St",w:["Geometric wallpaper","Papel tapiz geométrico"],sub:"andres",st:"punch",start:dd(-4),due:dd(-2),days:2,day:2,val:2100,pay:750,mat:380,steps:[st("Prime","Primer",1),st("Hang wallpaper","Poner papel tapiz",1),st("Fix corner seam (punch list)","Arreglar unión en la esquina (detalle)",0,dd(0))],ph:[P("geo-wallpaper","andres",2880,"","")],iss:[]},
{id:11,cl:"Ortiz",phone:"801-555-0199",city:"Lehi",addr:"512 N 2300 W",w:["Home office accent wall","Pared de acento en oficina"],sub:"kevin",st:"done",start:dd(-12),due:dd(-9),days:3,day:3,val:2700,pay:950,mat:410,steps:[st("Patch and sand","Resanar y lijar",1),st("Paint","Pintar",1),st("Install slats","Instalar listones",1),st("Clean up","Limpiar",1)],ph:[P("home-office","kevin",13000,"Finished","Terminado")],iss:[]},
{id:12,cl:"Young",phone:"385-555-0144",city:"Highland",addr:"10511 N Alpine Hwy",w:["Black built-in wall","Pared empotrada negra"],sub:"luis",st:"done",start:dd(-20),due:dd(-14),days:6,day:6,val:13800,pay:4900,mat:3100,steps:[st("Build cabinets","Hacer gabinetes",1),st("Install","Instalar",1),st("Paint","Pintar",1),st("Walkthrough","Revisión",1)],ph:[P("built-in-wall","luis",24000,"Finished","Terminado")],iss:[]}];
const SVC={wall:["Accent wall","Pared de acento"],built:["Built-ins","Empotrados"],fire:["Fireplace","Chimenea"],paper:["Wallpaper","Papel tapiz"],lime:["Limewash","Limewash"]};
const SVCIMG={wall:"slat-wall",built:"built-in-wall",fire:"fireplace-modern",paper:"geo-wallpaper",lime:"reel/lw_12-8"};
const OSCAR={name:"Oscar",biz:"Eleph Designs",phone:"801-735-4184",ig:"@elephdesigns.ut"};
/* quotes: lines are description [en,es], qty, unit price */
const QL=(en,es,q,p)=>({d:[en,es],q,p});
const QUOTES={
 1:{n:"Q-1041",st:"approved",by:"Ana Ramirez",at:dd(-6),lines:[QL("Wall framing and electrical for TV and fireplace","Estructura y electricidad para TV y chimenea",1,2350),QL("MDF panels, floating shelves and LED strips","Paneles MDF, repisas flotantes y tiras LED",1,1450),QL("60 in. linear electric fireplace insert","Chimenea eléctrica lineal de 60 pulgadas",1,1600),QL("Installation, caulk and paint","Instalación, sellador y pintura",1,4400)]},
 9:{n:"Q-1052",st:"sent",at:dd(-1),lines:[QL("Design and layout of sculpted pattern","Diseño y trazo del patrón esculpido",1,900),QL("Pattern material (MDF strips), cut to size","Material del patrón (tiras MDF) cortado a medida",1,1800),QL("Installation on two story wall, lift rental included","Instalación en pared de dos pisos, renta de elevador incluida",1,6200),QL("Caulk, prime and paint, 2 coats","Sellador, primer y pintura, 2 capas",1,2300)]}};
function quoteOf(j){if(!QUOTES[j.id])QUOTES[j.id]={n:"Q-"+(1060+j.id%40),st:"draft",lines:[QL("Materials","Materiales",1,j.mat||0),QL("Labor and installation","Mano de obra e instalación",1,Math.max(0,(j.val||0)-(j.mat||0)))]};return QUOTES[j.id]}
const qTotal=q=>q.lines.reduce((a,l)=>a+(+l.q||0)*(+l.p||0),0);
/* client approvals made on cliente.html are kept in this browser (demo) */
function approvals(){try{return JSON.parse(localStorage.getItem("eleph-approvals")||"{}")}catch(e){return{}}}
function syncApprovals(){const a=approvals();for(const id in a){const q=QUOTES[id];if(q&&q.st!=="approved"){q.st="approved";q.by=a[id].name;q.at=a[id].at.slice(0,10)}}}
/* sub payouts: done and paid by job id */
const PAID={11:{at:dd(-8),how:"Zelle"},12:{at:dd(-13),how:"Check"}};

/* ---------- money: expenses, client payments, 1099 (sample) ---------- */
const UT_TAX=.0725; /* sample combined rate shown on material receipts */
const XC={materials:["Materials","Materiales"],rental:["Equipment rental","Renta de equipo"],dump:["Dump and haul off","Basura y retiro"],fuel:["Gas and mileage","Gasolina y millas"],tools:["Tools","Herramienta"],other:["Other","Otros"]};
const X=(id,job,day,cat,vendor,amt,rc)=>({id,job,date:dd(day),cat,vendor,amt,tax:cat==="materials"?Math.round(amt*UT_TAX/(1+UT_TAX)*100)/100:0,rc:rc===undefined?true:rc});
let EXPENSES=[
 X(1,1,-3,"materials","Home Depot, Lehi",612.40),X(2,1,-2,"materials","Lowe's, American Fork",498.15),X(3,1,-2,"materials","Fireplace insert, Amazon",339.45,false),
 X(4,2,-1,"materials","Home Depot, Draper",1490.20),X(5,2,-1,"materials","Sherwin-Williams, Draper",310.80),
 X(6,3,0,"materials","Wallpaper order",520.00),X(7,3,0,"materials","Home Depot, South Jordan",260.35),
 X(8,4,-1,"materials","Home Depot, Saratoga Springs",188.60,false),X(9,5,-1,"materials","Lowe's, Riverton",540.10),
 X(10,6,0,"materials","Sherwin-Williams, Lehi",402.75),X(11,7,-3,"materials","Home Depot, Orem",1180.40),X(12,7,-2,"dump","Dumpster, 10 yd",385.00),
 X(13,11,-12,"materials","Home Depot, Lehi",410.00),X(14,12,-19,"materials","Rockler and Home Depot",3150.00),X(15,12,-17,"rental","Sunbelt Rentals, scaffold",240.00),
 X(16,null,-5,"fuel","Gas, trucks",212.30,false),X(17,null,-9,"tools","Brad nailer and blades",389.00)];
let CPAY=[ /* client payments received */
 {job:1,date:dd(-6),amt:4900,how:"Check"},{job:2,date:dd(-3),amt:7250,how:"Zelle"},{job:3,date:dd(-1),amt:1825,how:"Card"},{job:4,date:dd(-2),amt:1450,how:"Zelle"},
 {job:5,date:dd(-2),amt:1600,how:"Check"},{job:6,date:dd(-1),amt:2400,how:"Zelle"},{job:7,date:dd(-4),amt:3450,how:"Check"},{job:10,date:dd(-5),amt:2100,how:"Card"},
 {job:11,date:dd(-12),amt:2700,how:"Zelle"},{job:12,date:dd(-20),amt:6900,how:"Check"},{job:12,date:dd(-14),amt:6900,how:"Check"}];
/* sub payments earlier in 2026 (before the jobs in this demo) and W-9 on file */
const YTD_SUB={luis:31500,andres:14200,kevin:18900,marco:1150};
const W9={luis:true,andres:true,kevin:false,marco:false};
/* months before December for the chart: collected and all costs */
const PAST=[["Jul",18400,11900],["Aug",22100,14650],["Sep",19800,12300],["Oct",26500,16880],["Nov",31200,19240]];
