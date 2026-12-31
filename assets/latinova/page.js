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
// sky follows the real sun and moon over Faro on 15 May 2027 (summer time)
// sunset 20:33, moonrise 15:42, moon 78% lit. Rows: hour, sun alt, sun azimuth, moon alt, moon azimuth
const day=document.getElementById('dia'),sky=document.getElementById('sky'),ms=[...document.querySelectorAll('.moment')],clock=document.getElementById('clock'),moon=document.getElementById('moon');
const orbit=[[14,70.6,203,-20.1,76],[15,62.9,234,-8.9,85],[16,52.2,252,2.6,94],[17,40.5,264,13.9,104],[18,28.6,273,24.8,114],[19,16.7,281,34.7,126],[19.75,8.0,288,41.1,138],[20.55,-0.9,295,46.3,152],[21.05,-6.2,299,48.4,163],[21.5,-10.8,304,49.4,173],[22,-15.6,309,49.4,184]];
// scroll position -> time of day
const time=[[0,14],[.14,14.25],[.22,15],[.44,19],[.56,20.55],[.68,21.05],[.76,21.5],[.88,21.6],[1,22]];
// hour, sky top, horizon, sun, halo
const keys=[[14,'#59bdee','#e4f6ff','#ffd23f','#ffe27a88'],[18,'#4fb6ee','#ffefc2','#ffc21c','#ffd45a99'],[19.75,'#62b2ea','#ffd98a','#ffc21c','#ffb13ccc'],[20.55,'#c96a96','#ffa24a','#ff9a3d','#ff8a3ccc'],[21.05,'#3b2a72','#c8437a','#ff8a4c','#ff6a5a88'],[21.6,'#06153a','#1b3575','#ff8a4c','#ff6a5a00'],[22,'#06153a','#1b3575','#ff8a4c','#ff6a5a00']];
const mix=(a,b,t)=>'#'+[1,3,5,7].filter(i=>i<a.length).map(i=>Math.round(parseInt(a.substr(i,2),16)*(1-t)+parseInt(b.substr(i,2),16)*t).toString(16).padStart(2,'0')).join('');
const span=(list,v)=>{let i=0;while(i<list.length-2&&v>list[i+1][0])i++;const a=list[i],b=list[i+1];return[a,b,Math.min(1,Math.max(0,(v-a[0])/(b[0]-a[0])))]};
const lerp=(a,b,t)=>a+(b-a)*t,unit=v=>Math.min(1,Math.max(0,v));
let p=0;
function paint(){
const [ta,tb,tt]=span(time,p),h=lerp(ta[1],tb[1],tt);
const [a,b,t]=span(keys,h),[c,d,u]=span(orbit,h),st=sky.style;
st.setProperty('--s1',mix(a[1],b[1],t));st.setProperty('--s2',mix(a[2],b[2],t));st.setProperty('--orb',mix(a[3],b[3],t));st.setProperty('--halo',mix(a[4],b[4],t));
const narrow=innerWidth<780,x=az=>58+(az-150)/145*35+'%',y=al=>Math.max(11,80-al*(narrow?1.35:.82))+'%';
const sunAlt=lerp(c[1],d[1],u),moonAlt=lerp(c[3],d[3],u);
sky.querySelector('.orb').style.opacity=unit((sunAlt+4)/3);
st.setProperty('--x',x(lerp(c[2],d[2],u)));st.setProperty('--y',y(sunAlt));
st.setProperty('--mx',x(lerp(c[4],d[4],u)));st.setProperty('--my',y(moonAlt));
moon.style.opacity=unit(moonAlt/6)*(.5+.5*unit((h-19.75)/1.3));
st.setProperty('--stars',unit((h-21)/.6));
st.setProperty('--lamps',unit((h-20.2)/.8));
const m=Math.round(h*60);clock.textContent=String(m/60|0)+':'+String(m%60).padStart(2,'0');
const n=p<.18?0:p<.48?1:p<.68?2:p<.88?3:4;ms.forEach((e,k)=>e.classList.toggle('on',k===n));sky.classList.toggle('night',h>20.7)}
addEventListener('resize',paint);paint();
// the day plays by itself while the sky is in view, so scrolling is never held back
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;let seen=false,t0=0;
function play(now){if(!seen)return;const q=unit((now-t0)/18000);p=calm?[0,.22,.56,.76,1][Math.min(4,q*5|0)]:q;paint();if(q<1)requestAnimationFrame(play)}
new IntersectionObserver(([e])=>{if(!seen&&e.intersectionRatio>=.5){seen=true;t0=performance.now();requestAnimationFrame(play)}else if(seen&&!e.isIntersecting){seen=false;p=0;paint()}},{threshold:[0,.5]}).observe(day);

const pl=document.querySelector('.place'),pi=pl.firstElementChild;
if(!matchMedia('(prefers-reduced-motion:reduce)').matches)addEventListener('scroll',()=>{const r=pl.getBoundingClientRect();if(r.bottom>0&&r.top<innerHeight)pi.style.setProperty('--p',(r.top*-.08)+'px')},{passive:true});
// schoon adres: haal .html uit de adresbalk (GitHub Pages serveert de pagina ook zonder)
if(location.protocol!=='file:'&&/\.html$/.test(location.pathname))history.replaceState(history.state,'',location.pathname.slice(0,-5)+location.search+location.hash);
// door de Arco da Vila: elke scène opent als een boog en vult het scherm
(()=>{const w=document.querySelector('.walk'),st=w&&w.firstElementChild;if(!w)return;
if(matchMedia('(prefers-reduced-motion:reduce)').matches){w.classList.add('still');return}
const sc=[...w.querySelectorAll('.scene-a')],c=v=>Math.min(1,Math.max(0,v)),ease=v=>v*v*(3-2*v);
function draw(){const W=st.clientWidth,H=st.clientHeight,narrow=W<=780;
const q=c(-w.getBoundingClientRect().top/(w.offsetHeight-H))*(sc.length+.25);
sc.forEach((s,i)=>{const r=ease(c((q-i)/.65));
// startmaat van de boog: de eerste staat al open naast de titel
let aw,ah,cx;if(i===0){const free=H-w.querySelector('.walk-intro').offsetHeight-60;aw=narrow?W*.7:W*.36;ah=narrow?Math.max(120,free):H*.82;cx=narrow?W/2:W*.73}else{aw=0;ah=0;cx=W/2}
const width=aw+(W-aw)*r,height=ah+(H-ah)*r,mid=cx+(W/2-cx)*r,l=Math.max(0,mid-width/2),rt=Math.max(0,W-mid-width/2);
const rad=(width/2)*(1-c((r-.7)/.3));
s.style.clipPath=`inset(${H-height}px ${rt}px 0 ${l}px round ${rad}px ${rad}px 0 0)`;
s.style.setProperty('--z',1.18-.18*r);
s.style.setProperty('--o',c((r-.75)/.25)*(1-c((q-i-1.05)/.25)*(i<sc.length-1?1:0)))})}
addEventListener('scroll',draw,{passive:true});addEventListener('resize',draw);document.fonts.ready.then(draw);draw()})();
