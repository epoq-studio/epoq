"use strict";
/* Inhoud van de rekenreis: alle vragen, uitleg en gesproken zinnen. Eigen opgaven, geen schoolblad.
   Alle gesproken tekst staat vast, zodat hij vooraf ingesproken kan worden (zie alleZinnen onderaan). */

const FAM = {
  len: { units:["km","hm","dam","m","dm","cm","mm"], names:["kilometer","hectometer","decameter","meter","decimeter","centimeter","millimeter"] }
};
const NAAM = {}; for (const f of Object.values(FAM)) f.units.forEach((u,i)=>NAAM[u]=f.names[i]);

/* vaardigheden: naam voor het overzicht, en de hulpzin na een eerste fout */
const VAARD = {
  "len-klein":{ n:"Lengte: naar een kleinere maat" },
  "len-groot":{ n:"Lengte: naar een grotere maat" },
  "len-verg":{ n:"Lengtes vergelijken", h:"Maak er eerst dezelfde maat van. Reken alles om naar meters." },
  "lenk-klein":{ n:"Lengte met komma: naar een kleinere maat" },
  "lenk-groot":{ n:"Lengte met komma: naar een grotere maat" },
  "len-som":{ n:"Lengtes optellen", h:"Maak er eerst dezelfde maat van. Daarna tel je ze op." },
  "gg-schrijf":{ n:"Grote getallen in cijfers schrijven", h:"Zoek eerst het woord duizend. Wat ervoor staat, komt voor de punt. Daarachter komen altijd drie cijfers." },
  "gg-waarde":{ n:"Hoeveel is een cijfer waard", h:"Kijk op welke plek het cijfer staat. Vervang alle cijfers erachter door een nul." },
  "gg-woord":{ n:"Duizend, miljoen of miljard", h:"Duizend heeft drie nullen, een miljoen zes, en een miljard negen." },
  "gg-plaats":{ n:"Grote getallen op de getallenlijn", h:"Kijk eerst hoeveel elk streepje waard is. Tel dan verder vanaf het begin." },
  "gg-dicht":{ n:"Welk groot getal ligt het dichtstbij", h:"Reken van elk getal uit hoe ver het eraf ligt. Het kan er ook net onder zitten." },
  "gg-orde":{ n:"Grote getallen op volgorde", h:"Tel eerst de cijfers. Meer cijfers is een groter getal. Is dat gelijk? Kijk dan vooraan." },
  "kg-groter":{ n:"Kommagetallen: welk is groter", h:"Maak de getallen even lang. Zet er een nul achter." },
  "kg-orde":{ n:"Kommagetallen op volgorde", h:"Maak alle getallen even lang met nullen achteraan. Dan zie je het beter." },
  "kg-lijn":{ n:"Kommagetallen op de getallenlijn", h:"Kijk eerst hoeveel elk streepje waard is. Hier is dat steeds een tiende." },
  "kg-dicht":{ n:"Welk kommagetal ligt het dichtstbij", h:"Maak de getallen even lang en kijk hoeveel ze schelen." }
};

const conv = (k,v,van,naar,x) => ({ type:"conv", fam:"len", k, v, van, naar, ...x });
const num  = (k,t,a,x) => ({ type:"num", k, t, a, ...x });
const pick = (k,t,o,a,x) => ({ type:"pick", k, t, o, a, ...x });
const orde = (k,t,o,v,x) => ({ type:"orde", k, t, o, v, ...x });
const lijn = (k,t,min,max,stap,a,x) => ({ type:"lijn", k, t, min, max, stap, a, ...x });

const schrijf = (w,a,x) => num("gg-schrijf","Schrijf in cijfers: "+w+".",a,{pos:true,...x});
const waarde = (c,g,a,x) => num("gg-waarde",`Hoeveel is de ${c} waard in ${g}?`,a,{cijfer:c,getal:g,...x});
const groter = (a,b,x) => pick("kg-groter","Welk getal is groter?",[a,b],null,{groter:true,...x});
const dicht = (k,doel,o,x) => pick(k,`Welk getal ligt het dichtst bij ${doel}?`,o,null,{doel,...x});
const LANG = "Zet van kort naar lang.", KLEIN = "Zet van klein naar groot.", LANGST = "Welke lengte is het langst?";
const M = (o,v)=>({o,v});

const BLOKKEN = {
  d1a:{ dag:1, titel:"De matentrap", sub:"Lengte: sprongen met hele getallen", klad:true,
    start:[ conv("len-klein",4,"km","m"), conv("len-klein",6,"m","cm"), conv("len-groot",700,"cm","m") ],
    uitleg:[
      { s:"Dit is de matentrap. Bovenaan staat de kilometer, dat is de grootste. Helemaal beneden staat de millimeter, de kleinste.", scene:"trap" },
      { s:"Zo onthoud je de volgorde: Kan Het Dametje Met De Centimeter Meten. De eerste letters zijn de maten.", scene:"ezel" },
      { s:"Elke trede naar beneden is één sprong. Bij elke sprong doe je keer 10. De maat wordt kleiner, dus er passen er meer in.", scene:"spring", a:[3,"km","m"], kort:true },
      { s:"Naar boven is het andersom. Dan doe je bij elke sprong gedeeld door 10.", scene:"spring", a:[500,"cm","m"], kort:true },
      { s:"Pak nu een echt kladblaadje. Schrijf het rijtje maten op, en teken een boogje voor elke sprong. Zo hoef je niets in je hoofd te onthouden.", scene:"klad", a:[3,"km","m"], kort:true, knop:"Mijn blaadje ligt klaar" }
    ],
    oef:[
      conv("len-klein",2,"km","m",{mode:1,sla:true}), conv("len-groot",800,"cm","m",{mode:1}),
      conv("len-klein",5,"m","mm",{mode:2,sla:true}), conv("len-groot",60,"hm","km",{mode:2}),
      conv("len-klein",7,"hm","m",{mode:3}), conv("len-groot",9000,"m","km",{mode:3}),
      pick("len-verg",LANGST,["3 km","50 hm","200 dam"],1,{uit:["3 km = 3000 m","50 hm = 5000 m","200 dam = 2000 m"]})
    ],
    extra:[ conv("len-klein",8,"dam","dm",{mode:2}), conv("len-klein",3,"m","cm",{mode:3}), conv("len-klein",6,"km","dam",{mode:3}),
      conv("len-groot",400,"dm","dam",{mode:2}), conv("len-groot",2000,"mm","m",{mode:3}), conv("len-groot",300,"dam","km",{mode:3}),
      pick("len-verg",LANGST,["40 hm","5000 m","3 km"],1,{uit:["40 hm = 4000 m","5000 m","3 km = 3000 m"]}) ],
    toets:[ conv("len-klein",8,"km","m"), conv("len-groot",900,"cm","m"), conv("len-klein",4,"m","mm"), conv("len-groot",50,"dam","hm"),
      orde("len-verg",LANG,["2 km","5 hm","90 dam"],[2000,500,900],{uit:["5 hm = 500 m","90 dam = 900 m","2 km = 2000 m"]}) ]
  },

  d1b:{ dag:1, titel:"Grote getallen", sub:"Van duizend tot miljard",
    start:[ schrijf("driehonderdtwintigduizend vijfhonderd",320500), waarde(6,"462.000",60000), dicht("gg-dicht","3.000.000",["2.900.000","3.050.000","3.200.000"]) ],
    uitleg:[
      { s:"Een groot getal lees je in groepjes van drie. Elke punt is de grens van een groepje.", scene:"groepen", a:["2.450.306.000"] },
      { s:"Van achter naar voren krijg je eerst de gewone getallen, dan de duizendtallen, dan de miljoenen en dan de miljarden.", scene:"groepen", a:["2.450.306.000",true], kort:true },
      { s:"Achter de punt staan altijd drie cijfers. Is er iets niet? Dan zet je een nul. Kijk maar, dit is vierhonderdvijfduizend zestig.", scene:"postabel", a:[405060], kort:true },
      { s:"Op een getallenlijn kijk je eerst hoeveel elk streepje waard is. Hier zijn het 10 stapjes van 1 naar 2 miljoen. Elk stapje is dus honderdduizend.", scene:"getallenlijn", a:[1000000,2000000,100000,1700000], kort:true }
    ],
    oef:[
      schrijf("zeventigduizend veertig",70040,{sla:true}), schrijf("zeshonderdtweeduizend negentig",602090),
      waarde(8,"1.850.000",800000), 
      pick("gg-woord","Een huis kost 425 ... euro. Welk woord is weg?",["duizend","miljoen","miljard"],0,{s:"Een huis kost 425, en dan is er een woord weg, euro. Welk woord is het?",vast:true}),
      pick("gg-woord","Op de wereld wonen ongeveer 8 ... mensen. Welk woord is weg?",["duizend","miljoen","miljard"],2,{s:"Op de wereld wonen ongeveer 8, en dan is er een woord weg, mensen. Welk woord is het?",vast:true}),
      lijn("gg-plaats","Waar ligt 1.400.000?",1000000,2000000,100000,1400000,{sla:true}),
      lijn("gg-plaats","Waar ligt 4.250.000?",4000000,5000000,100000,4250000),
      orde("gg-orde",KLEIN,["343.000","34.900","433.000","340.500"],[343000,34900,433000,340500])
    ],
    extra:[ schrijf("vijfhonderdachtduizend dertig",508030), schrijf("twee miljoen driehonderdduizend",2300000,{h:"Een miljoen heeft zes cijfers erachter. Eerst drie voor de duizendtallen, dan nog drie."}),
      waarde(3,"936.200",30000), waarde(5,"5.210.000",5000000),
      pick("gg-woord","3.000.000.000 is precies 3 ... Welk woord is weg?",["duizend","miljoen","miljard"],2,{s:"Tel de nullen. Is dit 3 duizend, 3 miljoen, of 3 miljard?",vast:true}),
      lijn("gg-plaats","Waar ligt 2.800.000?",2000000,3000000,100000,2800000), lijn("gg-plaats","Waar ligt 6.350.000?",6000000,7000000,100000,6350000),
      dicht("gg-dicht","500.000",["498.000","503.000","510.000"]),
      orde("gg-orde",KLEIN,["76.500","675.000","67.500","657.000"],[76500,675000,67500,657000]) ],
    toets:[ schrijf("achthonderdzesduizend vijftig",806050), waarde(4,"6.340.000",40000),
      pick("gg-woord","1.990.000 is bijna 2 ... Welk woord is weg?",["duizend","miljoen","miljard"],1,{s:"Kijk naar het getal. Is het bijna 2 duizend, bijna 2 miljoen, of bijna 2 miljard?",vast:true}),
      lijn("gg-plaats","Waar ligt 2.650.000?",2000000,3000000,100000,2650000),
      orde("gg-orde",KLEIN,["1.200.000","980.000","2.000.000","1.020.000"],[1200000,980000,2000000,1020000]) ]
  },

  d2a:{ dag:2, titel:"Springen met een komma", sub:"Lengte: sprongen met kommagetallen", klad:true,
    start:[ conv("len-klein",3,"km","m"), conv("lenk-klein",1.5,"m","cm"), conv("lenk-groot",2400,"m","km") ],
    uitleg:[
      { s:"Met een komma maak je precies dezelfde sprongen. Kijk wat de komma doet.", scene:"spring", a:[3.6,"km","m"], kort:true },
      { s:"Ga je een trede naar beneden? Dan gaat de komma één plekje naar rechts. Zijn de cijfers op? Dan zet je een nul.", scene:"komma", a:[[["3,6","km"],["36","hm"],["360","dam"],["3600","m"]]] },
      { s:"Naar boven schuift de komma naar links. Bij een heel getal zie je geen komma, maar hij staat eigenlijk helemaal achteraan.", scene:"komma", a:[[["1350","m"],["135","dam"],["13,5","hm"],["1,35","km"]]], kort:true },
      { s:"Moet je twee lengtes optellen? Maak er dan eerst dezelfde maat van.", scene:"som", a:["2,4 m + 35 cm","240 cm + 35 cm","275 cm"], kort:true },
      { s:"Leg je kladblaadje weer klaar, met het rijtje maten erop.", scene:"klad", a:[3.6,"km","m"], knop:"Mijn blaadje ligt klaar", kort:true }
    ],
    oef:[
      conv("lenk-klein",4.2,"km","m",{mode:1,sla:true}), conv("lenk-groot",250,"cm","m",{mode:1}),
      conv("lenk-klein",0.7,"m","cm",{mode:2,sla:true}), conv("lenk-groot",3800,"m","km",{mode:2}),
      conv("lenk-klein",6.25,"m","cm",{mode:3}), conv("lenk-groot",85,"cm","m",{mode:3}),
      num("len-som","3,1 km + 250 m = ... m",3350,{unit:"m",s:"Hoeveel meter is 3,1 kilometer plus 250 meter?",uit:["3,1 km = 3100 m","3100 m + 250 m = 3350 m"]}),
      pick("len-verg",LANGST,["0,4 km","350 m","3 hm"],0,{uit:["0,4 km = 400 m","350 m","3 hm = 300 m"]})
    ],
    extra:[ conv("lenk-klein",1.8,"dam","m",{mode:2}), conv("lenk-klein",0.45,"km","m",{mode:3}), conv("lenk-klein",7.2,"dm","mm",{mode:3}),
      conv("lenk-groot",64,"dm","m",{mode:2}), conv("lenk-groot",920,"m","km",{mode:3}), conv("lenk-groot",5,"cm","m",{mode:2}),
      num("len-som","1,6 m + 45 cm = ... cm",205,{unit:"cm",s:"Hoeveel centimeter is 1,6 meter plus 45 centimeter?",uit:["1,6 m = 160 cm","160 cm + 45 cm = 205 cm"]}),
      pick("len-verg",LANGST,["0,6 km","7 hm","650 m"],1,{uit:["0,6 km = 600 m","7 hm = 700 m","650 m"]}) ],
    toets:[ conv("lenk-klein",5.3,"km","m"), conv("lenk-groot",475,"cm","m"), conv("lenk-klein",0.8,"m","cm"),
      num("len-som","2,5 m + 60 cm = ... cm",310,{unit:"cm",s:"Hoeveel centimeter is 2,5 meter plus 60 centimeter?",uit:["2,5 m = 250 cm","250 cm + 60 cm = 310 cm"]}),
      orde("len-verg",LANG,["0,3 km","250 m","4 hm"],[300,250,400],{uit:["250 m","0,3 km = 300 m","4 hm = 400 m"]}) ]
  },

  d2b:{ dag:2, titel:"Welk getal is groter?", sub:"Kommagetallen vergelijken",
    warm:[ conv("len-klein",6,"km","m",{mode:3}), conv("lenk-klein",3.5,"m","cm",{mode:3}) ],
    start:[ groter("3,7","3,07"), orde("kg-orde",KLEIN,["0,5","0,45","0,09"],[.5,.45,.09]), dicht("kg-dicht","2,5",["2,1","2,45","2,6"]) ],
    uitleg:[
      { s:"Wat is meer: 0,35 of 0,4? 35 lijkt meer dan 4. Maar pas op, zo werkt het niet achter de komma.", scene:"vergelijk", a:["0,35","0,4",0] },
      { s:"Maak de getallen eerst even lang. Zet een nul achter de 0,4. Die nul verandert niets aan het getal.", scene:"vergelijk", a:["0,35","0,40",1], kort:true },
      { s:"Nu zie je het meteen. 40 is meer dan 35, dus 0,4 is groter.", scene:"vergelijk", a:["0,35","0,40",2], kort:true },
      { s:"Kijk altijd eerst voor de komma. Is dat gelijk? Dan ga je cijfer voor cijfer verder.", scene:"cijfers", a:["4,38","4,3"], kort:true },
      { s:"Op de getallenlijn is elk streepje hier een tiende. 0,35 ligt precies tussen 0,3 en 0,4.", scene:"getallenlijn", a:[0,1,.1,.35] }
    ],
    oef:[
      groter("0,6","0,58",{sla:true}), groter("5,09","5,1"), groter("2,305","2,35"),
      lijn("kg-lijn","Waar ligt 0,7?",0,1,.1,.7,{sla:true}), lijn("kg-lijn","Waar ligt 3,25?",3,4,.1,3.25),
      orde("kg-orde","Zet van licht naar zwaar.",["1,2 kg","1,05 kg","1,15 kg"],[1.2,1.05,1.15]),
      orde("kg-orde",KLEIN,["4,3","4,03","4,38","4,083"],[4.3,4.03,4.38,4.083]),
      dicht("kg-dicht","0,5",["0,45","0,52","0,6"])
    ],
    extra:[ groter("7,8","7,08"), groter("0,125","0,2"), orde("kg-orde",KLEIN,["6,2","6,02","6,12"],[6.2,6.02,6.12]), orde("kg-orde",KLEIN,["0,7","0,07","0,65"],[.7,.07,.65]),
      lijn("kg-lijn","Waar ligt 1,6?",1,2,.1,1.6), lijn("kg-lijn","Waar ligt 0,85?",0,1,.1,.85), dicht("kg-dicht","8,1",["8,01","8,05","8,2"]) ],
    toets:[ groter("9,04","9,4"), groter("0,4","0,375"), orde("kg-orde",KLEIN,["2,6","2,06","2,56","2,065"],[2.6,2.06,2.56,2.065]),
      lijn("kg-lijn","Waar ligt 5,45?",5,6,.1,5.45), dicht("kg-dicht","3",["2,9","3,05","3,2"]) ]
  }
};

const DAGEN = [
  { t:"Lengte en grote getallen", b:["d1a","d1b"] }, { t:"Lengte met komma en kommagetallen", b:["d2a","d2b"] },
  { t:"Gewicht, klok en kalender", b:[] }, { t:"Inhoud en breuken", b:[] }, { t:"Alle maten en geld", b:[] },
  { t:"Deel van een geheel en schatten", b:[] }, { t:"Breuken en vermenigvuldigen", b:[] },
  { t:"Omtrek, oppervlakte en grafieken", b:[] }, { t:"De grote toets", b:[] }, { t:"Laatste puntjes", b:[] }
];

/* vaste zinnen van de gids */
const Z = {
  welkom:"Welkom op de rekenreis. Ik ga met je mee. Tik op een maan om te beginnen.",
  maak:"Hoi! Ik ga met je mee op rekenreis. Kies een kleur voor mij, en bedenk een naam.",
  warm:"Eerst even opwarmen met twee sprongen van de matentrap.",
  start:"We beginnen met 3 vragen. Zo zie ik wat je al weet. Weet je het niet? Tik dan op weet ik niet. Dat geeft niks.",
  uit3:"Dat ging vlot. We doen de uitleg dus kort.",
  uit:"Goed dat je het probeerde. Nu leg ik uit hoe het werkt.",
  oef:"Nu gaan we oefenen. Ik help je als het nodig is.",
  toets:"Nu 5 vragen zonder hulp. Doe het rustig aan.",
  toetsk:"Nu 5 vragen zonder hulp. Gebruik je kladblaadje en doe het rustig aan.",
  goed:["Goed zo.","Klopt!","Ja, precies.","Mooi gedaan."],
  goed2:"Ja, nu klopt het.",
  tik:"Tik steeds op de volgende trede, tot je er bent.",
  een:"Eén trede tegelijk. Tik op de trede ernaast.",
  kant:"Welke kant ga je op? Wordt het getal groter of kleiner?",
  hoeveel:"Hoeveel sprongen maak je?",
  reken:"Reken het nu uit.",
  telsprong:"Tel de boogjes tussen de twee maten, niet de maten zelf.",
  fKlein:"Let op de kant. Je gaat naar een kleinere maat, dus het getal wordt groter.",
  fGroot:"Let op de kant. Je gaat naar een grotere maat, dus het getal wordt kleiner.",
  fVeel:"Bijna. De kant klopt, maar je maakte te veel sprongen. Tel ze nog eens.",
  fWeinig:"Bijna. De kant klopt, maar je maakte te weinig sprongen. Tel ze nog eens.",
  fAnders:"Nog niet. Kijk naar de trap en maak de sprongen één voor één.",
  zo:"Dit is een lastige. Kijk maar mee hoe het zit.",
  terug:"We doen er straks nog zo eentje.",
  hoe:"Klaar met dit blok! Hoe vond je het gaan?",
  k3:"Sterk gedaan. Dit zit goed.", k2:"Goed gewerkt. Het meeste lukt al.", k1:"Goed dat je hebt doorgezet. Hier oefenen we nog verder mee.",
  verder:"We gaan verder waar je was gebleven."
};

/* ids en hulpfuncties */
const Q = {};
for (const [b,B] of Object.entries(BLOKKEN)) for (const f of ["warm","start","oef","extra","toets"]) (B[f]||[]).forEach((q,i)=>{ q.id=`${b}-${f}${i+1}`; Q[q.id]=q; });

function uitTekst(s){ return parseFloat(String(s).replace(/\./g,"").replace(",",".")); }   // "2.900.000" of "0,45 kg" -> getal
function rond(n){ return Math.round(n*1e6)/1e6; }
function fmt(n){ // zoals op de schoolbladen: 3000 zonder punt, 12.000 met punt, komma als decimaalteken
  let [h,d]=String(rond(n)).split("."); if (h.length>4) h=h.replace(/\B(?=(\d{3})+$)/g,"."); return d?h+","+d:h; }
let goedAntwoord=function(q){
  if (q.type==="conv"){ const u=FAM[q.fam].units; return rond(q.v*Math.pow(10,u.indexOf(q.naar)-u.indexOf(q.van))); }
  if (q.type==="pick"){ if (q.a!=null) return q.a;
    const v=q.o.map(uitTekst); if (q.groter) return v.indexOf(Math.max(...v));
    const d=v.map(x=>Math.abs(x-uitTekst(q.doel))); return d.indexOf(Math.min(...d)); }
  if (q.type==="orde") return q.o.map((_,i)=>i).sort((a,b)=>q.v[a]-q.v[b]);
  return q.a;
};
function vraagTekst(q){ return q.type==="conv" ? `Hoeveel ${NAAM[q.naar]} is ${fmt(q.v)} ${q.van}?` : q.t; }
/* voor de stem: maten en getallen voluit, zodat "4,2 km" klinkt als "vier komma twee kilometer" */
const EEN=["nul","één","twee","drie","vier","vijf","zes","zeven","acht","negen","tien","elf","twaalf","dertien","veertien","vijftien","zestien","zeventien","achttien","negentien"], TIEN=["","","twintig","dertig","veertig","vijftig","zestig","zeventig","tachtig","negentig"];
function woord(n){
  if (n<20) return EEN[n];
  if (n<100){ const e=n%10,t=TIEN[(n-e)/10]; return e?(e===1?"een":EEN[e])+(/e$/.test(EEN[e])&&e!==1?"ën":"en")+t:t; }
  if (n<1000){ const h=Math.floor(n/100),x=n%100; return (h>1?EEN[h]:"")+"honderd"+(x?woord(x):""); }
  if (n<1e6){ const d=Math.floor(n/1000),x=n%1000; return (d>1?woord(d):"")+"duizend"+(x?" "+woord(x):""); }
  const g=n<1e9?[1e6,"miljoen"]:[1e9,"miljard"], d=Math.floor(n/g[0]),x=n%g[0]; return woord(d)+" "+g[1]+(x?" "+woord(x):"");
}
const NOEM={2:"half",3:"derde",4:"vierde",5:"vijfde",6:"zesde",7:"zevende",8:"achtste",9:"negende",10:"tiende",12:"twaalfde",16:"zestiende",20:"twintigste"};
function spreek(t){
  const breuk=(a,b)=>b==="2"?(a==="1"?"een half":woord(+a)+" halve"):woord(+a)+" "+(NOEM[b]||woord(+b)+"ste");
  return t.replace(/€\s?(\d+(?:\.\d{3})*)(?:,(\d\d))?/g,(_,e,c)=>{ const n=+e.replace(/\./g,""); return c&&+c?(n?woord(n)+" euro "+woord(+c):woord(+c)+" cent"):woord(n)+" euro"; })
    .replace(/\b(\d\d):(\d\d)(?::(\d\d))?\b/g,(_,h,m,s)=>woord(+h)+" uur"+(+m?" "+woord(+m):"")+(s==null?"":+m||+s?" en "+woord(+s)+" seconden":""))
    .replace(/\b(\d+) (\d+)\/(\d+)\b/g,(_,w,a,b)=>woord(+w)+" en "+breuk(a,b)).replace(/\b(\d+)\/(\d+)\b/g,(_,a,b)=>breuk(a,b))
    .replace(/(\d)\s?(m²|cm²)/g,(_,d,u)=>d+" "+NAAM[u]).replace(/(half|halve)\s(kg|l)\b/g,(_,a,u)=>(u==="l"?"halve ":"halve ")+(u==="l"?"liter":"kilo")).replace(/een half kilo|een half liter/g,x=>x.replace("half","halve"))
    .replace(/(\d)\s?(km|hm|dam|dm|cm|mm|kg|hg|dag|dg|cg|mg|dl|cl|ml|m|g|l)\b/g,(_,d,u)=>d+" "+(NAAM[u]||"kilo"))
    .replace(/ \+ /g," plus ").replace(/ − /g," min ").replace(/ × /g," keer ").replace(/ : /g," gedeeld door ").replace(/ = /g," is ")
    .replace(/\d{1,3}(?:\.\d{3})+|\d+(?:,\d+)?/g,x=>{ if (!x.includes(",")) return woord(+x.replace(/\./g,"")); const [h,d]=x.split(","); const n=d.match(/^0*/)[0].length, rest=d.slice(n); return woord(+h)+" komma "+"nul ".repeat(n)+(rest?woord(+rest):""); }).replace(/ +([?.,])/g,"$1").replace(/(^|[.?!] )(\p{Ll})/gu,(_,a,b)=>a+b.toUpperCase());
}
function vraagSpraak(q){ return q.s||vraagTekst(q); }
function alleZinnen(){
  const s=new Set(); const add=t=>s.add(spreek(t));
  for (const v of Object.values(Z)) Array.isArray(v)?v.forEach(add):add(v);
  for (const v of Object.values(VAARD)) if (v.h) add(v.h);
  for (const B of Object.values(BLOKKEN)) (B.uitleg||[]).forEach(u=>add(u.s));
  for (const q of Object.values(Q)){ add(vraagSpraak(q)); if (q.h) add(q.h); }
  return [...s];
}
function sleutel(t){ let h=2166136261; for (const c of t){ h^=c.codePointAt(0); h=Math.imul(h,16777619); } return (h>>>0).toString(36); }
