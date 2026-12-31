// Observed celestial pole offsets from IERS C04. Display only.
(()=>{const C=window.DXDY;const q=i=>document.getElementById(i),cip=q('cip'),N=C.x.length;
const el=document.createElement('div');
el.innerHTML='<p>Observed celestial pole offsets dX, dY (mas): <span style="color:#4fb8e8">dX</span>, <span style="color:#f2bd6b">dY</span></p><table id="dxV"></table><div id="dxG"></div><p>IERS EOP C04, last day '+C.end+'. Difference between the observed pole and the IAU 2006/2000A model. Not applied to X, Y or the zenith above.</p>';
cip.querySelector('.box').insertBefore(el,q('cipK'));
const day=i=>new Date((C.d0+i-40587)*864e5).toISOString().slice(0,10);
const sg=v=>(v<0?'\u2212':'+')+Math.abs(v).toFixed(3);
const all=C.x.concat(C.y),m=Math.max(...all.map(Math.abs))/1000;
const py=v=>60-v/m*46,line=(a,c)=>{let s='';for(let i=0;i<N;i+=7)s+=(i?'L':'M')+(44+i*312/(N-1)).toFixed(1)+' '+py(a[i]/1000).toFixed(1);return'<path d="'+s+'" fill="none" stroke="'+c+'" stroke-width=".8"/>'};
const text=(x,y,s,a)=>'<text x="'+x+'" y="'+y+'" fill="#6f93b5" font-size="10" text-anchor="'+(a||'start')+'">'+s+'</text>';
let g='';for(const v of[m,0,-m])g+='<path d="M44 '+py(v)+'H356" stroke="#1b3b5a" fill="none"/>'+text(0,py(v)+3,v.toFixed(2));
g+=line(C.x,'#4fb8e8')+line(C.y,'#f2bd6b')+text(44,120,day(0))+text(356,120,day(N-1),'end');
q('dxG').innerHTML='<svg viewBox="0 0 360 124" role="img" aria-label="dX and dY">'+g+'</svg>';
function update(){if(!cip.open)return;const i=Math.floor(Date.now()/864e5+40587)-C.d0,k=Math.max(0,Math.min(N-1,i));
q('dxV').innerHTML='<tr><th></th><th>dX</th><th>dY</th></tr><tr><td>'+day(k)+(k===i?'':' (nearest data)')+'</td><td>'+sg(C.x[k]/1000)+'</td><td>'+sg(C.y[k]/1000)+'</td></tr>'}
cip.addEventListener('toggle',update);setInterval(update,2000)})();
