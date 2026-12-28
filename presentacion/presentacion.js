(async function(){
'use strict';
const ROOT='https://raw.githubusercontent.com/JEEM244/Guias/main/';
const modules=[
['00_PREPARACION','00','Preparación','Antes de escribir código',['00_que_es_programar.md','01_que_es_python.md','02_como_funciona_python.md','03_instalacion_y_entorno.md','04_primer_programa.py']],
['01_FUNDAMENTOS','01','Fundamentos','Los bloques básicos de Python',['01_sintaxis.md','02_variables.md','03_tipos_de_datos.md','04_operadores.md','05_entrada_y_salida.md','ejercicios.py']],
['02_LOGICA','02','Lógica','Decidir y repetir',['README.md','01_condiciones.md','02_ciclos.md','03_control_de_ciclos.md','ejercicios.py']],
['03_ESTRUCTURAS_DE_DATOS','03','Estructuras de datos','Organizar información',['README.md','01_cadenas.md','02_listas.md','03_tuplas.md','04_diccionarios.md','05_conjuntos.md','06_recorridos.md','ejercicios.py']],
['04_FUNCIONES','04','Funciones','Reutilizar código',['README.md','01_funciones.md','02_parametros.md','03_retorno_y_alcance.md','04_funciones_avanzadas.md','05_modulos.md','ejercicios.py']],
['05_PYTHON_INTERMEDIO','05','Python intermedio','Programas más resistentes',['README.md','01_excepciones.md','02_archivos.md','03_json_csv.md','04_iteradores.md','05_poo.md','06_clases.md','07_entornos.md']],
['06_APLICACIONES','06','Aplicaciones','Python en el mundo real',['README.md','01_automatizacion.md','02_herramientas.md','03_sqlite.md','04_apis.md','05_pruebas.md']],
['07_PROYECTOS','07','Proyectos','Construye cosas reales',['README.md','01_calculadora.md','02_tareas.md','03_inventario.md','04_analizador_csv.md','05_proyecto_final.md']]
];
const nav=document.getElementById('moduleNav'),container=document.getElementById('slides');
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const label=f=>f.replace(/\.md$|\.py$/,'').replace(/^\d+_/,'').replace(/_/g,' ').replace(/\b\w/g,c=>c.toUpperCase());
const cards=t=>{let low=t.toLowerCase();let data=low.includes('variable')?['NOMBRE','VALOR','ASIGNACIÓN']:low.includes('lista')||low.includes('tupla')?['ÍNDICE 0','ÍNDICE 1','ÍNDICE 2']:low.includes('condic')?['CONDICIÓN','VERDADERO','FALSO']:low.includes('ciclo')?['INICIO','REPETIR','SALIDA']:low.includes('func')?['ENTRADA','PROCESO','RETORNO']:low.includes('diccion')?['CLAVE','VALOR','BÚSQUEDA']:low.includes('tipo')?['INT','STR','BOOL']:low.includes('poo')||low.includes('clase')?['CLASE','OBJETO','MÉTODO']:low.includes('sqlite')||low.includes('base de datos')?['TABLA','FILA','CONSULTA']:low.includes('api')?['SOLICITUD','SERVIDOR','RESPUESTA']:['IDEA','CÓDIGO','RESULTADO'];let flow=low.includes('condic')?['¿Se cumple?','SÍ → ejecutar if','NO → usar else']:low.includes('ciclo')?['Comprobar condición','Ejecutar bloque','Volver a comprobar']:low.includes('variable')?['nombre =','valor','memoria']:low.includes('lista')?['lista','[ dato, dato, dato ]','índice → posición']:low.includes('func')?['argumentos','función()','return resultado']:low.includes('diccion')?['clave','→','valor']:low.includes('api')?['cliente','→ petición →','API']:['CONCEPTO','→','APLICACIÓN'];return '<div class="visuals">'+data.map((w,i)=>'<div class="visual"><b>0'+(i+1)+' / '+w+'</b><span>'+['Primera pieza del concepto.','Cómo se conecta con la siguiente.','Qué resultado produce.'][i]+'</span></div>').join('')+'</div><div class="diagram">'+flow.map((w,i)=>'<div class="node">'+w+'</div>'+(i<flow.length-1?'<div class="arrow">→</div>':'')).join('')+'</div>'};
const slide=(html,cls)=>'<section class="'+(cls||'')+'">'+html+'</section>';
const fence=String.fromCharCode(96).repeat(3);
let output='',moduleStarts=[];
for(const m of modules){
moduleStarts.push((output.match(/<section/g)||[]).length);
output+=slide('<div class="kicker">PYTHON DESDE CERO · MÓDULO '+m[1]+'</div><h1>'+m[2]+'<br><span style="color:var(--aqua)">'+m[3]+'</span></h1><p>Una presentación visual para entender, practicar y conectar ideas.</p><div class="diagram"><div class="node">IDEA</div><div class="arrow">→</div><div class="node">CÓDIGO</div><div class="arrow">→</div><div class="node">RESULTADO</div></div>','cover');
for(const file of m[4]){
const name=label(file),path=m[0]+'/'+file;let raw='';
try{const response=await fetch(ROOT+path);if(!response.ok)throw Error(response.status);raw=await response.text()}catch(error){output+=slide('<h2>'+esc(name)+'</h2><p>No se pudo cargar este archivo: '+esc(path)+'</p>');continue}
const content=file.endsWith('.py')?'## Código para practicar\n\n'+fence+'python\n'+raw+'\n'+fence:raw;
output+=slide('<div class="kicker">LECCIÓN · MÓDULO '+m[1]+'</div><h2>'+esc(name)+'</h2><p>Primero observa el mapa; después avanza por las explicaciones.</p>'+cards(name));
const parts=content.split(/(?=^#{1,2} )/m).map(x=>x.trim()).filter(Boolean);
for(const part of parts){
const heading=(part.match(/^#{1,2}\s+(.+)$/m)||[])[1]||name;
const body=DOMPurify.sanitize(marked.parse(part,{gfm:true}));
output+=slide('<div class="kicker">EXPLICACIÓN · '+esc(name)+'</div><h2>'+esc(heading.replace(/[*_]/g,''))+'</h2>'+body+'<div class="diagram"><div class="node">ENTENDER</div><div class="arrow">→</div><div class="node">PROBAR</div><div class="arrow">→</div><div class="node">APLICAR</div></div>');
}
}
}
container.innerHTML=output;
modules.forEach((m,i)=>{const button=document.createElement('button');button.innerHTML='<b>'+m[1]+'</b>'+esc(m[2]);button.addEventListener('click',()=>deck.slide(moduleStarts[i]));nav.appendChild(button)});
const deck=new Reveal({hash:true,controls:true,progress:true,center:false,transition:'slide',transitionSpeed:'fast',backgroundTransition:'fade',keyboard:true,overview:true,slideNumber:'c/t'});
await deck.initialize();
const update=()=>{const indices=deck.getIndices();let selected=0;for(let i=0;i<moduleStarts.length;i++){if(indices.h>=moduleStarts[i])selected=i}nav.querySelectorAll('button').forEach((b,i)=>b.classList.toggle('active',i===selected));document.getElementById('moduleName').textContent=modules[selected][1]+' / '+modules[selected][2].toUpperCase();document.getElementById('lessonName').textContent=modules[selected][3].toUpperCase();document.getElementById('counter').textContent=String(indices.h+1).padStart(2,'0')+' / '+String(deck.getTotalSlides()).padStart(2,'0')};
deck.on('slidechanged',update);update();
if(window.hljs)document.querySelectorAll('pre code').forEach(code=>hljs.highlightElement(code));
})().catch(error=>{document.getElementById('slides').innerHTML='<section><h2>Error al cargar la presentación</h2><p>'+String(error)+'</p></section>'});
