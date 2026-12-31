(()=>{const el=document.getElementById('lodhud');
function upd(){const i=Math.floor(Date.now()/864e5+40587-UT0);
if(i<0||i>=UT1.length-1){el.textContent='no data';return}
const v=(UT1[i]-UT1[i+1])/100;
el.textContent=(v<0?'\u2212':'+')+Math.abs(v).toFixed(2)+' ms'}
upd();setInterval(upd,500)})();
