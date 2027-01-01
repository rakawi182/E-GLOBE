// Blue Marble imagery (12 x 6 tiles, 30 degrees each)
(()=>{if(!gl)return;
const M=24,coastBuf=gl.getParameter(34964);
const sh=(t,s)=>{const o=gl.createShader(t);gl.shaderSource(o,s);gl.compileShader(o);return o};
const pg=gl.createProgram();
gl.attachShader(pg,sh(35633,'attribute vec3 p;attribute vec2 t;uniform vec3 E,N,F;uniform vec2 s;varying float z;varying vec2 u;void main(){z=dot(p,F);u=t;gl_Position=vec4(dot(p,E)*s.x,dot(p,N)*s.y,0,1);}'));
gl.attachShader(pg,sh(35632,'#ifdef GL_FRAGMENT_PRECISION_HIGH\nprecision highp float;\n#else\nprecision mediump float;\n#endif\nuniform sampler2D m;varying float z;varying vec2 u;void main(){if(z<0.)discard;gl_FragColor=vec4(texture2D(m,u).rgb*(.55+.45*smoothstep(0.,.6,z)),1.);}'));
gl.bindAttribLocation(pg,0,'p');gl.bindAttribLocation(pg,1,'t');gl.linkProgram(pg);
const L={};for(const k of['E','N','F','s'])L[k]=gl.getUniformLocation(pg,k);
const idx=[];for(let j=0;j<M;j++)for(let i=0;i<M;i++){const a=j*(M+1)+i,b=a+M+1;idx.push(a,b,a+1,a+1,b,b+1)}
const ib=gl.createBuffer();gl.bindBuffer(34963,ib);gl.bufferData(34963,new Uint16Array(idx),35044);
const tiles=BM.map((data,n)=>{const row=Math.floor(n/12),col=n%12,a=[],test=[];
for(let j=0;j<=M;j++)for(let i=0;i<=M;i++){const p=vec(-180+30*(col+i/M),90-30*(row+j/M));a.push(...p,i/M,j/M);if(i%3===0&&j%3===0)test.push(p)}
const buf=gl.createBuffer();gl.bindBuffer(34962,buf);gl.bufferData(34962,new Float32Array(a),35044);
return{data,buf,test,tex:{},used:{}}});
gl.bindBuffer(34962,coastBuf);
let queue=[],busy=false,frame=0,bytes=0;const big=[];
function load(t,size){return new Promise(done=>{const img=new Image();img.onerror=done;img.onload=()=>{
let src=img;if(size<1800){src=document.createElement('canvas');src.width=src.height=size;src.getContext('2d').drawImage(img,0,0,size,size)}
const x=gl.createTexture();gl.bindTexture(3553,x);gl.texImage2D(3553,0,6408,6408,5121,src);
for(const[k,v]of[[10242,33071],[10243,33071],[10241,9729],[10240,9729]])gl.texParameteri(3553,k,v);
t.tex[size]=x;if(size>256){t.used[size]=frame;big.push({t,size});bytes+=size*size*4;trim()}done()};
img.src=t.data})}
function trim(){for(let i=0;i<big.length&&bytes>1.2e8;){const{t,size}=big[i];if(t.used[size]>=frame){i++;continue}
gl.deleteTexture(t.tex[size]);delete t.tex[size];bytes-=size*size*4;big.splice(i,1)}}
async function work(){if(busy)return;busy=true;
while(queue.length){const[t,size]=queue.shift();if(!t.tex[size]){await load(t,size);dirty=true;await new Promise(d=>setTimeout(d))}}busy=false}
function seen(t){let a=1e9,b=1e9,c=-1e9,d=-1e9;for(const p of t.test){if(dot(p,F)<-.05)continue;
const x=cx+dot(p,E)*r,y=cy-dot(p,N)*r;a=Math.min(a,x);b=Math.min(b,y);c=Math.max(c,x);d=Math.max(d,y)}
return c>-20&&a<W+20&&d>-20&&b<H+20}
on.bm=true;window.bmKit={tiles,ib,n:idx.length};
window.drawImagery=()=>{if(!on.bm)return;frame++;
const px=r*dpr*Math.PI/6,want=px<320?256:px<1100?900:1800,need=[];
gl.useProgram(pg);gl.uniform3fv(L.E,E);gl.uniform3fv(L.N,N);gl.uniform3fv(L.F,F);gl.uniform2f(L.s,2*r/W,2*r/H);
gl.bindBuffer(34963,ib);gl.enableVertexAttribArray(1);
for(const t of tiles){if(!seen(t))continue;let s=want;
if(!t.tex[s]){need.push([t,s]);s=[900,1800,256].find(k=>t.tex[k])}
if(!s)continue;t.used[s]=frame;gl.bindTexture(3553,t.tex[s]);gl.bindBuffer(34962,t.buf);
gl.vertexAttribPointer(0,3,5126,false,20,0);gl.vertexAttribPointer(1,2,5126,false,20,12);gl.drawElements(4,idx.length,5123,0)}
gl.disableVertexAttribArray(1);gl.useProgram(prog);gl.bindBuffer(34962,coastBuf);gl.vertexAttribPointer(0,3,5126,false,0,0);
queue=queue.filter(q=>q[1]===256).concat(need.filter(q=>q[1]>256));work()};
queue=tiles.map(t=>[t,256]);work();
const b=document.createElement('button');
b.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 5h18v14H3zM3 17l5-6 4 5 3-3 6 6"/><circle cx="16" cy="9" r="1.5"/></svg>';
b.title='Imagery';b.setAttribute('aria-label','Imagery');b.setAttribute('aria-pressed',true);
b.onclick=()=>{on.bm=!on.bm;b.setAttribute('aria-pressed',on.bm);dirty=true};
$('nav').querySelector('.row').prepend(b);dirty=true})();
