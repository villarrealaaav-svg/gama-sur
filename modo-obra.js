/* Modo obra: letra y botones mas grandes + mas contraste para leer bajo el sol.
   La preferencia se guarda en este aparato y se respeta en todas las paginas. */
(function(){
'use strict';
var KEY='fc_modo_obra';
var on=false;
try{on=localStorage.getItem(KEY)==='1'}catch(e){}
var esCal=/calendario/.test(location.pathname);
function aplicar(){
 document.documentElement.classList.toggle('obra',on);
 if(esCal)document.documentElement.classList.add('obra-cal');
 else document.documentElement.classList.remove('obra-cal');
}
aplicar();
var css=''
/* Paginas con medidas en rem (portada, negocios, personal, lienzo, calculadoras, pagos, directorio) */
+'html.obra{font-size:20.5px}'
+'html.obra body{--ink-soft:#3d3933;--ink-muted:#514d45;--line:#b3a98f}'
+'html.obra button,html.obra a.btn,html.obra nav a,html.obra input,html.obra select,html.obra textarea{min-height:54px}'
+'html.obra .card,html.obra section.mod{border-width:2px}'
+'html.obra .dot{width:38px;height:38px;min-height:38px}'
/* Calendario (medidas en px): zoom general + contraste */
+'html.obra-cal body{zoom:1.22}'
+'html.obra{--gris:#433d34;--borde:#ab9c7d;--gris-claro:#ddd1ba}'
/* Boton interruptor */
+'.btn-obra{font:inherit;cursor:pointer;border:1.5px solid #1e3a5f;background:#fff;color:#1e3a5f;border-radius:999px;padding:.6rem 1.1rem;font-weight:800;font-size:.95rem;min-height:52px;width:100%;margin-top:10px}'
+'.btn-obra.on{background:#b45309;border-color:#b45309;color:#fff}'
+'nav .btn-obra{width:auto;margin-top:0;padding:.5rem .95rem;min-height:44px;font-size:.85rem}'
+'html.obra nav .btn-obra{min-height:54px}'
+'.row1 .btn-obra{width:auto;margin-top:0;padding:.45rem .9rem;min-height:44px;font-size:.85rem}';
var st=document.createElement('style');
st.id='modo-obra-css';
st.textContent=css;
(document.head||document.documentElement).appendChild(st);
function pintarBtn(b){b.classList.toggle('on',on);b.setAttribute('aria-pressed',on?'true':'false');b.textContent=on?'🔆 Modo obra: SÍ':'🔆 Modo obra';}
document.addEventListener('DOMContentLoaded',function(){
 var b=document.createElement('button');
 b.type='button';b.className='btn-obra';pintarBtn(b);
 b.addEventListener('click',function(){
  on=!on;
  try{localStorage.setItem(KEY,on?'1':'0')}catch(e){}
  aplicar();pintarBtn(b);
 });
 var panel=document.querySelector('.panel-menu');
 var nav=document.querySelector('nav');
 var row1=document.querySelector('.row1');
 if(panel){panel.appendChild(b)}
 else if(row1){var saved=row1.querySelector('.saved');row1.insertBefore(b,saved||null)}
 else if(nav){nav.appendChild(b)}
 else{b.style.position='fixed';b.style.left='12px';b.style.bottom='12px';b.style.zIndex='300';b.style.width='auto';document.body.appendChild(b)}
});
})();
