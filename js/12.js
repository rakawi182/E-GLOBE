// time control: simulated clock on top of the corrected Date.now
(()=>{const base=Date.now,SPEEDS=[1,60,600,3600];
let sim=false,s0=0,t0=0,rate=1,speed=1;
Date.now=()=>sim?s0+(base()-t0)*rate:base();
const bar=document.createElement('div');bar.id='tc';bar.setAttribute('aria-label','Time control');
function show(){document.body.classList.toggle('sim',sim);dirty=true;clock();
pause.textContent=sim&&rate===0?'\u25b6':'\u275a\u275a';pause.setAttribute('aria-pressed',sim&&rate===0);
fast.textContent=speed+'\u00d7';fast.setAttribute('aria-pressed',sim&&rate>1);now.setAttribute('aria-pressed',!sim)}
function set(t,r){s0=t;t0=base();rate=r;sim=true;show()}
window.globeSet=set;
function add(text,label,fn){const b=document.createElement('button');b.textContent=text;b.setAttribute('aria-label',label);b.onclick=fn;bar.append(b);return b}
const jump=h=>()=>set(Date.now()+h*36e5,sim?rate:1);
add('\u22121 d','Back one day',jump(-24));add('\u22121 h','Back one hour',jump(-1));
const pause=add('','Pause or resume',()=>set(Date.now(),sim&&rate===0?speed:0));
add('+1 h','Forward one hour',jump(1));add('+1 d','Forward one day',jump(24));
const fast=add('','Change speed',()=>{speed=SPEEDS[(SPEEDS.indexOf(speed)+1)%SPEEDS.length];set(Date.now(),speed)});
const now=add('Now','Return to current time',()=>{sim=false;rate=speed=1;show()});
document.getElementById('nav').after(bar);show();
setInterval(()=>{if(sim&&rate){dirty=true}},200)})();
