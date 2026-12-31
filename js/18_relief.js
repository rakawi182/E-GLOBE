// terrain relief lit by the Sun; slopes from ETOPO 2022 (0.1 deg)
(()=>{if(!gl||!window.drawSky)return;
const sh=(t,s)=>{const o=gl.createShader(t);gl.shaderSource(o,s);gl.compileShader(o);return o};
const pg=gl.createProgram();
gl.attachShader(pg,sh(35633,'attribute vec3 a;uniform vec2 s;varying vec2 v;void main(){v=a.xy;gl_Position=vec4(v*s,0,1);}'));
gl.attachShader(pg,sh(35632,`#ifdef GL_FRAGMENT_PRECISION_HIGH
precision highp float;
#else
precision mediump float;
#endif
varying vec2 v;uniform vec3 S,E,N,F;uniform sampler2D h;
void main(){float q=dot(v,v);if(q>=.999)discard;
vec3 p=E*v.x+N*v.y+F*sqrt(1.-q);float m=dot(p,S);if(m<=-.02)discard;
float lon=degrees(atan(p.y,p.x)),lat=degrees(asin(clamp(p.z,-1.,1.)));
vec2 u=vec2(fract((lon+180.-.008333)/360.+.5/3600.),((89.908333-lat)/.1+.5)/1800.);
vec2 c=(texture2D(h,u).rg*255.-128.)/127.;vec2 g=sign(c)*c*c*.5;
if(abs(g.x)+abs(g.y)<.0002)discard;
vec3 e=normalize(vec3(-p.y,p.x,1e-6)),n=cross(p,e);
float d=(dot(normalize(p-8.*(g.x*e+g.y*n)),S)-m)*smoothstep(-.02,.12,m);
float dark=clamp(-d*1.5,0.,.55),light=clamp(d*.75,0.,.28);
gl_FragColor=vec4(vec3(1.,.93,.8)*light,dark);}`));
gl.bindAttribLocation(pg,0,'a');gl.linkProgram(pg);
if(!gl.getProgramParameter(pg,35714))return;
const U={};for(const k of['s','S','E','N','F'])U[k]=gl.getUniformLocation(pg,k);
const keep=gl.getParameter(34964),quad=gl.createBuffer();
gl.bindBuffer(34962,quad);gl.bufferData(34962,new Float32Array([-1,-1,0,1,-1,0,-1,1,0,1,1,0]),35044);
gl.bindBuffer(34962,keep);
let tex=null;const im=new Image();
im.onload=()=>{let src=im;if(gl.getParameter(3379)<im.width){src=document.createElement('canvas');src.width=2048;src.height=1024;src.getContext('2d').drawImage(im,0,0,2048,1024)}
const old=gl.getParameter(32873);tex=gl.createTexture();gl.bindTexture(3553,tex);
gl.texImage2D(3553,0,6407,6407,5121,src);
for(const[k,val]of[[10242,33071],[10243,33071],[10241,9729],[10240,9729]])gl.texParameteri(3553,k,val);
gl.bindTexture(3553,old);dirty=true};
im.src='data/relief.png';
const sky=window.drawSky;
window.drawSky=()=>{sky();if(!night||!on.bm||!tex)return;
const p=gl.getParameter(35725),b=gl.getParameter(34964),t=gl.getParameter(32873),
blend=gl.isEnabled(3042),src=gl.getParameter(32969),dst=gl.getParameter(32968);
const s=sunPos(Date.now());
gl.useProgram(pg);gl.uniform2f(U.s,2*r/W,2*r/H);gl.uniform3fv(U.S,vec(s.lon,s.lat));
gl.uniform3fv(U.E,E);gl.uniform3fv(U.N,N);gl.uniform3fv(U.F,F);
gl.bindTexture(3553,tex);gl.enable(3042);gl.blendFunc(1,771);
gl.bindBuffer(34962,quad);gl.vertexAttribPointer(0,3,5126,false,0,0);gl.drawArrays(5,0,4);
gl.blendFunc(src,dst);if(!blend)gl.disable(3042);gl.bindTexture(3553,t);
gl.useProgram(p);gl.bindBuffer(34962,b);gl.vertexAttribPointer(0,3,5126,false,0,0)};
})();
