(()=>{const row=document.getElementById('layers');if(!row)return;
on.term=true;
const b=document.createElement('button');b.id="termbtn";b.textContent='Terminator';b.setAttribute('aria-pressed',true);
b.onclick=()=>{on.term=!on.term;b.setAttribute('aria-pressed',on.term);dirty=true};
row.append(b);dirty=true})();
