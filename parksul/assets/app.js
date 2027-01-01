document.body.insertAdjacentHTML('beforeend',"<div class=\"lb\" id=\"lb\" role=\"dialog\" aria-modal=\"true\" aria-label=\"Galeria de fotos\"><div class=\"bar\"><span id=\"lbc\"></span><button class=\"x\" id=\"lbx\" aria-label=\"Fechar\">\u00d7</button></div>");
{
const lb=document.getElementById('lb'),s=document.getElementById('lbs'),c=document.getElementById('lbc');
let n=0,last=null;
const cur=()=>Math.round(s.scrollLeft/s.clientWidth);
const go=i=>{i=Math.max(0,Math.min(n-1,i));s.scrollTo({left:i*s.clientWidth,behavior:'smooth'})};
const upd=()=>{c.textContent=(cur()+1)+' de '+n};
const open=(g,i)=>{n=g.length;s.innerHTML=g.map(u=>'<figure><img src="'+u.replace(/"/g,'')+'" alt="" loading="lazy"></figure>').join('');lb.classList.add('open');document.body.style.overflow='hidden';requestAnimationFrame(()=>{s.scrollLeft=i*s.clientWidth;upd()});document.getElementById('lbx').focus()};
const close=()=>{lb.classList.remove('open');document.body.style.overflow='';s.innerHTML='';if(last)last.focus()};
document.addEventListener('click',e=>{const b=e.target.closest('[data-g]');if(b){last=b;try{open(JSON.parse(b.dataset.g),+(b.dataset.i||0))}catch(err){}}});
document.getElementById('lbx').onclick=close;
document.getElementById('lbp').onclick=()=>go(cur()-1);
document.getElementById('lbn').onclick=()=>go(cur()+1);
s.addEventListener('scroll',upd,{passive:true});
document.addEventListener('keydown',e=>{if(!lb.classList.contains('open'))return;if(e.key==='Escape')close();if(e.key==='ArrowLeft')go(cur()-1);if(e.key==='ArrowRight')go(cur()+1)});
}
