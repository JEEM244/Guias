/* Python Lab: aula visual conectada a los Markdown del repositorio. */
(function () {
  'use strict';
  const REPO = 'JEEM244/Guias';
  const RAW = 'https://raw.githubusercontent.com/' + REPO + '/main/';
  const PROGRESS_KEY = 'pythonlab-progress-v1';
  const THEME_KEY = 'pythonlab-theme-v1';
  const cache = {};
  let active = null;
  let done = new Set();
  try { done = new Set(JSON.parse(localStorage.getItem(PROGRESS_KEY) || '[]')); } catch (e) {}

  const rawModules = [
    ['00_PREPARACION','00','Preparación','Punto de partida','Entiende qué es programar, qué hace Python y prepara tu espacio de trabajo.','⌁',[
      ['00_PREPARACION/00_que_es_programar.md','Qué es programar','Algoritmos, instrucciones y cómo una idea se convierte en un programa.','flow',['Problema → pasos → resultado','Las instrucciones necesitan un orden','Probar permite encontrar errores']],
      ['00_PREPARACION/01_que_es_python.md','Qué es Python','Conoce el lenguaje, para qué se utiliza y sus características.','python',['Es un lenguaje de programación de alto nivel','Se usa en automatización, datos, web y más','CPython es su implementación más conocida']],
      ['00_PREPARACION/02_como_funciona_python.md','Cómo funciona Python','Del archivo .py al intérprete y la ejecución del programa.','flow',['Escribes código fuente','Python lo procesa para ejecutarlo','La terminal muestra el resultado']],
      ['00_PREPARACION/03_instalacion_y_entorno.md','Instalación y entorno','VS Code, intérprete, terminal, extensiones y depuración.','tools',['VS Code es el editor','Python es el intérprete','La terminal ejecuta tus programas']],
      ['00_PREPARACION/04_primer_programa.py','Tu primer programa','Archivo de práctica para ejecutar y modificar desde VS Code.','code',['Guarda el archivo con extensión .py','Ejecuta python nombre.py','Cambia el texto y vuelve a probar'],'code']
    ]],
    ['01_FUNDAMENTOS','01','Fundamentos','Los bloques básicos','Aprende a escribir instrucciones, guardar datos, operar y comunicarte con el usuario.','▤',[
      ['01_FUNDAMENTOS/01_sintaxis.md','Sintaxis','Las reglas para escribir código que Python pueda interpretar.','code',['La indentación define bloques','Los dos puntos abren bloques','Python distingue mayúsculas y minúsculas']],
      ['01_FUNDAMENTOS/02_variables.md','Variables','Guarda información y vuelve a utilizarla cuando el programa la necesite.','variable',['Una variable es un nombre asociado a un valor','Puedes actualizar su valor','El nombre debe ser claro'],{q:'¿Qué hace edad = 16?',a:['Compara edad con 16','Asigna el valor 16 a edad','Imprime 16'],c:1,why:'Un solo signo igual realiza una asignación.'}],
      ['01_FUNDAMENTOS/03_tipos_de_datos.md','Tipos de datos','Números, texto, booleanos, None y conversiones.','types',['int: enteros','float: decimales','str: texto · bool: verdadero/falso'],{q:'¿Qué tipo devuelve input()?',a:['int','str','bool'],c:1,why:'input() entrega texto. Para obtener números debes convertirlo.'}],
      ['01_FUNDAMENTOS/04_operadores.md','Operadores','Cálculos, comparaciones, lógica y precedencia.','types',['Aritméticos: calculan','Comparación: producen True o False','and / or / not: combinan lógica'],{q:'¿Qué operador compara igualdad?',a:['=','==','!='],c:1,why:'== compara; = asigna.'}],
      ['01_FUNDAMENTOS/05_entrada_y_salida.md','Entrada y salida','Recibe información con input() y muestra resultados con print().','input',['input() recibe texto','print() muestra información','Las f-strings insertan valores en textos']],
      ['01_FUNDAMENTOS/ejercicios.py','Ejercicios de fundamentos','Ejemplos integradores para practicar variables, tipos y operadores.','code',['Abre el archivo desde VS Code','Ejecuta y prueba distintos valores','Resuelve los retos sin mirar una solución'],'code']
    ]],
    ['02_LOGICA','02','Lógica','Decidir y repetir','Haz que tus programas tomen decisiones, repitan tareas y controlen su recorrido.','⑂',[
      ['02_LOGICA/README.md','Introducción a la lógica','El mapa de condiciones, ciclos y control del flujo.','branch'],
      ['02_LOGICA/01_condiciones.md','Condiciones','if, elif, else, comparaciones y operadores booleanos.','branch',['if evalúa una condición','elif prueba otra alternativa','else cubre el resto de los casos'],{q:'¿Qué bloque se ejecuta si ninguna condición anterior se cumple?',a:['if','else','and'],c:1,why:'else contiene el caso alternativo.'}],
      ['02_LOGICA/02_ciclos.md','Ciclos','while, for, range, contadores y bucles anidados.','loop',['for recorre elementos','while repite mientras la condición sea verdadera','range marca inicio, límite y paso'],{q:'¿Qué valores genera range(1, 4)?',a:['1, 2, 3, 4','0, 1, 2, 3','1, 2, 3'],c:2,why:'El valor final de range no se incluye.'}],
      ['02_LOGICA/03_control_de_ciclos.md','Control de ciclos','Aprende cuándo usar break, continue y pass.','loop',['break termina el ciclo','continue salta a la siguiente vuelta','pass funciona como marcador vacío']],
      ['02_LOGICA/ejercicios.py','Práctica de lógica','Menú interactivo con ejercicios de condiciones y ciclos.','code',['Prueba cada opción del menú','Introduce datos no válidos','Observa cuándo termina cada ciclo'],'code']
    ]],
    ['03_ESTRUCTURAS_DE_DATOS','03','Estructuras de datos','Organizar información','Guarda conjuntos de valores y elige la estructura correcta para cada problema.','▦',[
      ['03_ESTRUCTURAS_DE_DATOS/README.md','Introducción a estructuras','Una vista general de las estructuras que ofrece Python.','data'],
      ['03_ESTRUCTURAS_DE_DATOS/01_cadenas.md','Cadenas de texto','Índices, slicing, métodos, búsqueda y formato de texto.','string',['Una cadena es texto','Los índices comienzan en 0','Las cadenas son inmutables']],
      ['03_ESTRUCTURAS_DE_DATOS/02_listas.md','Listas','Colecciones ordenadas y modificables, métodos y comprensiones.','list',['Las listas conservan el orden','Puedes modificarlas','Los índices empiezan en 0'],{q:'¿Qué método agrega al final de una lista?',a:['append()','remove()','sort()'],c:0,why:'append(elemento) agrega al final.'}],
      ['03_ESTRUCTURAS_DE_DATOS/03_tuplas.md','Tuplas','Colecciones ordenadas que no se pueden modificar directamente.','list',['Las tuplas son inmutables','Permiten índices y recorridos','Una tupla de un elemento requiere coma']],
      ['03_ESTRUCTURAS_DE_DATOS/04_diccionarios.md','Diccionarios','Organiza datos mediante pares de clave y valor.','dict',['Cada clave identifica un valor','Las claves son únicas','get() permite un valor alternativo'],{q:'¿Cómo consultas la clave nombre?',a:['datos[0]','datos.nombre','datos["nombre"]'],c:2,why:'Los diccionarios se consultan mediante sus claves.'}],
      ['03_ESTRUCTURAS_DE_DATOS/05_conjuntos.md','Conjuntos','Valores únicos y operaciones de unión, intersección y diferencia.','set',['Los conjuntos no conservan duplicados','Son útiles para comparar grupos','set() crea un conjunto vacío']],
      ['03_ESTRUCTURAS_DE_DATOS/06_recorridos.md','Recorridos y elección','Compara estructuras y aprende a recorrerlas correctamente.','data',['list: colecciones modificables','dict: pares clave/valor','set: valores únicos']],
      ['03_ESTRUCTURAS_DE_DATOS/ejercicios.py','Práctica de estructuras','Inventario en memoria y contador de palabras.','code',['Prueba altas y búsquedas','Observa cómo se usa una lista','El diccionario cuenta apariciones'],'code']
    ]],
    ['04_FUNCIONES','04','Funciones','Reutilizar código','Divide tus programas en partes pequeñas, reutilizables y fáciles de comprobar.','ƒ',[
      ['04_FUNCIONES/README.md','Introducción a funciones','El mapa de funciones, parámetros, retornos y módulos.','function'],
      ['04_FUNCIONES/01_funciones.md','Crear funciones','Define bloques reutilizables con def y documenta su propósito.','function',['def define una función','Los parámetros reciben datos','La llamada ejecuta el cuerpo'],{q:'¿Qué ocurre al definir una función?',a:['Se ejecuta inmediatamente','Se crea y corre al llamarla','Se elimina'],c:1,why:'def crea la función, pero su cuerpo corre al invocarla.'}],
      ['04_FUNCIONES/02_parametros.md','Parámetros y argumentos','Valores posicionales, por nombre, predeterminados, *args y **kwargs.','function',['Parámetro: nombre en la definición','Argumento: valor enviado al llamar','*args reúne argumentos posicionales']],
      ['04_FUNCIONES/03_retorno_y_alcance.md','Retorno y alcance','return, variables locales, globales y búsqueda LEGB.','return',['return entrega un resultado','print() solo muestra información','El alcance define dónde existe un nombre']],
      ['04_FUNCIONES/04_funciones_avanzadas.md','Funciones avanzadas','Funciones como valores, lambda, closures, recursividad y anotaciones.','function',['Una función puede guardarse en una variable','lambda crea funciones pequeñas','La recursividad requiere un caso base']],
      ['04_FUNCIONES/05_modulos.md','Módulos y paquetes','Separa el código en archivos y reutiliza bibliotecas.','modules',['Un módulo es un archivo .py','import permite reutilizar código','main protege el punto de entrada']],
      ['04_FUNCIONES/ejercicios.py','Práctica de funciones','Funciones de conversión, estadísticas y fichas de producto.','code',['Ejecuta main()','Prueba valores distintos','Observa cómo se reutilizan las funciones'],'code']
    ]],
    ['05_PYTHON_INTERMEDIO','05','Python intermedio','Programas resistentes','Trabaja con errores, archivos, datos persistentes, objetos y entornos de proyecto.','◈',[
      ['05_PYTHON_INTERMEDIO/README.md','Introducción a intermedio','Temas para pasar de ejemplos pequeños a aplicaciones organizadas.','project'],
      ['05_PYTHON_INTERMEDIO/01_excepciones.md','Errores y excepciones','try, except, else, finally, raise y depuración.','branch',['ValueError: valor incorrecto','except captura errores esperados','raise genera una excepción']],
      ['05_PYTHON_INTERMEDIO/02_archivos.md','Archivos y rutas','Lee y escribe archivos de texto usando with y pathlib.','file',['with cierra el archivo automáticamente','r lee; w reemplaza; a agrega','Path ayuda a manejar rutas']],
      ['05_PYTHON_INTERMEDIO/03_json_csv.md','JSON y CSV','Guarda datos estructurados o tabulares en formatos comunes.','datafile',['JSON representa datos estructurados','CSV organiza filas y columnas','json y csv vienen con Python']],
      ['05_PYTHON_INTERMEDIO/04_iteradores.md','Iteradores y generadores','Recorre datos elemento a elemento y produce valores con yield.','loop',['iter() crea un iterador','next() obtiene el siguiente elemento','yield produce valores bajo demanda']],
      ['05_PYTHON_INTERMEDIO/05_poo.md','Programación orientada a objetos','Clases, objetos, atributos, métodos, propiedades y encapsulación.','object',['Una clase define una estructura','Un objeto es una instancia','Los métodos representan comportamientos']],
      ['05_PYTHON_INTERMEDIO/06_clases.md','Relaciones entre clases','Herencia, super(), polimorfismo y composición.','object',['Herencia especializa una clase','Polimorfismo comparte una interfaz','Composición conecta objetos']],
      ['05_PYTHON_INTERMEDIO/07_entornos.md','Entornos y dependencias','Crea entornos virtuales e instala bibliotecas con pip.','tools',['venv separa dependencias','pip instala paquetes','No subas .venv al repositorio']]
    ]],
    ['06_APLICACIONES','06','Aplicaciones','Python en la práctica','Automatiza tareas, conecta servicios, consulta bases de datos y prueba tu código.','↗',[
      ['06_APLICACIONES/README.md','Introducción a aplicaciones','Cómo se conectan los fundamentos con casos reales.','project'],
      ['06_APLICACIONES/01_automatizacion.md','Automatización','Rutas, carpetas, fechas, expresiones regulares y terminal.','file',['pathlib gestiona rutas','shutil mueve y copia archivos','Prueba automatizaciones en copias']],
      ['06_APLICACIONES/02_herramientas.md','Biblioteca estándar','Herramientas incluidas: math, random, statistics y logging.','tools',['La biblioteca estándar viene con Python','Cada módulo resuelve tareas concretas','No uses random para seguridad']],
      ['06_APLICACIONES/03_sqlite.md','Bases de datos SQLite','Crea tablas, inserta datos y consulta registros desde Python.','database',['SQLite guarda datos en un archivo','SQL organiza y consulta tablas','Usa parámetros en consultas']],
      ['06_APLICACIONES/04_apis.md','HTTP y APIs','Envía solicitudes, recibe JSON y maneja respuestas.','api',['GET suele consultar recursos','Las respuestas tienen códigos HTTP','No publiques tokens ni claves']],
      ['06_APLICACIONES/05_pruebas.md','Pruebas y calidad','Comprueba el comportamiento con assert y unittest.','test',['Una prueba verifica un comportamiento','Prueba casos normales y límites','Las pruebas ayudan a evitar regresiones']]
    ]],
    ['07_PROYECTOS','07','Proyectos','Construir algo propio','Une los conceptos en programas reales y desarrolla un proyecto que puedas enseñar.','✳',[
      ['07_PROYECTOS/README.md','Introducción a proyectos','Cinco proyectos para integrar lo que aprendiste.','project'],
      ['07_PROYECTOS/01_calculadora.md','Calculadora de consola','Menú, operaciones, validación y manejo de división entre cero.','project',['Divide la lógica en funciones','Valida datos antes de operar','Controla el ciclo del menú']],
      ['07_PROYECTOS/02_tareas.md','Gestor de tareas','Administra tareas con IDs, estados y persistencia JSON.','project',['Cada tarea necesita un ID','Separa datos de operaciones','Guarda los cambios']],
      ['07_PROYECTOS/03_inventario.md','Inventario con JSON','Registra productos, cantidades, precios y movimientos.','database',['Valida precio y cantidad','Evita IDs repetidos','No sobrescribas datos dañados']],
      ['07_PROYECTOS/04_analizador_csv.md','Analizador de CSV','Lee estadísticas de videojuegos desde una tabla CSV.','datafile',['DictReader trabaja con encabezados','Convierte valores numéricos','Resume y exporta resultados']],
      ['07_PROYECTOS/05_proyecto_final.md','Biblioteca personal','Proyecto integrador para registrar y organizar lecturas.','project',['Organiza el proyecto en módulos','Usa JSON o SQLite para guardar','Incluye pruebas y README']]
    ]]
  ];

  const modules = rawModules.map(function (m) {
    return { id:m[0], number:m[1], title:m[2], short:m[3], desc:m[4], symbol:m[5],
      lessons:m[6].map(function (x) { return { path:x[0], title:x[1], desc:x[2], visual:x[3], keys:x[4]||[], quiz:x[5]&&x[5].q?x[5]:null, kind:x[6]||'md', moduleId:m[0], moduleTitle:m[2], moduleNumber:m[1] }; }) };
  });
  const lessons = modules.flatMap(function(m){return m.lessons;});
  const byPath = new Map(lessons.map(function(l){return [l.path,l];}));

  function esc(s){return String(s||'').replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c];});}
  function modOf(id){return modules.find(function(m){return m.id===id;});}
  function idx(path){return lessons.findIndex(function(l){return l.path===path;});}
  function pct(m){const n=m.lessons.filter(function(l){return done.has(l.path);}).length;return {n:n,t:m.lessons.length,p:Math.round(n/m.lessons.length*100)};}
  function save(){try{localStorage.setItem(PROGRESS_KEY,JSON.stringify(Array.from(done)));}catch(e){} updateProgress();renderNav();}
  function updateProgress(){const n=done.size,p=Math.round(n/lessons.length*100);const a=document.getElementById('progressPercent'),b=document.getElementById('progressBar'),c=document.getElementById('progressCount');if(a)a.textContent=p+'%';if(b)b.style.width=p+'%';if(c)c.textContent=n+' de '+lessons.length+' lecciones';}
  function notify(s){const t=document.getElementById('toast');t.textContent=s;t.classList.add('show');clearTimeout(notify.timer);notify.timer=setTimeout(function(){t.classList.remove('show');},1900);}

  function renderNav(){
    const nav=document.getElementById('moduleNav');
    nav.innerHTML='<div class="nav-section-label">RUTA DEL CURSO</div>'+modules.map(function(m){
      const p=pct(m),open=active?m.lessons.some(function(l){return l.path===active;}):m.id==='00_PREPARACION';
      return '<section class="module-group '+(open?'open':'')+'" data-module="'+m.id+'"><button class="module-heading '+(open?'active':'')+'" data-module-toggle="'+m.id+'"><span class="module-symbol">'+m.symbol+'</span><span class="module-name">'+esc(m.title)+'</span><span class="module-count">'+p.n+'/'+p.t+'</span><span class="chevron">›</span></button><div class="lesson-list">'+m.lessons.map(function(l){return '<button class="lesson-nav '+(active===l.path?'current':'')+'" data-lesson="'+esc(l.path)+'">'+(done.has(l.path)?'<span class="done-dot"></span>':'')+esc(l.title)+'</button>';}).join('')+'</div></section>';
    }).join('');
    updateProgress();
  }
  function doodle(){
    return '<svg class="hero-doodle" viewBox="0 0 360 270" aria-hidden="true"><defs><pattern id="dots" width="18" height="18" patternUnits="userSpaceOnUse"><circle cx="1" cy="1" r="1" fill="currentColor" opacity=".3"/></pattern></defs><rect x="28" y="20" width="300" height="220" fill="url(#dots)"/><path class="doodle-line" d="M45 65 C75 25 130 28 157 62 S220 100 258 63" stroke-dasharray="4 7"/><rect class="doodle-box" x="33" y="90" width="95" height="55" rx="9" transform="rotate(-7 80 118)"/><text class="doodle-text" x="53" y="121" transform="rotate(-7 80 118)">print()</text><path class="doodle-line" d="M130 116 H177 M169 108 L177 116 L169 124"/><path class="doodle-line" d="M180 115 C180 78 207 70 232 70"/><rect class="doodle-box" x="219" y="44" width="92" height="51" rx="8" transform="rotate(6 265 70)"/><text class="doodle-text" x="240" y="74" transform="rotate(6 265 70)">if / else</text><path class="doodle-line" d="M220 143 H272 V179 H220 Z" stroke-dasharray="3 4"/><circle cx="221" cy="143" r="4" class="doodle-orange"/><circle cx="272" cy="179" r="4" class="doodle-orange"/><text class="doodle-text" x="229" y="164">for x</text><path class="doodle-line" d="M218 180 C183 220 143 207 116 174 M124 174 L116 174 L119 183"/><text class="doodle-text" x="39" y="210">idea → código → práctica</text><circle cx="306" cy="218" r="5" class="doodle-orange"/></svg>';
  }
  function searchBox(){return '<div class="search-wrap"><label class="search-box"><span>⌕</span><input id="courseSearch" type="search" placeholder="Busca un tema, concepto o lección…" autocomplete="off"><kbd>/</kbd></label><div class="search-results" id="searchResults"></div></div>';}
  function home(){
    active=null;renderNav();
    const next=lessons.find(function(l){return !done.has(l.path);})||lessons[0];
    document.getElementById('main').innerHTML=searchBox()+
      '<section class="hero"><div class="hero-copy"><div class="hero-kicker"><span class="live-dot"></span> APRENDE HACIENDO · PYTHON 3</div><h1>Del primer <span>print()</span><br> a crear tus propios programas.</h1><p>Una ruta paso a paso para entender Python de verdad. Lee los temas, mira cómo se conectan las ideas, prueba el código y avanza a tu ritmo.</p><div class="hero-actions"><button class="primary-btn" data-lesson="'+esc(next.path)+'">Continuar aprendiendo →</button><a class="secondary-btn" href="https://github.com/'+REPO+'" target="_blank" rel="noopener">Ver archivos fuente ↗</a></div></div>'+doodle()+'</section>'+
      '<div class="section-head"><div><h2>Retoma donde te quedaste</h2><p>Tu avance se guarda en este navegador.</p></div><span class="section-tag">'+done.size+' / '+lessons.length+' COMPLETADAS</span></div>'+
      '<button class="continue-card" data-lesson="'+esc(next.path)+'"><span><small>'+(done.size?'SIGUIENTE PASO':'EMPIEZA POR AQUÍ')+'</small><strong>'+esc(next.title)+'</strong><span class="section-tag">'+esc(next.moduleTitle)+'</span></span><span class="continue-arrow">↗</span></button>'+
      '<div class="section-head"><div><h2>La ruta completa</h2><p>Ocho módulos. De los fundamentos a proyectos propios.</p></div><span class="section-tag">01 — 08</span></div>'+
      '<div class="module-grid">'+modules.map(function(m){const p=pct(m);return '<article class="module-card" data-open-module="'+m.id+'"><div class="module-card-top"><span class="module-index">'+m.number+' / 08</span><span class="module-graphic">'+m.symbol+'</span></div><h3>'+esc(m.title)+'</h3><p>'+esc(m.desc)+'</p><div class="module-card-foot"><span>'+p.n+' de '+p.t+' lecciones</span><span class="mini-track"><span style="width:'+p.p+'%"></span></span></div></article>';}).join('')+'</div>'+
      '<section class="roadmap"><h3>Cómo recorrer esta guía</h3><div class="roadmap-list"><div class="roadmap-step"><strong>01 / ENTIENDE</strong><span>Lee la explicación y ubica la idea principal.</span></div><div class="roadmap-step"><strong>02 / OBSERVA</strong><span>Usa el dibujo para visualizar el concepto.</span></div><div class="roadmap-step"><strong>03 / PRUEBA</strong><span>Ejecuta el código y cambia los valores.</span></div><div class="roadmap-step"><strong>04 / EXPLICA</strong><span>Resuelve la práctica y dilo con tus palabras.</span></div></div></section>';
    rightHome();attachSearch();
  }
  function rightHome(){
    document.getElementById('rightPanelContent').innerHTML='<div class="eyebrow">TU MÉTODO</div><div class="right-empty-art"><div class="orbit orbit-a"></div><div class="orbit orbit-b"></div><div class="orbit-core">Py</div><span class="orbit-tag tag-a">idea</span><span class="orbit-tag tag-b">prueba</span></div><h3>No memorices todo. <em>Entiende cómo funciona.</em></h3><p>La programación se aprende probando. Si algo no sale, cambia una cosa a la vez y observa qué sucede.</p><div class="right-tip"><span>✳</span> Los ejemplos están conectados con los archivos Markdown del repositorio. Al actualizar la guía, la página puede mostrar los cambios al recargar.</div><div class="key-points"><h4>ATAJOS</h4><div class="key-point"><b>/</b><span>Enfocar el buscador.</span></div><div class="key-point"><b>ESC</b><span>Cerrar el menú móvil.</span></div></div>';
  }
  function attachSearch(){
    const input=document.getElementById('courseSearch'),results=document.getElementById('searchResults');
    if(!input||!results)return;
    input.addEventListener('input',function(){
      const q=input.value.trim().toLowerCase();if(!q){results.classList.remove('show');results.innerHTML='';return;}
      const found=lessons.filter(function(l){return (l.title+' '+l.desc+' '+l.moduleTitle+' '+l.path).toLowerCase().includes(q);}).slice(0,12);
      results.innerHTML=found.length?found.map(function(l){return '<button class="search-result" data-lesson="'+esc(l.path)+'">'+esc(l.title)+'<small>'+esc(l.moduleTitle)+' · '+esc(l.desc)+'</small></button>';}).join(''):'<div class="search-result">No encontré coincidencias.</div>';
      results.classList.add('show');
    });
    input.addEventListener('keydown',function(e){if(e.key==='Escape'){results.classList.remove('show');input.blur();}if(e.key==='Enter'){const first=results.querySelector('[data-lesson]');if(first)openLesson(first.dataset.lesson);}});
    document.addEventListener('click',function close(e){if(!e.target.closest('.search-wrap'))results.classList.remove('show');},{once:true});
  }
  async function fetchDoc(path){
    if(cache[path])return cache[path];
    const res=await fetch(RAW+path,{cache:'no-cache'});if(!res.ok)throw new Error('GitHub respondió '+res.status);
    cache[path]=await res.text();return cache[path];
  }
  function diagram(type){
    const s='<svg viewBox="0 0 620 150" role="img" aria-label="Diagrama explicativo"><defs><marker id="arr" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto"><path d="M0 0 L6 3 L0 6" fill="none" stroke="var(--aqua)" stroke-width="1.2"/></marker></defs>';
    const e='</svg>',ln=function(d){return '<path class="svg-line" marker-end="url(#arr)" d="'+d+'"/>';};
    const bx=function(x,y,w,h,t,sub){return '<rect class="svg-box" x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="9"/><text class="svg-label" x="'+(x+w/2)+'" y="'+(y+25)+'" text-anchor="middle">'+t+'</text>'+(sub?'<text class="svg-small" x="'+(x+w/2)+'" y="'+(y+41)+'" text-anchor="middle">'+sub+'</text>':'');};
    const dm=function(cx,cy,t){return '<path class="svg-diamond" d="M'+cx+' '+(cy-29)+' L'+(cx+51)+' '+cy+' L'+cx+' '+(cy+29)+' L'+(cx-51)+' '+cy+' Z"/><text class="svg-label" x="'+cx+'" y="'+(cy+4)+'" text-anchor="middle">'+t+'</text>';};
    let b='';
    if(type==='branch')b=bx(12,49,110,48,'Inicio','')+ln('M122 73 H190')+dm(245,73,'¿Se cumple?')+ln('M296 73 H365')+bx(365,17,120,42,'Verdadero','if / elif')+ln('M245 102 V126 H365')+bx(365,105,120,42,'Falso','else')+'<text class="svg-small" x="325" y="63">sí</text><text class="svg-small" x="258" y="121">no</text>';
    else if(type==='loop')b=bx(8,52,95,45,'Inicio','')+ln('M103 74 H175')+dm(231,74,'¿Seguir?')+ln('M282 74 H353')+bx(353,51,125,46,'Ejecutar','instrucciones')+'<path class="svg-line" marker-end="url(#arr)" d="M416 51 V20 H230 V44"/>'+ln('M231 103 V130 H520')+bx(520,108,88,37,'Fin','');
    else if(type==='list'||type==='string')b=[0,1,2,3,4].map(function(n){const x=36+n*112;return '<rect class="svg-box" x="'+x+'" y="55" width="82" height="53" rx="8"/><text class="svg-small" x="'+(x+41)+'" y="47" text-anchor="middle">['+n+']</text><text class="svg-label" x="'+(x+41)+'" y="86" text-anchor="middle">'+['"A"','"B"','"C"','"D"','"E"'][n]+'</text>';}).join('')+'<text class="svg-small" x="310" y="137" text-anchor="middle">índice: posición del elemento</text>';
    else if(type==='dict')b=bx(35,42,165,70,'CLAVE','nombre')+ln('M200 77 H247')+bx(247,42,165,70,'VALOR','"Alex"')+'<text class="svg-label" x="495" y="84" text-anchor="middle">buscar por clave</text>';
    else if(type==='function'||type==='return')b=bx(15,48,105,50,'Entrada','argumentos')+ln('M120 73 H190')+bx(190,31,195,84,'funcion()','procesa los datos')+ln('M385 73 H458')+bx(458,48,145,50,'return','resultado');
    else if(type==='database')b=bx(12,51,112,50,'Aplicación','Python')+ln('M124 76 H190')+'<path class="svg-box" d="M190 51 Q250 22 310 51 L310 104 Q250 132 190 104 Z"/><ellipse class="svg-box" cx="250" cy="51" rx="60" ry="15"/><text class="svg-label" x="250" y="79" text-anchor="middle">SQLite</text>'+ln('M310 76 H376')+bx(376,51,220,50,'Tabla productos','id · nombre · precio');
    else if(type==='api')b=bx(10,49,150,54,'Tu programa','cliente')+ln('M160 66 H260')+bx(260,24,112,43,'HTTP','GET / POST')+ln('M372 66 H460')+bx(460,49,145,54,'API','respuesta JSON')+'<path class="svg-line" d="M460 91 H372 V112 H160 V91" marker-end="url(#arr)" stroke-dasharray="4 4"/>';
    else if(type==='file'||type==='datafile')b=bx(10,49,132,52,'Python','programa')+ln('M142 75 H222')+bx(222,49,150,52,'open()','leer / escribir')+ln('M372 75 H448')+'<path class="svg-box" d="M448 49 H578 L600 71 V101 H448 Z"/><path class="svg-line" d="M578 49 V71 H600"/><text class="svg-label" x="517" y="85" text-anchor="middle">.txt / .json</text>';
    else if(type==='object')b=bx(220,10,180,51,'Clase base','atributos + métodos')+'<path class="svg-line" d="M310 61 V80 M145 80 H475 M145 80 V96 M475 80 V96"/>'+bx(70,96,150,43,'Objeto A','')+bx(400,96,150,43,'Objeto B','');
    else if(type==='modules'||type==='tools')b=bx(18,49,115,52,'main.py','archivo principal')+ln('M133 75 H200')+bx(200,18,120,43,'math.py','módulo')+bx(200,90,120,43,'datos.py','módulo')+ln('M320 39 H390 V75')+ln('M320 111 H390 V75')+bx(390,49,180,52,'import','reutilizar código');
    else if(type==='input')b=bx(12,49,120,52,'Usuario','escribe datos')+ln('M132 75 H210')+bx(210,49,120,52,'input()','recibe texto')+ln('M330 75 H408')+bx(408,49,190,52,'Programa','procesa y responde');
    else if(type==='types')b=['int','float','str','bool'].map(function(t,i){const x=22+i*150;return '<rect class="svg-box" x="'+x+'" y="38" width="125" height="75" rx="11"/><text class="svg-label" x="'+(x+62)+'" y="68" text-anchor="middle">'+t+'</text><text class="svg-small" x="'+(x+62)+'" y="87" text-anchor="middle">'+['42','3.14','"Hola"','True'][i]+'</text>';}).join('');
    else if(type==='variable')b=bx(35,48,160,55,'nombre','variable')+ln('M195 75 H270')+bx(270,48,150,55,'"Alex"','valor')+'<text class="svg-label" x="490" y="88" text-anchor="middle">asignación =</text>';
    else if(type==='test')b=bx(15,48,130,52,'Código','función')+ln('M145 75 H215')+bx(215,48,130,52,'Prueba','entrada esperada')+ln('M345 75 H415')+bx(415,48,190,52,'Resultado','pasa / falla');
    else if(type==='project')b=['IDEA','DISEÑO','CÓDIGO','PRUEBA'].map(function(t,i){const x=14+i*153;return '<rect class="'+(i===3?'svg-diamond':'svg-box')+'" x="'+x+'" y="48" width="120" height="50" rx="9"/><text class="svg-label" x="'+(x+60)+'" y="77" text-anchor="middle">'+t+'</text>'+(i<3?ln('M'+(x+122)+' 73 H'+(x+149)):'');}).join('');
    else b=bx(18,49,140,52,'Entrada','datos')+ln('M158 75 H238')+bx(238,49,140,52,'Proceso','instrucciones')+ln('M378 75 H458')+bx(458,49,145,52,'Salida','resultado');
    return s+b+e;
  }
  function keysHtml(l){return '<div class="key-points"><h4>IDEAS PARA RECORDAR</h4>'+l.keys.map(function(k,i){return '<div class="key-point"><b>0'+(i+1)+'</b><span>'+esc(k)+'</span></div>';}).join('')+'</div>';}
  function tocHtml(headings){return '<div class="side-toc"><h4>EN ESTA PÁGINA</h4>'+(headings.length?headings.map(function(h){return '<a class="toc-link" href="#'+h.id+'">'+esc(h.text)+'</a>';}).join(''):'<span class="section-tag">ARCHIVO DE CÓDIGO</span>')+'</div>';}
  function quizHtml(q){if(!q)return '';return '<section class="quiz-card" data-quiz><div class="eyebrow">CHECK RÁPIDO · 01 PREGUNTA</div><h4>'+esc(q.q)+'</h4><div class="quiz-options">'+q.a.map(function(a,i){return '<button class="quiz-option" data-choice="'+i+'">'+String.fromCharCode(65+i)+'. '+esc(a)+'</button>';}).join('')+'</div><div class="quiz-feedback" aria-live="polite"></div></section>';}
  function attachMarkdown(root,lesson){
    root.querySelectorAll('a[href]').forEach(function(a){
      let h=a.getAttribute('href')||'';
      if(/\.md(?:$|#)/i.test(h)){
        let p=h.split('#')[0].replace(/^\.\//,'');
        if(!p.includes('/'))p=lesson.path.split('/').slice(0,-1).join('/')+'/'+p;
        if(byPath.has(p)){a.dataset.lesson=p;a.setAttribute('href','#lesson='+encodeURIComponent(p));}
      }else if(/^https?:/i.test(h)){a.target='_blank';a.rel='noopener noreferrer';}
    });
    root.querySelectorAll('pre').forEach(function(pre){
      const code=pre.querySelector('code');if(!code)return;
      const btn=document.createElement('button');btn.className='copy-code';btn.type='button';btn.textContent='COPIAR';
      btn.addEventListener('click',async function(){try{await navigator.clipboard.writeText(code.innerText);btn.textContent='COPIADO';setTimeout(function(){btn.textContent='COPIAR';},1300);}catch(e){notify('No se pudo copiar en este navegador.');}});
      pre.appendChild(btn);
    });
  }
  function makeToc(root){const hs=[];root.querySelectorAll('h2,h3').forEach(function(h,i){const id='seccion-'+i+'-'+h.textContent.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9]+/g,'-');h.id=id;hs.push({id:id,text:h.textContent.trim()});});return hs.slice(0,16);}
  function neighbor(path,delta){const n=lessons[idx(path)+delta];return n?'<button class="small-nav-btn" data-lesson="'+esc(n.path)+'">'+(delta<0?'← Anterior':'Siguiente →')+'</button>':'';}

  let presentationDeck = null;
  let deckKeyHandler = null;

  async function openLesson(path, updateHash) {
    const lesson = byPath.get(path);
    if (!lesson) return home();
    active = path;
    renderNav();
    const main = document.getElementById('main');
    const module = modOf(lesson.moduleId);
    main.innerHTML = '<div class="loading-state"><div class="loader"></div><p>Preparando la presentación…</p></div>';
    if (updateHash !== false) history.pushState({ lesson: path }, '', '#lesson=' + encodeURIComponent(path));
    document.getElementById('sidebar').classList.remove('open');

    try {
      const source = await fetchDoc(path);
      const isPython = path.endsWith('.py');
      if (!isPython && (!window.marked || !window.DOMPurify)) throw new Error('No se pudo cargar el lector Markdown. Comprueba tu conexión y recarga.');
      lesson.displayTitle = (source.match(/^#\s+(.+)$/m) || [])[1] || lesson.title;

      function splitIntoSlides(text) {
        if (isPython) {
          const lines = text.split('\n');
          const result = [];
          for (let i = 0; i < lines.length; i += 25) result.push({ type: 'code', title: 'Código · parte ' + (result.length + 1), body: lines.slice(i, i + 25).join('\n'), lang: 'python' });
          return result;
        }
        const chunks = text.replace(/\r/g, '').split(/(?=^##\s+)/m);
        const result = [];
        chunks.forEach(function (chunk) {
          if (!chunk.trim()) return;
          const lines = chunk.split('\n');
          let heading = 'Idea principal';
          if (/^#\s+/.test(lines[0])) { heading = lines.shift().replace(/^#\s+/, '').replace(/\x60/g, ''); }
          else if (/^##\s+/.test(lines[0])) { heading = lines.shift().replace(/^##\s+/, '').replace(/\x60/g, ''); }
          let body = lines.join('\n').trim();
          if (!body) return;
          const pieces = body.split(/(\x60{3}[^\n]*\n[\s\S]*?\n\x60{3})/g);
          pieces.forEach(function (piece) {
            if (!piece.trim()) return;
            if (/^\x60{3}/.test(piece)) {
              const firstBreak = piece.indexOf('\n');
              const lang = piece.slice(3, firstBreak).trim() || 'text';
              const code = piece.slice(firstBreak + 1).replace(/\n\x60{3}\s*$/, '');
              result.push({ type: 'code', title: heading, body: code, lang: lang });
            } else {
              const paragraphs = piece.split(/\n\s*\n/);
              let group = [];
              let size = 0;
              paragraphs.forEach(function (paragraph) {
                if (size + paragraph.length > 850 && group.length) {
                  result.push({ type: 'text', title: heading, body: group.join('\n\n') });
                  group = [];
                  size = 0;
                }
                group.push(paragraph);
                size += paragraph.length;
              });
              if (group.length) result.push({ type: 'text', title: heading, body: group.join('\n\n') });
            }
          });
        });
        return result;
      }

      function topicVisual(slide) {
        const topic = ((slide && slide.title) || '') + ' ' + lesson.title;
        const t = topic.toLowerCase();
        if (/condici|comparaci|boolean|decision|excepcion|validaci|if\\b/.test(t)) return 'branch';
        if (/ciclo|bucle|while|for\\b|range|iterador|generador/.test(t)) return 'loop';
        if (/cadena|texto|string/.test(t)) return 'string';
        if (/lista/.test(t)) return 'list';
        if (/tupla/.test(t)) return 'tuple';
        if (/diccionario|clave|valor/.test(t)) return 'dict';
        if (/conjunto|\\bset\\b/.test(t)) return 'set';
        if (/variable|asignaci/.test(t)) return 'variable';
        if (/tipo|dato|operador/.test(t)) return 'types';
        if (/funcion|parámetro|parametro|argumento|lambda|recursiv|alcance/.test(t)) return 'function';
        if (/retorno|return/.test(t)) return 'return';
        if (/modulo|módulo|paquete|import/.test(t)) return 'modules';
        if (/archivo|ruta|json|csv/.test(t)) return 'datafile';
        if (/sqlite|base de datos|tabla|sql/.test(t)) return 'database';
        if (/api|http|peticion|petición/.test(t)) return 'api';
        if (/clase|objeto|poo|herencia|polimorf/.test(t)) return 'object';
        if (/prueba|test|calidad/.test(t)) return 'test';
        if (/proyecto|calculadora|inventario|tarea|biblioteca/.test(t)) return 'project';
        return lesson.visual;
      }

      const slides = [
        { type: 'cover', title: lesson.displayTitle, body: lesson.desc },
        { type: 'map', title: 'Primero, mira el panorama', body: 'Este es el concepto en una sola imagen. Después lo desarmamos paso a paso.' }
      ].concat(splitIntoSlides(source)).concat([{ type: 'recap', title: 'Lo que te llevas de esta clase', body: 'Antes de salir, revisa las ideas clave y comprueba lo que entendiste.' }]);

      presentationDeck = { lesson: lesson, slides: slides, index: 0 };
      main.innerHTML = '<div class="breadcrumb"><button data-home>INICIO</button><span class="crumb-sep">/</span><span>' + module.number + ' · ' + esc(module.title.toUpperCase()) + '</span><span class="crumb-sep">/</span><span>PRESENTACIÓN</span></div>' +
        '<section class="presentation-shell"><header class="deck-header"><div><div class="deck-header-kicker">PYTHON LAB · CLASE VISUAL</div><h1>' + esc(lesson.displayTitle) + '</h1></div><div class="deck-header-right"><span class="deck-module-pill">' + module.number + ' / 08 · ' + esc(module.title) + '</span><button class="deck-complete ' + (done.has(path) ? 'done' : '') + '" id="deckComplete">' + (done.has(path) ? '✓ VISTA' : 'MARCAR COMO VISTA') + '</button></div></header>' +
        '<div class="deck-progress-track"><span id="deckProgress"></span></div><div class="deck-stage" id="deckStage"></div>' +
        '<footer class="deck-controls"><button class="deck-control secondary" id="deckPrev" disabled>← Anterior</button><div class="deck-control-center"><span id="deckCount"></span><div class="deck-dots" id="deckDots"></div></div><button class="deck-control primary" id="deckNext">Siguiente →</button></footer>' +
        '<div class="deck-keyboard-hint"><span>←</span> anterior <span>→</span> siguiente <i>·</i> usa también las flechas del teclado</div></section>';

      function quizMarkup(q) {
        if (!q) return '';
        return '<section class="quiz-card deck-quiz"><div class="eyebrow">CHECK RÁPIDO · 01 PREGUNTA</div><h4>' + esc(q.q) + '</h4><div class="quiz-options">' +
          q.a.map(function (answer, i) { return '<button class="quiz-option" data-answer="' + i + '">' + String.fromCharCode(65 + i) + '. ' + esc(answer) + '</button>'; }).join('') +
          '</div><div class="quiz-feedback" aria-live="polite"></div></section>';
      }

      function renderSlide() {
        const state = presentationDeck;
        const slide = state.slides[state.index];
        const stage = document.getElementById('deckStage');
        const number = String(state.index + 1).padStart(2, '0');
        let html = '';

        if (slide.type === 'cover') {
          html = '<div class="deck-slide deck-cover"><div class="deck-cover-copy"><div class="deck-kicker"><span class="live-dot"></span>' + esc(lesson.moduleTitle.toUpperCase()) + ' · CLASE ' + number + '</div><h2>' + esc(slide.title) + '</h2><p>' + esc(slide.body) + '</p><div class="deck-cover-tags"><span>01 · ENTENDER</span><span>02 · VISUALIZAR</span><span>03 · PRACTICAR</span></div><div class="deck-cover-hint">Avanza para comenzar <b>→</b></div></div><div class="deck-cover-art">' + diagram(lesson.visual) + '<span class="deck-art-sticker sticker-top">PYTHON 3</span><span class="deck-art-sticker sticker-bottom">APRENDE HACIENDO</span></div></div>';
        } else if (slide.type === 'map') {
          html = '<div class="deck-slide deck-map"><div class="deck-slide-heading"><div class="deck-kicker">VISTA GENERAL · MAPA VISUAL</div><h2>' + esc(slide.title) + '</h2><p>' + esc(slide.body) + '</p></div><div class="deck-map-art">' + diagram(lesson.visual) + '</div><div class="deck-map-points">' +
            (lesson.keys || []).map(function (key, i) { return '<div class="deck-map-point"><b>0' + (i + 1) + '</b><span>' + esc(key) + '</span></div>'; }).join('') + '</div></div>';
        } else if (slide.type === 'code') {
          html = '<div class="deck-slide deck-code"><div class="deck-slide-heading"><div class="deck-kicker">CÓDIGO EN PANTALLA · ' + esc((slide.lang || 'python').toUpperCase()) + '</div><h2>' + esc(slide.title || 'Ejemplo') + '</h2><p>Lee el código, predice el resultado y después ejecútalo en VS Code.</p></div><div class="deck-code-layout"><div class="deck-code-window"><div class="deck-window-bar"><span></span><span></span><span></span><i>' + esc(lesson.path.split('/').pop()) + '</i></div><button class="copy-code deck-copy" type="button">COPIAR CÓDIGO</button><pre><code class="language-' + esc(slide.lang || 'python') + '">' + esc(slide.body) + '</code></pre></div><aside class="deck-code-aside"><div class="deck-aside-icon">⌘</div><h3>Ahora inténtalo tú</h3><p>Cambia un valor o una instrucción. Observa qué cambia en el resultado.</p><div class="deck-code-prompt">PREDICE → EJECUTA → COMPARA</div>' + diagram(lesson.visual) + '</aside></div></div>';
        } else if (slide.type === 'recap') {
          html = '<div class="deck-slide deck-recap"><div class="deck-slide-heading"><div class="deck-kicker">CIERRE DE LA LECCIÓN</div><h2>' + esc(slide.title) + '</h2><p>' + esc(slide.body) + '</p></div><div class="deck-recap-grid">' +
            (lesson.keys || []).map(function (key, i) { return '<div class="deck-recap-card"><span>0' + (i + 1) + '</span><strong>' + esc(key) + '</strong><i>✳</i></div>'; }).join('') +
            '</div><div class="deck-finish-note"><b>RETO:</b> explícalo con tus propias palabras y escribe un ejemplo sin copiar el de la guía.</div>' + quizMarkup(lesson.quiz) + '</div>';
        } else {
          const safe = window.DOMPurify.sanitize(window.marked.parse(slide.body, { gfm: true }), { USE_PROFILES: { html: true } });
          html = '<div class="deck-slide deck-explain"><div class="deck-slide-heading"><div class="deck-kicker">EXPLICACIÓN · PARTE ' + number + ' / ' + String(state.slides.length).padStart(2, '0') + '</div><h2>' + esc(slide.title) + '</h2></div><div class="deck-explain-layout"><article class="markdown-body deck-markdown">' + safe + '</article><aside class="deck-visual-aside"><div class="deck-visual-label">DIBUJO / MODELO DEL CONCEPTO</div>' + diagram(lesson.visual) + '<div class="deck-visual-note"><span>↳</span> ' + esc(lesson.desc) + '</div></aside></div></div>';
        }

        stage.innerHTML = html;
        const markdownSlide = stage.querySelector('.deck-markdown');
        if (markdownSlide) attachMarkdown(markdownSlide, lesson);
        const counter = document.getElementById('deckCount');
        counter.textContent = number + ' / ' + String(state.slides.length).padStart(2, '0');
        document.getElementById('deckProgress').style.width = ((state.index + 1) / state.slides.length * 100) + '%';
        document.getElementById('deckPrev').disabled = state.index === 0;
        document.getElementById('deckNext').textContent = state.index === state.slides.length - 1 ? 'Terminar clase ✓' : 'Siguiente →';
        document.getElementById('deckDots').innerHTML = state.slides.map(function (_, i) { return '<button class="deck-dot ' + (i === state.index ? 'active' : '') + '" data-jump="' + i + '" aria-label="Diapositiva ' + (i + 1) + '"></button>'; }).join('');

        const copy = stage.querySelector('.copy-code');
        if (copy) copy.addEventListener('click', async function () {
          try { await navigator.clipboard.writeText(stage.querySelector('pre code').innerText); copy.textContent = 'COPIADO'; }
          catch (e) { notify('No se pudo copiar el código.'); }
        });
        const quiz = stage.querySelector('.deck-quiz');
        if (quiz && lesson.quiz) quiz.querySelectorAll('[data-answer]').forEach(function (button) {
          button.addEventListener('click', function () {
            const answer = Number(button.dataset.answer);
            quiz.querySelectorAll('[data-answer]').forEach(function (b) { b.disabled = true; });
            const correct = answer === lesson.quiz.c;
            button.classList.add(correct ? 'correct' : 'wrong');
            const right = quiz.querySelector('[data-answer="' + lesson.quiz.c + '"]');
            if (right) right.classList.add('correct');
            quiz.querySelector('.quiz-feedback').textContent = (correct ? '¡Muy bien! ' : 'No exactamente. ') + lesson.quiz.why;
          });
        });
      }

      document.getElementById('rightPanelContent').innerHTML = '<div class="eyebrow">MODO PRESENTACIÓN</div><div class="right-empty-art"><div class="orbit orbit-a"></div><div class="orbit orbit-b"></div><div class="orbit-core">▶</div><span class="orbit-tag tag-a">idea</span><span class="orbit-tag tag-b">slide</span></div><h3>Una idea por pantalla. <em>Visual y paso a paso.</em></h3><p>Avanza cuando hayas entendido. Los ejemplos se toman de tu documento original.</p>' + keysHtml(lesson) + '<div class="side-toc"><h4>ARCHIVO ORIGINAL</h4><a class="toc-link" href="https://github.com/' + REPO + '/blob/main/' + lesson.path + '" target="_blank" rel="noopener">Ver Markdown en GitHub ↗</a></div>';

      document.getElementById('deckComplete').addEventListener('click', function () {
        if (done.has(path)) { done.delete(path); this.classList.remove('done'); this.textContent = 'MARCAR COMO VISTA'; notify('Progreso actualizado.'); }
        else { done.add(path); this.classList.add('done'); this.textContent = '✓ VISTA'; notify('Lección completada.'); }
        save();
      });
      document.getElementById('deckPrev').addEventListener('click', function () { presentationDeck.index--; renderSlide(); });
      document.getElementById('deckNext').addEventListener('click', function () {
        if (presentationDeck.index < presentationDeck.slides.length - 1) { presentationDeck.index++; renderSlide(); }
        else if (!done.has(path)) document.getElementById('deckComplete').click();
      });
      document.getElementById('deckDots').addEventListener('click', function (event) {
        const dot = event.target.closest('[data-jump]');
        if (dot) { presentationDeck.index = Number(dot.dataset.jump); renderSlide(); }
      });
      if (deckKeyHandler) document.removeEventListener('keydown', deckKeyHandler);
      deckKeyHandler = function (event) {
        if (!presentationDeck || ['INPUT', 'TEXTAREA'].includes(document.activeElement.tagName)) return;
        if (event.key === 'ArrowRight') { presentationDeck.index = Math.min(presentationDeck.index + 1, presentationDeck.slides.length - 1); renderSlide(); }
        if (event.key === 'ArrowLeft') { presentationDeck.index = Math.max(presentationDeck.index - 1, 0); renderSlide(); }
      };
      document.addEventListener('keydown', deckKeyHandler);
      renderSlide();
    } catch (error) {
      presentationDeck = null;
      main.innerHTML = '<div class="error-card"><h2>No pude cargar esta lección</h2><p>' + esc(error.message) + '</p><a href="https://github.com/' + REPO + '/blob/main/' + lesson.path + '" target="_blank" rel="noopener">Abrir archivo original ↗</a></div>';
      rightHome();
    }
  }

  function attachLessonActions(l){
    document.getElementById('completeLesson').addEventListener('click',function(){
      if(done.has(l.path)){done.delete(l.path);this.classList.remove('done');this.textContent='MARCAR COMO COMPLETADA ✓';notify('Progreso actualizado.');}
      else{done.add(l.path);this.classList.add('done');this.textContent='✓ LECCIÓN COMPLETADA';notify('¡Lección completada!');}
      save();
    });
    const quiz=document.querySelector('[data-quiz]');
    if(quiz&&l.quiz)quiz.querySelectorAll('[data-choice]').forEach(function(btn){btn.addEventListener('click',function(){
      quiz.querySelectorAll('[data-choice]').forEach(function(b){b.disabled=true;b.classList.remove('selected','correct','wrong');});
      const selected=Number(btn.dataset.choice),ok=selected===l.quiz.c;
      btn.classList.add(ok?'correct':'wrong');
      const correct=quiz.querySelector('[data-choice="'+l.quiz.c+'"]');if(correct)correct.classList.add('correct');
      quiz.querySelector('.quiz-feedback').textContent=(ok?'¡Bien! ':'Todavía no. ')+l.quiz.why;
    });});
  }
  function fromHash(){if(!location.hash.startsWith('#lesson='))return null;try{return decodeURIComponent(location.hash.slice(8));}catch(e){return null;}}

  document.addEventListener('click',function(e){
    const l=e.target.closest('[data-lesson]');if(l){e.preventDefault();openLesson(l.dataset.lesson);return;}
    const h=e.target.closest('[data-home],#brandHome');if(h){e.preventDefault();history.pushState({},'',location.pathname+location.search);home();return;}
    const toggle=e.target.closest('[data-module-toggle]');if(toggle){toggle.closest('.module-group').classList.toggle('open');toggle.classList.toggle('active');return;}
    const card=e.target.closest('[data-open-module]');if(card){const m=modOf(card.dataset.openModule);openLesson(m.lessons[0].path);return;}
  });
  document.getElementById('menuToggle').addEventListener('click',function(){document.getElementById('sidebar').classList.toggle('open');});
  document.getElementById('themeToggle').addEventListener('click',function(){
    const t=document.documentElement.dataset.theme==='light'?'dark':'light';document.documentElement.dataset.theme=t;try{localStorage.setItem(THEME_KEY,t);}catch(e){}
  });
  window.addEventListener('hashchange',function(){const p=fromHash();if(p&&p!==active)openLesson(p,false);else if(!p&&active)home();});
  window.addEventListener('popstate',function(){const p=fromHash();if(p)openLesson(p,false);else home();});
  document.addEventListener('keydown',function(e){if(e.key==='/'&&!['INPUT','TEXTAREA'].includes(document.activeElement.tagName)){const s=document.getElementById('courseSearch');if(s){e.preventDefault();s.focus();}}if(e.key==='Escape')document.getElementById('sidebar').classList.remove('open');});
  try{const t=localStorage.getItem(THEME_KEY);if(t)document.documentElement.dataset.theme=t;}catch(e){}
  renderNav();const initial=fromHash();if(initial&&byPath.has(initial))openLesson(initial,false);else home();
})();