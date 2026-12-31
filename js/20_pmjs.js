// Polar motion: least-squares split into mean + drift, annual (365.25 d) and Chandler (433 d).
(()=>{const C=window.C04;const q=i=>document.getElementById(i),TAU=2*Math.PI,W=2336,PA=365.25,PC=433;
const X=C.x.map(v=>v/1e4),Y=C.y.map(v=>v/1e4),N=X.length;
const d=document.createElement('details');d.id='pmd';
d.innerHTML='<style>#pmd{font-size:12px;color:var(--dim);border-top:1px solid #16334f;padding:0 12px}#pmd summary{padding:8px 0;cursor:pointer;color:var(--ink);font-size:13px}#pmd .box{padding-bottom:8px}#pmd table{width:100%;border-collapse:collapse}#pmd th,#pmd td{text-align:right;padding:2px 0;font-weight:400}#pmd td{color:var(--ink)}#pmd th:first-child,#pmd td:first-child{text-align:left}#pmd svg{display:block;width:100%;height:auto;margin-top:4px}#pmd p{margin:10px 0 0}</style>'
+'<summary>Annual and Chandler wobble</summary><div class="box"><p id="pmS" style="margin-top:0"></p><table id="pmV"></table><p>Pole x and y in the fit window (arcseconds): <span style="color:#d7ecff">observed</span>, <span style="color:#82e6aa">fitted sum</span>, <span style="color:#4fb8e8">annual</span>, <span style="color:#f2bd6b">Chandler</span></p><div id="pmG"></div><p>Amplitude since 1962, mean of x and y (mas): <span style="color:#4fb8e8">annual</span>, <span style="color:#f2bd6b">Chandler</span></p><div id="pmA"></div>'
+'<p>Data: IERS EOP C04 (operational series, 0h UTC), downloaded '+C.at+', last day '+C.end+'. Least squares over 6.4 years: constant, linear drift, annual 365.25 d and Chandler 433 d with fixed periods. The split depends on the window and periods chosen; it is not an IERS product.</p></div>';
const src=q('src');src.parentNode.insertBefore(d,src);
const basis=t=>{const a=TAU*(t%PA)/PA,c=TAU*(t%PC)/PC;return[1,(t)/365.25,Math.cos(a),Math.sin(a),Math.cos(c),Math.sin(c)]};
function solve(M,v){const n=v.length,A=M.map((r,i)=>r.concat(v[i]));
for(let i=0;i<n;i++){let p=i;for(let k=i+1;k<n;k++)if(Math.abs(A[k][i])>Math.abs(A[p][i]))p=k;[A[i],A[p]]=[A[p],A[i]];
for(let k=0;k<n;k++){if(k===i)continue;const f=A[k][i]/A[i][i];for(let j=i;j<=n;j++)A[k][j]-=f*A[i][j]}}
return A.map((r,i)=>r[n]/r[i])}
// drift is measured from the window centre; periodic phases from the first day of the series
function fit(i0){const M=Array.from({length:6},()=>Array(6).fill(0)),u=Array(6).fill(0),v=Array(6).fill(0),mid=i0+W/2;
const row=i=>{const b=basis(i);b[1]=(i-mid)/365.25;return b};
for(let i=i0;i<i0+W;i++){const b=row(i);for(let j=0;j<6;j++){u[j]+=b[j]*X[i];v[j]+=b[j]*Y[i];for(let k=0;k<6;k++)M[j][k]+=b[j]*b[k]}}
return{i0,row,x:solve(M,u),y:solve(M,v)}}
const amp=(c,k)=>Math.hypot(c[k],c[k+1])*1000;
const day=i=>new Date((C.d0+i-40587)*864e5).toISOString().slice(0,10);
const text=(x,y,s,a)=>'<text x="'+x+'" y="'+y+'" fill="#6f93b5" font-size="10" text-anchor="'+(a||'start')+'">'+s+'</text>';
const svg=(h,label,b)=>'<svg viewBox="0 0 360 '+h+'" role="img" aria-label="'+label+'">'+b+'</svg>';
function plot(title,series,left,right,mark,dec){const all=series.flatMap(s=>s[0]),lo=Math.min(...all),hi=Math.max(...all),h=130;
const py=v=>16+(hi-v)*(h-34)/(hi-lo||1);let s=text(0,10,title);
for(const v of[hi,(hi+lo)/2,lo])s+='<path d="M44 '+py(v)+'H356" stroke="#1b3b5a" fill="none"/>'+text(0,py(v)+3,v.toFixed(dec));
for(const[y,c]of series)s+='<path d="'+y.map((v,i)=>(i?'L':'M')+(44+i*312/(y.length-1)).toFixed(1)+' '+py(v).toFixed(1)).join('')+'" fill="none" stroke="'+c+'"/>';
if(mark>=0&&mark<=1)s+='<path d="M'+(44+312*mark)+' 16V'+(h-18)+'" stroke="#ff7a6b" fill="none"/>';
s+=text(44,h-4,left)+text(356,h-4,right,'end');return svg(h,title,s)}
let hist=null,shown=null;
function history(){hist=[];for(let i=0;i<=N-W;i+=91)hist.push(fit(i));if((N-W)%91)hist.push(fit(N-W));
const m=k=>hist.map(f=>(amp(f.x,k)+amp(f.y,k))/2);
q('pmA').innerHTML=plot('Window centre',[[m(2),'#4fb8e8'],[m(4),'#f2bd6b']],day(W/2),day(N-W/2),-1,0)}
function update(){if(!d.open)return;if(N<W){q('pmS').textContent='Not enough data.';return}
if(!hist)history();
const i=Date.now()/864e5+40587-C.d0,i0=Math.max(0,Math.min(N-W,Math.round(i-W/2)));
const key=i0+':'+Math.floor(i);if(key===shown)return;shown=key;
const f=fit(i0),b=f.row(i),part=(c,k)=>c[k]*b[k]+c[k+1]*b[k+1];
const mean=c=>c[0]+c[1]*b[1],S=f.x;
q('pmS').textContent='Fit window '+day(i0)+' to '+day(i0+W-1)+'. '+(i>i0+W-1||i<i0?'The displayed time is outside the window: values are extrapolated.':'The displayed time is inside the window.');
let h='<tr><th>mas</th><th>Amplitude x</th><th>Amplitude y</th><th>Now x</th><th>Now y</th></tr>';
const n=v=>(v<0?'\u2212':'+')+Math.abs(v).toFixed(0);
for(const[l,k]of[['Annual',2],['Chandler',4]])h+='<tr><td>'+l+'</td><td>'+amp(f.x,k).toFixed(0)+'</td><td>'+amp(f.y,k).toFixed(0)+'</td><td>'+n(part(f.x,k)*1000)+'</td><td>'+n(part(f.y,k)*1000)+'</td></tr>';
h+='<tr><td>Mean pole</td><td></td><td></td><td>'+n(mean(f.x)*1000)+'</td><td>'+n(mean(f.y)*1000)+'</td></tr>';
h+='<tr><td>Drift per year</td><td></td><td></td><td>'+n(f.x[1]*1000)+'</td><td>'+n(f.y[1]*1000)+'</td></tr>';
let g='';for(const[name,D,c]of[['x',X,f.x],['y',Y,f.y]]){const obs=[],sum=[],an=[],ch=[];let se=0;
for(let j=i0;j<i0+W;j++){const r=f.row(j),m=r.reduce((s,v,k)=>s+v*c[k],0);se+=(D[j]-m)**2;
if((j-i0)%5===0){obs.push(D[j]);sum.push(m);an.push(c[2]*r[2]+c[3]*r[3]);ch.push(c[4]*r[4]+c[5]*r[5])}}
if(name==='x')h+='<tr><td>Residual RMS</td><td>'+(Math.sqrt(se/W)*1000).toFixed(0)+'</td>';
else h+='<td>'+(Math.sqrt(se/W)*1000).toFixed(0)+'</td><td></td><td></td></tr>';
g+=plot('Pole '+name,[[obs,'#d7ecff'],[sum,'#82e6aa'],[an,'#4fb8e8'],[ch,'#f2bd6b']],day(i0),day(i0+W-1),(i-i0)/(W-1),2)}
q('pmV').innerHTML=h;q('pmG').innerHTML=g}
d.addEventListener('toggle',()=>{if(d.open){update();d.scrollIntoView({behavior:'smooth',block:'nearest'})}});
setInterval(update,2000)})();
