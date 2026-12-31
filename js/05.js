// city lights (NASA Black Marble 2016) on the night side
(()=>{if(!gl||!window.drawImagery)return;
const M=24,coastBuf=gl.getParameter(34964),day=window.drawImagery;
const sh=(t,s)=>{const o=gl.createShader(t);gl.shaderSource(o,s);gl.compileShader(o);return o};
const pg=gl.createProgram();
gl.attachShader(pg,sh(35633,'attribute vec3 p;attribute vec2 t;uniform vec3 E,N,F,S;uniform vec2 s;varying float z;varying float m;varying vec2 u;void main(){z=dot(p,F);m=dot(p,S);u=t;gl_Position=vec4(dot(p,E)*s.x,dot(p,N)*s.y,0,1);}'));
gl.attachShader(pg,sh(35632,'#ifdef GL_FRAGMENT_PRECISION_HIGH\nprecision highp float;\n#else\nprecision mediump float;\n#endif\nuniform sampler2D x;varying float z;varying float m;varying vec2 u;void main(){if(z<0.)discard;float a=1.-smoothstep(-.105,0.,m);gl_FragColor=vec4(texture2D(x,u).rgb*(.75+.25*smoothstep(0.,.6,z))*a,a);}'));
gl.bindAttribLocation(pg,0,'p');gl.bindAttribLocation(pg,1,'t');gl.linkProgram(pg);
const L={};for(const k of['E','N','F','S','s'])L[k]=gl.getUniformLocation(pg,k);
const idx=[];for(let j=0;j<M;j++)for(let i=0;i<M;i++){const a=j*(M+1)+i,b=a+M+1;idx.push(a,b,a+1,a+1,b,b+1)}
const ib=gl.createBuffer();gl.bindBuffer(34963,ib);gl.bufferData(34963,new Uint16Array(idx),35044);
const tiles=NL.map((data,n)=>{const row=Math.floor(n/12),col=n%12,a=[],test=[];
for(let j=0;j<=M;j++)for(let i=0;i<=M;i++){const p=vec(-180+30*(col+i/M),90-30*(row+j/M));a.push(...p,i/M,j/M);if(i%3===0&&j%3===0)test.push(p)}
const buf=gl.createBuffer();gl.bindBuffer(34962,buf);gl.bufferData(34962,new Float32Array(a),35044);
return{data,buf,test,tex:{},used:{}}});
gl.bindBuffer(34962,coastBuf);
let queue=[],busy=false,frame=0,bytes=0,ready=0;const big=[];
function load(t,size){return new Promise(done=>{const img=new Image();img.onerror=done;img.onload=()=>{
let src=img;if(size<1125){src=document.createElement('canvas');src.width=src.height=size;src.getContext('2d').drawImage(img,0,0,size,size)}
const x=gl.createTexture();gl.bindTexture(3553,x);gl.texImage2D(3553,0,6408,6408,5121,src);
for(const[k,v]of[[10242,33071],[10243,33071],[10241,9729],[10240,9729]])gl.texParameteri(3553,k,v);
t.tex[size]=x;if(size>256){t.used[size]=frame;big.push({t,size});bytes+=size*size*4;trim()}else if(++ready===72)window.lightsReady=true;done()};
img.src=t.data})}
function trim(){for(let i=0;i<big.length&&bytes>8e7;){const{t,size}=big[i];if(t.used[size]>=frame){i++;continue}
gl.deleteTexture(t.tex[size]);delete t.tex[size];bytes-=size*size*4;big.splice(i,1)}}
async function work(){if(busy)return;busy=true;
while(queue.length){const[t,size]=queue.shift();if(!t.tex[size]){await load(t,size);dirty=true;await new Promise(d=>setTimeout(d))}}busy=false}
function seen(t){let a=1e9,b=1e9,c=-1e9,d=-1e9;for(const p of t.test){if(dot(p,F)<-.05)continue;
const x=cx+dot(p,E)*r,y=cy-dot(p,N)*r;a=Math.min(a,x);b=Math.min(b,y);c=Math.max(c,x);d=Math.max(d,y)}
return c>-20&&a<W+20&&d>-20&&b<H+20}
window.drawImagery=()=>{day();if(window.drawSky)drawSky();if(!night||!on.bm||!window.lightsReady)return;frame++;
const px=r*dpr*Math.PI/6,want=px<320?256:px<700?560:1125,need=[],s=sunPos(Date.now());
gl.useProgram(pg);gl.uniform3fv(L.E,E);gl.uniform3fv(L.N,N);gl.uniform3fv(L.F,F);gl.uniform3fv(L.S,vec(s.lon,s.lat));gl.uniform2f(L.s,2*r/W,2*r/H);
gl.bindBuffer(34963,ib);gl.enableVertexAttribArray(1);
for(const t of tiles){if(!seen(t))continue;let k=want;
if(!t.tex[k]){need.push([t,k]);k=[560,1125,256].find(v=>t.tex[v])}
t.used[k]=frame;gl.bindTexture(3553,t.tex[k]);gl.bindBuffer(34962,t.buf);
gl.vertexAttribPointer(0,3,5126,false,20,0);gl.vertexAttribPointer(1,2,5126,false,20,12);gl.drawElements(4,idx.length,5123,0)}
gl.disableVertexAttribArray(1);gl.useProgram(prog);gl.bindBuffer(34962,coastBuf);gl.vertexAttribPointer(0,3,5126,false,0,0);
queue=queue.filter(q=>q[1]===256).concat(need);work()};
queue=tiles.map(t=>[t,256]);work()})();
