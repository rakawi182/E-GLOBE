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
float hs(vec3 p){p=fract(p*.3183099+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
float dr(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);
return mix(mix(mix(hs(i),hs(i+vec3(1,0,0)),f.x),mix(hs(i+vec3(0,1,0)),hs(i+vec3(1,1,0)),f.x),f.y),
mix(mix(hs(i+vec3(0,0,1)),hs(i+vec3(1,0,1)),f.x),mix(hs(i+vec3(0,1,1)),hs(i+vec3(1,1,1)),f.x),f.y),f.z);}
void main(){float q=dot(v,v);if(q>=1.)discard;
vec3 n=vec3(v,sqrt(1.-q));float m=dot(n,S);if(m<=0.)discard;
// KILAU COX-MUNK
vec3 hv=normalize(S+vec3(0.,0.,1.001));
float c=max(dot(n,hv),.2);
// POLA ANGIN (rekaan, bukan data cuaca), 2.5 - 11.5 m/s
vec3 pb=(E*n.x+N*n.y+F*n.z)*vec3(1.,1.,1.9);
float ang=.55*dr(pb*6.)+.3*dr(pb*15.)+.15*dr(pb*37.);
float s2=.003+.00512*(2.5+9.*smoothstep(.25,.75,ang));
float fr=.02+.98*pow(1.-clamp(hv.z,0.,1.),5.);
float t2=(1.-c*c)/(c*c);
float P=.65*exp(-t2/s2)/s2+.35*exp(-t2/(3.5*s2))/(3.5*s2);
float I=fr*P/(4.*max(n.z,.3)*c*c*c*c);
float z=pow(10.*I,.75);
// KILAU ZENIT: peralihan halus menurut sudut datang
float hi=smoothstep(.6,1.,hv.z);
float g=.68*z/(1.+z)*(1.+.3*hi);
g=1.-(1.-g)*(1.-.34*hi*exp(-t2/.022));
vec3 p=E*n.x+N*n.y+F*n.z;
vec2 u=vec2(atan(p.y,p.x)/6.2831853+.5,.5-asin(clamp(p.z,-1.,1.))/3.14159265);
g*=texture2D(w,u).r*smoothstep(0.,.4,m)*smoothstep(0.,.55,n.z);
// warna: pelemahan Rayleigh sepanjang jalur Matahari-laut-mata
float am=1./(max(m,0.)+.025*exp(-11.*max(m,0.)))+1./(max(n.z,0.)+.025*exp(-11.*max(n.z,0.)));
vec3 col=mix(vec3(1.,.96,.88),vec3(.99,.99,.97),hi)*pow(exp(-vec3(.042,.098,.244)*max(am-2.,0.)*.6),vec3(1./2.2));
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
