// CIP X, Y. Precession: polynomial part of IERS TN 36 Eq. 5.16 (frame bias included).
// Nutation: total (globeNut + zenXYS) minus that polynomial. Three terms: TN 36 Tables 5.2a, 5.2b.
(()=>{const q=i=>document.getElementById(i),AS=Math.PI/648000;
const d=document.createElement('details');d.id='cip';
d.innerHTML='<style>#cip{font-size:12px;color:var(--dim);border-top:1px solid #16334f;padding:0 12px}#cip summary{padding:8px 0;cursor:pointer;color:var(--ink);font-size:13px}#cip .box{padding-bottom:8px}#cip table{width:100%;border-collapse:collapse;margin-top:4px}#cip th,#cip td{text-align:right;padding:2px 0;font-weight:400}#cip td{color:var(--ink)}#cip th:first-child,#cip td:first-child{text-align:left}#cip svg{display:block;width:100%;height:auto;margin-top:4px}#cip p{margin:10px 0 0}</style>'
+'<summary>Celestial pole (CIP)</summary><div class="box"><table id="cipV"></table>'
+'<p>Precession, 1900–2100 (arcseconds)</p><div id="cipP"></div>'
+'<p>Nutation path over 18.6 years (arcseconds). Dashed: 18.6-year term. Red dot: displayed time.</p><div id="cipN"></div>'
+'<p>Main terms, <span style="color:#4fb8e8">X</span> and <span style="color:#f2bd6b">Y</span></p><table id="cipT"></table><div id="cipC"></div>'
+'<p>Coordinates of the Celestial Intermediate Pole in the GCRS, IAU 2006/2000A. Precession is the polynomial part of IERS TN 36 Eq. 5.16, including the frame bias. Nutation is the total minus that polynomial. Term coefficients: TN 36 Tables 5.2a and 5.2b. Celestial pole offsets dX, dY are not applied.</p><p id="cipK"></p></div>';
const src=q('src');src.parentNode.insertBefore(d,src);
const PX=[-.016617,2004.191898,-.4297829,-.19861834,.000007578,.0000059285],
PY=[-.006951,-.025896,-22.4072747,.00190059,.001112526,.0000001358];
const poly=(c,T)=>c.reduceRight((v,k)=>v*T+k,0);
const tc=ms=>((ms+69184)/864e5-10957.5)/36525;
function total(ms){const tt=ms+69184,n=globeNut(tt),o=zenXYS(tc(ms),n.dp,n.de);return[o.X/AS,o.Y/AS]}
function nut(ms){const v=total(ms),T=tc(ms);return[v[0]-poly(PX,T),v[1]-poly(PY,T)]}
// [name, period, multipliers of F, D, Omega, X:as0,ac0,as1,ac1, Y:bs0,bc0,bs1,bc1] in microarcseconds
const TERMS=[['18.6-year','6798 d',0,0,1,-6844318.44,1328.67,-3309.73,205833.11,1538.18,9205236.26,153041.79,853.32,6798.4],
['Semiannual','182.6 d',2,-2,2,-523908.04,-544.75,198.97,12814.01,-458.66,573033.42,11714.49,-290.91,365.25],
['Fortnightly','13.66 d',2,0,2,-90552.22,111.23,41.44,2187.91,137.41,97846.69,2024.68,-51.26,60]];
function term(k,ms){const c=TERMS[k],T=tc(ms),
om=(450160.398036-6962890.5431*T+7.4722*T*T)*AS,F=(335779.526232+1739527262.8478*T)*AS,D=(1072260.703692+1602961601.209*T)*AS,
a=c[2]*F+c[3]*D+c[4]*om,s=Math.sin(a),co=Math.cos(a);
return[((c[5]+c[7]*T)*s+(c[6]+c[8]*T)*co)/1e6,((c[9]+c[11]*T)*s+(c[10]+c[12]*T)*co)/1e6]}
const sg=(v,n)=>(v<0?'\u2212':'+')+Math.abs(v).toFixed(n);
const day=ms=>new Date(ms).toISOString().slice(0,10);
const svg=(h,label,b)=>'<svg viewBox="0 0 360 '+h+'" role="img" aria-label="'+label+'">'+b+'</svg>';
const text=(x,y,s,a)=>'<text x="'+x+'" y="'+y+'" fill="#6f93b5" font-size="10" text-anchor="'+(a||'start')+'">'+s+'</text>';
const path=(pts,c,dash,w)=>'<path d="'+pts.map((p,i)=>(i?'L':'M')+p[0].toFixed(1)+' '+p[1].toFixed(1)).join('')+'" fill="none" stroke="'+c+'" stroke-width="'+(w||1)+'"'+(dash?' stroke-dasharray="'+dash+'"':'')+'/>';
// time plot: series = [[values, colour]], mark = index position of the displayed time
function plot(h,title,series,mark,left,right){const all=series.flatMap(s=>s[0]),lo=Math.min(...all),hi=Math.max(...all),n=series[0][0].length;
const px=i=>44+i*312/(n-1),py=v=>16+(hi-v)*(h-34)/(hi-lo||1);
let s=text(0,10,title);
for(const v of[hi,(hi+lo)/2,lo])s+='<path d="M44 '+py(v)+'H356" stroke="#1b3b5a" fill="none"/>'+text(0,py(v)+3,(Math.abs(v)<.05&&hi-lo>1?0:v).toFixed(hi-lo>100?0:2));
for(const[y,c]of series)s+=path(y.map((v,i)=>[px(i),py(v)]),c);
if(mark>=0&&mark<=1)s+='<path d="M'+(44+312*mark)+' 16V'+(h-18)+'" stroke="#ff7a6b" fill="none"/>';
s+=text(44,h-4,left)+text(356,h-4,right,'end');return svg(h,title,s)}
function precession(now){const T=Array.from({length:201},(_,i)=>-1+i/100),m=(tc(now)+1)/2;
q('cipP').innerHTML=plot(110,'X',[[T.map(t=>poly(PX,t)),'#4fb8e8']],m,'1900','2100')+plot(110,'Y',[[T.map(t=>poly(PY,t)),'#f2bd6b']],m,'1900','2100')}
let cache=null;
function build(now){const P=6798.4*864e5,N=3400,a=[],b=[];
for(let i=0;i<=N;i++){const t=now-P/2+P*i/N;a.push(nut(t));b.push(term(0,t))}
cache={t:now,a,b};
let h='';TERMS.forEach((c,k)=>{const w=c[13]*864e5,n=k?600:300,v=Array.from({length:n+1},(_,i)=>term(k,now-w/2+w*i/n));
h+=plot(120,c[0]+' term (arcseconds)',[[v.map(p=>p[0]),'#4fb8e8'],[v.map(p=>p[1]),'#f2bd6b']],.5,day(now-w/2),day(now+w/2))});
q('cipC').innerHTML=h;precession(now)}
function pathPlot(now){const{a,b}=cache,m=Math.max(...a.flatMap(p=>[Math.abs(p[0]),Math.abs(p[1])]))*1.05,k=130/m;
const xy=p=>[180+p[0]*k,140-p[1]*k],c=nut(now);
let s='<path d="M50 140H310M180 10V270" stroke="#1b3b5a" fill="none"/>'+path(a.map(xy),'#82e6aa',0,.6)+path(b.map(xy),'#d7ecff','4 3');
const s0=xy(a[0]),p=xy(c);
s+='<circle cx="'+s0[0]+'" cy="'+s0[1]+'" r="3" fill="none" stroke="#d7ecff"/><circle cx="'+p[0]+'" cy="'+p[1]+'" r="3.5" fill="#ff7a6b"/>';
for(const v of[-5,5]){s+=text(180+v*k,152,v,'middle')+text(176,143-v*k,v,'end')}
s+=text(310,134,'X','end')+text(186,18,'Y')+text(2,276,day(cache.t-3399.2*864e5)+' (open circle) to '+day(cache.t+3399.2*864e5));
q('cipN').innerHTML=svg(280,'Nutation path',s)}
function values(now){const T=tc(now),p=[poly(PX,T),poly(PY,T)],v=total(now),n=[v[0]-p[0],v[1]-p[1]];
const row=(l,a)=>'<tr><td>'+l+'</td><td>'+sg(a[0],4)+'\u2033</td><td>'+sg(a[1],4)+'\u2033</td></tr>';
q('cipV').innerHTML='<tr><th>'+day(now)+'</th><th>X</th><th>Y</th></tr>'+row('CIP (total)',v)+row('Precession',p)+row('Nutation',n);
let h='<tr><th>Term</th><th>Period</th><th>X</th><th>Y</th></tr>';const r=n.slice();
TERMS.forEach((c,k)=>{const a=term(k,now);r[0]-=a[0];r[1]-=a[1];h+='<tr><td>'+c[0]+'</td><td>'+c[1]+'</td><td>'+sg(a[0],4)+'\u2033</td><td>'+sg(a[1],4)+'\u2033</td></tr>'});
q('cipT').innerHTML=h+'<tr><td>All other terms</td><td></td><td>'+sg(r[0],4)+'\u2033</td><td>'+sg(r[1],4)+'\u2033</td></tr>'}
// self-check against the SOFA test case for XY06 (read from t_sofa_f.for when patched)
function check(){const T=(53736-51544.5)/36525,n=globeNut(Date.UTC(2006,0,1)),o=zenXYS(T,n.dp,n.de),
dx=(o.X-(0.5791308486706010975e-3))/AS*1e6,dy=(o.Y-(0.4020579816732958141e-4))/AS*1e6,ok=Math.abs(dx)<1000&&Math.abs(dy)<1000;
q('cipK').textContent='Check against the SOFA test value for XY06 (MJD 53736): X differs by '+dx.toFixed(2)+' \u00b5as, Y by '+dy.toFixed(2)+' \u00b5as. '+(ok?'Passed (limit 1 mas).':'FAILED (limit 1 mas).');
q('cipK').style.color=ok?'#82e6aa':'#ff7a6b'}
let checked=false;
function update(){if(!d.open)return;const now=Date.now();if(!checked){check();checked=true}
if(!cache||Math.abs(now-cache.t)>30*864e5)build(now);values(now);pathPlot(now)}
d.addEventListener('toggle',()=>{if(d.open){update();d.scrollIntoView({behavior:'smooth',block:'nearest'})}});
setInterval(update,2000)})();
