// UT1 and TAI placement: above the oblique info
(()=>{const box=document.getElementById('ts'),ob=document.getElementById('ob');
box.removeAttribute('style');document.getElementById('hud').append(box);
const place=()=>box.style.bottom=(ob.hidden?4:ob.offsetHeight+10)+'px';
place();new MutationObserver(place).observe(ob,{attributes:true,childList:true})})();
