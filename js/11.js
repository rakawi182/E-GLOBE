// smart search and tap card
(()=>{
let Z=null,list=null;const fmts={};
function zones(){if(!Z)Z=TZ.map(([name,zone,color,rings])=>({name,zone,rings:rings.map(d=>{let x=0,y=0;const q=[];for(let i=0;i<d.length;i+=2){x+=d[i];y+=d[i+1];q.push([x/1000,y/1000])}return q})}));return Z}
function find(la,lo){for(const f of zones()){let c=false;for(const q of f.rings)for(let i=0,j=q.length-1;i<q.length;j=i++){const[a,b]=q[i],[d,e]=q[j];
if((b>la)!==(e>la)&&lo<(d-a)*(la-b)/(e-b)+a)c=!c}if(c)return f}return null}
function offset(f,lo,t){if(f&&f.name)try{const F=fmts[f.name]||(fmts[f.name]=new Intl.DateTimeFormat('en-US',{timeZone:f.name,hourCycle:'h23',year:'numeric',month:'numeric',day:'numeric',hour:'numeric',minute:'numeric',second:'numeric'}));
const p={};for(const x of F.formatToParts(t))p[x.type]=+x.value;
return Math.round((Date.UTC(p.year,p.month-1,p.day,p.hour%24,p.minute,p.second)-t)/6e4)}catch(e){}
return Math.round((f?f.zone:Math.round(lo/15))*60)}
const span=m=>{const a=Math.abs(m);return Math.floor(a/60)+(a%60?':'+String(a%60).padStart(2,'0'):'')};
const gmt=m=>'UTC'+(m<0?'\u2212':'+')+span(m);
const coords=(la,lo)=>Math.abs(la).toFixed(4)+'\u00b0 '+(la<0?'S':'N')+', '+Math.abs(lo).toFixed(4)+'\u00b0 '+(lo<0?'W':'E');
const norm=s=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().trim();
function places(){if(!list){const G=window.GAZ;list=[];
[['city','City'],['country','Country'],['prov','Province'],['peak','Peak'],['region','Region'],['sea','Sea'],['floor','Sea floor']].forEach(([k,label],rank)=>{
for(const a of G[k]||[])list.push({name:a[0],lo:a[1],la:a[2],z:a[3],key:norm(a[0]),label,rank})})}return list}
function match(s){const q=norm(s);if(q.length<2)return[];const out=[];
for(const p of places()){const i=p.key.indexOf(q);if(i<0)continue;out.push([p.key===q?0:i===0?1:p.key[i-1]===' '?2:3,p])}
return out.sort((a,b)=>a[0]-b[0]||a[1].rank-b[1].rank||a[1].z-b[1].z).slice(0,6).map(x=>x[1])}
// decimal or degrees-minutes-seconds; returns null when the text is not a coordinate
function parse(s){s=s.trim().toUpperCase();if(!/\d/.test(s)||!/^[\s\d.+\-,;\u00b0\u00ba'\u2032\u2019"\u2033\u201dNSEW]+$/.test(s))return null;
const num='([+-]?\\d+(?:\\.\\d+)?)\\s*(?:[\u00b0\u00ba]\\s*(?:(\\d+(?:\\.\\d+)?)\\s*[\'\u2032\u2019]\\s*)?(?:(\\d+(?:\\.\\d+)?)\\s*["\u2033\u201d])?)?';
const pre=/^[NSEW]/.test(s),re=new RegExp(pre?'([NSEW])\\s*'+num:num+'\\s*([NSEW])?','g');
const v=[...s.matchAll(re)].map(m=>{const h=pre?m[1]:m[4],k=pre?2:1,x=Math.abs(+m[k])+(+m[k+1]||0)/60+(+m[k+2]||0)/3600;
return{h,x:m[k][0]==='-'||h==='S'||h==='W'?-x:x}});
if(v.length!==2)return[];if(v[0].h==='E'||v[0].h==='W')v.reverse();return[v[0].x,v[1].x]}
const sug=document.createElement('div');sug.id='sug';sug.hidden=true;
const card=document.createElement('div');card.id='card';card.hidden=true;
$('v').append(sug,card);
for(const el of[sug,card])for(const t of['pointerdown','pointermove','pointerup','wheel'])el.addEventListener(t,e=>{e.stopPropagation();if(t==='pointerdown')e.preventDefault()});
const q=$('q');q.placeholder='Coordinates or place name';q.setAttribute('aria-label',q.placeholder);
function go(la,lo){if(live)setLive(false);sug.hidden=true;card.hidden=true;point=null;say('');q.blur();goTo(la,lo)}
function choose(p){q.value=p.name;go(p.la,p.lo)}
function suggest(){const found=parse(q.value)?[]:match(q.value);sug.textContent='';
for(const p of found){const b=document.createElement('button'),n=document.createElement('b'),s=document.createElement('small');
n.textContent=p.name;s.textContent=p.label+' \u00b7 '+coords(p.la,p.lo)+' \u00b7 '+gmt(offset(find(p.la,p.lo),p.lo,Date.now()));
b.append(n,s);b.onclick=()=>choose(p);sug.append(b)}
sug.hidden=!found.length}
function submit(){const c=parse(q.value);
if(c){if(!c.length)return say('Enter latitude, longitude. Example: -7.98, 112.63');
if(Math.abs(c[0])>90||Math.abs(c[1])>180)return say('Latitude must be within \u00b190 and longitude within \u00b1180.');return go(c[0],c[1])}
const found=match(q.value);if(!found.length)return say('No place with that name in this file.');choose(found[0])}
q.addEventListener('input',()=>{say('');suggest()});
q.addEventListener('focus',suggest);
q.addEventListener('blur',()=>setTimeout(()=>sug.hidden=true,250));
q.onkeydown=e=>{if(e.key==='Enter'){e.preventDefault();submit()}};
$('go').onclick=submit;
// tap card
let point=null,parts=null;
function build(la,lo){const zone=find(la,lo);let best=null,bd=-2;const u=vec(lo,la);
for(const p of places())if(p.rank===0){const d=dot(u,p.u||(p.u=vec(p.lo,p.la)));if(d>bd){bd=d;best=p}}
point={la,lo,zone};card.textContent='';
const add=c=>{const d=document.createElement('div');if(c)d.className=c;card.append(d);return d};
add().textContent=coords(la,lo);
const om=offset(zone,lo,Date.now());add('z').textContent=zone?'UTC'+(om<0?'\u2212':'+')+span(om):'Nautical zone';
parts={time:add('t'),date:add(),diff:add()};
if(best)add().textContent=best.name+' \u00b7 '+Math.round(Math.acos(Math.min(1,bd))*6371)+' km';
const bar=document.createElement('nav'),m=document.createElement('button'),x=document.createElement('button');
m.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 22s7-7 7-12a7 7 0 1 0-14 0c0 5 7 12 7 12z"/><circle cx="12" cy="10" r="2.5"/></svg>';
m.setAttribute('aria-label','Set marker');m.onclick=()=>{mark=[la,lo];q.value=la.toFixed(5)+', '+lo.toFixed(5);close()};
x.textContent='\u00d7';x.setAttribute('aria-label','Close');x.onclick=close;bar.append(m,x);card.append(bar);
card.hidden=false;tick();dirty=true}
function close(){point=null;card.hidden=true;dirty=true}
function tick(){if(!point)return;const t=Date.now(),m=offset(point.zone,point.lo,t),d=new Date(t+m*6e4),diff=m+new Date(t).getTimezoneOffset();
parts.time.textContent=d.toISOString().slice(11,19);
parts.date.textContent=d.toLocaleDateString('en-GB',{timeZone:'UTC',weekday:'short',day:'numeric',month:'short',year:'numeric'});
parts.diff.textContent=diff?span(diff)+' h '+(diff>0?'ahead of':'behind')+' your time':'Same as your time'}
setInterval(tick,250);
const base=draw;draw=function(){base();if(!point)return;const p=vec(point.lo,point.la);
const x=cx+dot(p,E)*r,y=cy-dot(p,N)*r;
if(dot(p,F)<=0||x<0||x>W||y<0||y>H){card.hidden=true;return}card.hidden=false;
fg.beginPath();fg.arc(x,y,4,0,7);fg.strokeStyle='#ffd36b';fg.lineWidth=1.5;fg.stroke();
const h=card.offsetHeight,w=card.offsetWidth,top=y-h-10>=4?y-h-10:Math.min(H-h-4,y+10);
card.style.left=Math.max(4,Math.min(W-w-4,x-w/2))+'px';card.style.top=Math.max(4,top)+'px'};
let down=null,fingers=0;
v.addEventListener('pointerdown',e=>{fingers++;down=fingers===1?{x:e.clientX,y:e.clientY,t:performance.now()}:null});
v.addEventListener('pointermove',e=>{if(down&&Math.hypot(e.clientX-down.x,e.clientY-down.y)>8)down=null});
v.addEventListener('pointercancel',()=>{fingers=Math.max(0,fingers-1);down=null});
v.addEventListener('pointerup',e=>{fingers=Math.max(0,fingers-1);if(!down||performance.now()-down.t>500)return;down=null;
if(!sug.hidden){sug.hidden=true;q.blur();return}
const b=v.getBoundingClientRect(),x=(e.clientX-b.left-cx)/r,y=-(e.clientY-b.top-cy)/r,s=1-x*x-y*y;
if(s<0)return close();const z=Math.sqrt(s),p=[0,1,2].map(k=>x*E[k]+y*N[k]+z*F[k]);
build(Math.asin(Math.max(-1,Math.min(1,p[2])))/R,Math.atan2(p[1],p[0])/R)});
})();
