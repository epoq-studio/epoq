"use strict";
/* Rekenreis: opslag, stem, tekeningen, oefenvormen, verloop van een blok, start en overzicht. */

// ---------- opslag ----------
// Op epoq.studio: voortgang bij de Cloudflare-Worker, met een kopie in de browser. Elders: alleen de browser.
// Met ?proef wordt niets bewaard en staat alles open, zodat een ouder kan rondkijken.
const DEMO = !!window.REKEN_DEMO;          // aparte pagina /rekenreis om aan anderen te laten zien
const PROEF = DEMO || /[?&]proef/.test(location.search);
const API = !PROEF && /(^|\.)epoq\.studio$/.test(location.hostname) ? "https://reken.info-epoq.workers.dev" : null;
const LS = "rekenreis.v1";
const nieuw = name => ({ name:name||"", maat:null, klaar:{}, sk:{}, run:null, open:false, updated:0 });
const S = {
  id:null, p:nieuw(), vuil:false, t:null,
  async init(){
    if (PROEF){ this.p.open=true; if (!DEMO) this.p.maat={ naam:"Zip", kleur:0 }; return; }
    let l=null; try{ l=JSON.parse(localStorage.getItem(LS)||"null"); }catch(e){}
    if (l&&l.p){ this.id=l.id; this.p=l.p; }
    if (!API) return;
    try{
      const f=u=>fetch(API+u,{cache:"no-store",signal:AbortSignal.timeout?AbortSignal.timeout(7000):undefined}).then(r=>r.json());
      const lijst=await f("/profiles"); if (!lijst||!lijst[0]) return;
      this.id=lijst[0].id; const srv=await f("/p/"+this.id);
      if (srv&&srv.klaar&&(srv.updated||0)>=(this.p.updated||0)) this.p=srv; else if (this.p.updated) this.vuil=true;
      this.p.name=lijst[0].name; this.lokaal(); this.weg();
    }catch(e){ if (this.p.updated) this.vuil=true; }
  },
  lokaal(){ if (PROEF) return; try{ localStorage.setItem(LS,JSON.stringify({id:this.id,p:this.p})); }catch(e){} },
  bewaar(){ this.p.updated=Date.now(); this.lokaal(); this.vuil=true; clearTimeout(this.t); this.t=setTimeout(()=>this.weg(),1200); },
  async weg(k){ if (!API||!this.vuil||!this.id) return; const u=this.p.updated;
    try{ const body=JSON.stringify(this.p); const r=await fetch(API+"/p/"+this.id,{method:"PUT",body,headers:{"Content-Type":"application/json"},keepalive:!!k&&body.length<60000}); if (r.ok&&this.p.updated===u) this.vuil=false; }catch(e){} }
};
addEventListener("visibilitychange",()=>{ if (document.visibilityState==="hidden") S.weg(true); });
setInterval(()=>S.weg(),30000);

// ---------- hulpjes ----------
const $=s=>document.querySelector(s), app=$("#app");
const esc=t=>String(t).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const el=h=>{ const t=document.createElement("template"); t.innerHTML=h.trim(); return t.content.firstElementChild; };
const wacht=ms=>new Promise(r=>setTimeout(r,ms));
const IC={
  terug:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M15 4 7 12l8 8"/></svg>',
  luid:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9v6h4l5 4V5L8 9z" fill="currentColor"/><path d="M16.5 9a4 4 0 0 1 0 6M19 6.5a8 8 0 0 1 0 11"/></svg>',
  stil:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9v6h4l5 4V5L8 9z" fill="currentColor"/><path d="m17 9 5 6m0-6-5 6"/></svg>',
  wis:'<svg viewBox="0 0 28 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M9 4h15v16H9l-7-8z"/><path d="m13 9 6 6m0-6-6 6"/></svg>',
  ja:'<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="11" fill="#1f8f63"/><path d="m7 12.5 3.5 3.5L17 9" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  nee:'<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="11" fill="#ffc53d"/><path d="M12 6v7M12 17.4v.2" fill="none" stroke="#14293a" stroke-width="3" stroke-linecap="round"/></svg>'
};
const sterSvg=aan=>`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m12 1.8 3.1 6.6 7.2.9-5.3 5 1.4 7.1L12 17.9l-6.4 3.5L7 14.3l-5.3-5 7.2-.9z" fill="${aan?"#ffc53d":"#d5dfe6"}" stroke="${aan?"#c98f12":"#b4c3cd"}" stroke-width="1.2" stroke-linejoin="round"/></svg>`;
const sterren=n=>`<span class="sterretjes" role="img" aria-label="${n} van de 3 sterren">${[1,2,3].map(i=>sterSvg(i<=n)).join("")}</span>`;

// ---------- geluid en stem ----------
let AC=null;
function toon(f,d=.12,w=0,v=.07,vorm="triangle"){ if (Stem.uit||!AC) return; const o=AC.createOscillator(),g=AC.createGain(),t=AC.currentTime+w; o.type=vorm; o.frequency.value=f; g.gain.setValueAtTime(v,t); g.gain.exponentialRampToValueAtTime(.0001,t+d); o.connect(g).connect(AC.destination); o.start(t); o.stop(t+d+.02); }
const klank={ hop:i=>toon([330,392,440,523,587,659,784][Math.max(0,Math.min(6,i))],.16), goed:()=>{toon(523,.12);toon(784,.22,.1);}, fout:()=>toon(247,.2,0,.05), klaar:()=>[523,659,784,1047].forEach((f,i)=>toon(f,.25,i*.12)) };
const Stem={
  uit:false, lijst:{}, a:new Audio(), nr:0, laatste:"",
  async init(){ try{ this.lijst=await (await fetch("stem/lijst.json?v=3")).json(); }catch(e){ this.lijst={}; } },
  los(){ // eerste tik: geluid vrijgeven op de iPad
    if (this.vrij) return; this.vrij=true; try{ AC=new (window.AudioContext||window.webkitAudioContext)(); AC.resume(); }catch(e){}
    try{ this.a.src="data:audio/wav;base64,UklGRiQAAABXQVZFZm10IBAAAAABAAEARKwAAIhYAQACABAAZGF0YQAAAAA="; this.a.play().catch(()=>{}); }catch(e){}
  },
  stop(){ this.nr++; try{ this.a.pause(); }catch(e){} if (window.speechSynthesis) speechSynthesis.cancel(); document.body.classList.remove("praat-aan"); mond(false); },
  zeg(t){ // geeft een belofte die klaar is als de zin is uitgesproken (of niet kan)
    this.stop(); this.laatste=t; t=t&&spreek(t); const nr=this.nr; if (this.uit||!t) return Promise.resolve();
    return new Promise(ok=>{
      let af=false; const klaar=()=>{ if (af) return; af=true; if (nr===this.nr) mond(false); ok(); };
      setTimeout(klaar, 3000+t.length*110); mond(true);
      const zelf=()=>{ if (!window.speechSynthesis) return klaar(); const u=new SpeechSynthesisUtterance(t); u.lang="nl-NL"; u.rate=.95;
        const v=speechSynthesis.getVoices().filter(x=>/^nl[-_]NL/i.test(x.lang)); const b=v.find(x=>/premium|enhanced|verbeterd/i.test(x.name))||v[0]; if (b) u.voice=b;
        u.onend=u.onerror=klaar; speechSynthesis.speak(u); };
      const k=sleutel(t);
      if (this.lijst[k]){ this.a.onended=klaar; this.a.onerror=()=>{ if (nr===this.nr&&!af) zelf(); }; this.a.src="stem/"+k+".mp3"; this.a.play().catch(()=>{ if (nr===this.nr&&!af) klaar(); }); }
      else zelf();
    });
  }
};
document.addEventListener("pointerdown",()=>Stem.los(),{capture:true});
document.addEventListener("click",()=>Stem.los(),{capture:true});
function mond(aan){ document.querySelectorAll(".mond").forEach(m=>{ m.getAnimations&&m.getAnimations().forEach(a=>a.cancel()); if (aan&&m.animate) m.animate([{transform:"scaleY(.35)"},{transform:"scaleY(1.25)"},{transform:"scaleY(.6)"},{transform:"scaleY(1.1)"},{transform:"scaleY(.35)"}],{duration:620,iterations:Infinity}); }); }

// ---------- tekeningen ----------
const KLEUR=[["#ff6f52","#d64a30"],["#7ad9c0","#3fa88d"],["#ffc53d","#d0940f"],["#8fb8ff","#4f7fd1"],["#f59ac0","#cc5e8d"]];
function maatjeG(k=0){ const [a,b]=KLEUR[k]||KLEUR[0]; return `
  <g class="lijf"><path d="M60 26C58 12 70 6 78 10" fill="none" stroke="${b}" stroke-width="5" stroke-linecap="round"/><circle cx="80" cy="10" r="7" fill="#ffe9b8"/>
  <path d="M38 118q-4 14-14 16h24M82 118q4 14 14 16H72" fill="none" stroke="${b}" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M14 74Q2 80 4 94M106 74q12 6 10 20" fill="none" stroke="${b}" stroke-width="9" stroke-linecap="round"/>
  <path d="M60 24c32 0 48 22 48 52 0 32-20 48-48 48S12 108 12 76c0-30 16-52 48-52z" fill="${a}"/>
  <path d="M60 58c22 0 34 10 34 24S82 108 60 108 26 98 26 82s12-24 34-24z" fill="#fffdf7"/>
  <circle cx="45" cy="76" r="7.5" fill="#14293a"/><circle cx="75" cy="76" r="7.5" fill="#14293a"/><circle cx="47.5" cy="73" r="2.6" fill="#fff"/><circle cx="77.5" cy="73" r="2.6" fill="#fff"/>
  <ellipse class="mond" cx="60" cy="92" rx="8" ry="5" fill="#8a2b16" style="transform-box:fill-box;transform-origin:center;transform:scaleY(.5)"/>
  <circle cx="30" cy="42" r="4" fill="${b}"/><circle cx="90" cy="46" r="5" fill="${b}"/><circle cx="76" cy="36" r="3" fill="${b}"/></g>`; }
const maatjeSvg=(k,l)=>`<svg viewBox="-4 0 128 142" role="img" aria-label="${esc(l||"De gids")}">${maatjeG(k)}</svg>`;
const kleurNu=()=>S.p.maat?S.p.maat.kleur:0;
const PL=[["#ff9b6a","#e5703f"],["#7ad9c0","#4fb79c"],["#ffc53d","#e09d12"],["#a9c7ff","#7a9fe6"],["#f59ac0","#d8709b"],["#c6e07a","#9bbb48"],["#ffb0a0","#e67f6b"],["#8fd4ea","#5bb0cc"],["#ffd98a","#e3b04e"],["#d3c1f5","#a78fd8"]];
function bol(i,cls=""){ const [a,b]=PL[i%10], u="b"+i+Math.random().toString(36).slice(2,6);
  const s=[`<path d="M0 38q50 18 100 0v14q-50 18-100 0zM0 68q50 16 100 0v9q-50 16-100 0z" fill="${b}"/>`,`<circle cx="34" cy="36" r="11" fill="${b}"/><circle cx="66" cy="60" r="15" fill="${b}"/><circle cx="36" cy="74" r="7" fill="${b}"/>`,`<path d="M12 20q30 20 60 4t40 10v-40h-100zM0 74q26-16 50 0t60-6v40H0z" fill="${b}"/>`][i%3];
  const r=i%4===2?`<ellipse cx="50" cy="52" rx="48" ry="12" fill="none" stroke="#ffe9b8" stroke-width="5" transform="rotate(-16 50 50)" stroke-dasharray="118 74" stroke-dashoffset="8"/>`:"";
  return `<svg class="${cls}" viewBox="0 0 100 100" aria-hidden="true"><clipPath id="${u}"><circle cx="50" cy="50" r="38"/></clipPath><g clip-path="url(#${u})"><rect width="100" height="100" fill="${a}"/>${s}<path d="M88 12v76H50q40-30 26-76z" fill="#14293a" opacity=".13"/></g>${r}</svg>`; }
(function(){ let s="",r=7; const n=()=>(r=(r*16807)%2147483647)/2147483647; for (let i=0;i<120;i++) s+=`<circle cx="${(n()*1200).toFixed(0)}" cy="${(n()*900).toFixed(0)}" r="${(n()*1.8+.5).toFixed(1)}" fill="#ffe9b8" opacity="${(n()*.6+.2).toFixed(2)}"/>`;
  s+=`<circle cx="1130" cy="960" r="330" fill="#1b4f72"/><circle cx="1010" cy="780" r="34" fill="#164462"/><circle cx="1130" cy="720" r="20" fill="#164462"/>`; $("#sterren").innerHTML=s; })();

// de matentrap: treden van groot (links boven) naar klein (rechts onder)
function Trap(fam,o={}){
  const U=FAM[fam].units, N=U.length, W=112, H=36, T=118, VB=N*W;
  const y=i=>T+i*H, cx=i=>i*W+W/2;
  const svg=el(`<svg class="breed trap" viewBox="0 0 ${VB} ${T+N*H+40}" role="group" aria-label="Matentrap van ${FAM[fam].names[0]} tot ${FAM[fam].names[N-1]}">
    ${U.map((u,i)=>`<g class="tree" data-i="${i}"><rect x="${i*W+2}" y="${y(i)}" width="${W-4}" height="${(N-i)*H+36}" rx="10" fill="${["m","g","l"].includes(u)?"#ffc53d":["#cfe3f0","#e6f1f8"][i%2]}"/><text x="${cx(i)}" y="${y(i)+30}" text-anchor="middle" font-size="27" font-weight="600" fill="#14293a">${u}</text></g>`).join("")}
    <g class="bogen"></g><g class="pop"><g transform="translate(-27,-62) scale(.45)">${maatjeG(kleurNu())}</g><g class="bord"><rect x="-58" y="-106" width="116" height="38" rx="12" fill="#14293a"/><text y="-79" text-anchor="middle" font-size="25" font-weight="600" fill="#fff"></text></g></g></svg>`);
  const pop=svg.querySelector(".pop"), bt=pop.querySelector("text"), br=pop.querySelector("rect"), bogen=svg.querySelector(".bogen"); let at=0;
  const zet=(x,yy)=>pop.setAttribute("transform",`translate(${x},${yy})`);
  const api={ el:svg, U,
    plek(i){ at=i; zet(cx(i),y(i)); pop.style.display=""; return api; },
    leeg(){ pop.style.display="none"; return api; },
    getal(t){ const bord=pop.querySelector(".bord"); if (t==null){ bord.style.display="none"; return api; } bord.style.display=""; bt.textContent=t; const w=Math.max(70,t.length*15.5+26); let dx=0; const c=cx(at); if (c-w/2<4) dx=4-(c-w/2); if (c+w/2>VB-4) dx=VB-4-(c+w/2); br.setAttribute("x",dx-w/2); br.setAttribute("width",w); bt.setAttribute("x",dx); return api; },
    doel(i){ const r=svg.querySelector(`[data-i="${i}"] rect`); r.setAttribute("stroke","#ff6f52"); r.setAttribute("stroke-width","6"); return api; },
    boog(a,b,lab){ const l=Math.min(a,b), x1=cx(a),x2=cx(b), y1=y(a)-4,y2=y(b)-4, top=y(l)-30; 
      bogen.insertAdjacentHTML("beforeend",`<path d="M${x1} ${y1}Q${(x1+x2)/2} ${top-26} ${x2} ${y2}" fill="none" stroke="#ff6f52" stroke-width="5" stroke-linecap="round"/><text x="${(x1+x2)/2}" y="${.25*(y1+y2)+.5*(top-26)-9}" text-anchor="middle" font-size="21" font-weight="600" fill="#c2452b">${lab||""}</text>`); return api; },
    wis(){ bogen.innerHTML=""; return api; },
    async hop(i){ const a=at,x0=cx(a),y0=y(a),x1=cx(i),y1=y(i),t0=performance.now(),D=420; klank.hop(a<i?i:i); at=i;
      await new Promise(ok=>{ const f=n=>{ if (!svg.isConnected) return ok(); const p=Math.min(1,(n-t0)/D); zet(x0+(x1-x0)*p, y0+(y1-y0)*p-Math.sin(p*Math.PI)*46); p<1?requestAnimationFrame(f):ok(); }; requestAnimationFrame(f); }); return api; },
    tik(fn){ svg.querySelectorAll(".tree").forEach(g=>{ g.style.cursor="pointer"; g.setAttribute("tabindex","0"); g.setAttribute("role","button"); g.setAttribute("aria-label",FAM[fam].names[g.dataset.i]); g.onclick=()=>fn(+g.dataset.i); g.onkeydown=e=>{ if (e.key==="Enter"||e.key===" ") fn(+g.dataset.i); }; }); return api; },
    get at(){ return at; } };
  return api.leeg();
}
async function trapVoor(t,q,ms=950){ // laat de hele omrekening zien
  const f=t.U.indexOf(q.van), n=t.U.indexOf(q.naar), d=n>f?1:-1; let v=q.v;
  t.wis().plek(f).getal(fmt(v)).doel(n); await wacht(ms);
  for (let i=f;i!==n;i+=d){ if (!t.el.isConnected) return; t.boog(i,i+d,d>0?"×10":":10"); await t.hop(i+d); v=rond(v*(d>0?10:.1)); t.getal(fmt(v)); await wacht(ms); }
}
function posTabel(txt,hl){ // txt: cijfers; toont ze in vakjes met HD TD D H T E
  const K=["MLD","","HM","TM","M","","HD","TD","D","","H","T","E"]; const ds=String(txt); const need=Math.max(ds.length,6); const kol=K.slice(need>9?0:need>7?2:need>6?4:6); 
  let i=ds.length-1; const cells=[]; for (let c=kol.length-1;c>=0;c--){ if (kol[c]==="") cells.unshift(`<td class="gat">${i>=0?".":""}</td>`); else { cells.unshift(`<td class="${hl!=null&&i===hl?"hl":""}">${i>=0?ds[i]:""}</td>`); i--; } }
  return `<table class="pos"><tr>${kol.map(k=>k?`<th>${k}</th>`:`<td class="gat"></td>`).join("")}</tr><tr>${cells.join("")}</tr></table>`;
}
function LijnSvg(q,o={}){ // getallenlijn met streepjes; o.tik: marker te plaatsen
  const X0=85,X1=815,n=Math.round((q.max-q.min)/q.stap), x=v=>X0+(v-q.min)/(q.max-q.min)*(X1-X0);
  let s=`<line x1="30" y1="110" x2="870" y2="110" stroke="#14293a" stroke-width="4" stroke-linecap="round"/>`;
  for (let i=0;i<=n;i++){ const g=i===0||i===n, m=i===n/2; s+=`<line x1="${x(q.min+i*q.stap)}" x2="${x(q.min+i*q.stap)}" y1="${g?90:m?95:99}" y2="${g?130:m?125:121}" stroke="#14293a" stroke-width="${g?5:3}" stroke-linecap="round"/>`; }
  s+=`<text x="${X0}" y="166" text-anchor="middle" font-size="26" font-weight="600" fill="#14293a">${fmt(q.min)}</text><text x="${X1}" y="166" text-anchor="middle" font-size="26" font-weight="600" fill="#14293a">${fmt(q.max)}</text>`;
  const svg=el(`<svg class="breed ${o.tik?"lijnsvg":""}" viewBox="0 0 900 180" role="${o.tik?"slider":"img"}" ${o.tik?`tabindex="0" aria-valuemin="${q.min}" aria-valuemax="${q.max}"`:""} aria-label="Getallenlijn van ${fmt(q.min)} tot ${fmt(q.max)}">${s}<g class="mk" style="display:none"><path d="M0 104 L-17 72 A21 21 0 1 1 17 72 Z" fill="#ff6f52"/><circle cy="60" r="8" fill="#fffdf7"/></g><g class="gd" style="display:none"><path d="M0 104 L-17 72 A21 21 0 1 1 17 72 Z" fill="#1f8f63"/><circle cy="60" r="8" fill="#fffdf7"/><text y="28" text-anchor="middle" font-size="26" font-weight="600" fill="#1f8f63"></text></g></svg>`);
  let w=null; const mk=svg.querySelector(".mk"), h=q.stap/2, zet=v=>{ w=rond(Math.max(q.min,Math.min(q.max,Math.round((v-q.min)/h)*h+q.min))); mk.style.display=""; mk.setAttribute("transform",`translate(${x(w)},0)`); o.tik&&o.tik(w); };
  let vast=false;
  if (o.tik){ const uit=e=>{ if (vast) return; const p=svg.getBoundingClientRect(); zet(q.min+((e.clientX-p.left)/p.width*900-X0)/(X1-X0)*(q.max-q.min)); };
    svg.addEventListener("pointerdown",e=>{ try{ svg.setPointerCapture(e.pointerId); }catch(_){} uit(e); }); svg.addEventListener("pointermove",e=>{ if (e.buttons) uit(e); });
    svg.addEventListener("keydown",e=>{ if (vast) return; if (e.key==="ArrowRight") zet((w??q.min)+h); if (e.key==="ArrowLeft") zet((w??q.min)-h); }); }
  return { el:svg, get w(){ return w; }, vast(b){ vast=b; }, goed(v){ const g=svg.querySelector(".gd"); g.style.display=""; g.setAttribute("transform",`translate(${x(v)},0)`); g.querySelector("text").textContent=fmt(v); } };
}
function klad(q){ // zo ziet het er op papier uit
  const U=FAM[q.fam||"len"].units,f=U.indexOf(q.van),n=U.indexOf(q.naar),d=n>f?1:-1; let s="",v=q.v; const x=i=>70+i*100;
  U.forEach((u,i)=>s+=`<text x="${x(i)}" y="128" text-anchor="middle" font-size="42" style="font-family:var(--hand)" fill="#1c3f86">${u}</text>`);
  s+=`<text x="${x(f)}" y="188" text-anchor="middle" font-size="42" style="font-family:var(--hand)" fill="#1c3f86">${fmt(v)}</text>`;
  for (let i=f;i!==n;i+=d){ v=rond(v*(d>0?10:.1)); s+=`<path d="M${x(i)} 88Q${(x(i)+x(i+d))/2} 26 ${x(i+d)} 88" fill="none" stroke="#c2452b" stroke-width="4" stroke-linecap="round"/><text x="${(x(i)+x(i+d))/2}" y="44" text-anchor="middle" font-size="31" style="font-family:var(--hand)" fill="#c2452b">${d>0?"×10":":10"}</text><text x="${x(i+d)}" y="188" text-anchor="middle" font-size="42" style="font-family:var(--hand)" fill="#1c3f86">${fmt(v)}</text>`; }
  let r=""; for (let i=0;i<=22;i++) r+=`<path d="M${i*33+7} 6V224" stroke="#cfe0ee"/>`; for (let i=0;i<=6;i++) r+=`<path d="M6 ${i*33+14}H736" stroke="#cfe0ee"/>`;
  return el(`<svg class="breed" viewBox="0 0 742 236" role="img" aria-label="Voorbeeld van het kladblaadje"><rect x="4" y="4" width="734" height="224" rx="6" fill="#fff" stroke="#a9bccb" stroke-width="2"/>${r}${s}</svg>`);
}

// ---------- scènes bij de uitleg ----------
const SCENE={
  trap(w){ const t=Trap("len"); w.append(t.el); (async()=>{ await wacht(1800); for (let i=0;i<7;i++){ if (!t.el.isConnected) return; i?await t.hop(i):t.plek(0).getal(null); await wacht(260); } })(); },
  ezel(w){ w.append(el(`<div class="ezel">${["Kan","Het","Dametje","Met","De","Centimeter","Meten"].map((x,i)=>`<div><span><b>${x[0]}</b>${x.slice(1)}</span><small>${FAM.len.units[i]}</small></div>`).join("")}</div>`)); },
  spring(w,[v,van,naar,fam]){ const t=Trap(fam||"len"); w.append(t.el); t.plek(t.U.indexOf(van)).getal(fmt(v)); (async()=>{ await wacht(1500); trapVoor(t,{v,van,naar},1100); })(); },
  klad(w,[v,van,naar,fam]){ w.append(klad({v,van,naar,fam})); },
  groepen(w,[g,namen]){ const G=g.split("."), N=["miljard","miljoen","duizend",""].slice(-G.length); w.append(el(`<div class="groepen">${G.map((x,i)=>`<div class="groep"><b>${x}${i<G.length-1?".":""}</b><span>${namen?N[i]:""}</span></div>`).join("")}</div>`)); },
  postabel(w,[g]){ const d=el(`<div></div>`); w.append(d); const s=String(g); (async()=>{ d.innerHTML=posTabel(""); await wacht(4200); for (let i=1;i<=s.length;i++){ if (!d.isConnected) return; d.innerHTML=posVul(s,i); klank.hop(i-1); await wacht(480); } })(); },
  getallenlijn(w,[min,max,stap,a]){ const l=LijnSvg({min,max,stap}); w.append(l.el); setTimeout(()=>l.goed(a),2600); },
  komma(w,[r]){ const d=el(`<div class="kommar">${r.map(([a,b])=>`<div><span>${a.replace(",","<em>,</em>")}</span><small>${b}</small></div>`).join("")}</div>`); w.append(d); [...d.children].forEach((x,i)=>setTimeout(()=>{ x.classList.add("aan"); if (x.isConnected) klank.hop(i); },500+i*1300)); },
  som(w,r){ const d=el(`<div class="kommar" style="justify-items:center">${r.map((a,i)=>`<div style="display:block">${i?"= ":""}${a}</div>`).join("")}</div>`); w.append(d); [...d.children].forEach((x,i)=>setTimeout(()=>x.classList.add("aan"),300+i*1500)); },
  vergelijk(w,[a,b,st]){ const c=x=>uitTekst(x)*100; const h=x=>st&&x.length===4&&x.endsWith("0")?x.slice(0,3)+"<em>0</em>":x; const d=el(`<div class="verg">${[a,b].map(x=>`<div class="vergr"><span>${h(x)}</span><i><b></b></i></div>`).join("")}</div>`); w.append(d); if (st===2) setTimeout(()=>d.querySelectorAll("b").forEach((x,i)=>x.style.width=c([a,b][i])+"%"),500); else d.querySelectorAll("i").forEach(i=>i.style.visibility="hidden"); },
  cijfers(w,[a,b]){ const L=Math.max(a.length,b.length), p=x=>x.padEnd(L,"0"); const rij=x=>`<tr>${[...p(x)].map((c,i)=>c===","?`<td class="gat">,</td>`:`<td data-i="${i}" ${i>=x.length?'style="color:#ff6f52"':""}>${c}</td>`).join("")}</tr>`; const d=el(`<table class="pos">${rij(a)}${rij(b)}</table>`); w.append(d); (async()=>{ await wacht(1500); for (let i=0;i<L;i++){ if (a[i]===",") continue; const t=d.querySelectorAll(`[data-i="${i}"]`); if (!d.isConnected) return; t.forEach(x=>x.style.background="#ffe3a3"); await wacht(1100); if (p(a)[i]!==p(b)[i]){ t[p(a)[i]>p(b)[i]?0:1].style.background="#7ad9c0"; break; } t.forEach(x=>x.style.background=""); } })(); }
};
function posVul(s,n){ // vul van links naar rechts, met vaste plaatsen
  const t=el(`<div>${posTabel(s)}</div>`); let i=0; t.querySelectorAll("tr:nth-child(2) td").forEach(c=>{ if (c.classList.contains("gat")){ if (i>=n) c.textContent=""; } else if (c.textContent){ if (i>=n) c.textContent=""; i++; } }); return t.innerHTML; }

// ---------- antwoordvormen: elk geeft {el, klaar(), waarde(), kleur(goed), vast(b), leeg()} ----------
function vormNum(q,op){
  let t=""; const eenheid=q.type==="conv"?q.naar:(q.unit||""), euro=q.euro||q.euroh?"€ ":""; let neg=""; 
  const e=el(`<div class="numrij"><div class="kast"></div><div class="toetsen">${["1","2","3","4","5","6","7","8","9",q.min?"−":",","0","wis"].map(k=>`<button type="button" data-k="${k}" aria-label="${k===","?"komma":k==="−"?"min":k}">${k==="wis"?IC.wis:k}</button>`).join("")}</div></div>`);
  const kast=e.querySelector(".kast"); let vast=false,kl="";
  const mooi=()=>{ let [h,d]=t.split(","); if (h.length>4) h=h.replace(/\B(?=(\d{3})+$)/g,"."); return t.includes(",")?h+","+d:h; };
  const teken=()=>{ kast.innerHTML = q.pos ? posTabel(t) : `<div class="antw ${kl}"><span>${euro}${neg}${mooi()}</span>${vast?"":'<span class="cur"></span>'}<small>${eenheid}</small></div>`; if (q.pos) kast.querySelectorAll("td:not(.gat)").forEach(c=>{ if (kl) c.style.background=kl==="g"?"var(--goedz)":"var(--foutz)"; }); };
  const druk=k=>{ if (vast) return; if (k==="−") neg=neg?"":"−"; else if (k==="wis") t=t.slice(0,-1); else if (k===","){ if (q.pos||t.includes(",")) return; t=(t||"0")+","; } else if (t.replace(",","").length<10) t=(t==="0"?"":t)+k; kl=""; teken(); op(t!==""&&!t.endsWith(",")); };
  e.querySelectorAll("[data-k]").forEach(b=>b.onclick=()=>druk(b.dataset.k)); teken();
  e._toets=ev=>{ if (/^[0-9]$/.test(ev.key)) druk(ev.key); else if (ev.key===","||ev.key===".") druk(","); else if (ev.key==="Backspace") druk("wis"); };
  const W=()=>rond(parseFloat(t.replace(",","."))*(neg?-1:1)); return { el:e, waarde:W, toon:()=>euro+neg+mooi()+(eenheid?" "+eenheid:""), goed:()=>Math.abs(W()-goedAntwoord(q))<1e-9, kleur(g){ kl=g?"g":"f"; teken(); }, vast(b){ vast=b; e.querySelector(".toetsen").style.visibility=b?"hidden":""; teken(); }, leeg(){ t=""; neg=""; kl=""; teken(); op(false); } };
}
function vormPick(q,op){ let w=null,vast=false; const v=q.vast?q.o.map((_,i)=>i):hussel(q.o.map((_,i)=>i),q.id);
  const e=el(`<div class="keuzes">${v.map(i=>`<button type="button" class="keus" data-i="${i}" aria-pressed="false">${q.o[i].klok?klokS(...q.o[i].klok):H(q.o[i])}</button>`).join("")}</div>`); if (q.klein) e.classList.add("compact"); const K=[...e.children];
  K.forEach(b=>b.onclick=()=>{ if (vast) return; w=+b.dataset.i; K.forEach(x=>{ x.className="keus"+(x===b?" aan":""); x.setAttribute("aria-pressed",x===b); }); op(true); });
  return { el:e, waarde:()=>w, toon:()=>q.o[w].klok?tijdW(...q.o[w].klok):q.o[w], goed:()=>w===goedAntwoord(q), kleur(g){ K.find(x=>+x.dataset.i===w).classList.add(g?"g":"f"); }, vast(b){ vast=b; }, leeg(){ w=null; K.forEach(x=>x.className="keus"); op(false); } }; }
function vormOrde(q,op){ let rij=[],vast=false; const v=hussel(q.o.map((_,i)=>i),q.id);
  const e=el(`<div style="display:grid;gap:26px;width:100%"><div class="vakjes"></div><div class="keuzes"></div></div>`); const [V,K]=e.children;
  const teken=kl=>{ V.innerHTML=q.o.map((_,i)=>`<button type="button" class="vak ${rij[i]!=null?"vol":""} ${kl||""}" data-i="${i}" aria-label="${rij[i]!=null?esc(q.o[rij[i]])+", terugleggen":"Leeg vak "+(i+1)}">${rij[i]!=null?H(q.o[rij[i]]):i+1}</button>`).join("");
    V.querySelectorAll(".vak:not(.vol)").forEach(x=>x.style.color="#a9bccb");
    K.innerHTML=v.map(i=>`<button type="button" class="keus" data-i="${i}" style="${rij.includes(i)?"visibility:hidden":""}">${H(q.o[i])}</button>`).join("");
    K.querySelectorAll("button").forEach(b=>b.onclick=()=>{ if (vast) return; rij.push(+b.dataset.i); klank.hop(rij.length); teken(); op(rij.length===q.o.length); });
    V.querySelectorAll(".vol").forEach(b=>b.onclick=()=>{ if (vast) return; rij.splice(+b.dataset.i,1); teken(); op(false); }); };
  teken(); const g=goedAntwoord(q);
  return { el:e, waarde:()=>rij, toon:()=>rij.map(i=>q.o[i]).join(" – "), goed:()=>rij.length===g.length&&rij.every((x,i)=>x===g[i]), kleur(x){ teken(x?"g":"f"); }, vast(b){ vast=b; }, leeg(){ rij=[]; teken(); op(false); } }; }
function vormLijn(q,op){ const l=LijnSvg(q,{tik:()=>op(true)}); return { el:l.el, waarde:()=>l.w, toon:()=>l.w==null?"":fmt(l.w), goed:()=>Math.abs(l.w-q.a)<q.stap/10, kleur(){}, vast:b=>l.vast(b), leeg(){ }, l }; }
function hussel(a,zaad){ let r=sleutel(zaad||"x").split("").reduce((s,c)=>(s*31+c.charCodeAt(0))%9973,7); a=[...a]; for (let i=a.length-1;i>0;i--){ r=(r*7919+13)%9973; const j=r%(i+1); [a[i],a[j]]=[a[j],a[i]]; } return a; }
const VORM={ conv:vormNum, num:vormNum, pick:vormPick, orde:vormOrde, lijn:vormLijn };

// ---------- uitwerking laten zien ----------
function uitwerking(q){ // element met het goede antwoord en hoe je eraan komt
  const x=extraUitwerking(q); if (x) return x;
  const d=el(`<div style="display:grid;gap:12px;justify-items:center;width:100%"></div>`), g=goedAntwoord(q);
  if (q.type==="conv"){ const t=Trap(q.fam); d.append(t.el); trapVoor(t,q); }
  else if (q.pos) d.innerHTML=posTabel(q.a);
  else if (q.cijfer!=null){ const s=q.getal.replace(/\./g,""); d.innerHTML=posTabel(s,s.indexOf(String(q.cijfer)))+`<p class="regels">De ${q.cijfer} is <b>${fmt(q.a)}</b> waard.</p>`; }
  else if (q.type==="lijn"){ const l=LijnSvg(q); l.goed(q.a); d.append(l.el); d.append(el(`<p class="regels">Elk streepje is ${fmt(q.stap)}.</p>`)); }
  else if (q.uit) d.innerHTML=`<p class="regels">${q.uit.map(H).join("<br>")}</p>`+(q.type==="pick"?`<p class="regels"><b>${esc(q.o[g])}</b></p>`:"");
  else if (q.groter||q.type==="orde"&&/,/.test(q.o.join())){ const o=q.type==="orde"?g.map(i=>q.o[i]):q.o; const L=Math.max(...o.map(x=>((x.split(" ")[0].split(",")[1])||"").length)); const lang=x=>{ const [n,e]=x.split(" "); const [h,dd=""]=n.split(","); return `${h},${dd}<span style="color:#ff6f52">${"0".repeat(L-dd.length)}</span>${e?" "+e:""}`; }; d.innerHTML=`<p class="regels" style="font-size:30px">${o.map((x,i)=>q.groter&&i===g?`<b>${lang(x)}</b>`:lang(x)).join("<br>")}</p>`; }
  else if (q.doel) d.innerHTML=`<p class="regels">${q.o.map((x,i)=>`${i===g?"<b>":""}${esc(x)} zit er ${fmt(Math.abs(uitTekst(x)-uitTekst(q.doel)))} vanaf${i===g?"</b>":""}`).join("<br>")}</p>`;
  else if (q.type==="orde") d.innerHTML=`<p class="regels" style="font-size:30px">${g.map(i=>esc(q.o[i])).join("<br>")}</p>`;
  else if (q.type==="pick") d.innerHTML=`<p class="regels"><b>${esc(q.o[g])}</b></p>`+(q.k==="gg-woord"?`<p class="regels">1000 is duizend<br>1.000.000 is een miljoen<br>1.000.000.000 is een miljard</p>`:"");
  return d;
}
const goedTekst=q=>{ const x=antwoordTekst(q); if (x) return x; const g=goedAntwoord(q); return q.type==="conv"?fmt(g)+" "+q.naar:q.type==="pick"?q.o[g]:q.type==="orde"?g.map(i=>q.o[i]).join(" – "):fmt(g)+(q.unit?" "+q.unit:""); };
function duid(q,a){ // welk soort fout bij omrekenen?
  if (q.type!=="conv"||!a) return "anders"; const g=goedAntwoord(q), l=Math.log10(a/g), n=Math.log10(g/q.v), r=Math.round(l);
  if (Math.abs(l-r)>1e-6) return "anders"; if (Math.abs(l+2*n)<1e-6) return "kant"; if (n>0?r<=-n:r>=-n) return "kant"; return (n>0?r>0:r<0)?"veel":"weinig"; }

// ---------- blokscherm ----------
let sessie=0, V={};
const FASEN=[["start","Start"],["uitleg","Uitleg"],["oef","Oefenen"],["toets","Toets"]];
function blokScherm(){
  app.innerHTML=`${proefBalk()}<div class="balk"><button class="rond" id="terug" aria-label="Stoppen en naar de start">${IC.terug}</button><div class="fasen">${FASEN.map(([k,n])=>`<div class="fase" data-f="${k}"><i><b></b></i>${n}</div>`).join("")}</div><button class="rond" id="dempen" aria-label="Geluid aan of uit">${Stem.uit?IC.stil:IC.luid}</button></div>
  <div class="blok"><div class="gids"><div class="praat"><span id="zin" aria-live="polite"></span><button type="button" id="nogeens">${IC.luid} Nog een keer</button></div><div class="maatje">${maatjeSvg(kleurNu(),S.p.maat&&S.p.maat.naam)}</div></div>
  <div class="vel"><div class="vraag" id="vraag"></div><div class="werk" id="werk"></div><div class="meld" id="meld" role="status"></div><div class="onder" id="onder"></div></div></div>`;
  V={ zin:$("#zin"), vraag:$("#vraag"), werk:$("#werk"), meld:$("#meld"), onder:$("#onder") };
  $("#terug").onclick=()=>{ sessie++; Stem.stop(); start(); };
  $("#nogeens").onclick=()=>Stem.zeg(Stem.laatste);
  dempKnop();
}
function dempKnop(){ const d=$("#dempen"); if (d) d.onclick=()=>{ Stem.uit=!Stem.uit; if (Stem.uit) Stem.stop(); d.innerHTML=Stem.uit?IC.stil:IC.luid; }; }
function zeg(t){ if (V.zin) V.zin.innerHTML=H(t); return Stem.zeg(t); }
function leeg(){ V.vraag.textContent=""; V.werk.innerHTML=""; V.werk.className="werk"; V.meld.className="meld"; V.meld.textContent=""; V.onder.innerHTML=""; }
function meld(t,s){ V.meld.className="meld "+s; V.meld.innerHTML=H(t); }
function knop(t,cls=""){ const b=el(`<button type="button" class="knop ${cls}">${esc(t)}</button>`); V.onder.append(b); return b; }
const klik=(...bs)=>new Promise(ok=>bs.forEach((b,i)=>b.addEventListener("click",()=>{ if (!b.disabled) ok(i); },{once:false})));
function balkje(f,p){ FASEN.forEach(([k],i)=>{ const e=$(`[data-f="${k}"]`), nu=FASEN.findIndex(x=>x[0]===f); e.classList.toggle("nu",i===nu); e.querySelector("b").style.width=(i<nu?100:i===nu?p*100:0)+"%"; }); }
let toetsenbord=null; addEventListener("keydown",e=>{ if (toetsenbord) toetsenbord(e); });

async function vraag(q,o){ // o.toets: geen hulp of feedback. geeft {id,ok,tries,ans,err,ms}
  leeg(); const t0=Date.now(); const r={ id:q.id, ok:false, n:1, ans:"", err:null, ms:0 };
  V.vraag.innerHTML=H(vraagTekst(q)); const gezegd=zeg(vraagSpraak(q));
  const mode=o.toets?4:(q.mode||3), einde=()=>{ r.ms=Date.now()-t0; toetsenbord=null; return r; };
  const mis=x=>{ if (r.n===1){ r.err=x.err; r.ans=x.ans; } r.n++; };
  let trap=null;
  if (q.type==="conv"&&mode<=2&&!o.toets){ trap=Trap(q.fam); V.werk.append(trap.el); }
  const U=q.type==="conv"?FAM[q.fam].units:null, f=U&&U.indexOf(q.van), n=U&&U.indexOf(q.naar), neer=n>f;

  if (trap&&mode===1){ // samen de sprongen maken
    trap.plek(f).getal(fmt(q.v)).doel(n); let v=q.v, bezig=false, fout=false; Promise.race([gezegd,wacht(6000)]).then(()=>{ if (!bezig&&!fout&&trap.at===f&&trap.el.isConnected) zeg(Z.tik); });
    await new Promise(ok=>trap.tik(async i=>{ if (bezig||i===trap.at||trap.at===n) return; const w=trap.at, d=neer?1:-1;
      if (i!==w+d){ klank.fout(); const z=(i-w)*d>0?Z.een:(neer?Z.fKlein:Z.fGroot); if (z!==Z.een&&!fout){ fout=true; mis({err:"kant",ans:"verkeerde kant op"}); } meld(z,"f"); zeg(z); return; }
      bezig=true; meld("",""); trap.boog(w,i,d>0?"×10":":10"); await trap.hop(i); v=rond(v*(d>0?10:.1)); trap.getal(fmt(v)); bezig=false; if (i===n) ok(); }));
    r.ok=!fout; klank.goed(); const z=r.ok?prijs():Z.goed2; meld(`${fmt(q.v)} ${q.van} = ${fmt(goedAntwoord(q))} ${q.naar}`,"g"); zeg(z); await wacht(1200); const b=knop("Volgende"); await klik(b); return einde();
  }
  if (trap&&mode===2){ // eerst de kant, dan het aantal sprongen
    trap.plek(f).getal(fmt(q.v)).doel(n);
    const stap=async(z,opts,goed,err,na)=>{ await wacht(250); zeg(z); meld("",""); const k=el(`<div class="keuzes" style="gap:10px">${opts.map((x,i)=>`<button type="button" class="keus klein" data-i="${i}">${x}</button>`).join("")}</div>`); V.werk.append(k);
      await new Promise(ok=>k.querySelectorAll("button").forEach(b=>b.onclick=()=>{ const i=+b.dataset.i; if (i===goed){ klank.goed(); b.classList.add("g"); k.style.pointerEvents="none"; ok(); } else { klank.fout(); b.classList.add("f"); mis({err,ans:opts[i]}); const zz=na(i); meld(zz,"f"); zeg(zz); } })); await wacht(500); k.remove(); };
    await Promise.race([gezegd,wacht(5000)]);
    await stap(Z.kant,["groter","kleiner"],neer?0:1,"kant",()=>neer?Z.fKlein:Z.fGroot);
    const s=Math.abs(n-f);
    await stap(Z.hoeveel,[1,2,3,4,5,6].slice(0,U.length-1),s-1,"tel",()=>{ return Z.telsprong; });
    for (let i=f;i!==n;i+=neer?1:-1) trap.boog(i,i+(neer?1:-1),neer?"×10":":10");
    V.meld.textContent=""; zeg(Z.reken);
  }

  // gewoon antwoord geven
  const ok=knop(o.toets?"Klaar":"Kijk na"); ok.disabled=true;
  const vorm=VORM[q.type](q,b=>{ ok.disabled=!b; }); if (q.beeld){ V.werk.append(beeld(q.beeld)); if (["num","velden","breuk"].includes(q.type)||(["pick","multi"].includes(q.type)&&["klok","dig"].includes(q.beeld[0]))) V.werk.classList.add("twee"); } V.werk.append(vorm.el); if (trap) V.werk.classList.add("twee");
  let weet=null; if (o.start) weet=knop("Weet ik niet","stil");
  let hulp=null; if (q.type==="conv"&&!o.toets&&!trap){ hulp=knop("Laat de trap zien","stil"); hulp.onclick=()=>{ if (trap) return; r.hulp=true; trap=Trap(q.fam); V.werk.classList.add("twee"); trap.plek(f).getal(fmt(q.v)).doel(n); V.werk.prepend(trap.el); hulp.remove(); }; }
  toetsenbord=e=>{ if (vorm.el._toets) vorm.el._toets(e); if (e.key==="Enter"&&!ok.disabled&&document.activeElement!==ok){ e.preventDefault(); ok.click(); } };
  for (let poging=1;;poging++){
    const w=await klik(...(weet?[ok,weet]:[ok])); ok.disabled=true;
    if (w===1){ r.ans="weet ik niet"; r.err="weetniet"; return einde(); }
    const goed=vorm.goed();
    if (o.toets){ r.ok=goed; r.ans=vorm.toon(); if (!goed) r.err=vorm.fout?vorm.fout():duid(q,vorm.waarde()); klank.hop(2); return einde(); }
    if (goed){ r.ok=r.n===1&&!r.hulp; vorm.vast(true); vorm.kleur(true); klank.goed(); const z=r.n===1?prijs():Z.goed2; meld(z,"g"); if (hulp) hulp.remove(); zeg(z); ok.remove(); await wacht(1300); return einde(); }
    const err=vorm.fout?vorm.fout():duid(q,vorm.waarde()); vorm.kleur(false); klank.fout();
    const eerder=poging; mis({err,ans:vorm.toon()});
    if (eerder===1){
      const z=q.type==="conv"?(err==="kant"?(neer?Z.fKlein:Z.fGroot):err==="veel"?Z.fVeel:err==="weinig"?Z.fWeinig:Z.fAnders):err==="klein"?Z.klein:err==="minder"?Z.minder:(q.h||VAARD[q.k].h);
      meld(z,"f"); if (q.type==="conv"&&!trap){ trap=Trap(q.fam); V.werk.classList.add("twee"); trap.plek(f).getal(fmt(q.v)).doel(n); V.werk.prepend(trap.el); if (hulp) hulp.remove(); }
      zeg(z); await wacht(1100); vorm.leeg(); if (["lijn","beker"].includes(q.type)) ok.disabled=false;
    } else { // samen bekijken
      toetsenbord=null; V.werk.className="werk"; V.werk.innerHTML=""; V.onder.innerHTML=""; V.werk.append(uitwerking(q)); meld("Het goede antwoord is "+goedTekst(q)+".",""); zeg(Z.zo); await wacht(1500); const b=knop("Ik snap het"); await klik(b); return einde();
    }
  }
}
let pr=0; const prijs=()=>Z.goed[pr++%Z.goed.length];

function tel(r,fase){ // bijhouden per vaardigheid; alleen wat zonder hulp ging telt als goed
  const q=Q[r.id], s=S.p.sk[q.k]||(S.p.sk[q.k]={ n:0, ok:0, r:[], fout:{} }); s.n++; if (r.ok) s.ok++; s.r=[...s.r,r.ok?1:0].slice(-8); if (r.err) s.fout[r.err]=(s.fout[r.err]||0)+1;
}
async function tussen(z,t){ leeg(); V.vraag.textContent=t; const h=el(`<div class="maatje" style="width:min(240px,46vw)">${bol(bolNr(S.p.run.b))}</div>`); V.werk.append(h); zeg(z); const b=knop("Beginnen"); await klik(b); }

async function speel(b){
  const B=BLOKKEN[b], mijn=++sessie; const weg=()=>mijn!==sessie; let run=S.p.run;
  const verder=run&&run.b===b;
  if (!verder){ run=S.p.run={ b, f:B.fasen?B.fasen[0]:B.warm?"warm":"start", plan:B.herstel?herstelPlan():B.slot?{ toets:slotPlan() }:null, i:0, q:null, res:[], t:Date.now(), sec:0 }; S.bewaar(); }
  blokScherm(); let tik=Date.now(); const klok=()=>{ const n=Date.now(); run.sec+=Math.min(180,(n-tik)/1000); tik=n; };
  const naar=f=>{ klok(); run.f=f; run.i=0; run.q=null; run.intro=false; S.bewaar(); };
  if (verder&&(run.i||run.res.length)){ balkje(run.f==="warm"?"start":run.f,0); await tussen(Z.verder,B.titel); run.intro=true; if (weg()) return; }
  for(;;){
    const f=run.f; if (weg()) return;
    if (f==="warm"||f==="start"||f==="toets"){
      if (!run.q) run.q=run.plan&&run.plan[f]||[...B[f].map(q=>q.id),...(f==="warm"&&B.dag>2?zwakke():[])]; balkje(f==="warm"?"start":f,run.i/run.q.length);
      if (!run.intro){ await tussen(f==="warm"?(B.dag>2?Z.warm2:Z.warm):B.intro&&B.fasen[0]==="toets"?Z[B.intro]:f==="start"?Z.start:B.klad?Z.toetsk:Z.toets, f==="warm"?"Opwarmen":f==="start"||B.fasen&&B.fasen[0]==="toets"?B.titel:"Toets"); if (weg()) return; run.intro=true; }
      while (run.i<run.q.length){ balkje(f==="warm"?"start":f,run.i/run.q.length); const r=await vraag(Q[run.q[run.i]],f==="warm"?{}:{toets:true,start:f==="start"}); if (weg()) return; r.f=f; run.res.push(r); tel(r,f); run.i++; klok(); S.bewaar(); }
      if (f==="toets") break; naar(f==="warm"?"start":"uitleg"); continue;
    }
    if (f==="uitleg"){
      const g=run.res.filter(r=>r.f==="start"&&r.ok).length, stappen=run.plan?run.plan.uitleg.map(([x,i])=>BLOKKEN[x].uitleg[i]):B.uitleg.filter(u=>g<3||u.kort);
      if (!run.intro){ leeg(); balkje(f,0); await tussen(B.herstel?Z.herstel:g===3?Z.uit3:Z.uit,B.herstel?B.titel:"Uitleg"); if (weg()) return; run.intro=true; }
      while (run.i<stappen.length){ balkje(f,run.i/stappen.length); leeg(); const u=stappen[run.i]; SCENE[u.scene](V.werk,u.a||[]); const p=zeg(u.s); V.onder.innerHTML=""; let vb=null; if (run.i) vb=knop("Vorige","stil"); const b=knop(u.knop||"Verder"); const w=await klik(...(vb?[b,vb]:[b])); if (weg()) return; run.i+=w?-1:1; klok(); S.bewaar(); }
      naar("oef"); continue;
    }
    if (f==="oef"){
      const g=run.res.filter(r=>r.f==="start"&&r.ok).length;
      if (!run.q){ run.q=run.plan?run.plan.oef:B.oef.filter(q=>g<3||!q.sla).map(q=>q.id); run.basis=run.q.length; }
      balkje(f,run.i/run.q.length); if (!run.intro){ await tussen(Z.oef,"Oefenen"); if (weg()) return; run.intro=true; }
      while (run.i<run.q.length){ balkje(f,run.i/run.q.length); const q=Q[run.q[run.i]], r=await vraag(q,{}); if (weg()) return; r.f=f; run.res.push(r); tel(r,f);
        if (!r.ok&&run.q.length<run.basis+3){ const nog=(B.extra||[]).find(x=>x.k===q.k&&!run.q.includes(x.id)); if (nog) run.q.push(nog.id); }
        run.i++; klok(); S.bewaar(); }
      naar("toets"); continue;
    }
    break;
  }
  klok(); await uitslag(b,run,weg);
}
async function uitslag(b,run,weg){
  const T=run.res.filter(r=>r.f==="toets"), g=T.filter(r=>r.ok).length, N=T.length, st=g>=N-(N>8?1:0)?3:g>=N*.6?2:1;
  const rec={ d:Date.now(), sec:Math.round(run.sec), start:run.res.filter(r=>r.f==="start"&&r.ok).length, oef:[run.res.filter(r=>r.f==="oef"&&r.ok).length,run.res.filter(r=>r.f==="oef").length], toets:g, n:N, st, gevoel:null, res:run.res.map(({id,f,ok,n,ans,err,ms,hulp})=>({id,f,ok,n,ans,err,ms,hulp})) };
  (S.p.klaar[b]||(S.p.klaar[b]=[])).push(rec); S.p.run=null; S.bewaar();
  FASEN.forEach(([k])=>$(`[data-f="${k}"] b`).style.width="100%"); leeg(); klank.klaar();
  V.vraag.textContent=`${g} van de ${N} goed`;
  V.werk.append(el(`<div class="uitslag ${N>8?"lang":""}"><div style="display:grid;gap:14px;justify-items:center;text-align:center">${sterren(st)}<div class="maatje" style="width:150px">${bol(bolNr(b))}</div></div><ul class="lijst">${T.map(r=>`<li>${r.ok?IC.ja:IC.nee}<span>${H(kortVraag(Q[r.id]))}<small>${r.ok?H(goedTekst(Q[r.id])):`Jij: ${H(r.ans||"niets")}. Goed is: ${H(goedTekst(Q[r.id]))}`}</small></span></li>`).join("")}</ul></div>`));
  zeg([Z.k1,Z.k2,Z.k3][st-1]);
  const fout=T.filter(r=>!r.ok); if (fout.length){ const k=knop("Laat zien hoe het zit"); const v=knop("Overslaan","stil"); const w=await klik(k,v); if (weg()) return; if (w===0) for (const r of fout){ leeg(); const q=Q[r.id]; V.vraag.innerHTML=H(kortVraag(q)); V.werk.append(uitwerking(q)); meld("Het goede antwoord is "+goedTekst(q)+".",""); zeg(Z.zo); const x=knop("Ik snap het"); await klik(x); if (weg()) return; } }
  else { const k=knop("Verder"); await klik(k); if (weg()) return; }
  leeg(); V.vraag.textContent="Hoe vond je dit blok?"; zeg(Z.hoe);
  const G=[["Makkelijk","M22 42q13 16 26 0","#7ad9c0"],["Goed te doen","M23 45q12 8 24 0","#ffc53d"],["Lastig","M24 49q11-7 22 0","#ff9b6a"]];
  const rij=el(`<div class="keuzes">${G.map(([n,p,c],i)=>`<button type="button" class="gezicht" data-i="${i}"><svg viewBox="0 0 70 70" aria-hidden="true"><circle cx="35" cy="35" r="32" fill="${c}"/><circle cx="25" cy="29" r="4.5" fill="#14293a"/><circle cx="45" cy="29" r="4.5" fill="#14293a"/><path d="${p}" fill="none" stroke="#14293a" stroke-width="4.5" stroke-linecap="round"/></svg>${n}</button>`).join("")}</div>`); V.werk.append(rij);
  await new Promise(ok=>rij.querySelectorAll("button").forEach(x=>x.onclick=()=>{ rec.gevoel=+x.dataset.i; S.bewaar(); ok(); })); if (weg()) return;
  if (BLOKKEN[b].slot){ leeg(); klank.klaar(); V.vraag.textContent="De rekenreis is af!"; V.werk.append(el(`<div class="maatje" style="width:min(260px,50vw)">${maatjeSvg(kleurNu(),S.p.maat&&S.p.maat.naam)}</div>`),el(`<p class="regels">${volgorde.reduce((a,x)=>a+beste(x),0)} sterren verdiend</p>`)); zeg(Z.einde); await klik(knop("Naar de start")); if (weg()) return; }
  sessie++; Stem.stop(); start();
}
const bolNr=b=>BLOKKEN[b].dag-1+4*"abc".indexOf(b.at(-1));
// ---------- op maat: wat ging moeizaam? ----------
function gesteld(){ const s=new Set(); for (const l of Object.values(S.p.klaar)) for (const k of l) for (const r of k.res) s.add(r.id); if (S.p.run) S.p.run.res.forEach(r=>s.add(r.id)); return s; }
function scores(){ // per vaardigheid: laag = moeizaam. Een fout in de grote toets telt zwaar.
  const f={}; for (const b of ["d9a","d9b"]) (S.p.klaar[b]||[]).slice(-1).forEach(k=>k.res.forEach(r=>{ if (!r.ok) f[Q[r.id].k]=(f[Q[r.id].k]||0)+1; }));
  return Object.entries(S.p.sk).filter(([k])=>VAARD[k]).map(([k,s])=>[k,(s.r.reduce((a,b)=>a+b,0)+1)/(s.r.length+1)-(f[k]?.5:0)]).sort((a,b)=>a[1]-b[1]); }
function voorraad(k,niet){ const g=gesteld(); return Object.values(Q).filter(q=>q.k===k&&!/^d(9|10)/.test(q.id)&&/oef|extra|toets/.test(q.id)&&!niet.has(q.id)).sort((a,b)=>g.has(a.id)-g.has(b.id)||/toets/.test(a.id)-/toets/.test(b.id)).map(q=>q.id); }
function omDeBeurt(ks,n,niet){ const l=[], p=ks.map(k=>voorraad(k,niet)); while (l.length<n&&p.some(x=>x.length)) for (const x of p) if (x.length&&l.length<n){ const id=x.shift(); l.push(id); niet.add(id); } return l; }
function zwakke(){ const l=scores().filter(x=>x[1]<.8).map(x=>x[0]); return l.length?omDeBeurt(l.slice(0,1),1,new Set(S.p.run?S.p.run.res.map(r=>r.id):[])):[]; }
function herstelPlan(){ const s=scores(); let z=s.filter(x=>x[1]<.8).slice(0,5).map(x=>x[0]); for (const k of ["mix-verg","lenk-groot","inh-om","br-min","kg-min",...s.map(x=>x[0])]) if (z.length<3&&!z.includes(k)) z.push(k);
  const niet=new Set(), oef=omDeBeurt(z,9,niet), toets=omDeBeurt(z,5,niet); const uitleg=[]; for (const k of z.slice(0,2)){ const b=Object.keys(BLOKKEN).find(x=>(BLOKKEN[x].oef||[]).some(q=>q.k===k)); BLOKKEN[b].uitleg.forEach((u,i)=>{ if (u.kort&&u.scene!=="klad"&&uitleg.length<6&&!uitleg.some(x=>x[0]===b&&x[1]===i)&&uitleg.filter(x=>x[0]===b).length<3) uitleg.push([b,i]); }); }
  return { uitleg, oef, toets }; }
function slotPlan(){ const s=scores().filter(x=>x[1]>=.8).reverse().map(x=>x[0]); const l=omDeBeurt(s.slice(0,8),8,new Set()); return l.length===8?l:[...l,...omDeBeurt(["len-klein","gg-waarde","kg-groter","gew-om","inh-om","deel","opp","diag-beeld"],8-l.length,new Set(l))]; }
const kortVraag=q=>q.type==="orde"||q.groter||(q.br&&q.type==="pick")||q.type==="pick"&&q.uit&&/langst|groter/.test(q.t)?vraagTekst(q).replace(/[.?]$/,"")+": "+q.o.join(", "):vraagTekst(q);

// ---------- start ----------
let dagNu=null;
const beste=b=>{ const l=S.p.klaar[b]; return l&&l.length?Math.max(...l.map(x=>x.st)):0; };
const volgorde=Object.keys(BLOKKEN);
const isOpen=b=>S.p.open||volgorde.indexOf(b)===0||!!S.p.klaar[volgorde[volgorde.indexOf(b)-1]];
const proefBalk=()=>PROEF?`<div class="proef">${DEMO?"Demo":"Proefversie"}: alles staat open en er wordt niets bewaard.</div>`:"";
function start(){
  toetsenbord=null; V={}; if (!S.p.maat) return maken();
  if (dagNu==null){ const b=volgorde.find(x=>!S.p.klaar[x])||volgorde[volgorde.length-1]; dagNu=BLOKKEN[b].dag-1; }
  const D=DAGEN[dagNu], n=esc(S.p.name||"");
  app.innerHTML=`${proefBalk()}<div class="balk"><h1>Rekenreis</h1><div class="vul"></div><button class="rond" id="dempen" aria-label="Geluid aan of uit">${Stem.uit?IC.stil:IC.luid}</button></div>
  <main class="reis"><section class="held"><div><h2>${n?`Hoi ${n}!`:"Hoi!"}</h2><p>Dag ${dagNu+1}: ${D.t.charAt(0).toLowerCase()+D.t.slice(1)}. ${D.b.length?D.b.length===3?"Drie manen. De laatste is een korte.":"Twee manen, elk ongeveer tien minuten.":"Deze dag wordt nog gemaakt."}</p></div><button class="maatje" id="gids" aria-label="Laat ${esc(S.p.maat.naam)} praten">${maatjeSvg(S.p.maat.kleur,S.p.maat.naam)}<span style="font-family:var(--kop);font-weight:600">${esc(S.p.maat.naam)}</span></button></section>
  <section class="manen n${D.b.length}">${D.b.map((b,i)=>{ const B=BLOKKEN[b],o=isOpen(b),s=beste(b),bez=S.p.run&&S.p.run.b===b; return `<button type="button" class="maan ${o?"":"dicht"}" data-b="${b}" ${o?"":"disabled"}>${bol(bolNr(b),"bol")}<span><h3>${B.titel}</h3><p>${B.sub}</p><span class="st">${s?sterren(s):""}${bez?"Verder waar je was":s?"Nog een keer?":o?"Beginnen":"Eerst de vorige maan"}</span></span></button>`; }).join("")}</section>
  <nav class="dagen" aria-label="Dagen">${DAGEN.map((d,i)=>{ const af=d.b.length&&d.b.every(b=>S.p.klaar[b]); return `<button type="button" class="dag ${i===dagNu?"nu":""} ${d.b.length?"":"later"}" data-d="${i}" ${i===dagNu?'aria-current="true"':""}>${bol(i)}<span>Dag ${i+1}</span>${af?`<span class="sterretjes" aria-label="klaar">${sterSvg(true)}</span>`:""}</button>`; }).join("")}</nav></main>
  <div class="voet"><button type="button" id="ouder">Overzicht voor ouders</button></div>`;
  dempKnop(); $("#gids").onclick=()=>Stem.zeg(Z.welkom); $("#ouder").onclick=ouder;
  app.querySelectorAll(".maan").forEach(b=>b.onclick=()=>speel(b.dataset.b));
  app.querySelectorAll(".dag").forEach(b=>b.onclick=()=>{ dagNu=+b.dataset.d; start(); });
  scrollTo(0,0);
}
function maken(){
  let k=1; app.innerHTML=`<div class="vel" style="margin:auto;max-width:820px;width:100%;min-height:0;padding:34px"><div class="maken"><div class="maatje" id="mm">${maatjeSvg(k)}</div><div style="display:grid;gap:22px"><h2 style="font-size:36px">Wie gaat er met je mee?</h2><div><label id="lk">Kies een kleur</label><div class="kleuren" role="group" aria-labelledby="lk">${KLEUR.map((c,i)=>`<button type="button" data-i="${i}" class="${i===k?"aan":""}" style="background:${c[0]}" aria-label="Kleur ${i+1}"></button>`).join("")}</div></div><div><label for="naam">Bedenk een naam</label><input class="naam" id="naam" maxlength="12" autocomplete="off" placeholder="Bijvoorbeeld Zip"></div><div><button type="button" class="knop" id="mee">Op reis</button></div></div></div></div>`;
  app.querySelectorAll(".kleuren button").forEach(b=>b.onclick=()=>{ const eerst=!Stem.gezegd; k=+b.dataset.i; app.querySelectorAll(".kleuren button").forEach(x=>x.classList.toggle("aan",x===b)); $("#mm").innerHTML=maatjeSvg(k); if (eerst){ Stem.gezegd=true; Stem.zeg(Z.maak); } });
  $("#mee").onclick=()=>{ S.p.maat={ kleur:k, naam:$("#naam").value.trim()||"Zip" }; S.bewaar(); start(); Stem.zeg(Z.welkom); };
}

// ---------- overzicht voor ouders ----------
const FOUT={ kant:"ging de verkeerde kant op", veel:"maakte te veel sprongen", weinig:"maakte te weinig sprongen", tel:"telde de sprongen verkeerd", anders:"ander foutje", klein:"breuk kon nog kleiner", minder:"kon met minder munten", weetniet:"wist het nog niet" };
function status(s){ const r=s.r.slice(-6), p=r.reduce((a,b)=>a+b,0)/r.length; return r.length<3?["b","nog te weinig gezien"]:p>=.8?["v","gaat vlot"]:p>=.5?["b","bijna"]:["m","moeizaam"]; }
function ouder(){
  Stem.stop(); const gev=["makkelijk","goed te doen","lastig"], rij=[];
  for (const b of volgorde) (S.p.klaar[b]||[]).forEach(k=>rij.push([b,k])); rij.sort((a,b)=>b[1].d-a[1].d);
  const sk=Object.entries(S.p.sk).sort((a,b)=>{ const o={m:0,b:1,v:2}; return o[status(a[1])[0]]-o[status(b[1])[0]]; });
  const mis=rij.flatMap(([b,k])=>k.res.filter(r=>!r.ok&&r.f!=="start").map(r=>[k.d,r])).slice(0,25);
  const dat=d=>new Date(d).toLocaleDateString("nl-NL",{weekday:"short",day:"numeric",month:"short"})+" "+new Date(d).toLocaleTimeString("nl-NL",{hour:"2-digit",minute:"2-digit"});
  app.innerHTML=`${proefBalk()}<div class="balk"><button class="rond" id="terug" aria-label="Terug">${IC.terug}</button><h1>Overzicht voor ouders</h1></div><main class="ouder">
  <section><h2>Gemaakte blokken</h2>${rij.length?`<div class="schuif"><table><tr><th>Wanneer</th><th>Blok</th><th>Duur</th><th>Startvragen</th><th>Oefenen, in één keer goed</th><th>Toets</th><th>Gevoel</th></tr>${rij.map(([b,k])=>`<tr><td>${dat(k.d)}</td><td>${BLOKKEN[b].titel}</td><td>${Math.max(1,Math.round(k.sec/60))} min</td><td>${BLOKKEN[b].fasen?"":k.start+" van 3"}</td><td>${k.oef[1]?k.oef[0]+" van "+k.oef[1]:""}</td><td><b>${k.toets} van ${k.n||5}</b></td><td>${k.gevoel==null?"":gev[k.gevoel]}</td></tr>`).join("")}</table></div>`:"<p>Nog geen blok afgemaakt.</p>"}</section>
  <section><h2>Per onderdeel</h2>${sk.length?`<div class="schuif"><table><tr><th>Onderdeel</th><th>Hoe gaat het</th><th>In één keer goed</th><th>Wat er misging</th></tr>${sk.map(([k,s])=>{ const [c,t]=status(s); return `<tr><td>${VAARD[k].n}</td><td class="status ${c}">${t}</td><td>${s.ok} van ${s.n}</td><td>${Object.entries(s.fout).sort((a,b)=>b[1]-a[1]).map(([e,n])=>`${n}× ${FOUT[e]||e}`).join(", ")}</td></tr>`; }).join("")}</table></div>`:"<p>Dit vult zich vanaf de eerste vraag.</p>"}</section>
  ${mis.length?`<section><h2>Laatste fouten</h2><div class="schuif"><table><tr><th>Vraag</th><th>Eerste antwoord</th><th>Goed antwoord</th></tr>${mis.map(([d,r])=>`<tr><td>${H(kortVraag(Q[r.id]))}</td><td>${H(r.ans||(r.hulp?"goed, met de trap erbij":""))}</td><td>${H(goedTekst(Q[r.id]))}</td></tr>`).join("")}</table></div></section>`:""}
  <section><h2>Instellingen</h2><label><input type="checkbox" id="open" ${S.p.open?"checked":""}> Alle manen openzetten, ook als de vorige nog niet af is</label>${DEMO?"":`<p style="margin-top:14px">Zelf rondkijken zonder haar voortgang te veranderen? Open <a href="?proef">de proefversie</a>.</p>`}</section></main>`;
  $("#terug").onclick=start; $("#open").onchange=e=>{ S.p.open=e.target.checked; S.bewaar(); }; scrollTo(0,0);
}

async function begin(){ app.innerHTML=`<p style="margin:auto">Even laden...</p>`; await Promise.all([S.init(),Stem.init()]); if (window.speechSynthesis) speechSynthesis.getVoices(); start(); }
