/* Pulso 61 · gráficos da homologação V16. Desenha só com os dados reais embutidos na página. */
(function(){
const C={petrol:'#163439',cream:'#F5F2E9',navy:'#000D3B',grid:'#C9D4D1',gridDark:'#496764',ink:'#EAF0EA',pink:'#ED1165',yellow:'#FFCB08',green:'#39B54A',blue:'#74BEEA',
 price:'#527AFF',compare:'#BCA4FF',rooms:'#F0BF73',trend:'#A6E5C4',stock:'#FF9E82',rent:'#8FD5E3'};
const nf=(v,d=0)=>Number(v).toLocaleString('pt-BR',{minimumFractionDigits:d,maximumFractionDigits:d});
const esc=s=>String(s).replace(/[&<>"]/g,x=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[x]));
function nice(lo,hi,n=4){const span=hi-lo||1,step0=span/n,mag=Math.pow(10,Math.floor(Math.log10(step0))),f=step0/mag,step=(f<1.5?1:f<3?2:f<7?5:10)*mag;const a=Math.floor(lo/step)*step,b=Math.ceil(hi/step)*step;const t=[];for(let v=a;v<=b+step/2;v+=step)t.push(v);return t}
function smooth(pts){if(pts.length<3)return 'M'+pts.map(p=>p.join(',')).join('L');let d='M'+pts[0][0]+','+pts[0][1];for(let i=0;i<pts.length-1;i++){const p0=pts[i-1]||pts[i],p1=pts[i],p2=pts[i+1],p3=pts[i+2]||p2;const c1=[p1[0]+(p2[0]-p0[0])/6,p1[1]+(p2[1]-p0[1])/6],c2=[p2[0]-(p3[0]-p1[0])/6,p2[1]-(p3[1]-p1[1])/6];d+='C'+c1.map(v=>v.toFixed(1))+' '+c2.map(v=>v.toFixed(1))+' '+p2}return d}
/* linha: series=[{label, values:[...], color}], labels=[...] */
function line(el,o){
 const W=el.clientWidth||900,H=o.h||300,dark=!!o.dark,m={l:58,r:18,t:16,b:30};const g=dark?C.gridDark:C.grid,tx=dark?C.ink:C.petrol;
 const all=o.series.flatMap(s=>s.values);let lo=Math.min(...all),hi=Math.max(...all);if(o.zero)lo=0;const pad=(hi-lo)*.12||1;const t=nice(o.zero?0:lo-pad,hi+pad);lo=t[0];hi=t[t.length-1];
 const n=o.labels.length,x=i=>m.l+(W-m.l-m.r)*(n<2?.5:i/(n-1)),y=v=>m.t+(H-m.t-m.b)*(1-(v-lo)/(hi-lo));
 let s='<svg viewBox="0 0 '+W+' '+H+'" width="100%" height="'+H+'" role="img" aria-label="'+esc(o.aria||'')+'">';
 t.forEach(v=>{s+='<line x1="'+m.l+'" x2="'+(W-m.r)+'" y1="'+y(v)+'" y2="'+y(v)+'" stroke="'+g+'" stroke-width="1"/><text x="'+(m.l-8)+'" y="'+(y(v)+4)+'" text-anchor="end" font-family="DM, monospace" font-size="11" fill="'+tx+'">'+esc(o.fmt?o.fmt(v):nf(v))+'</text>'});
 const step=Math.max(1,Math.ceil(n/7));o.labels.forEach((l,i)=>{if(i%step===0||i===n-1)s+='<text x="'+x(i)+'" y="'+(H-8)+'" text-anchor="middle" font-family="DM, monospace" font-size="11" fill="'+tx+'">'+esc(l)+'</text>'});
 o.series.forEach(se=>{const pts=se.values.map((v,i)=>[+x(i).toFixed(1),+y(v).toFixed(1)]);s+='<path d="'+smooth(pts)+'" fill="none" stroke="'+se.color+'" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"'+(se.dash?' stroke-dasharray="7 6"':'')+'/>'});
 s+='<g class="cursor" style="display:none"><line y1="'+m.t+'" y2="'+(H-m.b)+'" stroke="'+(dark?C.yellow:C.navy)+'" stroke-width="1.5"/>'+o.series.map((se,k)=>'<circle r="5" fill="'+se.color+'" stroke="'+(dark?C.navy:'#fff')+'" stroke-width="2" data-k="'+k+'"/>').join('')+'</g></svg>';
 el.innerHTML=s;const cur=el.querySelector('.cursor');
 el.pulsoCursor=i=>{if(i==null){cur.style.display='none';return}cur.style.display='';cur.querySelector('line').setAttribute('x1',x(i));cur.querySelector('line').setAttribute('x2',x(i));cur.querySelectorAll('circle').forEach(c=>{const se=o.series[+c.dataset.k];c.setAttribute('cx',x(i));c.setAttribute('cy',y(se.values[i]))})};
}
/* barras horizontais: rows=[{label,value,hi}] */
function hbars(el,o){
 const W=el.clientWidth||900,rh=o.rh||34,m={l:o.lw||150,r:90,t:6,b:6},H=m.t+m.b+rh*o.rows.length;const max=Math.max(...o.rows.map(r=>r.value))||1;
 let s='<svg viewBox="0 0 '+W+' '+H+'" width="100%" height="'+H+'" role="img" aria-label="'+esc(o.aria||'')+'">';
 o.rows.forEach((r,i)=>{const yy=m.t+i*rh,w=(W-m.l-m.r)*r.value/max;s+='<text x="'+(m.l-10)+'" y="'+(yy+rh/2+4)+'" text-anchor="end" font-family="Inter, sans-serif" font-size="13" font-weight="'+(r.hi?700:400)+'" fill="'+C.petrol+'">'+esc(r.label)+'</text><rect x="'+m.l+'" y="'+(yy+6)+'" width="'+Math.max(2,w)+'" height="'+(rh-12)+'" rx="2" fill="'+(r.hi?o.hi||C.compare:o.color||C.blue)+'"/><text x="'+(m.l+w+8)+'" y="'+(yy+rh/2+4)+'" font-family="DM, monospace" font-size="12" font-weight="700" fill="'+C.navy+'">'+esc(o.fmt?o.fmt(r.value):nf(r.value))+'</text>'});
 el.innerHTML=s+'</svg>';
}
/* colunas: rows=[{label,value}] */
function cols(el,o){
 const W=el.clientWidth||600,H=o.h||250,m={l:12,r:12,t:26,b:44};const max=Math.max(...o.rows.map(r=>r.value))||1,n=o.rows.length,bw=(W-m.l-m.r)/n;
 let s='<svg viewBox="0 0 '+W+' '+H+'" width="100%" height="'+H+'" role="img" aria-label="'+esc(o.aria||'')+'"><line x1="'+m.l+'" x2="'+(W-m.r)+'" y1="'+(H-m.b)+'" y2="'+(H-m.b)+'" stroke="'+C.petrol+'"/>';
 o.rows.forEach((r,i)=>{const h=(H-m.t-m.b)*r.value/max,xx=m.l+i*bw+bw*.18;s+='<rect x="'+xx+'" y="'+(H-m.b-h)+'" width="'+(bw*.64)+'" height="'+h+'" rx="2" fill="'+(r.color||o.color||C.rooms)+'"/><text x="'+(xx+bw*.32)+'" y="'+(H-m.b-h-7)+'" text-anchor="middle" font-family="DM, monospace" font-size="12" font-weight="700" fill="'+C.navy+'">'+esc(o.fmt?o.fmt(r.value):nf(r.value))+'</text><text x="'+(xx+bw*.32)+'" y="'+(H-m.b+18)+'" text-anchor="middle" font-family="Inter, sans-serif" font-size="12" fill="'+C.petrol+'">'+esc(r.label)+'</text>'});
 el.innerHTML=s+'</svg>';
}
window.PulsoCharts={C,nf,line,hbars,cols};
})();
