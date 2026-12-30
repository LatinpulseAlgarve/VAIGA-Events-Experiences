const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
if(!reduce&&window.Lenis){const l=new Lenis({anchors:true});(function r(t){l.raf(t);requestAnimationFrame(r)})(0)}
const target=new Date('2027-05-15T14:00:00+01:00');
function tick(){let s=Math.max(0,(target-Date.now())/1000|0);
document.getElementById('count').innerHTML=[[s/86400,'days'],[s/3600%24,'hours'],[s/60%60,'minutes'],[s%60,'seconds']].map(([v,n])=>`<div><b>${String(v|0).padStart(2,'0')}</b><span>${window.T(n)}</span></div>`).join('')}
tick();setInterval(tick,1000);
// wall, towers, windows and string lights
const svg=document.querySelector('.wall');
let d='M0 260V120';for(let x=0;x<1440;x+=48)d+=`H${x+28}v18h20v-18`;d+='V260Z';
const towers=[[120,62,110],[900,30,150],[1070,55,120],[1240,40,130]];
let out=towers.map(([x,y,w])=>{let t=`M${x} 260V${y}`;const k=w/5;for(let i=0;i<5;i++)t+=i%2?`v14h${k}v-14`:`h${k}`;return `<path fill="#3a2430" d="${t}V260Z"/>`}).join('')+`<path fill="#2b1b27" d="${d}"/>`;
let lit='';towers.forEach(([x,y,w])=>{for(let i=0;i<2;i++)lit+=`<path fill="#ffc94d" d="M${x+w*.22+i*w*.4} ${y+52}v-16a7 7 0 0 1 14 0v16z"/>`});
let wire='M0 150';for(let x=0;x<1440;x+=240){wire+=`q120 70 240 0`;for(let i=1;i<8;i++){const u=i/8;lit+=`<circle cx="${x+240*u}" cy="${150+140*u*(1-u)+6}" r="5" fill="${['#ffc21c','#ff4f8b','#5fd0ff','#8be05a'][i%4]}"/>`}}
svg.innerHTML=out+`<g class="lamps"><path d="${wire}" fill="none" stroke="#ffffff55"/>${lit}</g>`;
if(innerWidth<780)svg.setAttribute('viewBox','860 0 440 260');
// sky follows the day
const day=document.getElementById('dia'),sky=document.getElementById('sky'),ms=[...document.querySelectorAll('.moment')];
const keys=[[0,'#59bdee','#e4f6ff','#ffd23f','#ffe27a88',76,17],[.34,'#4fb6ee','#ffefc2','#ffc21c','#ffd45a99',84,30],[.47,'#62b2ea','#ffd98a','#ffc21c','#ffb13ccc',82,44],[.55,'#d9628f','#ffb45a','#ffe08a','#ffb13ccc',80,62],[.66,'#3b2a72','#c8437a','#ff8a4c','#ff6a5a88',72,82],[1,'#06153a','#1b3575','#f4f1de','#cfdcff55',78,20]];
const mix=(a,b,t)=>'#'+[1,3,5,7].filter(i=>i<a.length).map(i=>Math.round(parseInt(a.substr(i,2),16)*(1-t)+parseInt(b.substr(i,2),16)*t).toString(16).padStart(2,'0')).join('');
function paint(){const r=day.getBoundingClientRect(),p=Math.min(1,Math.max(0,-r.top/(r.height-innerHeight)));
let i=0;while(i<keys.length-2&&p>keys[i+1][0])i++;const a=keys[i],b=keys[i+1],t=(p-a[0])/(b[0]-a[0]);
const st=sky.style;st.setProperty('--s1',mix(a[1],b[1],t));st.setProperty('--s2',mix(a[2],b[2],t));st.setProperty('--orb',mix(a[3],b[3],t));st.setProperty('--halo',mix(a[4],b[4],t));
st.setProperty('--x',a[5]+(b[5]-a[5])*t+'%');st.setProperty('--y',a[6]+(b[6]-a[6])*t+'%');
st.setProperty('--lamps',Math.min(1,Math.max(0,(p-.5)*6)));
const n=p<.24?0:p<.6?1:p<.82?2:3;ms.forEach((m,k)=>m.classList.toggle('on',k===n));sky.classList.toggle('night',n>1)}
addEventListener('scroll',paint,{passive:true});addEventListener('resize',paint);paint();

const pl=document.querySelector('.place'),pi=pl.firstElementChild;
if(!matchMedia('(prefers-reduced-motion:reduce)').matches)addEventListener('scroll',()=>{const r=pl.getBoundingClientRect();if(r.bottom>0&&r.top<innerHeight)pi.style.setProperty('--p',(r.top*-.08)+'px')},{passive:true});
