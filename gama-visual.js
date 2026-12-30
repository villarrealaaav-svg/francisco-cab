/* GAMA SUR · Capa visual House v2: reloj con segundero + tema día/noche.
   Solo presentación; no toca datos ni funciones. Casa no carga este archivo. */
(function(){'use strict';
var p=location.pathname.split('/').pop()||'index.html';
var cat='herramientas';
if(/cuantificador|formatos|benchmark|dashboard|logistica|lienzo|directorio/.test(p))cat='obra';
else if(/precios|pagos|cotiz|clientes|control|negocios/.test(p))cat='dinero';
else if(/calendario/.test(p))cat='calendario';
else if(/personal/.test(p))cat='personal';
else if(/medicamentos/.test(p))cat='salud';
document.documentElement.setAttribute('data-gs-cat',cat);
var KEY='gs_tema',tema=null;
try{tema=localStorage.getItem(KEY)}catch(e){}
if(!tema)tema=(window.matchMedia&&matchMedia('(prefers-color-scheme: dark)').matches)?'noche':'dia';
function aplicar(){document.documentElement.classList.toggle('gs-noche',tema==='noche');
 var b=document.getElementById('gs-tema');
 if(b){b.textContent=tema==='noche'?'☀️ Día':'🌙 Noche';
  b.setAttribute('aria-label',tema==='noche'?'Cambiar a tema día':'Cambiar a tema noche');}}
aplicar();
document.addEventListener('DOMContentLoaded',function(){
 var hud=document.createElement('div');hud.id='gs-hud';
 hud.innerHTML='<span id="gs-reloj" aria-label="Hora actual"></span>'+
  '<button type="button" id="gs-tema"></button>';
 document.body.appendChild(hud);
 document.getElementById('gs-tema').addEventListener('click',function(){
  tema=tema==='noche'?'dia':'noche';
  try{localStorage.setItem(KEY,tema)}catch(e){}
  aplicar();});
 aplicar();
 var rel=document.getElementById('gs-reloj');
 function tick(){var d=new Date(),z=function(n){return(n<10?'0':'')+n};
  rel.innerHTML=z(d.getHours())+':'+z(d.getMinutes())+
   '<span class="gs-seg">:'+z(d.getSeconds())+'</span>';}
 tick();setInterval(tick,1000);
});
})();
