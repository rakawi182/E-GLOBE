// sun glint on water: screen blend after the lighting pass
(()=>{if(!gl||!window.drawSky)return;
const sh=(t,s)=>{const o=gl.createShader(t);gl.shaderSource(o,s);gl.compileShader(o);return o};
const pg=gl.createProgram();
gl.attachShader(pg,sh(35633,'attribute vec3 a;uniform vec2 s;varying vec2 v;void main(){v=a.xy;gl_Position=vec4(v*s,0,1);}'));
gl.attachShader(pg,sh(35632,`#ifdef GL_FRAGMENT_PRECISION_HIGH
precision highp float;
#else
precision mediump float;
#endif
varying vec2 v;uniform vec3 S,E,N,F;uniform sampler2D w;
void main(){float q=dot(v,v);if(q>=1.)discard;
vec3 n=vec3(v,sqrt(1.-q));float m=dot(n,S);if(m<=0.)discard;
float c=max(dot(n,normalize(S+vec3(0.,0.,1.001))),0.);
float g=pow(c,500.)*.55+pow(c,55.)*.30+pow(c,12.)*.07;
vec3 p=E*n.x+N*n.y+F*n.z;
vec2 u=vec2(atan(p.y,p.x)/6.2831853+.5,.5-asin(clamp(p.z,-1.,1.))/3.14159265);
g*=texture2D(w,u).r*smoothstep(0.,.2,m);
vec3 col=mix(vec3(1.,.55,.22),vec3(1.,.95,.82),smoothstep(.05,.6,m));
gl_FragColor=vec4(col*g,g);}`));
gl.bindAttribLocation(pg,0,'a');gl.linkProgram(pg);
if(!gl.getProgramParameter(pg,35714))return;
const U={};for(const k of['s','S','E','N','F'])U[k]=gl.getUniformLocation(pg,k);
const keep=gl.getParameter(34964),quad=gl.createBuffer();
gl.bindBuffer(34962,quad);gl.bufferData(34962,new Float32Array([-1,-1,0,1,-1,0,-1,1,0,1,1,0]),35044);
gl.bindBuffer(34962,keep);
let tex=null;const im=new Image();
im.onload=()=>{let src=im;const max=gl.getParameter(3379);
if(max<im.width){src=document.createElement('canvas');src.width=2048;src.height=1024;src.getContext('2d').drawImage(im,0,0,2048,1024)}
const old=gl.getParameter(32873);tex=gl.createTexture();gl.bindTexture(3553,tex);
gl.texImage2D(3553,0,6409,6409,5121,src);
for(const[k,val]of[[10242,33071],[10243,33071],[10241,9729],[10240,9729]])gl.texParameteri(3553,k,val);
gl.bindTexture(3553,old);dirty=true};
im.src='data/air.png';
const sky=window.drawSky;
window.drawSky=()=>{sky();if(!night||!on.bm||!tex)return;
const p=gl.getParameter(35725),b=gl.getParameter(34964),t=gl.getParameter(32873),
blend=gl.isEnabled(3042),src=gl.getParameter(32969),dst=gl.getParameter(32968);
const s=sunPos(Date.now()),a=vec(s.lon,s.lat);
gl.useProgram(pg);gl.uniform2f(U.s,2*r/W,2*r/H);gl.uniform3fv(U.S,[dot(a,E),dot(a,N),dot(a,F)]);
gl.uniform3fv(U.E,E);gl.uniform3fv(U.N,N);gl.uniform3fv(U.F,F);
gl.bindTexture(3553,tex);gl.enable(3042);gl.blendFunc(1,769);
gl.bindBuffer(34962,quad);gl.vertexAttribPointer(0,3,5126,false,0,0);gl.drawArrays(5,0,4);
gl.blendFunc(src,dst);if(!blend)gl.disable(3042);gl.bindTexture(3553,t);
gl.useProgram(p);gl.bindBuffer(34962,b);gl.vertexAttribPointer(0,3,5126,false,0,0)};
})();
