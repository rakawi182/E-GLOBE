// UT1 and TAI readout
(()=>{const box=document.createElement('div');box.id='ts';
box.style.cssText='position:absolute;right:8px;bottom:6px;pointer-events:none;text-align:right;font-size:12px;line-height:1.5;color:var(--dim);font-variant-numeric:tabular-nums;z-index:3';
box.innerHTML='<div>UT1 <b id="tsU" style="font-weight:400;color:var(--ink)"></b></div><div>TAI <b id="tsA" style="font-weight:400;color:var(--ink)"></b></div><div>TAI\u2212UTC <span id="tsD"></span> s</div>';
document.getElementById('v').append(box);
/*LS*/const LS=[[41317,10],[41499,11],[41683,12],[42048,13],[42413,14],[42778,15],[43144,16],[43509,17],[43874,18],[44239,19],[44786,20],[45151,21],[45516,22],[46247,23],[47161,24],[47892,25],[48257,26],[48804,27],[49169,28],[49534,29],[50083,30],[50630,31],[51179,32],[53736,33],[54832,34],[56109,35],[57204,36],[57754,37]];/*END*/const dat=t=>{const m=t/864e5+40587;let v=LS[0][1];for(const[d,s]of LS)if(m>=d)v=s;return v};const hms=ms=>new Date(ms).toISOString().slice(11,21);
function tick(){const t=Date.now(),x=t/864e5+40587-UT0,i=Math.floor(x);
document.getElementById('tsU').textContent=i>=0&&i<UT1.length-1?hms(t+(UT1[i]+(UT1[i+1]-UT1[i])*(x-i))/100):'\u2014';
const n=dat(t);document.getElementById('tsA').textContent=hms(t+n*1000);document.getElementById('tsD').textContent=n}
tick();setInterval(tick,100)})();
