// time zones (Natural Earth)
(()=>{
const Z=TZ.map(([name,zone,color,rings])=>({name,zone,color,rings:rings.map(d=>{let x=0,y=0;const q=[];for(let i=0;i<d.length;i+=2){x+=d[i];y+=d[i+1];q.push([x/1000,y/1000])}return q})}));
function find(la,lo){for(const f of Z){let c=false;for(const q of f.rings)for(let i=0,j=q.length-1;i<q.length;j=i++){const[a,b]=q[i],[d,e]=q[j];
if((b>la)!==(e>la)&&lo<(d-a)*(la-b)/(e-b)+a)c=!c}if(c)return f}return null}
const fmts={};
function offset(f,lo,t){if(f&&f.name)try{const F=fmts[f.name]||(fmts[f.name]=new Intl.DateTimeFormat('en-US',{timeZone:f.name,hourCycle:'h23',year:'numeric',month:'numeric',day:'numeric',hour:'numeric',minute:'numeric',second:'numeric'}));
const p={};for(const x of F.formatToParts(t))p[x.type]=+x.value;
return Math.round((Date.UTC(p.year,p.month-1,p.day,p.hour%24,p.minute,p.second)-t)/6e4)}catch(e){}
return Math.round((f?f.zone:Math.round(lo/15))*60)}
const line=document.createElement('div');line.innerHTML='<span></span> <b style="font-weight:400;color:var(--ink)"></b>';$('ts').append(line);
let key='',zone=null;
function tick(){line.style.display=mark?'':'none';if(!mark)return;
const[la,lo]=mark;if(key!==la+','+lo){key=la+','+lo;zone=find(la,wrap(lo))}
const t=Date.now(),m=offset(zone,wrap(lo),t),a=Math.abs(m);
line.firstChild.textContent='UTC'+(m<0?'\u2212':'+')+Math.floor(a/60)+(a%60?':'+String(a%60).padStart(2,'0'):'');
line.lastChild.textContent=new Date(t+m*6e4).toISOString().slice(11,19)}
tick();setInterval(tick,200);
on.tz=false;
if(gl){const out=[];for(const f of Z)for(const q of f.rings)for(let i=1;i<q.length;i++){const[a,b]=q[i-1],[c,d]=q[i];
if((Math.abs(a)>179.99&&Math.abs(c)>179.99)||(Math.abs(b)>89.99&&Math.abs(d)>89.99)||Math.abs(c-a)>180)continue;
const k=Math.max(1,Math.ceil(Math.max(Math.abs(c-a),Math.abs(d-b))));
for(let j=0;j<k;j++)out.push(...vec(a+(c-a)*j/k,b+(d-b)*j/k),...vec(a+(c-a)*(j+1)/k,b+(d-b)*(j+1)/k))}
const coast=gl.getParameter(34964),sh=(t,s)=>{const o=gl.createShader(t);gl.shaderSource(o,s);gl.compileShader(o);return o};
const pg=gl.createProgram(),L={};
gl.attachShader(pg,sh(35633,'attribute vec3 p;uniform vec3 E,N,F;uniform vec2 s;varying float z;void main(){z=dot(p,F);gl_Position=vec4(dot(p,E)*s.x,dot(p,N)*s.y,0,1);}'));
gl.attachShader(pg,sh(35632,'precision mediump float;varying float z;void main(){if(z<0.)discard;gl_FragColor=vec4(1.,.82,.25,1.);}'));
gl.bindAttribLocation(pg,0,'p');gl.linkProgram(pg);for(const k of['E','N','F','s'])L[k]=gl.getUniformLocation(pg,k);
const buf=gl.createBuffer();gl.bindBuffer(34962,buf);gl.bufferData(34962,new Float32Array(out),35044);gl.bindBuffer(34962,coast);
const fp=gl.createProgram(),M={};
gl.attachShader(fp,sh(35633,'attribute vec3 p;attribute vec2 t;uniform vec3 E,N,F;uniform vec2 s;varying float z;varying vec2 u;void main(){z=dot(p,F);u=t;gl_Position=vec4(dot(p,E)*s.x,dot(p,N)*s.y,0,1);}'));
gl.attachShader(fp,sh(35632,'#ifdef GL_FRAGMENT_PRECISION_HIGH\nprecision highp float;\n#else\nprecision mediump float;\n#endif\nuniform sampler2D m;varying float z;varying vec2 u;void main(){if(z<0.)discard;vec4 c=texture2D(m,u);float a=c.a*.32;gl_FragColor=vec4(c.rgb*a,a);}'));
gl.bindAttribLocation(fp,0,'p');gl.bindAttribLocation(fp,1,'t');gl.linkProgram(fp);for(const k of['E','N','F','s'])M[k]=gl.getUniformLocation(fp,k);
const va=[],ix=[];for(let j=0;j<=90;j++)for(let i=0;i<=180;i++)va.push(...vec(-180+i*2,90-j*2),i/180,j/90);
for(let j=0;j<90;j++)for(let i=0;i<180;i++){const a=j*181+i,c=a+181;ix.push(a,c,a+1,a+1,c,c+1)}
const vb=gl.createBuffer();gl.bindBuffer(34962,vb);gl.bufferData(34962,new Float32Array(va),35044);
const eb=gl.createBuffer();gl.bindBuffer(34963,eb);gl.bufferData(34963,new Uint16Array(ix),35044);gl.bindBuffer(34962,coast);
let tex=null;
function paint(){const w=Math.min(4096,gl.getParameter(3379)),c=document.createElement('canvas');c.width=w;c.height=w/2;
const g=c.getContext('2d'),COL=['#e6194b','#3cb44b','#ffe119','#4363d8','#f58231','#911eb4','#46f0f0','#f032e6'],k=w/360;
for(const f of Z){g.beginPath();for(const q of f.rings){q.forEach(([a,b],i)=>g[i?'lineTo':'moveTo']((a+180)*k,(90-b)*k));g.closePath()}
g.fillStyle=COL[(f.color-1+8)%8];g.fill('evenodd')}
tex=gl.createTexture();gl.bindTexture(3553,tex);gl.texImage2D(3553,0,6408,6408,5121,c);
for(const[p,v]of[[10242,33071],[10243,33071],[10241,9729],[10240,9729]])gl.texParameteri(3553,p,v)}
const base=draw;draw=function(){base();if(!on.tz)return;
if(!tex)paint();
gl.useProgram(fp);gl.uniform3fv(M.E,E);gl.uniform3fv(M.N,N);gl.uniform3fv(M.F,F);gl.uniform2f(M.s,2*r/W,2*r/H);
gl.bindTexture(3553,tex);gl.bindBuffer(34962,vb);gl.bindBuffer(34963,eb);gl.enableVertexAttribArray(1);
gl.vertexAttribPointer(0,3,5126,false,20,0);gl.vertexAttribPointer(1,2,5126,false,20,12);gl.drawElements(4,ix.length,5123,0);
gl.disableVertexAttribArray(1);
gl.useProgram(pg);gl.uniform3fv(L.E,E);gl.uniform3fv(L.N,N);gl.uniform3fv(L.F,F);gl.uniform2f(L.s,2*r/W,2*r/H);
gl.bindBuffer(34962,buf);gl.vertexAttribPointer(0,3,5126,false,0,0);gl.drawArrays(1,0,out.length/3);
gl.useProgram(prog);gl.bindBuffer(34962,coast);gl.vertexAttribPointer(0,3,5126,false,0,0)}}
const b=document.createElement('button');b.textContent='Time zones';b.setAttribute('aria-pressed',false);
b.onclick=()=>{on.tz=!on.tz;b.setAttribute('aria-pressed',on.tz);dirty=true};$('layers').append(b);dirty=true})();
