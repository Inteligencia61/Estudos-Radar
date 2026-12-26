/* Pulso 61 · página de bairro (homologação V16). Usa só window.PB, embutido com os números da edição. */
document.addEventListener('DOMContentLoaded',()=>{
const P=window.PB,K=PulsoCharts,C=K.C,nf=K.nf,$=s=>document.querySelector(s);
const dbr=s=>s.slice(8,10)+'/'+s.slice(5,7);
let metric='preco';
function drawSerie(){const el=$('#ch-serie');if(!el)return;const S=P.serie;
 K.line(el,{dark:true,h:300,labels:S.map(r=>dbr(r[0])),series:[{values:S.map(r=>metric==='preco'?r[2]:r[1]),color:metric==='preco'?C.trend:C.stock}],fmt:v=>metric==='preco'?'R$ '+nf(v/1000,1)+' mil':nf(v),aria:'Série diária'});
 const sl=$('#day');if(sl){el.pulsoCursor(+sl.value)}}
function readDay(i){const r=P.serie[i];$('#series-last').textContent=metric==='preco'?'R$ '+nf(r[2]):nf(r[1])+' '+P.U;$('#series-date').textContent=dbr(r[0]);const el=$('#ch-serie');el&&el.pulsoCursor&&el.pulsoCursor(i)}
document.querySelectorAll('[data-series]').forEach(b=>b.addEventListener('click',()=>{metric=b.dataset.series;document.querySelectorAll('[data-series]').forEach(x=>x.setAttribute('aria-pressed',String(x===b)));$('#series-unit').textContent=metric==='preco'?'R$/m², mediana do preço pedido':P.U+' distintos à venda';drawSerie();readDay(+$('#day').value)}));
const sl=$('#day');if(sl)sl.addEventListener('input',()=>readDay(+sl.value));
const sel=$('#quadra');function q(){const r=P.quadras[+sel.value];$('#quadra-id').textContent=r.lab+(r.grp&&!/^(SQ|SH|QI|QL)/.test(r.lab)?' · '+r.grp:'');$('#quadra-price').textContent='R$ '+nf(r.m2);$('#quadra-stock').textContent=r.n;const d=r.m2/P.m2-1;$('#quadra-context').textContent=(d>=0?'+':'')+nf(100*d,1)+'% em relação à mediana do bairro'+(r.n<5?' · amostra pequena, leia como indicação':'')}
if(sel){sel.addEventListener('change',q);q()}
function all(){
 drawSerie();
 const qq=$('#ch-quartos');if(qq)K.cols(qq,{rows:P.quartos.map(r=>({label:r.lab+' quartos',value:r.m2})),color:C.rooms,fmt:v=>'R$ '+nf(v/1000,1)+' mil'});
 const g=$('#ch-giro');if(g)K.hbars(g,{rows:P.faixas.filter(f=>f.meses).map(f=>({label:f.lab,value:f.meses})),color:C.stock,lw:110,fmt:v=>nf(v,1)+' meses'});
 const rv=$('#ch-rev');if(rv&&P.precos)K.hbars(rv,{rows:[{label:'Baixaram',value:P.precos.baixaram},{label:'Subiram',value:P.precos.subiram},{label:'Não mudaram',value:P.precos.iguais}],color:C.stock,lw:110});
 const sm=$('#ch-semanas');if(sm)K.line(sm,{h:240,zero:true,labels:P.semanas.map(w=>dbr(w[0])),series:[{values:P.semanas.map(w=>w[1]),color:'#2E9E6A'},{values:P.semanas.map(w=>w[2]),color:'#E4572E',dash:true}],aria:'Entradas e saídas por semana'});
 const rd=$('#ch-renda');if(rd)K.cols(rd,{h:220,rows:P.renda.map(r=>({label:r.lab,value:100*r.v,color:r.tot?C.navy:C.rent})),fmt:v=>nf(v,1)+'%'});
 const of=$('#ch-oferta');if(of)K.hbars(of,{rows:P.oferta.map(o=>({label:o[0],value:o[1]})),color:C.price,lw:110});
 const cp=$('#ch-comp');if(cp)K.hbars(cp,{rows:P.peers.map(p=>({label:p.nome,value:p.m2,hi:p.hi})),color:C.blue,hi:C.compare,lw:110,fmt:v=>'R$ '+nf(v)});
}
all();let t;addEventListener('resize',()=>{clearTimeout(t);t=setTimeout(all,150)});
});
