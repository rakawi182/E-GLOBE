// lighting and atmosphere pass: after day imagery, before city lights
(()=>{if(!gl)return;
const sh=(t,s)=>{const o=gl.createShader(t);gl.shaderSource(o,s);gl.compileShader(o);return o};
const pg=gl.createProgram();
gl.attachShader(pg,sh(35633,'attribute vec3 a;uniform vec2 s;varying vec2 v;void main(){v=a.xy*1.12;gl_Position=vec4(v*s,0,1);}'));
gl.attachShader(pg,sh(35632,`precision mediump float;varying vec2 v;uniform vec3 S;uniform float night,img;
vec4 o=vec4(0.);
void over(vec3 c,float a){o=vec4(c*a,a)+o*(1.-a);}
vec4 twi(float h){
vec4 c=vec4(0.,.008,.025,.78);
c=mix(c,vec4(.015,.04,.14,.74),clamp((h+18.)/3.,0.,1.));
c=mix(c,vec4(.04,.11,.33,.66),clamp((h+15.)/4.,0.,1.));
c=mix(c,vec4(.12,.24,.60,.55),clamp((h+11.)/4.,0.,1.));
c=mix(c,vec4(.45,.28,.58,.46),clamp((h+7.)/3.,0.,1.));
c=mix(c,vec4(.90,.34,.28,.38),clamp((h+4.)/2.5,0.,1.));
c=mix(c,vec4(1.,.55,.18,.28),clamp((h+1.5)/2.,0.,1.));
c=mix(c,vec4(1.,.80,.45,.12),clamp((h-.5)/3.,0.,1.));
c=mix(c,vec4(1.,.85,.60,0.),clamp((h-3.5)/5.,0.,1.));
return c;}
void main(){float d=length(v);if(d>1.12)discard;
vec3 n=d<1.?vec3(v,sqrt(1.-d*d)):vec3(v/d,0.);
float m=dot(n,S);
float lit=mix(1.,smoothstep(-.2,.35,m),night);
if(d<1.){
 vec4 t=twi(degrees(asin(clamp(m,-1.,1.))));over(t.rgb,night*t.a*mix(.72,1.,img));
 over(vec3(.38,.66,1.),pow(1.-n.z,2.5)*.65*lit);
}else over(vec3(.32,.64,1.),exp(-(d-1.)/.028)*.65*(.1+.9*lit));
gl_FragColor=o;}`));
gl.bindAttribLocation(pg,0,'a');gl.linkProgram(pg);
if(!gl.getProgramParameter(pg,35714))return;
const U={};for(const k of['s','S','night','img'])U[k]=gl.getUniformLocation(pg,k);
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
gl.bindBuffer(34962,quad);gl.vertexAttribPointer(0,3,5126,false,0,0);gl.drawArrays(5,0,4);
gl.blendFunc(src,dst);if(!on3042)gl.disable(3042);
gl.useProgram(p);gl.bindBuffer(34962,b);gl.vertexAttribPointer(0,3,5126,false,0,0)};
dirty=true})();
