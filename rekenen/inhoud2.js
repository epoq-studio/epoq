"use strict";
/* Dag 3 t/m 10. Zelfde opbouw als inhoud.js. Antwoorden worden waar het kan uitgerekend, niet ingetypt. */
Object.assign(FAM,{
  gew:{ units:["kg","hg","dag","g","dg","cg","mg"], names:["kilogram","hectogram","decagram","gram","decigram","centigram","milligram"] },
  inh:{ units:["l","dl","cl","ml"], names:["liter","deciliter","centiliter","milliliter"] }
});
for (const f of Object.values(FAM)) f.units.forEach((u,i)=>NAAM[u]=f.names[i]);
Object.assign(NAAM,{ "m²":"vierkante meter","cm²":"vierkante centimeter" });

Object.assign(VAARD,{
  "gg-samen":{ n:"Grote getallen samenstellen", h:"Begin bij het grootste stuk. Zet elk stuk op zijn eigen plek, en vul de lege plekken met een nul." },
  "gg-km":{ n:"Verder tellen met 1, 10, 100 en 1000", h:"Kijk welk cijfer er één hoger wordt. Is dat een negen? Dan schuift er eentje door naar links." },
  "gg-sprong":{ n:"Hoe groot is de sprong", h:"Reken eerst uit hoe ver het in totaal is. Deel dat door het aantal sprongen." },
  "kg-tussen":{ n:"Kommagetallen: tussen welke getallen", h:"Maak alle getallen even lang. Dan zie je wat ertussen ligt." },
  "len-maat":{ n:"Welke maat hoort erbij", h:"Tel hoeveel plekken de komma verschuift. Zoveel sprongen maak je op de trap." },
  "gew-ref":{ n:"Hoe zwaar is iets ongeveer", h:"Denk aan een pak suiker, dat is een kilo. Is dit zwaarder of lichter?" },
  "gew-om":{ n:"Kilogram en gram omrekenen" },
  "gew-over":{ n:"Gewicht: wat blijft er over", h:"Maak van de kilo's eerst gram. Daarna haal je eraf wat je gebruikt." },
  "gew-verg":{ n:"Gewichten vergelijken", h:"Maak van alles eerst gram." },
  "inh-ref":{ n:"Hoeveel past erin ongeveer", h:"Denk aan een pak sap, dat is een liter. Een klein glaasje is een deciliter." },
  "inh-om":{ n:"Liter, dl, cl en ml omrekenen" },
  "inh-beker":{ n:"Maatbeker vullen", h:"Kijk goed welke maat er bij de streepjes staat. Reken eerst om als het moet." },
  "inh-over":{ n:"Inhoud: wat blijft er over", h:"Maak er eerst dezelfde maat van. Daarna haal je eraf wat je gebruikt." },
  "mix-verg":{ n:"Maten door elkaar vergelijken", h:"Reken alles om naar één en dezelfde maat. Kies de kleinste, dan heb je geen komma's." },
  "mix-som":{ n:"Rekenen met verschillende maten", h:"Maak er eerst dezelfde maat van. Kijk ook welke maat ze in de vraag willen." },
  "klok-lees":{ n:"Klokkijken op de minuut", h:"Kijk waar de grote wijzer staat. Is dat dichter bij het hele uur, of bij het halve uur?" },
  "klok-zet":{ n:"De wijzers goed zetten", h:"Zet eerst de grote wijzer goed. De kleine wijzer staat dan tussen twee uren in." },
  "klok-dig":{ n:"Digitale tijd", h:"Is het na de middag? Tel dan 12 uur op bij het uur." },
  "kal":{ n:"Kalender en weeknummers", h:"Zoek eerst de goede maand. De weeknummers staan bovenaan, de dagen staan links." },
  "duur":{ n:"Hoelang duurt het", h:"Maak sprongen. Eerst de hele uren, en dan de minuten." },
  "sec":{ n:"Rekenen met seconden", h:"Reken de uren, de minuten en de seconden apart uit." },
  "br-groter":{ n:"Breuken vergelijken", h:"Teken twee even lange stroken. Verdeel ze, en kijk welke het langst gekleurd is." },
  "br-orde":{ n:"Breuken op volgorde", h:"Kijk eerst welke breuk minder is dan een half, en welke meer." },
  "br-helen":{ n:"Helen uit een breuk halen", h:"Kijk hoeveel stukken er in één hele zitten. Hoe vaak past dat erin?" },
  "br-gelijk":{ n:"Gelijkwaardige breuken", h:"Doe boven en onder de streep precies hetzelfde. Keer hetzelfde getal, of gedeeld door hetzelfde getal." },
  "br-plus":{ n:"Breuken optellen", h:"Maak eerst de noemers gelijk. Dan tel je alleen de tellers op." },
  "br-min":{ n:"Breuken aftrekken", h:"Maak eerst de noemers gelijk. Dan haal je alleen de tellers van elkaar af." },
  "deel":{ n:"Een deel van een geheel", h:"Reken eerst uit hoeveel één stukje is. Doe dat daarna keer het aantal stukjes." },
  "geheel":{ n:"Van een deel naar het geheel", h:"Reken eerst uit hoeveel één stukje is. Doe dat daarna keer alle stukjes van het geheel." },
  "kg-plus":{ n:"Kommagetallen optellen", h:"Zet de komma's recht onder elkaar. Zet nullen achteraan als er iets mist." },
  "kg-min":{ n:"Kommagetallen aftrekken", h:"Zet de komma's recht onder elkaar. Zet nullen achteraan als er iets mist." },
  "geld":{ n:"Geld terugkrijgen", h:"Tel door vanaf de prijs. Eerst naar een hele euro, en dan naar wat je geeft." },
  "schat-pm":{ n:"Schatten met plus en min", h:"Rond elk getal af naar het dichtstbijzijnde honderdtal." },
  "schat-kd":{ n:"Schatten met keer en delen", h:"Maak er mooie ronde getallen van, waar je makkelijk mee rekent." },
  "schat-geld":{ n:"Heb je genoeg geld", h:"Rond de prijs af naar hele euro's. Kijk daarna of het echt net iets meer of iets minder is." },
  "rond-pm":{ n:"Plus en min met grote ronde getallen", h:"Kijk welke cijfers er echt veranderen. De rest blijft staan." },
  "rond-kd":{ n:"Keer en delen met de kleine som", h:"Doe eerst de kleine som zonder nullen. Kijk daarna hoeveel nullen erbij moeten, of eraf." },
  "omtrek":{ n:"Omtrek", h:"Loop in gedachten helemaal om de figuur heen, en tel alle zijden op. Vergeet er geen." },
  "opp":{ n:"Oppervlakte", h:"Verdeel de figuur in rechthoeken. Reken elke rechthoek uit met lengte keer breedte, en tel ze op." },
  "cijf-keer":{ n:"Cijferend vermenigvuldigen", h:"Begin achteraan. Vergeet niet op te tellen wat je hebt onthouden." },
  "diag-lijn":{ n:"Lijndiagram aflezen", h:"Zoek de dag onderaan. Ga recht omhoog naar de stip, en dan naar links naar het getal." },
  "diag-beeld":{ n:"Beelddiagram aflezen", h:"Kijk eerst hoeveel één plaatje waard is. Een half plaatje is de helft daarvan." }
});
Object.assign(Z,{
  warm2:"Eerst even opwarmen. Zo blijft alles wat je al kunt lekker fris.",
  klein:"Klopt, maar deze breuk kan nog kleiner. Deel boven en onder door hetzelfde getal.",
  minder:"Het bedrag klopt. Maar het kan met minder munten.",
  groot:"Dit is de grote toets, deel één. Je krijgt 12 vragen zonder hulp. Leg je kladblaadje klaar en neem de tijd.",
  groot2:"Dit is deel twee van de grote toets. Weer 12 vragen. Rustig aan, en kijk goed naar de maten.",
  herstel:"Vandaag kijken we alleen nog naar wat je lastig vond.",
  slotb:"De laatste maan! Acht vragen over dingen die je al goed kunt.",
  einde:"Je hebt de hele rekenreis gemaakt. Je bent er klaar voor. Vertrouw maar op jezelf, en gebruik je kladblaadje."
});

const gw=(v,a,b,x)=>({ ...conv("gew-om",v,a,b,x), fam:"gew" }), li=(v,a,b,x)=>({ ...conv("inh-om",v,a,b,x), fam:"inh" });
const over=(k,t,a,unit,uit)=>num(k,t,a,{unit,uit});
const fr=x=>{ const [t,n]=x.split("/").map(Number); return t/n; };
const brG=(a,b,x)=>pick("br-groter","Wat is meer?",[a,b],fr(a)>fr(b)?0:1,{br:1,...x});
const brO=(o,x)=>orde("br-orde",KLEIN,o,o.map(fr),{br:1,...x});
const waar=(k,t,w,x)=>pick(k,t,["waar","niet waar"],w?0:1,{vast:true,waar:1,...x});
const ggd=(a,b)=>b?ggd(b,a%b):a;
const helen=(t,n,x)=>({ type:"breuk", k:"br-helen", t:`Haal de helen uit ${t}/${n}.`, heel:Math.floor(t/n), a:[t%n/ggd(t%n,n),n/ggd(t%n,n)], van:[t,n], ...x });
const brS=(a,op,b,x)=>{ const [p,q]=a.split("/").map(Number),[r,s]=b.split("/").map(Number), N=q*s/ggd(q,s); let T=p*N/q+(op==="+"?1:-1)*r*N/s; const g=ggd(T,N); return { type:"breuk", k:op==="+"?"br-plus":"br-min", t:`Reken uit: ${a} ${op} ${b}. Schrijf de breuk zo klein mogelijk.`, a:[T/g,N/g], som:[[p,q],op,[r,s],N,T], ...x }; };
const gelijk=(a,N,x)=>{ const [t,n]=a.split("/").map(Number); return { type:"breuk", k:"br-gelijk", t:`Welke breuk met noemer ${N} is evenveel als ${a}?`, a:[t*N/n,N], vastN:true, evenveel:[t,n], ...x }; };
const deel=(b,g,x)=>{ const [t,n]=b.split("/").map(Number); return num("deel",`Hoeveel is ${b} van ${fmt(g)}?`,g/n*t,{ deel:[t,n,g], beeld:["strook",t,n,"",fmt(g)], uit:[`${fmt(g)} : ${n} = ${fmt(g/n)}`,...(t>1?[`${t} × ${fmt(g/n)} = ${fmt(g/n*t)}`]:[])], ...x }); };
const heelV=(t0,b,d,x)=>{ const [t,n]=b.split("/").map(Number); return num("geheel",t0,d/t*n,{ beeld:["strook",t,n,fmt(d),"?"], uit:[...(t>1?[`${fmt(d)} : ${t} = ${fmt(d/t)}. Dat is 1/${n}.`]:[]),`${n} × ${fmt(d/t)} = ${fmt(d/t*n)}`], ...x }); };
const cijf=(k,r,op,x)=>({ type:"cijfer", k, r, op, t:`Reken uit: ${r.join(` ${op} `)}.`, ...x });
const tijdW=(h,m)=>{ const u=x=>((x+11)%12)+1, n=x=>x===1?"1 minuut":x+" minuten"; h=u(h); const v=u(h+1); return m===0?h+" uur":m<15?`${n(m)} over ${h}`:m===15?`kwart over ${h}`:m<30?`${n(30-m)} voor half ${v}`:m===30?`half ${v}`:m<45?`${n(m-30)} over half ${v}`:m===45?`kwart voor ${v}`:`${n(60-m)} voor ${v}`; };
const lees=(h,m,x)=>{ const g=tijdW(h,m), o=[g,tijdW(h,(60-m)%60),tijdW(h,(m+30)%60),tijdW(h+1,m)]; return pick("klok-lees","Hoe laat is het?",o,0,{beeld:["klok",h,m],...x}); };
const leesD=(h,m,x)=>{ const g=tijdW(h,m), o=[g,tijdW(h+11,m),tijdW(h,(60-m)%60),tijdW(h,(m+30)%60)]; return pick("klok-lees","Hoe zeg je deze tijd?",o,0,{beeld:["dig",`${String(h).padStart(2,"0")}:${String(m).padStart(2,"0")}`],...x}); };
const zet=(h,m,x)=>({ type:"klok", k:"klok-zet", t:`Zet de klok op ${tijdW(h,m)}.`, a:[h%12,m], ...x });
const p2=n=>String(n).padStart(2,"0");
const tijd=(k,t,a,x)=>({ type:"velden", k, t, vorm:"tijd", f:a.map(n=>({a:n,l:2})), ...x });
const duur=(k,t,a,u,x)=>({ type:"velden", k, t, vorm:"rij", f:a.map((n,i)=>({a:n,l:2,u:u[i]})), ...x });
const UM=["uur en","minuten"], MS=["minuten en","seconden"];
const schat=(a,op,b,ra,rb,x)=>({ type:"velden", k:"schat-pm", t:`Schat: ${a} ${op} ${b}. Reken met honderdtallen.`, vorm:"som", op, f:[{a:ra,l:4},{a:rb,l:4},{a:op==="+"?ra+rb:ra-rb,l:5}], uit:[`${a} is ongeveer ${ra}`,`${b} is ongeveer ${rb}`], ...x });
const genoeg=(t,ja,uit,x)=>pick("schat-geld",t,["ja","nee"],ja?0:1,{vast:true,uit,...x});
const fig=(k,p,e,x)=>{ let o=0,A=0; p.forEach(([a,b],i)=>{ const [c,d]=p[(i+1)%p.length]; o+=Math.abs(a-c)+Math.abs(b-d); A+=a*d-c*b; }); A=Math.abs(A)/2; return { type:"num", k, t:k==="opp"?"Hoe groot is de oppervlakte?":"Hoe groot is de omtrek?", a:k==="opp"?A:o, unit:k==="opp"?e+"²":e, beeld:["figuur",p,e,(x&&x.weg)||[]], ...x }; };
const terug=(prijs,gegeven,x)=>{ const g=gegeven.reduce((a,b)=>a+b,0), a=rond(g-prijs), h=Math.ceil(prijs-1e-9); const e=n=>"€ "+n.toFixed(2).replace(".",","); return num("geld",`Het kost ${e(prijs)}. Je geeft € ${g}. Hoeveel krijg je terug?`,a,{ euro:1, beeld:["geld",gegeven], uit:h>prijs+1e-9&&g>h?[`Van ${e(prijs)} naar € ${h} is ${e(h-prijs)}`,`Van € ${h} naar € ${g} is € ${g-h}`,`Samen ${e(a)}`]:[`Van ${e(prijs)} naar € ${g} is ${e(a)}`], ...x }); };
const munt=(prijs,g,x)=>({ type:"munten", k:"geld", t:`Het kost € ${prijs.toFixed(2).replace(".",",")}. Je geeft € ${g}. Leg het wisselgeld neer met zo min mogelijk munten.`, a:Math.round((g-prijs)*100), ...x });
const L1=[["ma",19,8],["di",22,11],["wo",21,12],["do",17,9],["vr",14,4],["za",15,3],["zo",15,5]];
const L2=[["ma",6,-2],["di",4,-5],["wo",4,-3],["do",8,1],["vr",9,0],["za",7,2],["zo",5,-1]];
const ld=(t,a,x)=>num("diag-lijn",t,a,{beeld:["lijnd",L1],unit:"°C",...x}), ldp=(t,o,a,x)=>pick("diag-lijn",t,o,a,{beeld:["lijnd",L1],vast:true,...x});
const BD={ e:["dier","vis"], w:100, l:["100 honden","100 katten"], r:[["Noord",2.5,1],["Midden",3,2.5],["Zuid",1.5,4]] };
const BB={ e:["boek"], w:20, l:["20 boeken"], r:[["groep 6",3],["groep 7",4.5],["groep 8",2.5]] };
const bd=(t,a,x)=>num("diag-beeld",t,a,{beeld:["beeldd",BD],...x}), bb=(t,a,x)=>num("diag-beeld",t,a,{beeld:["beeldd",BB],...x});
const K3=[[2027,3],[2027,4],[2027,5]], DGN=["maandag","dinsdag","woensdag","donderdag","vrijdag","zaterdag","zondag"];
const dagVan=(y,m,d)=>(new Date(Date.UTC(y,m-1,d)).getUTCDay()+6)%7;
const kalD=(t,y,m,d,x)=>pick("kal",t,DGN,dagVan(y,m,d),{beeld:["kal",K3],vast:true,klein:1,...x}), kalN=(t,a,x)=>num("kal",t,a,{beeld:["kal",K3.slice(1)],...x});
const eur=n=>"€ "+n.toFixed(2).replace(".",",");

Object.assign(BLOKKEN,{
  d3a:{ dag:3, titel:"De trap voor gewicht", sub:"Kilogram en gram", klad:true,
    warm:[ num("gg-samen","Hoeveel is het samen? 50.000 + 300 + 7000 + 20",57320,{pos:true}), orde("len-verg",LANG,["1,2 m","90 cm","15 dm"],[120,90,150],{uit:["90 cm","1,2 m = 120 cm","15 dm = 150 cm"]}) ],
    start:[ gw(3,"kg","g"), pick("gew-ref","Hoe zwaar is een ei ongeveer?",["6 g","60 g","600 g"],1,{vast:true}), over("gew-over","Je hebt 1 kg meel. Je gebruikt 350 g. Hoeveel gram blijft er over?",650,"g",["1 kg = 1000 g","1000 g − 350 g = 650 g"]) ],
    uitleg:[
      { s:"Dit is dezelfde trap, maar nu voor gewicht. Van kilogram naar gram zijn het weer drie sprongen. Eén kilogram is dus 1000 gram.", scene:"spring", a:[1,"kg","g","gew"], kort:true },
      { s:"De stukjes voor de maat ken je al. Kilo is altijd duizend. Een kilometer is 1000 meter, en een kilogram is 1000 gram.", scene:"lijstje", a:["1 kilometer = 1000 meter","1 kilogram = 1000 gram"], kort:true },
      { s:"Een halve kilo is 500 gram. Een kwart kilo is 250 gram.", scene:"beelden", a:[["strook",1,2,"500 g","1 kg"],["strook",1,4,"250 g","1 kg"]] },
      { s:"Zo kun je schatten. Een pak suiker weegt 1 kilo, een appel ongeveer 150 gram, en een paperclip ongeveer 1 gram.", scene:"lijstje", a:["pak suiker: 1 kg","appel: 150 g","paperclip: 1 g"], kort:true },
      { s:"Wat blijft er over? Maak er eerst allebei gram van. Daarna haal je het eraf.", scene:"som", a:["1 kg − 350 g","1000 g − 350 g","650 g"], kort:true } ],
    oef:[ gw(2.5,"kg","g",{mode:2,sla:true}), gw(4500,"g","kg",{mode:3}), pick("gew-ref","Hoe zwaar is een volle schooltas ongeveer?",["5 g","500 g","5 kg"],2,{vast:true}), pick("gew-ref","Hoe zwaar is een reep chocola ongeveer?",["10 g","100 g","1 kg"],1,{vast:true,sla:true}),
      over("gew-over","Je hebt 1/2 kg boter. Voor een cake heb je 125 g nodig. Hoeveel gram blijft er over?",375,"g",["1/2 kg = 500 g","500 g − 125 g = 375 g"]), over("gew-over","In een zak zit 2 kg aardappels. Je kookt er 1250 g van. Hoeveel gram blijft er over?",750,"g",["2 kg = 2000 g","2000 g − 1250 g = 750 g"]),
      orde("gew-verg","Zet van licht naar zwaar.",["0,8 kg","750 g","1,05 kg"],[800,750,1050],{uit:["750 g","0,8 kg = 800 g","1,05 kg = 1050 g"]}) ],
    extra:[ gw(.75,"kg","g",{mode:2}), gw(1250,"g","kg",{mode:3}), gw(.2,"kg","g",{mode:3}), pick("gew-ref","Hoe zwaar is een banaan ongeveer?",["12 g","120 g","1200 g"],1,{vast:true}), over("gew-over","Je hebt 1 kg rijst. Je kookt 625 g. Hoeveel gram blijft er over?",375,"g",["1 kg = 1000 g","1000 g − 625 g = 375 g"]), over("gew-over","Er zit 1,5 kg suiker in de pot. Je gebruikt 800 g. Hoeveel gram blijft er over?",700,"g",["1,5 kg = 1500 g","1500 g − 800 g = 700 g"]), orde("gew-verg","Zet van licht naar zwaar.",["0,3 kg","350 g","0,03 kg"],[300,350,30],{uit:["0,03 kg = 30 g","0,3 kg = 300 g","350 g"]}) ],
    toets:[ gw(3.2,"kg","g"), gw(650,"g","kg"), pick("gew-ref","Hoe zwaar is een pot pindakaas ongeveer?",["35 g","350 g","3,5 kg"],1,{vast:true}), over("gew-over","Je hebt 1 kg bloem. Voor brood heb je 475 g nodig. Hoeveel gram blijft er over?",525,"g",["1 kg = 1000 g","1000 g − 475 g = 525 g"]), over("gew-over","Een stuk kaas weegt 1/2 kg. Je snijdt er 180 g af. Hoeveel gram blijft er over?",320,"g",["1/2 kg = 500 g","500 g − 180 g = 320 g"]) ]
  },
  d3b:{ dag:3, titel:"Op de minuut", sub:"Klokkijken met wijzers en digitaal",
    warm:[ num("gg-km","De kilometerstand is 48.975. Je rijdt 100 km. Wat is de nieuwe stand?",49075,{pos:true}), pick("kg-tussen","Welk getal ligt tussen 0,3 en 0,4?",["0,29","0,345","0,41"],1,{uit:["0,3 = 0,300","0,345","0,4 = 0,400"]}) ],
    start:[ lees(7,38), zet(3,49), tijd("klok-dig","Het is middag. Wat staat er op de digitale klok?",[16,20],{beeld:["klok",4,20],uit:["20 minuten over 4 in de middag","4 + 12 = 16, dus 16:20"]}) ],
    uitleg:[
      { s:"De grote wijzer wijst de minuten aan. Elk klein streepje is één minuut. Van cijfer naar cijfer is vijf minuten.", scene:"klokloop", a:[9,0,9,22] },
      { s:"Verdeel de klok in vier stukken. Eerst is het over het hele uur, dan voor half, dan over half, en als laatste voor het hele uur.", scene:"beelden", a:[["klok",9,8,{kwart:1}]], kort:true },
      { s:"Let op bij half. Half 10 is een half uur vóór 10 uur. De kleine wijzer staat dan tussen de 9 en de 10.", scene:"beelden", a:[["klok",9,30]], kort:true },
      { s:"Na 12 uur 's middags telt de digitale klok door. 3 uur in de middag is dus 15 uur. Je telt er steeds 12 bij op.", scene:"beelden", a:[["klok",3,0],["dig","15:00"]], kort:true } ],
    oef:[ lees(9,22,{sla:true}), lees(4,53), zet(1,36), zet(9,13,{sla:true}), leesD(17,33), leesD(20,56), tijd("klok-dig","Het is avond. Wat staat er op de digitale klok?",[20,47],{beeld:["klok",8,47],uit:["13 minuten voor 9 in de avond","8 + 12 = 20, dus 20:47"]}), { type:"multi", k:"klok-dig", t:"Welke 2 digitale tijden passen bij deze klok?", o:["06:55","18:55","07:55","16:55"], goed:[0,1], kies:2, beeld:["klok",6,55], uit:["Het is 5 minuten voor 7","In de ochtend 06:55, in de avond 18:55"] }, pick("klok-lees","Op welke klok is het 19:28?",[{klok:[7,28]},{klok:[7,32]},{klok:[8,28]}],0) ],
    extra:[ lees(2,41), lees(11,17), leesD(13,49), zet(6,24), zet(10,58), tijd("klok-dig","Het is middag. Wat staat er op de digitale klok?",[13,38],{beeld:["klok",1,38],uit:["8 minuten over half 2 in de middag","1 + 12 = 13, dus 13:38"]}) ],
    toets:[ lees(5,42), zet(7,21), leesD(14,34), tijd("klok-dig","Het is avond. Wat staat er op de digitale klok?",[22,8],{beeld:["klok",10,8],uit:["8 minuten over 10 in de avond","10 + 12 = 22, dus 22:08"]}), pick("klok-lees","Op welke klok is het 16:51?",[{klok:[5,51]},{klok:[4,51]},{klok:[4,9]}],1) ]
  },
  d4a:{ dag:4, titel:"De trap voor inhoud", sub:"Liter, deciliter, centiliter en milliliter", klad:true,
    warm:[ gw(1.4,"kg","g",{mode:3}), pick("len-maat","2,75 km = 275 ... Welke maat is weg?",["hm","dam","m"],1,{vast:true,s:"2,75 kilometer is 275, en dan is de maat weg. Welke maat is het?",uit:["2,75 km = 27,5 hm","27,5 hm = 275 dam"]}) ],
    start:[ li(2,"l","cl"), { type:"beker", k:"inh-beker", t:"Vul de maatbeker met 4 dl.", u:"dl", max:10, stap:1, a:4 }, over("inh-over","Je hebt 1 l melk. Je gebruikt 3 dl. Hoeveel deciliter blijft er over?",7,"dl",["1 l = 10 dl","10 dl − 3 dl = 7 dl"]) ],
    uitleg:[
      { s:"Voor vloeistof gebruik je weer dezelfde trap. Deze heeft maar vier treden: liter, deciliter, centiliter en milliliter.", scene:"spring", a:[1,"l","ml","inh"], kort:true },
      { s:"Een liter is een pak sap. Een deciliter is een klein glaasje. Een centiliter past in een flesje neusspray. En een milliliter is ongeveer 20 druppels.", scene:"lijstje", a:["pak sap: 1 l","klein glaasje: 1 dl","flesje neusspray: 1 cl","20 druppels: 1 ml"], kort:true },
      { s:"Kijk naar deze maatbekers. 5 deciliter, 50 centiliter en 500 milliliter staan precies even hoog. Het is allemaal een halve liter.", scene:"beelden", a:[["bekerv","dl",10,1,5],["bekerv","cl",100,10,50],["bekerv","ml",1000,100,500]], kort:true },
      { s:"Leg je kladblaadje klaar, met het korte rijtje: liter, deciliter, centiliter, milliliter.", scene:"klad", a:[1.5,"l","ml","inh"], knop:"Mijn blaadje ligt klaar", kort:true } ],
    oef:[ li(3,"dl","ml",{mode:1,sla:true}), li(75,"cl","l",{mode:2}), { type:"beker", k:"inh-beker", t:"Vul de maatbeker met 300 ml.", u:"ml", max:1000, stap:100, a:300, sla:true }, { type:"beker", k:"inh-beker", t:"Vul de maatbeker met 60 cl. Let op de streepjes.", u:"dl", max:10, stap:1, a:6, uit:["60 cl = 6 dl"] },
      duur("inh-om","Een halve liter is hetzelfde als:",[50,500],["cl en","ml"],{f:[{a:50,l:4,u:"cl en"},{a:500,l:4,u:"ml"}],uit:["0,5 l = 5 dl = 50 cl","50 cl = 500 ml"]}), pick("inh-ref","Hoeveel past er in een blikje fris?",["33 ml","33 cl","33 dl"],1,{vast:true}), pick("inh-ref","Hoeveel past er in een emmer?",["10 cl","10 dl","10 l"],2,{vast:true}),
      over("inh-over","In een fles zit 1/2 l olie. Je gebruikt 150 ml. Hoeveel milliliter blijft er over?",350,"ml",["1/2 l = 500 ml","500 ml − 150 ml = 350 ml"]) ],
    extra:[ li(.4,"l","ml",{mode:2}), li(250,"ml","dl",{mode:3}), li(8,"dl","cl",{mode:3}), { type:"beker", k:"inh-beker", t:"Vul de maatbeker met 9 dl. Let op de streepjes.", u:"cl", max:100, stap:10, a:90, uit:["9 dl = 90 cl"] }, pick("inh-ref","Hoeveel past er in een soepkom?",["40 ml","40 cl","40 dl"],1,{vast:true}), over("inh-over","Je hebt 1 l sap. Je schenkt 45 cl in. Hoeveel centiliter blijft er over?",55,"cl",["1 l = 100 cl","100 cl − 45 cl = 55 cl"]) ],
    toets:[ li(1.5,"l","dl"), li(400,"ml","dl"), { type:"beker", k:"inh-beker", t:"Vul de maatbeker met 70 cl. Let op de streepjes.", u:"ml", max:1000, stap:100, a:700, uit:["70 cl = 700 ml"] }, pick("inh-ref","Hoeveel past er op een theelepel?",["5 ml","5 cl","5 dl"],0,{vast:true}), over("inh-over","Je hebt 1 l melk. Voor pannenkoeken heb je 650 ml nodig. Hoeveel milliliter blijft er over?",350,"ml",["1 l = 1000 ml","1000 ml − 650 ml = 350 ml"]) ]
  },
  d4b:{ dag:4, titel:"Hoelang nog?", sub:"Kalender en tijdsduur",
    warm:[ lees(8,37), waarde(7,"274.500",70000) ],
    start:[ kalD("Welke dag van de week is 14 april?",2027,4,14), duur("duur","De training begint om 09:20 en stopt om 11:40. Hoelang duurt de training?",[2,20],UM,{uit:["Van 09:20 naar 11:20 is 2 uur","Van 11:20 naar 11:40 is 20 minuten"]}), tijd("duur","De film begint om 13:40 en duurt 1 uur en 25 minuten. Hoe laat is hij afgelopen?",[15,5],{uit:["13:40 en 1 uur erbij is 14:40","14:40 en 25 minuten erbij is 15:05"]}) ],
    uitleg:[
      { s:"Links zie je de dagen. Bovenaan staan de weeknummers. Zo vind je dinsdag in week 16.", scene:"kalzoek", a:[K3,1,16], kort:true },
      { s:"Hoelang duurt iets? Maak sprongen op een tijdlijn. Eerst de hele uren, dan door naar het hele uur, en dan de rest.", scene:"tijdlijn", a:[["08:35","10:35","2 uur"],["10:35","11:00","25 min"],["11:00","11:10","10 min"]], kort:true },
      { s:"Weet je de eindtijd en hoelang het duurt? Dan spring je terug.", scene:"tijdlijn", a:[["16:20","16:00","20 min"],["16:00","15:35","25 min"]], kort:true },
      { s:"Bij sport zie je vaak ook seconden. Dit is 1 uur, 26 minuten en 45 seconden.", scene:"beelden", a:[["dig","01:26:45"]], kort:true } ],
    oef:[ pick("kal","Welke datum is dinsdag in week 16?",["13 april","20 april","21 april"],1,{beeld:["kal",K3]}), kalD("Wat is de laatste dag van maart?",2027,3,31,{sla:true}), kalD("Het is 20 april. Welke dag is het over precies 1 maand?",2027,5,20), 
      tijd("duur","De les is om 16:20 klaar. Hij duurde 45 minuten. Hoe laat begon de les?",[15,35],{uit:["16:20 en 20 minuten terug is 16:00","16:00 en 25 minuten terug is 15:35"]}), duur("duur","Je vertrekt om 08:35 en komt aan om 10:50. Hoelang was je onderweg?",[2,15],UM,{sla:true,uit:["Van 08:35 naar 10:35 is 2 uur","Van 10:35 naar 10:50 is 15 minuten"]}),
      tijd("sec","De start is om 10:15:00. De winnaar doet er 1 uur, 20 minuten en 30 seconden over. Hoe laat is de finish?",[11,35,30],{uit:["10 uur en 1 uur is 11 uur","15 minuten en 20 minuten is 35 minuten","En nog 30 seconden: 11:35:30"]}), num("duur","De trein vertrekt om 17:42. Over hoeveel minuten is dat?",23,{unit:"min",beeld:["klok",5,19],uit:["Het is nu 17:19","Van 17:19 naar 17:42 is 23 minuten"]}) ],
    extra:[ kalN("In welke week valt 9 mei?",18,{uit:["9 mei is een zondag","Boven die kolom staat week 18"]}), kalD("Welke dag van de week is 1 mei?",2027,5,1), tijd("duur","Het feest begint om 14:15 en duurt 2 uur en 20 minuten. Hoe laat is het afgelopen?",[16,35],{uit:["14:15 en 2 uur erbij is 16:15","16:15 en 20 minuten erbij is 16:35"]}), duur("sec","De start is om 09:20:10 en de finish om 09:45:25. Hoelang duurde het?",[25,15],MS,{uit:["Van 20 naar 45 minuten is 25 minuten","Van 10 naar 25 seconden is 15 seconden"]}), num("duur","De trein moest om 11:36 komen. Hoeveel minuten is hij al te laat?",9,{unit:"min",beeld:["klok",11,45],uit:["Het is nu 11:45","Van 11:36 naar 11:45 is 9 minuten"]}) ],
    toets:[ pick("kal","Welke datum is zaterdag in week 14?",["3 april","10 april","11 april"],1,{beeld:["kal",K3]}), kalN("Het is 14 april. Over precies 1 maand is Noor jarig. In welke week is dat?",19,{uit:["Over 1 maand is het 14 mei","14 mei valt in week 19"]}), duur("duur","De wandeling begint om 10:20 en eindigt om 12:45. Hoelang duurt de wandeling?",[2,25],UM,{uit:["Van 10:20 naar 12:20 is 2 uur","Van 12:20 naar 12:45 is 25 minuten"]}), tijd("duur","De bus komt om 13:10 aan. De rit duurde 50 minuten. Hoe laat vertrok de bus?",[12,20],{uit:["13:10 en 10 minuten terug is 13:00","13:00 en 40 minuten terug is 12:20"]}), tijd("sec","Steeds 2 en een halve minuut vroeger: 18:00:00, 17:57:30, en dan?",[17,55,0],{uit:["17:57:30 en 2 minuten terug is 17:55:30","En nog 30 seconden terug is 17:55:00"]}) ]
  },
  d5a:{ dag:5, titel:"Alle trappen door elkaar", sub:"Lengte, gewicht en inhoud gemengd", klad:true,
    warm:[ num("gg-sprong","In 3 gelijke sprongen van 150.000 naar 600.000. Hoe groot is elke sprong?",150000,{beeld:["sprong",150000,600000,3],uit:["600.000 − 150.000 = 450.000","450.000 : 3 = 150.000"]}), schrijf("tweehonderdvierduizend zeven",204007) ],
    start:[ conv("lenk-klein",2.3,"km","m"), li(45,"cl","l"), gw(.6,"kg","g") ],
    uitleg:[
      { s:"Of het nu lengte, gewicht of inhoud is, de stukjes ervoor betekenen steeds hetzelfde. Kilo is duizend. Deci is een tiende, centi een honderdste, en milli een duizendste.", scene:"voorvoeg", kort:true },
      { s:"Kijk dus eerst: gaat het om meter, gram of liter? Pak dan de goede trap, en maak de sprongen.", scene:"spring", a:[45,"cl","l","inh"] },
      { s:"Moet je maten vergelijken? Reken alles om naar één maat. Neem de kleinste, dan heb je geen last van komma's.", scene:"lijstje", a:["0,8 m = 80 cm","75 cm","9 dm = 90 cm"], kort:true } ],
    oef:[ conv("lenk-klein",.05,"m","mm",{mode:3}), li(1250,"ml","l",{mode:3}), orde("mix-verg",LANG,["0,8 m","75 cm","9 dm"],[80,75,90],{uit:["75 cm","0,8 m = 80 cm","9 dm = 90 cm"]}), orde("mix-verg","Zet van weinig naar veel.",["0,5 l","45 cl","600 ml"],[500,450,600],{uit:["45 cl = 450 ml","0,5 l = 500 ml","600 ml"]}),
      num("mix-som","1,2 l + 35 cl = ... cl",155,{unit:"cl",s:"Hoeveel centiliter is 1,2 liter plus 35 centiliter?",uit:["1,2 l = 120 cl","120 cl + 35 cl = 155 cl"]}), pick("len-maat","80 cm = 0,8 ... Welke maat is weg?",["mm","dm","m"],2,{vast:true,s:"80 centimeter is 0,8, en dan is de maat weg. Welke maat is het?",uit:["80 cm = 8 dm","8 dm = 0,8 m"]}), pick("len-maat","450 ml = 4,5 ... Welke maat is weg?",["cl","dl","l"],1,{vast:true,s:"450 milliliter is 4,5, en dan is de maat weg. Welke maat is het?",uit:["450 ml = 45 cl","45 cl = 4,5 dl"]}),
      orde("mix-verg",LANG,["0,0006 km","0,07 dam","50 cm","4 dm"],[60,70,50,40],{uit:["4 dm = 40 cm","50 cm","0,0006 km = 60 cm","0,07 dam = 70 cm"]}) ],
    extra:[ conv("lenk-groot",35,"mm","cm",{mode:3}), li(6.5,"dl","ml",{mode:3}), gw(80,"g","kg",{mode:3}), orde("mix-verg",LANG,["1,5 hm","0,1 km","120 m"],[150,100,120],{uit:["0,1 km = 100 m","120 m","1,5 hm = 150 m"]}), orde("mix-verg","Zet van weinig naar veel.",["3 dl","0,25 l","35 cl"],[300,250,350],{uit:["0,25 l = 250 ml","3 dl = 300 ml","35 cl = 350 ml"]}), num("mix-som","2,1 dm + 35 mm = ... mm",245,{unit:"mm",s:"Hoeveel millimeter is 2,1 decimeter plus 35 millimeter?",uit:["2,1 dm = 210 mm","210 mm + 35 mm = 245 mm"]}), pick("len-maat","4,61 hm = 0,461 ... Welke maat is weg?",["km","dam","m"],0,{vast:true,s:"4,61 hectometer is 0,461, en dan is de maat weg. Welke maat is het?",uit:["Van hm naar km is 1 sprong omhoog","4,61 : 10 = 0,461"]}) ],
    toets:[ li(.35,"l","ml"), conv("lenk-groot",1640,"m","km"), orde("mix-verg",LANG,["6 dm","0,55 m","580 mm"],[600,550,580],{uit:["0,55 m = 550 mm","580 mm","6 dm = 600 mm"]}), num("mix-som","Een plank is 2,4 m lang. Je zaagt er 85 cm af. Hoeveel centimeter blijft er over?",155,{unit:"cm",uit:["2,4 m = 240 cm","240 cm − 85 cm = 155 cm"]}), pick("len-maat","0,3 kg = 300 ... Welke maat is weg?",["mg","g","kg"],1,{vast:true,s:"0,3 kilogram is 300, en dan is de maat weg. Welke maat is het?",uit:["Van kg naar g is 3 sprongen","0,3 × 1000 = 300"]}) ]
  },
  d5b:{ dag:5, titel:"Welk stuk is groter?", sub:"Breuken vergelijken en helen eruit halen",
    warm:[ groter("0,52","0,6"), zet(4,44) ],
    start:[ brG("1/3","1/4"), helen(7,3), brO(["1/2","1/5","1/3"]) ],
    uitleg:[
      { s:"Deel je een taart met 3 kinderen, dan krijg je een groter stuk dan met 4 kinderen. Dus 1/3 is meer dan 1/4.", scene:"beelden", a:[["stroken",[[1,3],[1,4]]]], kort:true },
      { s:"Zijn het meer stukken? Teken dan twee even lange stroken. 3/4 is langer dan 2/3, want er blijft een kleiner stukje over.", scene:"beelden", a:[["stroken",[[3,4],[2,3]]]], kort:true },
      { s:"Kijk ook naar de helft. 3/5 is meer dan een half, en 3/8 is minder dan een half. Dan weet je het meteen.", scene:"beelden", a:[["stroken",[[3,5],[1,2],[3,8]]]], kort:true },
      { s:"Hier zie je 5 stukken van 1/4. Dat is 5/4. 4 stukken zijn een hele taart, dus het is 1 1/4.", scene:"beelden", a:[["taart",5,4]], kort:true } ],
    oef:[ brG("2/5","1/2",{sla:true}), brG("5/6","7/8"), brG("3/8","2/5"), waar("br-groter","4/5 is evenveel als 8/10.",true,{strk:[[4,5],[8,10]]}), waar("br-groter","5/8 is minder dan 1/2.",false,{strk:[[5,8],[1,2]]}), helen(11,4), helen(17,5), num("br-helen","Hoeveel helen zijn 20/5?",4,{uit:["In 1 hele zitten 5 stukken","20 : 5 = 4"]}), brO(["3/4","2/5","5/8"]) ],
    extra:[ brG("3/4","7/10"), brG("1/8","1/7"), brG("2/3","3/4"), waar("br-groter","5/8 is meer dan 1/2 en minder dan 6/10.",false,{strk:[[1,2],[5,8],[6,10]]}), helen(15,6), helen(17,6), helen(14,6), pick("br-orde","Welke breuk ligt tussen 1/2 en 3/4?",["2/5","5/8","7/8"],1,{vast:true,strk:[[1,2],[5,8],[3,4]]}), brO(["3/10","3/8","1/4"]), brO(["7/10","4/5","2/3"]) ],
    toets:[ brG("2/3","5/8"), waar("br-groter","1/6 is minder dan 1/5 en minder dan 1/4.",true,{strk:[[1,6],[1,5],[1,4]]}), helen(13,5), helen(22,4), brO(["3/5","1/4","7/8"]) ]
  },
  d6a:{ dag:6, titel:"Een deel van alles", sub:"Rekenen met een deel van een geheel",
    warm:[ num("gg-samen","Hoeveel is het samen? 9 + 600.000 + 400 + 30.000",630409,{pos:true}), li(2.5,"dl","ml",{mode:3}) ],
    start:[ deel("1/4",200), deel("3/5",150), heelV("Je hebt 60 km gefietst. Dat is 2/3 van de route. Hoe lang is de hele route?","2/3",60,{unit:"km"}) ],
    uitleg:[
      { s:"Hoeveel is 3/4 van 200? Verdeel de strook eerst in 4 stukken. 200 gedeeld door 4 is 50.", scene:"beelden", a:[["strook",1,4,"50","200"]] },
      { s:"Je wilt er 3 van. 3 keer 50 is 150. Dus eerst delen, en dan keer.", scene:"beelden", a:[["strook",3,4,"150","200"]], kort:true },
      { s:"Soms weet je juist het deel. 3/4 is 90 punten. Deel eerst door 3, dan weet je dat 1/4 gelijk is aan 30 punten.", scene:"beelden", a:[["strook",3,4,"90","?"],["strook",1,4,"30","?"]], kort:true },
      { s:"Het geheel heeft 4 van die stukken. 4 keer 30 is 120 punten.", scene:"beelden", a:[["strook",4,4,"","120"]], kort:true } ],
    oef:[ deel("1/5",350,{sla:true}), deel("5/8",240), num("deel","Noor fietst in totaal 48 km. Ze heeft al 3/4 deel gefietst. Hoeveel kilometer is dat?",36,{unit:"km",beeld:["strook",3,4,"?","48 km"],uit:["48 : 4 = 12","3 × 12 = 36"]}), num("deel","Bij een spel kun je 240 punten halen. Je haalt 2/3 deel. Hoeveel punten zijn dat?",160,{beeld:["strook",2,3,"?","240"],uit:["240 : 3 = 80","2 × 80 = 160"]}),
      heelV("Er zijn 24 stoelen bezet. Dat is 3/8 van alle stoelen. Hoeveel stoelen zijn er in totaal?","3/8",24), heelV("We hebben 200 km gereden. Dat is 2/5 van de reis. Hoe lang is de hele reis?","2/5",200,{unit:"km"}), heelV("Sem heeft € 150 gespaard. Dat is 5/6 van de prijs van een tablet. Wat kost de tablet?","5/6",150,{euroh:1}) ],
    extra:[ deel("3/7",280), deel("3/10",180), deel("7/9",180), deel("4/6",420), heelV("Er zitten 180 mensen in de trein. Daarmee is 2/3 van de trein vol. Hoeveel mensen kunnen erin?","2/3",180), heelV("Je hebt 45 punten. Dat is 3/5 van alle punten. Hoeveel punten kun je halen?","3/5",45) ],
    toets:[ deel("3/8",480), deel("5/7",140), num("deel","Een touw is 250 cm lang. Je gebruikt 3/5 deel. Hoeveel centimeter is dat?",150,{unit:"cm",beeld:["strook",3,5,"?","250 cm"],uit:["250 : 5 = 50","3 × 50 = 150"]}), heelV("Er zijn 60 kaartjes verkocht. Dat is 3/4 van alle kaartjes. Hoeveel kaartjes waren er?","3/4",60), heelV("Lot heeft al 80 bladzijden gelezen. Dat is 2/5 van het boek. Hoeveel bladzijden heeft het boek?","2/5",80) ]
  },
  d6b:{ dag:6, titel:"Komma's onder elkaar", sub:"Kommagetallen optellen, aftrekken en wisselgeld", klad:true,
    warm:[ orde("kg-orde",KLEIN,["3,4","3,04","3,14"],[3.4,3.04,3.14]), gw(75,"g","kg",{mode:3}) ],
    start:[ num("kg-plus","Reken uit: 3,45 + 1,2",4.65,{onder:[["3,45","1,2"],"+"]}), num("kg-min","Reken uit: 5 − 1,35",3.65,{onder:[["5","1,35"],"−"]}), terug(17.6,[20]) ],
    uitleg:[
      { s:"Bij kommagetallen zet je de komma's recht onder elkaar. Mist er een cijfer? Zet er dan een nul neer.", scene:"cijferen", a:[["3,46","2,8"],"+"], kort:true },
      { s:"Begin achteraan. Is het 10 of meer? Dan schrijf je alleen het laatste cijfer op, en je onthoudt er 1.", scene:"cijferen", a:[["2,76","1,58"],"+"] },
      { s:"Bij min begin je ook achteraan. Kan het niet? Dan leen je er 1 van het cijfer links ernaast. Die is hier 10 waard.", scene:"cijferen", a:[["5,42","1,68"],"−"], kort:true },
      { s:"Bij wisselgeld kun je beter doortellen. Van € 16,75 naar € 17 is 25 cent. En dan nog 3 euro tot € 20.", scene:"lijstje", a:["€ 16,75 + € 0,25 = € 17","€ 17 + € 3 = € 20","terug: € 3,25"], kort:true } ],
    oef:[ cijf("kg-plus",["2,64","1,78"],"+",{sla:true}), cijf("kg-min",["4,2","1,75"],"−"), num("kg-min","Van een plank van 6,5 m zaag je 2,85 m af. Hoeveel meter blijft er over?",3.65,{unit:"m",onder:[["6,5","2,85"],"−"]}), cijf("kg-plus",["12,75","3,49","0,98","2,60"],"+",{t:"Hoeveel moet je betalen? Tel de kassabon op."}), num("kg-plus","Op je teller staat 28,4 km. Je fietst nog 13,75 km. Wat staat er dan op je teller?",42.15,{unit:"km",onder:[["28,4","13,75"],"+"]}),
      terug(52.3,[50,5]), munt(23.35,24), pick("geld","Je betaalt € 44,70 met € 50. Je krijgt dit terug. Klopt het?",["ja","nee"],1,{vast:true,beeld:["geld",[5,.2]],uit:["Je moet € 5,30 terugkrijgen","Dit is maar € 5,20"]}), num("kg-min","Welk cijfer staat onder de vlek?",2,{s:"Welk cijfer staat onder de vlek?",beeld:["vlek",["7,03","?,48"],"−","4,55"],uit:["7,03 − 4,55 = 2,48","Onder de vlek staat een 2"]}) ],
    extra:[ cijf("kg-plus",["1,564","2,38"],"+"), num("kg-plus","Reken uit: 0,586 + 2,75",3.336,{onder:[["0,586","2,75"],"+"]}), cijf("kg-min",["3,025","1,46"],"−"), num("kg-min","Van een rol lint van 15 m knip je 7,85 m af. Hoeveel meter blijft er over?",7.15,{unit:"m",onder:[["15","7,85"],"−"]}), terug(73.45,[50,20,10]), munt(28.3,29), num("geld","Het kost € 17,75. Je krijgt 25 cent terug. Hoeveel euro gaf je?",18,{euroh:1,uit:["€ 17,75 + € 0,25 = € 18"]}) ],
    toets:[ cijf("kg-plus",["3,86","2,475"],"+"), num("kg-min","Een hardloper loopt een ronde van 7,2 km. Hij heeft al 3,48 km gelopen. Hoeveel kilometer moet hij nog?",3.72,{unit:"km",onder:[["7,2","3,48"],"−"]}), cijf("kg-plus",["5,95","4,49","3,20","1,75"],"+",{t:"Hoeveel moet je betalen? Tel de kassabon op."}), terug(37.15,[20,20]), munt(41.45,42) ]
  },
  d7a:{ dag:7, titel:"Breuken samen", sub:"Gelijkwaardige breuken, optellen en aftrekken",
    warm:[ deel("2/3",90), helen(9,2) ],
    start:[ gelijk("1/2",8), brS("2/7","+","3/7"), brS("3/4","−","1/2") ],
    uitleg:[
      { s:"Deze stroken zijn even lang gekleurd. 1/2, 2/4 en 4/8 zijn dus evenveel. Dat noem je gelijkwaardig.", scene:"beelden", a:[["stroken",[[1,2],[2,4],[4,8]]]], kort:true },
      { s:"Zijn de noemers gelijk? Dan tel je alleen de tellers op. De noemer blijft staan, want de stukken blijven even groot.", scene:"beelden", a:[["stroken",[[2,8],[3,8],[5,8]]]] },
      { s:"Zijn de noemers niet gelijk? Knip dan de grote stukken in kleinere. 1/2 is evenveel als 3/6. En 3/6 plus 1/6 is 4/6.", scene:"lijstje", a:["1/2 + 1/6","3/6 + 1/6 = 4/6"], kort:true },
      { s:"Kijk of het antwoord kleiner kan. 4/6 is hetzelfde als 2/3. Deel boven en onder door hetzelfde getal.", scene:"beelden", a:[["stroken",[[4,6],[2,3]]]], kort:true } ],
    oef:[ { type:"multi", k:"br-gelijk", t:"Welke breuken zijn evenveel als 1/3? Kies er drie.", o:["2/6","3/8","4/12","2/9","5/15","1/6"], goed:[0,2,4], kies:3, strk:[[1,3],[2,6],[4,12],[5,15]] }, gelijk("3/4",16), brS("1/5","+","3/10",{sla:true}), brS("3/8","+","1/4"), brS("7/8","−","3/8"), brS("7/10","−","1/5"),
      { type:"breuk", k:"br-min", t:"In elke kan zit een deel van 1 liter. Samen is het precies 1 liter. Hoeveel zit er in de derde kan?", a:[1,3], beeld:["bekers",[[3,6],[1,6]]], uit:["3/6 + 1/6 = 4/6","6/6 − 4/6 = 2/6 = 1/3"] }, { type:"breuk", k:"br-plus", t:"Maak de rij af: 2/3, 1 1/3, 2, 2 2/3, ...", heel:3, a:[1,3], s:"Kijk naar de sprongen. Welk getal komt er na 2 2/3?", uit:["De sprong is steeds 2/3","2 2/3 + 2/3 = 2 4/3 = 3 1/3"] } ],
    extra:[ gelijk("4/16",4,{t:"Welke breuk met noemer 4 is evenveel als 4/16?"}), gelijk("1/8",16), brS("4/10","+","1/5"), brS("2/3","+","1/9"), brS("2/9","+","5/9"), brS("8/10","−","2/5"), brS("5/9","−","1/9"), brS("3/4","−","3/8") ],
    toets:[ gelijk("2/8",16), brS("1/6","+","1/2"), brS("3/10","+","2/5"), brS("7/8","−","1/4"), brS("5/6","−","1/3") ]
  },
  d7b:{ dag:7, titel:"Ongeveer goed", sub:"Schatten en grote ronde getallen",
    warm:[ num("geld","Het kost € 36,60. Je krijgt 40 cent terug. Hoeveel euro gaf je?",37,{euroh:1,uit:["€ 36,60 + € 0,40 = € 37"]}), leesD(18,24) ],
    start:[ schat(382,"+",214,400,200), genoeg("Je hebt € 12. Je koopt 6 pennen van € 1,95. Heb je genoeg?",true,["€ 1,95 is bijna € 2","6 × € 2 = € 12","Het kost iets minder, dus ja"]), num("rond-kd","Reken uit: 40 × 6000",240000,{uit:["Kleine som: 4 × 6 = 24","1 nul en 3 nullen: 240.000"]}) ],
    uitleg:[
      { s:"Schatten is rekenen met ronde getallen. 4012 plus 2987 is ongeveer 4000 plus 3000, dus 7000.", scene:"lijstje", a:["4012 + 2987","4000 + 3000 = 7000"], kort:true },
      { s:"Bij keer en delen maak je er ook ronde getallen van. 19 keer 410 is ongeveer 20 keer 400. De kleine som is 2 keer 4.", scene:"lijstje", a:["19 × 410","20 × 400","2 × 4 = 8, dus 8000"], kort:true },
      { s:"Bij geld let je op of de prijs er net boven of net onder zit. Is hij iets duurder dan je hebt afgerond, dan kom je net tekort.", scene:"lijstje", a:["4 × € 3,15","4 × € 3 = € 12","iets meer dan € 12"], kort:true },
      { s:"Bij grote ronde getallen gebruik je de kleine som. 30 keer 8000: 3 keer 8 is 24, en dan nog 4 nullen erachter.", scene:"lijstje", a:["30 × 8000","3 × 8 = 24","240.000"], kort:true },
      { s:"Bij delen haal je bij allebei evenveel nullen weg. 35.000 gedeeld door 700 is hetzelfde als 350 gedeeld door 7.", scene:"lijstje", a:["35.000 : 700","350 : 7","50"], kort:true } ],
    oef:[ schat(691,"−",208,700,200,{sla:true}), { type:"multi", k:"schat-pm", t:"Welke 2 getallen zijn samen ongeveer 500?", o:["187","312","421"], goed:[0,1], kies:2, uit:["187 is ongeveer 200","312 is ongeveer 300","200 + 300 = 500"] }, { type:"multi", k:"schat-pm", t:"Van welke 2 getallen is het verschil ongeveer 600?", o:["209","897","312"], goed:[1,2], kies:2, uit:["897 is ongeveer 900","312 is ongeveer 300","900 − 300 = 600"] },
      genoeg("Je hebt € 20. Je koopt 5 kaarsen van € 4,15. Heb je genoeg?",false,["€ 4,15 is ongeveer € 4","5 × € 4 = € 20","Het kost iets meer, dus nee"]), pick("schat-kd","Welke som past het best bij 32 × 58?",["30 × 50","30 × 60","40 × 60"],1,{vast:true,uit:["32 is ongeveer 30","58 is bijna 60"]}), num("schat-kd","Ongeveer hoeveel is 39 × 512? Reken met ronde getallen.",20000,{sla:true,uit:["40 × 500","4 × 5 = 20, dus 20.000"]}), num("schat-kd","In een theater zitten 410 mensen. Op elke rij zitten er 21. Hoeveel rijen zijn het ongeveer?",20,{uit:["410 is ongeveer 400, en 21 is ongeveer 20","400 : 20 = 20"]}),
      num("rond-pm","Een spel had 52.800 spelers. Er komen er 4700 bij. Hoeveel spelers zijn dat nu?",57500,{uit:["52.800 + 4000 = 56.800","56.800 + 700 = 57.500"]}), num("rond-kd","Reken uit: 36.000 : 900",40,{sla:true,uit:["360 : 9 = 40"]}), num("rond-pm","Wat staat er onder de vlek? 28.500 + ... = 34.000",5500,{s:"Hoeveel moet er bij 28.500 om 34.000 te krijgen?",uit:["34.000 − 28.500 = 5500"]}) ],
    extra:[ schat(308,"+",493,300,500), schat(912,"−",388,900,400), genoeg("Je hebt € 10. Je koopt 3 schriften van € 2,90. Heb je genoeg?",true,["€ 2,90 is bijna € 3","3 × € 3 = € 9","Dus ja"]), num("schat-kd","Ongeveer hoeveel is 3590 : 590? Reken met ronde getallen.",6,{uit:["3600 : 600 = 6"]}), num("rond-pm","Reken uit: 43.000 − 1600",41400,{uit:["43.000 − 1000 = 42.000","42.000 − 600 = 41.400"]}), num("rond-kd","1 doos weegt 700 gram. Hoeveel gram wegen 50 dozen?",35000,{unit:"g",uit:["7 × 5 = 35","2 nullen en 1 nul: 35.000"]}), num("rond-kd","Een fabriek maakt 24.000 koekjes. In elk pak zitten er 8. Hoeveel pakken zijn dat?",3000,{uit:["24 : 8 = 3","24.000 : 8 = 3000"]}), num("rond-kd","Reken uit: 6400 : 80",80,{uit:["640 : 8 = 80"]}), pick("schat-kd","Welke som past het best bij 6290 : 72?",["6000 : 80","6300 : 70","7000 : 80"],1,{vast:true,uit:["72 is ongeveer 70","6300 kun je mooi door 70 delen"]}),
      genoeg("6 stiften kosten samen € 5,95. Je wilt er 4 en hebt € 3. Heb je genoeg?",false,["€ 5,95 : 6 is bijna € 1 per stift","4 stiften kosten bijna € 4"]), schat(289,"+",97,300,100,{t:"Een step kost € 289 en een helm € 97. Hoeveel is dat samen ongeveer? Reken met honderdtallen."}) ],
    toets:[ schat(489,"+",312,500,300), genoeg("Je hebt € 15. Je koopt 3 ballen van € 5,10. Heb je genoeg?",false,["€ 5,10 is ongeveer € 5","3 × € 5 = € 15","Het kost iets meer, dus nee"]), num("schat-kd","Een sportveld is 21 m breed en 38 m lang. Hoeveel vierkante meter is dat ongeveer?",800,{unit:"m²",uit:["20 × 40 = 800"]}), num("rond-kd","300 kinderen lezen elk 400 bladzijden. Hoeveel bladzijden is dat samen?",120000,{uit:["3 × 4 = 12","4 nullen erachter: 120.000"]}), num("rond-pm","Een filmpje is 746.000 keer bekeken. Een ander filmpje 430.000 keer. Wat is het verschil?",316000,{uit:["746.000 − 400.000 = 346.000","346.000 − 30.000 = 316.000"]}) ]
  },
  d8a:{ dag:8, titel:"Eromheen en erin", sub:"Omtrek en oppervlakte",
    warm:[ orde("mix-verg",LANG,["35 cm","0,3 m","4 dm"],[35,30,40],{uit:["0,3 m = 30 cm","35 cm","4 dm = 40 cm"]}), brS("1/2","+","1/8") ],
    start:[ fig("omtrek",[[0,0],[8,0],[8,5],[0,5]],"cm",{uit:["8 + 5 + 8 + 5 = 26"]}), fig("opp",[[0,0],[9,0],[9,4],[0,4]],"cm",{uit:["9 × 4 = 36"]}), fig("opp",[[0,0],[3,0],[3,2],[6,2],[6,5],[0,5]],"m",{uit:["Verdeel in 3 × 5 en 3 × 3","15 + 9 = 24"]}) ],
    uitleg:[
      { s:"De omtrek is de lengte van de rand. Loop er helemaal omheen, en tel elke zijde op.", scene:"omloop", a:[[[0,0],[4,0],[4,2],[6,2],[6,5],[0,5]],"cm"], kort:true },
      { s:"De oppervlakte is hoeveel hokjes erin passen. Verdeel de figuur in rechthoeken, en doe lengte keer breedte.", scene:"beelden", a:[["figuur",[[0,0],[4,0],[4,2],[6,2],[6,5],[0,5]],"cm",[],{hok:1,deel:[[4,2,4,5]]}]], kort:true },
      { s:"Links is het 4 keer 5, dat is 20. Rechts 2 keer 3, dat is 6. Samen 26 vierkante centimeter.", scene:"som", a:["4 × 5 + 2 × 3","20 + 6","26 cm²"], kort:true },
      { s:"Mist er een maat? Kijk dan naar de overkant. Samen moeten de stukken even lang zijn.", scene:"beelden", a:[["figuur",[[0,0],[4,0],[4,3],[7,3],[7,5],[0,5]],"m",[2]]], kort:true } ],
    oef:[ { type:"raster", k:"opp", t:"Kleur een figuur met een oppervlakte van 8 cm².", a:8, sla:true }, { type:"raster", k:"opp", t:"Maak nu een andere vorm, ook met een oppervlakte van 8 cm². Geen rechthoek.", a:8, geenRecht:true },
      fig("omtrek",[[0,0],[5,0],[5,3],[8,3],[8,6],[0,6]],"cm",{uit:["5 + 3 + 3 + 3 + 8 + 6 = 28"]}), fig("opp",[[0,0],[5,0],[5,3],[8,3],[8,6],[0,6]],"cm",{uit:["Verdeel in 5 × 6 en 3 × 3","30 + 9 = 39"]}), fig("omtrek",[[0,0],[5,0],[5,2],[2,2],[2,4],[0,4]],"m",{weg:[2,4],uit:["De zijden zijn 5, 2, 3, 2, 2 en 4","Samen 18"]}), fig("opp",[[0,0],[3,0],[3,2],[7,2],[7,0],[10,0],[10,3],[0,3]],"cm",{uit:["Verdeel in 3 × 3, 4 × 1 en 3 × 3","9 + 4 + 9 = 22"]}) ],
    extra:[ fig("omtrek",[[0,0],[3,0],[3,2],[7,2],[7,0],[10,0],[10,3],[0,3]],"cm",{uit:["3 + 2 + 4 + 2 + 3 + 3 + 10 + 3 = 30"]}), fig("opp",[[0,0],[5,0],[5,2],[2,2],[2,4],[0,4]],"m",{uit:["Verdeel in 5 × 2 en 2 × 2","10 + 4 = 14"]}), fig("omtrek",[[0,0],[9,0],[9,6],[0,6]],"cm",{uit:["9 + 6 + 9 + 6 = 30"]}), fig("opp",[[0,0],[7,0],[7,6],[0,6]],"m",{uit:["7 × 6 = 42"]}) ],
    toets:[ fig("omtrek",[[0,0],[7,0],[7,5],[0,5]],"cm",{uit:["7 + 5 + 7 + 5 = 24"]}), fig("opp",[[0,0],[7,0],[7,5],[0,5]],"cm",{uit:["7 × 5 = 35"]}), fig("omtrek",[[2,0],[7,0],[7,3],[10,3],[10,6],[0,6],[0,4],[2,4]],"cm",{uit:["5 + 3 + 3 + 3 + 10 + 2 + 2 + 4 = 32"]}), fig("opp",[[2,0],[7,0],[7,3],[10,3],[10,6],[0,6],[0,4],[2,4]],"cm",{uit:["Verdeel in 2 × 2, 5 × 6 en 3 × 3","4 + 30 + 9 = 43"]}), fig("omtrek",[[0,0],[6,0],[6,3],[4,3],[4,5],[0,5]],"m",{weg:[2,5],uit:["De zijden zijn 6, 3, 2, 2, 4 en 5","Samen 22"]}) ]
  },
  d8b:{ dag:8, titel:"Keer onder elkaar", sub:"Cijferend vermenigvuldigen", klad:true,
    warm:[ schat(276,"+",418,300,400), { type:"multi", k:"schat-geld", t:"Je hebt € 20. Kies 3 dingen die je samen kunt betalen.", o:["pizza € 7,50","friet € 4,25","milkshake € 5,95","salade € 9,10"], kies:3, som:[7.5,4.25,5.95,9.1], tot:20, uit:["Bijvoorbeeld pizza, friet en milkshake","Dat is ongeveer 8 + 4 + 6 = 18 euro"] } ],
    start:[ cijf("cijf-keer",["231","3"],"×"), cijf("cijf-keer",["347","5"],"×"), num("cijf-keer","Een kaartje kost € 126. Je koopt er 4. Hoeveel euro kost dat samen?",504,{euroh:1,onder:[["126","4"],"×"]}) ],
    uitleg:[
      { s:"Begin achteraan. 3 keer 7 is 21. Schrijf de 1 op, en onthoud de 2. Bij de volgende tel je die 2 erbij.", scene:"cijferen", a:[["437","3"],"×"], kort:true },
      { s:"Je kunt het ook in stukken doen. Dan zie je goed wat je eigenlijk uitrekent.", scene:"lijstje", a:["3 × 400 = 1200","3 × 30 = 90","3 × 7 = 21","samen 1311"], kort:true } ],
    oef:[ cijf("cijf-keer",["264","3"],"×",{sla:true}), cijf("cijf-keer",["485","3"],"×"), cijf("cijf-keer",["627","7"],"×"), num("cijf-keer","Een vliegreis kost € 286 per persoon. Hoeveel euro kost het voor 6 personen?",1716,{euroh:1,onder:[["286","6"],"×"]}), num("cijf-keer","Welk cijfer staat onder de vlek?",4,{beeld:["vlek",["742","?"],"×","2968"],uit:["700 × 4 = 2800, dat past","742 × 4 = 2968"]}) ],
    extra:[ cijf("cijf-keer",["276","4"],"×"), cijf("cijf-keer",["349","6"],"×"), cijf("cijf-keer",["824","7"],"×"), num("cijf-keer","Welk getal staat onder de vlek?",274,{beeld:["vlek",["???","5"],"×","1370"],uit:["1370 : 5 = 274"]}) ],
    toets:[ cijf("cijf-keer",["318","6"],"×"), cijf("cijf-keer",["738","9"],"×"), cijf("cijf-keer",["462","7"],"×"), cijf("cijf-keer",["507","4"],"×"), num("cijf-keer","Een hotel kost € 145 per nacht. Hoeveel euro kosten 7 nachten?",1015,{euroh:1,onder:[["145","7"],"×"]}) ]
  },
  d8c:{ dag:8, titel:"Lezen wat er staat", sub:"Lijndiagrammen en beelddiagrammen",
    warm:[ pick("cijf-keer","Welke som met 3, 4, 6 en 9 is het grootst?",["943 × 6","963 × 4","643 × 9"],2,{uit:["943 × 6 = 5658","963 × 4 = 3852","643 × 9 = 5787"]}), { type:"breuk", k:"br-plus", t:"Elke rij is samen 2. Welk getal staat op het vraagteken?", heel:1, a:[1,4], beeld:["tabel",[["1/4","1/2","?"]],"samen 2"], uit:["1/4 + 1/2 = 3/4","2 − 3/4 = 1 1/4"] } ],
    start:[ ld("Wat was de hoogste temperatuur op woensdag?",21), bb("Hoeveel boeken heeft groep 7 gelezen?",90,{uit:["4 hele boekjes: 4 × 20 = 80","Een half boekje is 10","Samen 90"]}), ldp("Op welke 2 dagen was de hoogste temperatuur gelijk?",["ma en di","za en zo","do en vr"],1) ],
    uitleg:[
      { s:"Een lijndiagram laat zien hoe iets verandert. Gaat de lijn omhoog, dan stijgt het. Gaat hij omlaag, dan daalt het. Loopt hij recht, dan blijft het gelijk.", scene:"beelden", a:[["lijnd",L1]], kort:true },
      { s:"Kijk goed welke lijn je nodig hebt. Rood is de hoogste temperatuur, en blauw de laagste. Het verschil is de ruimte ertussen.", scene:"beelden", a:[["lijnd",L1]], kort:true },
      { s:"In een beelddiagram staat elk plaatje voor een aantal. Een half plaatje is de helft daarvan.", scene:"beelden", a:[["beeldd",BB]], kort:true } ],
    oef:[ ld("Hoeveel graden verschil was er op maandag tussen de hoogste en de laagste temperatuur?",11,{uit:["Hoogste 19, laagste 8","19 − 8 = 11"]}), ldp("Op welke dag was het verschil 12 graden?",["dinsdag","donderdag","zaterdag"],2,{uit:["Dinsdag: 22 − 11 = 11","Donderdag: 17 − 9 = 8","Zaterdag: 15 − 3 = 12"]}), num("diag-lijn","Wat was de laagste temperatuur op dinsdag?",-5,{min:1,unit:"°C",beeld:["lijnd",L2]}), bd("Hoeveel honden zijn er in Noord?",250,{uit:["2 hele: 200","1 halve: 50","Samen 250"]}), bd("Hoeveel katten meer dan honden zijn er in Zuid?",250,{uit:["Katten: 400, honden: 150","400 − 150 = 250"]}),
      num("diag-beeld","Vroeger leefden er 900.000 olifanten in een gebied. Dit zijn er nu. Met hoeveel is het gedaald?",350000,{beeld:["beeldd",{e:["olifant"],w:100000,l:["100.000 olifanten"],r:[["nu",5.5]]}],uit:["Nu: 5 × 100.000 en 50.000 is 550.000","900.000 − 550.000 = 350.000"]}) ],
    extra:[ ld("Wat was de laagste temperatuur op vrijdag?",4), ldp("Tussen welke dagen steeg de hoogste temperatuur?",["ma en di","wo en do","do en vr"],0), bd("Hoeveel dieren zijn er samen in Midden?",550,{uit:["Honden: 300, katten: 250","Samen 550"]}), pick("diag-beeld","Waar zijn de meeste honden?",["Noord","Midden","Zuid"],1,{vast:true,beeld:["beeldd",BD]}), bb("Hoeveel boeken hebben de groepen samen gelezen?",200,{uit:["60 + 90 + 50 = 200"]}) ],
    toets:[ ld("Hoeveel graden verschil was er op vrijdag tussen de hoogste en de laagste temperatuur?",10,{uit:["Hoogste 14, laagste 4","14 − 4 = 10"]}), num("diag-lijn","Hoeveel graden verschil was er op woensdag?",7,{unit:"°C",beeld:["lijnd",L2],uit:["Hoogste 4, laagste 3 onder nul","4 + 3 = 7"]}), bd("Hoeveel katten zijn er in alle wijken samen?",750,{uit:["100 + 250 + 400 = 750"]}), pick("diag-beeld","In welke wijk is het verschil tussen honden en katten 50?",["Noord","Midden","Zuid"],1,{vast:true,beeld:["beeldd",BD],uit:["Midden: 300 honden en 250 katten","300 − 250 = 50"]}), bb("Hoeveel boeken las groep 7 meer dan groep 8?",40,{uit:["90 − 50 = 40"]}) ]
  },
  d9a:{ dag:9, titel:"De grote toets, deel 1", sub:"12 vragen over alles", groot:1, fasen:["toets"], intro:"groot",
    toets:[ schrijf("vierhonderdzevenduizend dertig",407030), conv("lenk-klein",3.4,"km","m"), num("kg-min","Een touw is 12,5 m lang. Je knipt er 3,75 m af. Hoeveel meter blijft er over?",8.75,{unit:"m",onder:[["12,5","3,75"],"−"]}), brG("5/8","3/5"), gw(.45,"kg","g"), lees(6,52), num("deel","In een zaal zijn 280 stoelen. 3/4 deel is bezet. Hoeveel stoelen zijn bezet?",210,{uit:["280 : 4 = 70","3 × 70 = 210"]}), genoeg("Je hebt € 20. Je koopt 4 boeken van € 4,95. Heb je genoeg?",true,["€ 4,95 is bijna € 5","4 × € 5 = € 20","Het kost iets minder, dus ja"]),
      fig("opp",[[0,0],[3,0],[3,3],[8,3],[8,5],[0,5]],"m",{uit:["Verdeel in 3 × 5 en 5 × 2","15 + 10 = 25"]}), tijd("duur","De voorstelling begint om 14:35 en duurt 1 uur en 40 minuten. Hoe laat is het afgelopen?",[16,15],{uit:["14:35 en 1 uur erbij is 15:35","15:35 en 40 minuten erbij is 16:15"]}), ld("Hoeveel graden verschil was er op dinsdag tussen de hoogste en de laagste temperatuur?",11,{uit:["22 − 11 = 11"]}), cijf("cijf-keer",["426","7"],"×") ] },
  d9b:{ dag:9, titel:"De grote toets, deel 2", sub:"Nog 12 vragen over alles", groot:1, fasen:["toets"], intro:"groot2",
    toets:[ lijn("gg-plaats","Waar ligt 3.850.000?",3000000,4000000,100000,3850000), li(65,"cl","l"), orde("kg-orde",KLEIN,["5,2","5,02","5,19","5,021"],[5.2,5.02,5.19,5.021]), brS("1/4","+","3/8"), orde("mix-verg",LANG,["0,2 km","1500 dm","3 hm"],[200,150,300],{uit:["1500 dm = 150 m","0,2 km = 200 m","3 hm = 300 m"]}), helen(23,6), num("rond-kd","Reken uit: 42.000 : 700",60,{uit:["420 : 7 = 60"]}), terug(46.15,[50]),
      fig("omtrek",[[0,0],[6,0],[6,2],[9,2],[9,6],[0,6]],"cm",{uit:["6 + 2 + 3 + 4 + 9 + 6 = 30"]}), heelV("Je hebt 40 bladzijden gelezen. Dat is 2/3 van je boek. Hoeveel bladzijden heeft het boek?","2/3",40,{beeld:null}), kalD("Het is 3 april. Welke dag is het over precies 1 maand?",2027,5,3), over("inh-over","In een kan zit 1,5 l limonade. Je schenkt 4 glazen van 2 dl in. Hoeveel deciliter blijft er over?",7,"dl",["1,5 l = 15 dl","4 × 2 dl = 8 dl","15 dl − 8 dl = 7 dl"]) ] },
  d10a:{ dag:10, titel:"Nog even oefenen", sub:"Alleen wat jij nog lastig vond", fasen:["uitleg","oef","toets"], herstel:1, intro:"herstel", klad:true },
  d10b:{ dag:10, titel:"Klaar voor de toets", sub:"Acht vragen die je al kunt", fasen:["toets"], slot:1, intro:"slotb" }
});
DAGEN.splice(2,8,
  { t:"Gewicht en klokkijken", b:["d3a","d3b"] }, { t:"Inhoud, kalender en tijd", b:["d4a","d4b"] }, { t:"Alle maten en breuken", b:["d5a","d5b"] },
  { t:"Delen, komma's en geld", b:["d6a","d6b"] }, { t:"Breuken samen en schatten", b:["d7a","d7b"] }, { t:"Figuren, keersommen en grafieken", b:["d8a","d8b","d8c"] },
  { t:"De grote toets", b:["d9a","d9b"] }, { t:"Laatste puntjes", b:["d10a","d10b"] });
for (const [b,B] of Object.entries(BLOKKEN)) for (const f of ["warm","start","oef","extra","toets"]) (B[f]||[]).forEach((q,i)=>{ if (!q.id){ q.id=`${b}-${f}${i+1}`; Q[q.id]=q; } });

/* antwoorden en tekst voor de nieuwe vormen */
const cijferUit=q=>{ const D=Math.max(...q.r.map(x=>(x.split(",")[1]||"").length)), n=q.r.map(x=>Math.round(uitTekst(x)*10**D)); const v=q.op==="+"?n.reduce((a,b)=>a+b):q.op==="−"?n[0]-n[1]:n[0]*n[1]; return rond(v/10**(q.op==="×"?0:D)); };
const goedOud=goedAntwoord;
goedAntwoord=function(q){ return q.type==="cijfer"?cijferUit(q):q.type==="multi"?q.goed:q.type==="klok"||q.type==="breuk"?q.a:q.type==="velden"?q.f.map(f=>f.a):goedOud(q); };
