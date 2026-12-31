// borders and place names
(()=>{const G=window.GAZ;
Object.assign(on,{bord:true,place:true,phys:false});
const layers=[['country','place','rgba(242,226,192,.8)',500,10],['sea','phys','#7fc4ef',300,11],['city','place','#ffffff',300,10.5],
['prov','place','#c9b6f0',300,10],['peak','phys','#e9c48c',300,10],['floor','phys','#7fd8c8',300,10],['region','phys','#cfe3a8',300,10]];
for(const l of layers)for(const a of G[l[0]])a[4]=vec(a[1],a[2]);
let buf,count=0,pg,L={},coast;
if(gl){const out=[];for(const d of G.b){let x=0,y=0,p;for(let i=0;i<d.length;i+=2){x+=d[i];y+=d[i+1];const q=vec(x/1000,y/1000);if(p)out.push(...p,...q);p=q}}
coast=gl.getParameter(34964);
const sh=(t,s)=>{const o=gl.createShader(t);gl.shaderSource(o,s);gl.compileShader(o);return o};
pg=gl.createProgram();
gl.attachShader(pg,sh(35633,'attribute vec3 p;uniform vec3 E,N,F;uniform vec2 s;varying float z;void main(){z=dot(p,F);gl_Position=vec4(dot(p,E)*s.x,dot(p,N)*s.y,0,1);}'));
gl.attachShader(pg,sh(35632,'precision mediump float;varying float z;void main(){if(z<0.)discard;gl_FragColor=vec4(.95,.55,.75,1);}'));
gl.bindAttribLocation(pg,0,'p');gl.linkProgram(pg);for(const k of['E','N','F','s'])L[k]=gl.getUniformLocation(pg,k);
buf=gl.createBuffer();gl.bindBuffer(34962,buf);gl.bufferData(34962,new Float32Array(out),35044);count=out.length/3;gl.bindBuffer(34962,coast)}
const base=draw;
draw=function(){base();
if(gl&&on.bord){gl.useProgram(pg);gl.uniform3fv(L.E,E);gl.uniform3fv(L.N,N);gl.uniform3fv(L.F,F);gl.uniform2f(L.s,2*r/W,2*r/H);
gl.bindBuffer(34962,buf);gl.vertexAttribPointer(0,3,5126,false,0,0);gl.drawArrays(1,0,count);
gl.useProgram(prog);gl.bindBuffer(34962,coast);gl.vertexAttribPointer(0,3,5126,false,0,0)}

let total=0;const max=zoom<2?25:60;
for(const[key,group,color,cap,size]of layers){if(!on[group])continue;
window.halo=key==='country'?1.3:0;fg.font=(key==='country'?'300 ':'400 ')+size+"px 'Barlow Semi Condensed',sans-serif";let used=0,tried=0;
for(const a of G[key]){if(a[3]>zoom||total>=max||used>=(key==='country'?(zoom<2?12:zoom<5?25:max):20)||tried>=cap)break;
const p=a[4];if(dot(p,F)<.3)continue;const x=cx+dot(p,E)*r,y=cy-dot(p,N)*r;if(x<0||x>W||y<0||y>H)continue;
tried++;const n=boxes.length;text(a[0],a[1],a[2],color);if(boxes.length>n){used++;total++;if(key==='city'){fg.beginPath();fg.arc(x,y,1.8,0,7);fg.lineWidth=1.5;fg.strokeStyle='rgba(3,11,23,.9)';fg.stroke();fg.fillStyle='#ffffff';fg.fill()}}}}window.halo=0};
const row=document.createElement('div');row.className='row';row.id='layers';$('nav').append(row);
for(const[k,t]of[['bord','Borders'],['place','Places'],['phys','Physical']]){const b=document.createElement('button');b.textContent=t;
b.setAttribute('aria-pressed',on[k]);b.onclick=()=>{on[k]=!on[k];b.setAttribute('aria-pressed',on[k]);dirty=true};row.append(b)}
dirty=true})();
