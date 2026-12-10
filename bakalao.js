/* Bakalao · el balón asistente de Patxangas Zorroza */
(()=>{
'use strict';
const me=document.currentScript;
const TOP=+((me&&me.dataset.top)||62);
const DIAS=['domingo','lunes','martes','miércoles','jueves','viernes','sábado'];
const norm=s=>String(s).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const pick=a=>a[Math.floor(Math.random()*a.length)];

/* ---------- estilos ---------- */
const css=`
#bk-btn{position:fixed;right:14px;top:calc(${TOP}px + env(safe-area-inset-top));z-index:60;width:66px;height:66px;border:0;background:none;padding:0;cursor:pointer;-webkit-tap-highlight-color:transparent}
#bk-btn svg{width:100%;height:100%;filter:drop-shadow(0 8px 10px rgba(0,0,0,.45));animation:bk-bounce 2.6s ease-in-out infinite}
#bk-btn .tag{position:absolute;left:50%;bottom:-6px;transform:translateX(-50%);background:#ffd84d;color:#111;font:900 11px/1 system-ui,sans-serif;letter-spacing:.06em;padding:4px 8px;border-radius:10px;white-space:nowrap;box-shadow:0 2px 0 rgba(0,0,0,.3)}
#bk-btn .hi{position:absolute;right:76px;top:14px;background:#fff;color:#111;font:800 14px/1.3 system-ui,sans-serif;padding:8px 12px;border-radius:14px 4px 14px 14px;white-space:nowrap;box-shadow:0 6px 16px rgba(0,0,0,.3);opacity:0;transform:translateX(8px);transition:all .3s;pointer-events:none}
#bk-btn.say .hi{opacity:1;transform:none}
@keyframes bk-bounce{0%,100%{transform:translateY(0) rotate(0)}45%{transform:translateY(6px) rotate(-8deg)}55%{transform:translateY(6px) rotate(8deg)}}
@keyframes bk-blink{0%,92%,100%{transform:scaleY(1)}95%{transform:scaleY(.1)}}
#bk-btn .eyes,#bk-panel .eyes{transform-origin:50px 44px;animation:bk-blink 4s infinite}
#bk-panel{position:fixed;right:14px;top:calc(${TOP+80}px + env(safe-area-inset-top));z-index:61;width:min(380px,calc(100vw - 28px));max-height:min(560px,calc(100vh - ${TOP+100}px));display:none;flex-direction:column;background:#0b2016;color:#e9f3ec;border:2px solid #ffd84d;border-radius:22px;box-shadow:0 18px 50px rgba(0,0,0,.55);font-family:system-ui,-apple-system,"Segoe UI",Roboto,sans-serif;overflow:hidden}
#bk-panel.on{display:flex;animation:bk-in .25s ease}
@keyframes bk-in{from{opacity:0;transform:translateY(-14px) scale(.97)}}
.bk-head{display:flex;align-items:center;gap:10px;padding:10px 12px;background:linear-gradient(90deg,#ff7b1c,#ffb02e 45%,#2f74ff);color:#111}
.bk-head svg{width:42px;height:42px;flex:none}
.bk-head b{display:block;font-size:18px;font-weight:900;font-style:italic;letter-spacing:.02em}
.bk-head small{font-size:12px;font-weight:700;opacity:.8}
.bk-head button{margin-left:auto;width:36px;height:36px;border-radius:50%;border:0;background:rgba(0,0,0,.2);color:#fff;font-size:18px;font-weight:900;cursor:pointer}
.bk-log{flex:1;overflow-y:auto;padding:12px;display:flex;flex-direction:column;gap:8px;overscroll-behavior:contain}
.bk-m{max-width:88%;padding:9px 12px;border-radius:16px;font-size:15px;line-height:1.45;animation:bk-in .2s ease}
.bk-m.b{background:#143524;border:1px solid rgba(255,255,255,.08);border-bottom-left-radius:4px;align-self:flex-start}
.bk-m.u{background:#ffd84d;color:#111;font-weight:700;border-bottom-right-radius:4px;align-self:flex-end}
.bk-m a{color:#ffd84d;font-weight:800}
.bk-m.typing{color:#9fbfab;font-style:italic}
.bk-head,.bk-chips,.bk-form{flex:none}
.bk-chips{display:flex;gap:6px;overflow-x:auto;padding:8px 12px;border-top:1px solid rgba(255,255,255,.08);scrollbar-width:none}
.bk-chips::-webkit-scrollbar{display:none}
.bk-chips button{flex:none;border:1px solid rgba(255,216,77,.5);background:transparent;color:#ffd84d;border-radius:20px;padding:7px 12px;font:800 13px system-ui,sans-serif;cursor:pointer;white-space:nowrap}
.bk-form{display:flex;gap:6px;padding:8px 10px 10px}
.bk-form input{flex:1;min-width:0;background:#000;border:1px solid #2a3c33;border-radius:14px;color:#fff;padding:10px 12px;font-size:16px}
.bk-form button{border:0;border-radius:14px;background:#ff7b1c;color:#fff;font-weight:900;padding:0 14px;font-size:16px;cursor:pointer}
@media (prefers-reduced-motion:reduce){#bk-btn svg,#bk-btn .eyes,#bk-panel .eyes{animation:none}}
`;
const st=document.createElement('style');st.textContent=css;document.head.appendChild(st);

/* ---------- Bakalao dibujado ---------- */
const ball=(mood='happy')=>`<svg viewBox="0 0 100 100" aria-hidden="true">
 <circle cx="50" cy="50" r="46" fill="#fff" stroke="#1b1b1b" stroke-width="3"/>
 <path d="M50 20 l13 9 -5 15 h-16 l-5 -15z" fill="#1b1b1b"/>
 <path d="M6 46 l11 -6 9 9 -4 13 -12 2z M94 46 l-11 -6 -9 9 4 13 12 2z M30 86 l6 -11 h28 l6 11 q-20 10 -40 0z" fill="#1b1b1b" opacity=".92"/>
 <path d="M50 4 v16 M63 29 l20 -12 M37 29 l-20 -12 M74 49 l9 13 M26 49 l-9 13 M58 44 l8 31 M42 44 l-8 31" stroke="#1b1b1b" stroke-width="2"/>
 <circle cx="50" cy="50" r="46" fill="none" stroke="#1b1b1b" stroke-width="3"/>
 <ellipse cx="50" cy="56" rx="27" ry="21" fill="#fff"/>
 <g class="eyes"><ellipse cx="39" cy="50" rx="6.5" ry="8" fill="#111"/><ellipse cx="61" cy="50" rx="6.5" ry="8" fill="#111"/><circle cx="41" cy="47" r="2.4" fill="#fff"/><circle cx="63" cy="47" r="2.4" fill="#fff"/></g>
 <path d="M31 39 q8 -6 15 -1 M54 38 q7 -5 15 1" stroke="#111" stroke-width="3" fill="none" stroke-linecap="round"/>
 ${mood==='happy'?'<path d="M38 63 q12 12 24 0" stroke="#111" stroke-width="3.5" fill="#e8455a" stroke-linecap="round"/>':'<path d="M40 66 q10 -6 20 0" stroke="#111" stroke-width="3.5" fill="none" stroke-linecap="round"/>'}
 <ellipse cx="30" cy="62" rx="5" ry="3" fill="#ff9fb0" opacity=".7"/><ellipse cx="70" cy="62" rx="5" ry="3" fill="#ff9fb0" opacity=".7"/>
</svg>`;

/* ---------- DOM ---------- */
const btn=document.createElement('button');btn.id='bk-btn';btn.setAttribute('aria-label','Abrir a Bakalao, el asistente');
btn.innerHTML=ball()+'<span class="tag">BAKALAO</span><span class="hi" id="bk-hi">¡Aupa! ¿Hablamos?</span>';
const panel=document.createElement('div');panel.id='bk-panel';panel.setAttribute('role','dialog');panel.setAttribute('aria-label','Bakalao');
panel.innerHTML=`<div class="bk-head">${ball()}<div><b>Bakalao</b><small>Balón oficial de las patxangas</small></div><button aria-label="Cerrar">✕</button></div>
<div class="bk-log" id="bk-log" aria-live="polite"></div>
<div class="bk-chips" id="bk-chips"></div>
<form class="bk-form" id="bk-form"><input id="bk-in" placeholder="Pregúntame algo…" maxlength="120" autocomplete="off"><button aria-label="Enviar">➤</button></form>`;
document.body.appendChild(btn);document.body.appendChild(panel);
const log=panel.querySelector('#bk-log');

/* ---------- datos ---------- */
let R=null,N=[];
const ready=Promise.all([
 fetch('resultados.json',{cache:'no-store'}).then(r=>r.ok?r.json():null).catch(()=>null),
 fetch('noticias.json',{cache:'no-store'}).then(r=>r.ok?r.json():[]).catch(()=>[])
]).then(([r,n])=>{R=r;N=Array.isArray(n)?n:[]});
const parseD=d=>{const [y,m,dd]=d.split('-').map(Number);return new Date(y,m-1,dd)};
const fmt=dt=>DIAS[dt.getDay()]+' '+dt.getDate()+'/'+(dt.getMonth()+1);
const matches=()=>R&&Array.isArray(R.matches)?R.matches.slice().sort((a,b)=>b.date.localeCompare(a.date)):[];
function totals(){const t={};matches().forEach(m=>Object.entries(m.scorers||{}).forEach(([n,v])=>{t[n]=(t[n]||0)+v}));return t}
function nextWed(){const now=new Date(),d=new Date(now);d.setDate(now.getDate()+((3-now.getDay()+7)%7));d.setHours(21,0,0,0);const end=new Date(d);end.setHours(22);if(now>=end)d.setDate(d.getDate()+7);return {d,live:now>=d&&now<end}}

/* ---------- respuestas ---------- */
const A={
 hola:()=>pick(['¡Aupa! Soy Bakalao, el balón oficial de las patxangas de Zorroza. Me pasan de pie en pie todos los miércoles, así que lo sé todo. ¿Qué quieres saber?','¡Kaixo! Aquí Bakalao, recién hinchado y con ganas de rodar. Pregúntame lo que quieras de las patxangas.']),
 proximo:()=>{const {d,live}=nextWed();if(live)return '¡Se está jugando AHORA MISMO en el poli de Zorroza! Yo estoy en la cancha… o eso creo. 🔴';
  const days=Math.round((new Date(d).setHours(0,0,0,0)-new Date().setHours(0,0,0,0))/864e5);
  const when=days===0?'hoy':days===1?'mañana':'el '+fmt(d);
  const iso=d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
  const av=N.find(n=>n.tipo==='aviso'&&n.date===iso);
  return `La próxima patxanga es <b>${when}</b> a las <b>21:00</b> en el polideportivo de Zorroza.`+(av?` Ojo, que hay novedades: <b>${esc(av.titulo)}</b>. ${esc(av.texto)}`:' ¡Trae las dos camisetas por si acaso!')},
 ultimo:()=>{const m=matches()[0];if(!m)return 'Todavía no tengo resultados apuntados.';
  const w=m.a>m.o?'ganaron los azules 💙':m.o>m.a?'ganaron los naranjas 🍊':'empataron';
  const g=Object.entries(m.scorers||{}).filter(([,v])=>v>0).sort((a,b)=>b[1]-a[1]).map(([n,v])=>esc(n)+(v>1?' ('+v+')':'')).join(', ');
  return `El ${fmt(parseD(m.date))} ${w}: <b>💙 ${m.a} - ${m.o} 🍊</b>.`+(g?` Goles: ${g}.`:'')+' <a href="resultados.html">Ver todas las jornadas</a>'},
 pichichi:()=>{const t=Object.entries(totals()).filter(([,v])=>v>0).sort((a,b)=>b[1]-a[1]);if(!t.length)return 'Aún no hay goles apuntados. ¡Alguien tendrá que estrenarse!';
  const groups=[];t.forEach(([n,v])=>{const g=groups.find(x=>x.v===v);g?g.n.push(n):groups.push({v,n:[n]})});
  const y=a=>a.length>1?a.slice(0,-1).join(', ')+' y '+a[a.length-1]:a[0];
  const top=groups.slice(0,3).map((g,i)=>['🥇','🥈','🥉'][i]+' '+esc(y(g.n.sort((a,b)=>a.localeCompare(b,'es'))))+' ('+g.v+')').join(' · ');
  return `Así va la tabla: ${top}. A mí me han metido en la red todos ellos, así que hablo con conocimiento.`},
 balance:()=>{let a=0,o=0,e=0;matches().forEach(m=>{if(m.a>m.o)a++;else if(m.o>m.a)o++;else e++});return `Balance: 💙 azules ${a} · 🍊 naranjas ${o} · empates ${e}. ${a>o?'Los azules mandan… de momento.':o>a?'Los naranjas van por delante.':'Igualdad total, como debe ser.'}`},
 noticias:()=>{const n=N.slice().sort((a,b)=>b.date.localeCompare(a.date));if(!n.length)return 'Sin novedades por ahora.';return n.slice(0,2).map(x=>`${esc(x.emoji||'📰')} <b>${esc(x.titulo)}</b>: ${esc(x.texto)}`).join('<br><br>')},
 cena:()=>{const c=N.find(n=>/cena/i.test(n.titulo+n.texto)&&parseD(n.date)>=new Date(new Date().setHours(0,0,0,0)));return c?`🍽️ ${esc(c.titulo)}. ${esc(c.texto)} Yo me quedo en la bolsa, que a mí no me invitan.`:'No tengo ninguna cena apuntada… ¡pero la tercera parte en el bar no falla nunca!'},
 gildas:()=>pick(['La tercera parte es sagrada: gildas en el bar de al lado. Yo no como, pero me dejan en la silla de al lado y me entero de todo. 🫒','Aceituna, anchoa y guindilla. La jugada perfecta después del partido. 🫒 ¿Juegas a <a href="gildas.html">Gildas de bolsillo</a>?']),
 juegos:()=>'Tenemos tres: <a href="futbito.html">⚽ Futbito de bolsillo</a> para jugar la patxanga, <a href="gildas.html">🫒 Gildas de bolsillo</a> para servir la tercera parte y <a href="futbolin.html">🎯 Futbolín de bolsillo</a> para la postcena. Aviso: Iván y Sedano son intratables.',
 acta:()=>'Para apuntar el resultado al momento usa la <a href="acta.html">📝 Hoja de partido</a>: petos, goles, y lo mandas por WhatsApp.',
 donde:()=>'En el polideportivo de Zorroza, Bilbao. Todos los miércoles de 21:00 a 22:00. Y después, al bar de al lado.',
 tu:()=>pick(['Soy Bakalao, balón de futbito, talla 4, bote bajo y carácter alto. Llevo más patadas que nadie en esta web.','¿Que quién soy? El único que toca todos los balones de la patxanga… porque soy el balón.']),
 mejor:()=>'¿El mejor? Yo, que estoy en todas las jugadas. Pero si miras los goles, pregúntame por el <b>pichichi</b>.',
 gracias:()=>pick(['¡A mandar! Aquí estoy rodando.','De nada, que para eso me hinchan.']),
 nose:()=>pick(['Eso no lo sé: yo solo entiendo de patxangas, goles y gildas. Prueba con uno de los botones de abajo 👇','Me has hecho un caño con esa pregunta. Prueba con algo de los botones de abajo 👇'])
};
function player(q){const names=R&&Array.isArray(R.players)?R.players:[];const qn=norm(q);
 const found=names.filter(n=>{const k=norm(n).replace(/\s*\(.*\)/,'');return new RegExp('\\b'+k.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')+'\\b').test(qn)});
 if(!found.length)return null;
 let p=found.sort((a,b)=>b.length-a.length)[0];
 if(norm(p)==='javi'&&/bilbao/.test(qn)){p=names.find(n=>norm(n).includes('bilbao'))||p}
 const t=totals()[p]||0,jor=matches().filter(m=>(m.scorers||{})[p]>0).length;
 return t?`<b>${esc(p)}</b> lleva <b>${t} gol${t>1?'es':''}</b> en ${jor} jornada${jor>1?'s':''}. ${t>=3?'¡Está en racha!':'Hay que seguir pidiéndola.'}`:`<b>${esc(p)}</b> todavía no ha marcado. Pero la próxima la mete, seguro.`}
function answer(q){const n=norm(q);
 if(/pichichi|goleador|maximo|quien.*(mas|mejor).*gol|tabla/.test(n))return A.pichichi();
 const pl=player(q);if(pl)return pl;
 if(/proxim|cuando|siguiente|hoy|miercoles|hora|juega|partido\b|patxanga\b|cuenta atras/.test(n)&&!/ultim|result|gan/.test(n))return A.proximo();
 if(/ultim|result|marcador|quien gano|gano|ganaron/.test(n))return A.ultimo();
 if(/balance|victorias|azul|naranja/.test(n))return A.balance();
 if(/cena/.test(n))return A.cena();
 if(/noticia|novedad|aviso|suspend|cronica/.test(n))return A.noticias();
 if(/gilda|bar|caña|cana|cerveza|tercera parte|txikito|pintxo/.test(n))return A.gildas();
 if(/futbolin/.test(n))return 'El futbolín de la postcena: dos contra dos, a 5 goles. Si te ves fuerte, reta a Iván y Sedano, los intratables. <a href="futbolin.html">🎯 Jugar al futbolín</a>';
 if(/juego|jugar|movil|futbito de bolsillo/.test(n))return A.juegos();
 if(/acta|hoja|apuntar|whatsapp/.test(n))return A.acta();
 if(/donde|polideportivo|poli|zorroza|lugar/.test(n))return A.donde();
 if(/quien eres|como te llamas|bakalao|que eres/.test(n))return A.tu();
 if(/mejor|crack|figura/.test(n))return A.mejor();
 if(/gracias|eskerrik|eskerrik asko|thanks/.test(n))return A.gracias();
 if(/^(hola|aupa|kaixo|buenas|ey|hey)/.test(n))return A.hola();
 return A.nose();
}
const CHIPS=[['📅 Próximo partido','¿Cuándo es el próximo partido?'],['📊 Último resultado','¿Cuál fue el último resultado?'],['👑 Pichichi','¿Quién es el pichichi?'],['📰 Noticias','¿Qué noticias hay?'],['⚖️ Balance','¿Cómo va el balance?'],['🎮 Juegos','¿Qué juegos hay?'],['📝 Hoja de partido','¿Cómo apunto el resultado?']];
panel.querySelector('#bk-chips').innerHTML=CHIPS.map(([l,q])=>`<button type="button" data-q="${esc(q)}">${esc(l)}</button>`).join('');

/* ---------- conversación ---------- */
function add(html,who){const d=document.createElement('div');d.className='bk-m '+who;d.innerHTML=html;log.appendChild(d);log.scrollTop=log.scrollHeight;return d}
function ask(q){if(!q.trim())return;add(esc(q),'u');const ty=add('Bakalao está botando…','b typing');
 ready.then(()=>setTimeout(()=>{ty.remove();add(answer(q),'b')},450+Math.random()*350))}
let opened=false;
function open(){panel.classList.add('on');btn.classList.remove('say');if(!opened){opened=true;ready.then(()=>add(A.hola()+'<br><br>'+A.proximo(),'b'))}setTimeout(()=>panel.querySelector('#bk-in').focus({preventScroll:true}),50)}
function close(){panel.classList.remove('on')}
btn.onclick=()=>panel.classList.contains('on')?close():open();
panel.querySelector('.bk-head button').onclick=close;
panel.querySelector('#bk-chips').addEventListener('click',e=>{const b=e.target.closest('button');if(b)ask(b.dataset.q)});
panel.querySelector('#bk-form').addEventListener('submit',e=>{e.preventDefault();const i=panel.querySelector('#bk-in');ask(i.value);i.value=''});
document.addEventListener('keydown',e=>{if(e.key==='Escape')close()});
/* saludo inicial */
let seen=false;try{seen=sessionStorage.getItem('bk_hi')==='1'}catch(e){}
if(!seen)setTimeout(()=>{if(!opened){btn.classList.add('say');setTimeout(()=>btn.classList.remove('say'),4500)}try{sessionStorage.setItem('bk_hi','1')}catch(e){}},1800);
})();
