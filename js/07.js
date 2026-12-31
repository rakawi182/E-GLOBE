// clock correction v3
(()=>{const real=Date.now.bind(Date),URLS=['https://cloudflare.com/cdn-cgi/trace','https://1.1.1.1/cdn-cgi/trace'];
let offset=0,busy=false,base=real()-performance.now();Date.now=()=>real()+offset;
const sleep=t=>new Promise(r=>setTimeout(r,t));
async function sample(url){const c=new AbortController(),k=setTimeout(()=>c.abort(),8000);
try{const t0=real(),a=performance.now(),res=await fetch(url,{cache:'no-store',signal:c.signal}),b=performance.now(),text=await res.text(),
m=/ts=([\d.]+)/.exec(text),rtt=b-a;if(!m||rtt>=3000)return null;
/* ts in whole seconds means the server time lies between ts and ts + 1 s */
const d=m[1]*1000-(t0+rtt/2),span=Number(m[1])%1===0?1000:0;
return{rtt,span,lo:d-rtt/2-1,hi:d+span+rtt/2+1}}catch(e){return null}finally{clearTimeout(k)}}
async function sync(){if(busy)return;busy=true;
for(const url of URLS){await sample(url);/* first request opens the connection: not used */
let lo=-Infinity,hi=Infinity,fast=3000,n=0,fail=0,ok=true;const mids=[];
while(n<16&&fail<3){
/* time the request so that it meets the server at the predicted turn of a second: this halves the interval */
if(n){const want=real()+(lo+hi)/2+fast/2;await sleep(ok?(1000-want%1000)%1000:137)}
const s=await sample(url);if(!s){fail++;continue}
n++;fast=Math.min(fast,s.rtt);mids.push((s.lo+s.hi)/2);lo=Math.max(lo,s.lo);hi=Math.min(hi,s.hi);ok=lo<=hi;
if(!s.span&&n>=8)break;if(ok&&n>=6&&hi-lo<=Math.max(100,fast+20))break}
if(!n)continue;
mids.sort((p,q)=>p-q);
const unc=ok?(hi-lo)/2:500;offset=Math.round(ok?(lo+hi)/2:mids[n>>1]);window.synced=true;dirty=true;
document.getElementById('utc').classList.add('synced');
const e=document.getElementById('tsync');
if(e)e.textContent='Last correction '+(offset/1000).toFixed(2)+' s (\u00b1'+(unc/1000).toFixed(2)+' s, '+n+' samples'+(ok?'':', samples disagree: rough value')+').';
break}
busy=false}
sync();setInterval(sync,600000);addEventListener('online',sync);
setInterval(()=>{const now=real()-performance.now();if(Math.abs(now-base)>500){base=now;sync()}},5000);
document.addEventListener('visibilitychange',()=>{if(!document.hidden)sync()})})();
