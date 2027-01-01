// lighting and atmosphere pass: after day imagery, before city lights
(()=>{if(!gl)return;
const sh=(t,s)=>{const o=gl.createShader(t);gl.shaderSource(o,s);gl.compileShader(o);return o};
const pg=gl.createProgram();
gl.attachShader(pg,sh(35633,'attribute vec3 a;uniform vec2 s;varying vec2 v;void main(){v=a.xy*1.12;gl_Position=vec4(v*s,0,1);}'));
gl.attachShader(pg,sh(35632,`precision mediump float;varying vec2 v;uniform vec3 S;uniform float night,img,mul;
vec4 o=vec4(0.);
void over(vec3 c,float a){o=vec4(c*a,a)+o*(1.-a);}
// SENJA FISIK
// faktor warna permukaan menurut tinggi Matahari h (derajat)
vec3 sinar(float h){
// terang: dimampatkan dari iluminansi (skala tampilan, disetel)
float b=.07;
b=mix(b,.10,clamp((h+18.)/6.,0.,1.));
b=mix(b,.20,clamp((h+12.)/6.,0.,1.));
b=mix(b,.46,clamp((h+6.)/6.,0.,1.));
b=mix(b,.70,clamp(h/5.,0.,1.));
b=mix(b,.84,clamp((h-5.)/5.,0.,1.));
b=mix(b,.96,clamp((h-10.)/10.,0.,1.));
b=mix(b,1.,clamp((h-20.)/10.,0.,1.));
// massa udara Kasten-Young dan transmisi Rayleigh (680, 550, 440 nm)
float e=max(h,0.);
float am=1./(sin(radians(e))+.50572*pow(e+6.07995,-1.6364));
vec3 t=exp(-vec3(.042,.098,.244)*(am-1.));
t/=max(t.r,.001);
// campuran dengan cahaya langit; siang menjadi putih
vec3 c=mix(t,vec3(.62,.72,.85),.5);
c=mix(c,vec3(1.),smoothstep(3.,25.,e));
// blue hour (serapan ozon), lalu malam
c=mix(c,vec3(.36,.52,1.),smoothstep(0.,5.,-h));
c=mix(c,vec3(.50,.62,1.),smoothstep(9.,17.,-h));
return b*pow(c,vec3(1./2.2));}
void main(){float d=length(v);if(d>1.12)discard;
vec3 n=d<1.?vec3(v,sqrt(1.-d*d)):vec3(v/d,0.);
float m=dot(n,S);
float lit=mix(1.,smoothstep(-.2,.35,m),night);
if(mul>.5&&d>=1.)discard;
if(d<1.){
 vec3 k=sinar(degrees(asin(clamp(m,-1.,1.))));
 if(mul>.5){gl_FragColor=vec4(mix(vec3(1.),k,night),1.);return;}
 over(vec3(0.,.008,.025),night*(1.-img)*(1.-k.g)*.75);
 // KABUT: tebal udara sepanjang arah pandang
 float av=1./(n.z+.025*exp(-11.*n.z));
 float tw=1.-smoothstep(0.,.28,abs(m));
 vec3 hz=mix(vec3(.45,.67,1.),vec3(.95,.55,.32),tw*.65*night);
 over(hz,(1.-exp(-.085*(av-1.)))*.7*lit);
}else{
 float tw=(1.-smoothstep(0.,.28,abs(m)))*night;
 float low=exp(-(d-1.)/.009);
 vec3 rim=mix(vec3(.30,.60,1.),vec3(1.,.48,.18),tw*low);
 over(rim,exp(-(d-1.)/.028)*.68*max(.1+.9*lit,.75*tw*low));
}
gl_FragColor=o;}`));
gl.bindAttribLocation(pg,0,'a');gl.linkProgram(pg);
if(!gl.getProgramParameter(pg,35714))return;
const U={};for(const k of['s','S','night','img','mul'])U[k]=gl.getUniformLocation(pg,k);
const keep=gl.getParameter(34964),quad=gl.createBuffer();
gl.bindBuffer(34962,quad);gl.bufferData(34962,new Float32Array([-1,-1,0,1,-1,0,-1,1,0,1,1,0]),35044);
gl.bindBuffer(34962,keep);
window.drawSky=()=>{
const p=gl.getParameter(35725),b=gl.getParameter(34964),on3042=gl.isEnabled(3042),
src=gl.getParameter(32969),dst=gl.getParameter(32968);
let S=[0,0,1];if(night){const s=sunPos(Date.now()),q=vec(s.lon,s.lat);S=[dot(q,E),dot(q,N),dot(q,F)]}
gl.useProgram(pg);gl.uniform2f(U.s,2*r/W,2*r/H);gl.uniform3fv(U.S,S);
gl.uniform1f(U.night,night?1:0);gl.uniform1f(U.img,on.bm?1:0);
gl.enable(3042);gl.blendFunc(1,771);
gl.bindBuffer(34962,quad);gl.vertexAttribPointer(0,3,5126,false,0,0);
if(night&&on.bm){gl.uniform1f(U.mul,1);gl.blendFunc(0,768);gl.drawArrays(5,0,4);gl.blendFunc(1,771)}
gl.uniform1f(U.mul,0);gl.drawArrays(5,0,4);
gl.blendFunc(src,dst);if(!on3042)gl.disable(3042);
gl.useProgram(p);gl.bindBuffer(34962,b);gl.vertexAttribPointer(0,3,5126,false,0,0)};
dirty=true})();
