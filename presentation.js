/* Python Lab · presentación visual construida con Reveal.js, Mermaid y Lucide. */
(function () {
  'use strict';

  var modules = [
    { n: '00', name: 'Preparación', desc: 'Entender qué es programar y preparar el entorno.', files: ['00_PREPARACION/00_que_es_programar.md', '00_PREPARACION/01_que_es_python.md', '00_PREPARACION/02_como_funciona_python.md', '00_PREPARACION/03_instalacion_y_entorno.md'] },
    { n: '01', name: 'Fundamentos', desc: 'Los elementos con los que se construye cualquier programa.', files: ['01_FUNDAMENTOS/01_sintaxis.md', '01_FUNDAMENTOS/02_variables.md', '01_FUNDAMENTOS/03_tipos_de_datos.md', '01_FUNDAMENTOS/04_operadores.md', '01_FUNDAMENTOS/05_entrada_y_salida.md'] },
    { n: '02', name: 'Lógica', desc: 'Tomar decisiones y repetir instrucciones.', files: ['02_LOGICA/01_condiciones.md', '02_LOGICA/02_ciclos.md', '02_LOGICA/03_control_de_ciclos.md'] },
    { n: '03', name: 'Estructuras de datos', desc: 'Organizar información de distintas maneras.', files: ['03_ESTRUCTURAS_DE_DATOS/01_cadenas.md', '03_ESTRUCTURAS_DE_DATOS/02_listas.md', '03_ESTRUCTURAS_DE_DATOS/03_tuplas.md', '03_ESTRUCTURAS_DE_DATOS/04_diccionarios.md', '03_ESTRUCTURAS_DE_DATOS/05_conjuntos.md', '03_ESTRUCTURAS_DE_DATOS/06_recorridos.md'] },
    { n: '04', name: 'Funciones', desc: 'Separar, reutilizar y ordenar el código.', files: ['04_FUNCIONES/01_funciones.md', '04_FUNCIONES/02_parametros.md', '04_FUNCIONES/03_retorno_y_alcance.md', '04_FUNCIONES/04_funciones_avanzadas.md', '04_FUNCIONES/05_modulos.md'] },
    { n: '05', name: 'Python intermedio', desc: 'Archivos, errores, objetos y entornos.', files: ['05_PYTHON_INTERMEDIO/01_excepciones.md', '05_PYTHON_INTERMEDIO/02_archivos.md', '05_PYTHON_INTERMEDIO/03_json_csv.md', '05_PYTHON_INTERMEDIO/04_iteradores.md', '05_PYTHON_INTERMEDIO/05_poo.md', '05_PYTHON_INTERMEDIO/06_clases.md', '05_PYTHON_INTERMEDIO/07_entornos.md'] },
    { n: '06', name: 'Aplicaciones', desc: 'Usar Python para resolver problemas reales.', files: ['06_APLICACIONES/01_automatizacion.md', '06_APLICACIONES/02_herramientas.md', '06_APLICACIONES/03_sqlite.md', '06_APLICACIONES/04_apis.md', '06_APLICACIONES/05_pruebas.md'] },
    { n: '07', name: 'Proyectos', desc: 'Convertir lo aprendido en programas completos.', files: ['07_PROYECTOS/01_calculadora.md', '07_PROYECTOS/02_tareas.md', '07_PROYECTOS/03_inventario.md', '07_PROYECTOS/04_analizador_csv.md', '07_PROYECTOS/05_proyecto_final.md'] }
  ];

  var visuals = {
    '00_que_es_programar.md': { icon:'workflow', label:'Resolver un problema', note:'Programar es transformar una necesidad en pasos claros que una computadora pueda ejecutar.', diagram:'flowchart LR\n A["Problema"] --> B["Pensar la solución"] --> C["Escribir instrucciones"] --> D["Resultado"]' },
    '01_que_es_python.md': { icon:'code-2', label:'Python como lenguaje', note:'Escribes instrucciones legibles; el intérprete de Python las ejecuta.', diagram:'flowchart LR\n A["Tu código .py"] --> B["Python"] --> C["Ejecución"] --> D["Resultado"]' },
    '02_como_funciona_python.md': { icon:'cpu', label:'Del archivo a la ejecución', note:'El intérprete prepara y ejecuta las instrucciones del programa.', diagram:'flowchart TD\n A["Código fuente"] --> B["Intérprete"] --> C["Ejecución"] --> D["Salida"]' },
    '03_instalacion_y_entorno.md': { icon:'monitor', label:'Tu espacio de trabajo', note:'Editor, terminal y Python cumplen funciones diferentes y trabajan juntos.', diagram:'flowchart LR\n A["VS Code"] --> C["Terminal"]\n B["Archivo .py"] --> C\n C --> D["Python"] --> E["Programa"]' },
    '01_sintaxis.md': { icon:'braces', label:'La estructura importa', note:'La sintaxis define cómo se escriben las instrucciones y cómo se agrupan.', diagram:'flowchart TD\n A["Instrucción"] --> B["Dos puntos :"] --> C["Bloque con sangría"] --> D["Ejecución"]' },
    '02_variables.md': { icon:'package', label:'Nombre → valor', note:'Una variable es un nombre asociado a un valor que puedes reutilizar.', diagram:'flowchart LR\n A["10"] -->|asignación| B["puntos"] --> C["print(puntos)"] --> D["10"]' },
    '03_tipos_de_datos.md': { icon:'shapes', label:'Cada dato tiene un tipo', note:'El tipo indica qué clase de valor tienes y qué operaciones tienen sentido.', diagram:'flowchart TD\n A["Dato"] --> B["str · texto"]\n A --> C["int · entero"]\n A --> D["float · decimal"]\n A --> E["bool · verdadero/falso"]' },
    '04_operadores.md': { icon:'calculator', label:'Operar y comparar', note:'Los operadores permiten calcular, comparar valores y combinar condiciones.', diagram:'flowchart TD\n A["Operadores"] --> B["Aritméticos"]\n A --> C["Comparación"]\n A --> D["Lógicos"]\n A --> E["Asignación"]' },
    '05_entrada_y_salida.md': { icon:'arrow-left-right', label:'Entrada → proceso → salida', note:'Un programa recibe información, trabaja con ella y comunica un resultado.', diagram:'flowchart LR\n A["input()"] --> B["Datos"] --> C["Proceso"] --> D["print()"] --> E["Resultado"]' },
    '01_condiciones.md': { icon:'git-branch', label:'Una decisión cambia el camino', note:'Python evalúa una expresión booleana y ejecuta la rama correspondiente.', diagram:'flowchart TD\n A["¿Condición?"] -->|True| B["if"]\n A -->|False| C["else"]\n B --> D["Continuar"]\n C --> D' },
    '02_ciclos.md': { icon:'repeat', label:'Repetir sin copiar código', note:'Los ciclos ejecutan un bloque varias veces según una condición o una secuencia.', diagram:'flowchart TD\n A["Inicio"] --> B["¿Hay elementos?"]\n B -->|Sí| C["Ejecutar bloque"] --> B\n B -->|No| D["Fin"]' },
    '03_control_de_ciclos.md': { icon:'git-merge', label:'Controlar la repetición', note:'break termina el ciclo y continue salta a la siguiente vuelta.', diagram:'flowchart TD\n A["Nueva vuelta"] --> B["¿break?"]\n B -->|Sí| D["Salir del ciclo"]\n B -->|No| C["¿continue?"]\n C -->|Sí| A\n C -->|No| E["Resto del bloque"] --> A' },
    '01_cadenas.md': { icon:'type', label:'Texto como secuencia', note:'Una cadena está formada por caracteres que puedes consultar y recorrer.', diagram:'flowchart LR\n A["Python"] --> B["P"]\n A --> C["y"]\n A --> D["t"]\n A --> E["h · o · n"]' },
    '02_listas.md': { icon:'list', label:'Una colección ordenada', note:'Las listas guardan varios elementos, mantienen el orden y permiten cambios.', diagram:'flowchart LR\n A["Lista"] --> B["0 · manzana"]\n A --> C["1 · pera"]\n A --> D["2 · uva"]' },
    '03_tuplas.md': { icon:'layers', label:'Colección que no se modifica', note:'Una tupla conserva el orden, pero no permite reasignar sus elementos.', diagram:'flowchart LR\n A["Tupla"] --> B["0 · x"]\n A --> C["1 · y"]\n A --> D["2 · z"]' },
    '04_diccionarios.md': { icon:'book-key', label:'Clave → valor', note:'Los diccionarios relacionan claves con sus valores correspondientes.', diagram:'flowchart LR\n A["Diccionario"] --> B["nombre"] --> C["Ana"]\n A --> D["edad"] --> E["17"]' },
    '05_conjuntos.md': { icon:'circle-dot', label:'Elementos únicos', note:'Un conjunto elimina duplicados y sirve para trabajar con pertenencia y operaciones entre conjuntos.', diagram:'flowchart TD\n A["Elementos"] --> B["{1, 2, 2, 3}"] --> C["{1, 2, 3}"]' },
    '06_recorridos.md': { icon:'route', label:'Visitar elemento por elemento', note:'Recorrer una colección significa procesar sus elementos siguiendo un orden.', diagram:'flowchart LR\n A["Colección"] --> B["Elemento 1"] --> C["Elemento 2"] --> D["Elemento 3"]' },
    '01_funciones.md': { icon:'function-square', label:'Una tarea reutilizable', note:'Una función agrupa instrucciones para poder llamarlas cuando las necesites.', diagram:'flowchart LR\n A["Llamada"] --> B["Función"] --> C["Proceso"] --> D["Resultado"]' },
    '02_parametros.md': { icon:'sliders-horizontal', label:'Datos que recibe una función', note:'Los parámetros permiten que una misma función trabaje con distintos datos.', diagram:'flowchart LR\n A["Argumentos"] --> B["Parámetros"] --> C["Función"] --> D["Resultado"]' },
    '03_retorno_y_alcance.md': { icon:'corner-down-left', label:'Devolver y usar resultados', note:'return entrega un valor; el alcance determina dónde existe un nombre.', diagram:'flowchart LR\n A["Variables locales"] --> B["Función"] --> C["return valor"] --> D["Quien llamó"]' },
    '04_funciones_avanzadas.md': { icon:'workflow', label:'Funciones como herramientas', note:'Puedes combinar funciones para resolver tareas más grandes sin duplicar lógica.', diagram:'flowchart TD\n A["Función principal"] --> B["Función auxiliar 1"]\n A --> C["Función auxiliar 2"]\n B --> D["Resultado"]\n C --> D' },
    '05_modulos.md': { icon:'blocks', label:'Separar el programa', note:'Un módulo agrupa código en un archivo y permite importarlo desde otro.', diagram:'flowchart LR\n A["main.py"] -->|import| B["modulo.py"] --> C["Funciones reutilizables"]' },
    '01_excepciones.md': { icon:'shield-alert', label:'Prever errores', note:'try y except permiten manejar errores esperados sin detener todo el programa.', diagram:'flowchart TD\n A["Iniciar operación"] --> B["try"] --> C["¿Ocurre error?"]\n C -->|No| D["Continuar"]\n C -->|Sí| E["except · manejar"] --> D' },
    '02_archivos.md': { icon:'file-text', label:'Leer y guardar información', note:'Un archivo permite conservar datos más allá de la ejecución del programa.', diagram:'flowchart LR\n A["Programa"] --> B["open()"] --> C["Leer / escribir"] --> D["Archivo"]' },
    '03_json_csv.md': { icon:'table', label:'Dos formas de guardar datos', note:'CSV organiza datos tabulares; JSON representa datos estructurados mediante claves y valores.', diagram:'flowchart TD\n A["Datos"] --> B["CSV · filas y columnas"]\n A --> C["JSON · claves y valores"]' },
    '04_iteradores.md': { icon:'repeat-2', label:'Obtener el siguiente elemento', note:'Un iterador entrega elementos uno por uno cuando se solicitan.', diagram:'flowchart LR\n A["iter()"] --> B["Iterador"] --> C["next()"] --> D["Siguiente elemento"]' },
    '05_poo.md': { icon:'boxes', label:'Modelar objetos', note:'La programación orientada a objetos organiza datos y comportamientos relacionados.', diagram:'flowchart TD\n A["Clase"] --> B["Atributos"]\n A --> C["Métodos"]\n A --> D["Objetos"]' },
    '06_clases.md': { icon:'component', label:'Molde → instancias', note:'Una clase define una estructura; cada objeto es una instancia creada a partir de ella.', diagram:'flowchart LR\n A["Clase: Jugador"] --> B["Objeto 1"]\n A --> C["Objeto 2"]\n A --> D["Objeto 3"]' },
    '07_entornos.md': { icon:'folder-cog', label:'Aislar dependencias', note:'Un entorno virtual mantiene las dependencias de un proyecto separadas de otros.', diagram:'flowchart LR\n A["Proyecto"] --> B["venv"] --> C["Paquetes propios"]' },
    '01_automatizacion.md': { icon:'bot', label:'De tarea manual a proceso', note:'La automatización ejecuta tareas repetitivas siguiendo reglas definidas.', diagram:'flowchart LR\n A["Evento"] --> B["Script Python"] --> C["Tarea automática"] --> D["Resultado"]' },
    '02_herramientas.md': { icon:'wrench', label:'Elegir herramientas', note:'Las herramientas complementan Python para editar, probar y observar programas.', diagram:'flowchart TD\n A["Proyecto"] --> B["Editor"]\n A --> C["Terminal"]\n A --> D["Depurador"]\n A --> E["Git"]' },
    '03_sqlite.md': { icon:'database', label:'Datos en tablas', note:'SQLite guarda información estructurada en una base de datos local.', diagram:'flowchart LR\n A["Python"] --> B["SQL"] --> C["SQLite"] --> D["Tablas"]' },
    '04_apis.md': { icon:'globe', label:'Conectar programas', note:'Una API permite que dos sistemas intercambien solicitudes y respuestas.', diagram:'flowchart LR\n A["Tu programa"] -->|"Solicitud"| B["API"] -->|"Respuesta"| A' },
    '05_pruebas.md': { icon:'test-tube', label:'Comprobar el comportamiento', note:'Las pruebas comparan el resultado real con el resultado esperado.', diagram:'flowchart TD\n A["Entrada de prueba"] --> B["Ejecutar función"] --> C["Resultado real"] --> D["Comparar"]\n E["Resultado esperado"] --> D\n D --> F["Pasa / falla"]' },
    '01_calculadora.md': { icon:'calculator', label:'Construir una calculadora', note:'Una calculadora recibe valores, identifica la operación y devuelve el resultado.', diagram:'flowchart LR\n A["Dos números"] --> B["Operación"] --> C["Calcular"] --> D["Resultado"]' },
    '02_tareas.md': { icon:'list-checks', label:'Gestionar tareas', note:'Una lista de tareas permite agregar, mostrar y completar elementos.', diagram:'flowchart TD\n A["Menú"] --> B["Agregar tarea"]\n A --> C["Ver tareas"]\n A --> D["Completar tarea"]' },
    '03_inventario.md': { icon:'package-check', label:'Controlar existencias', note:'Un inventario registra productos y actualiza cantidades cuando hay movimientos.', diagram:'flowchart LR\n A["Producto"] --> B["Cantidad"] --> C["Movimiento"] --> D["Existencia actual"]' },
    '04_analizador_csv.md': { icon:'file-spreadsheet', label:'Convertir filas en información', note:'Un analizador lee datos, calcula indicadores y presenta conclusiones.', diagram:'flowchart LR\n A["CSV"] --> B["Leer filas"] --> C["Analizar"] --> D["Resumen"]' },
    '05_proyecto_final.md': { icon:'rocket', label:'Integrar lo aprendido', note:'Un proyecto conecta varias piezas: datos, lógica, funciones, pruebas y presentación.', diagram:'flowchart TD\n A["Idea"] --> B["Diseño"] --> C["Código"] --> D["Pruebas"] --> E["Proyecto terminado"]' }
  };

  var slides = document.getElementById('slides');
  var list = document.getElementById('contentsList');
  var counter = document.getElementById('counter');
  var panel = document.getElementById('contentsPanel');
  var totalFiles = modules.reduce(function (sum, module) { return sum + module.files.length; }, 0);

  function esc(value) {
    return String(value).replace(/[&<>"]/g, function (char) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[char];
    });
  }

  function icon(name, className) {
    return '<i data-lucide="' + esc(name) + '"' + (className ? ' class="' + esc(className) + '"' : '') + '></i>';
  }

  function setLoading(message) {
    counter.textContent = message;
    var paragraph = slides.querySelector('.loading p');
    if (paragraph) paragraph.textContent = message;
  }

  function cover() {
    return '<section class="cover"><div class="cover-copy"><div class="eyebrow">CURSO VISUAL · PYTHON 3</div><div class="cover-kicker">APRENDE A PENSAR COMO PROGRAMADOR</div><h1>Python<span> desde cero.</span></h1><p class="lede">Entiende las ideas, visualiza cómo funciona el código y construye proyectos paso a paso.</p><div class="cover-stats"><div><strong>08</strong><span>MÓDULOS</span></div><div><strong>40</strong><span>LECCIONES</span></div><div><strong>∞</strong><span>PRÁCTICA</span></div></div><div class="tagline">TEORÍA · DIAGRAMAS · CÓDIGO · PROYECTOS</div></div><div class="cover-art"><div class="orbit orbit-a"></div><div class="orbit orbit-b"></div><div class="python-orb"><span>Py</span></div><div class="float-chip chip-a">' + icon('code-2') + '<span>código</span></div><div class="float-chip chip-b">' + icon('workflow') + '<span>lógica</span></div><div class="float-chip chip-c">' + icon('terminal') + '<span>práctica</span></div></div></section>';
  }

  function moduleCover(module) {
    return '<section class="module-slide"><div class="module-mark">' + module.n + '</div><div class="eyebrow">RUTA DE APRENDIZAJE · MÓDULO ' + module.n + ' / 08</div><div class="module-heading"><span class="module-icon">' + icon(module.n === '00' ? 'compass' : module.n === '01' ? 'braces' : module.n === '02' ? 'git-branch' : module.n === '03' ? 'database' : module.n === '04' ? 'function-square' : module.n === '05' ? 'layers' : module.n === '06' ? 'workflow' : 'rocket') + '</span><h2>' + esc(module.name) + '</h2></div><p class="lede">' + esc(module.desc) + '</p><div class="module-bottom"><span>01 — EXPLORA</span><span>02 — COMPRENDE</span><span>03 — PRACTICA</span></div></section>';
  }

  function tokenLength(token) {
    return token.raw ? token.raw.length : JSON.stringify(token).length;
  }

  function chunkTokens(tokens, maxLength, maxBlocks) {
    var chunks = [];
    var current = [];
    var length = 0;

    tokens.forEach(function (token) {
      var size = tokenLength(token);
      if (current.length && (length + size > maxLength || current.length >= maxBlocks)) {
        chunks.push(current);
        current = [];
        length = 0;
      }
      current.push(token);
      length += size;
    });

    if (current.length) chunks.push(current);
    return chunks.length ? chunks : [[]];
  }

  function sceneMarkup(path, info) {
    var file = path.split('/').pop();
    var scenes = {
      '00_que_es_programar.md':
        '<div class="scene-flow"><div class="scene-node"><span>01 · ENTRADA</span><i data-lucide="inbox"></i><strong>Datos</strong><small>Lo que sabemos</small></div><b class="scene-arrow">→</b><div class="scene-node scene-node-active"><span>02 · PROCESO</span><i data-lucide="workflow"></i><strong>Algoritmo</strong><small>Pasos ordenados</small></div><b class="scene-arrow">→</b><div class="scene-node"><span>03 · SALIDA</span><i data-lucide="check-circle-2"></i><strong>Resultado</strong><small>Solución</small></div></div><div class="scene-caption">Problema <span>→</span> instrucciones claras <span>→</span> resultado</div>',
      '01_que_es_python.md':
        '<div class="scene-language"><div class="language-paper"><span class="scene-label">TU ARCHIVO</span><code><em>print</em>(<strong>"Hola"</strong>)</code><small>programa.py</small></div><div class="scene-conversion"><i data-lucide="arrow-right"></i><span>intérprete</span><i data-lucide="arrow-right"></i></div><div class="language-output"><span class="scene-label">SALIDA</span><strong>Hola</strong><small>programa ejecutado</small></div></div>',
      '02_como_funciona_python.md':
        '<div class="scene-stages"><div><span>01</span><i data-lucide="file-code-2"></i><strong>.py</strong><small>Código fuente</small></div><b>→</b><div><span>02</span><i data-lucide="cpu"></i><strong>Python</strong><small>Intérprete</small></div><b>→</b><div><span>03</span><i data-lucide="play-circle"></i><strong>Ejecuta</strong><small>Instrucciones</small></div><b>→</b><div><span>04</span><i data-lucide="terminal"></i><strong>Salida</strong><small>Resultado</small></div></div>',
      '03_instalacion_y_entorno.md':
        '<div class="scene-workspace"><div class="workspace-window"><div class="window-bar"><i></i><i></i><i></i><span>VS CODE</span></div><div class="workspace-body"><div class="workspace-files"><span>EXPLORADOR</span><b>▸ proyecto</b><small>▤ main.py</small><small>▤ notas.md</small></div><div class="workspace-editor"><span>main.py</span><code><em>print</em>(<strong>"Hola"</strong>)</code><div class="workspace-terminal"><span>TERMINAL</span><b>&gt; python main.py</b><small>Hola</small></div></div></div></div></div>',
      '01_sintaxis.md':
        '<div class="scene-syntax"><div class="syntax-line"><span class="line-number">01</span><code><b>if</b> edad &gt;= 18:</code><span class="syntax-ok">✓</span></div><div class="syntax-line syntax-indent"><span class="line-number">02</span><code>&nbsp;&nbsp;&nbsp;&nbsp;<em>print</em>(<strong>"Adulto"</strong>)</code><span class="syntax-ok">✓</span></div><div class="syntax-note"><i data-lucide="corner-down-right"></i> Los cuatro espacios indican que la instrucción pertenece al bloque.</div></div>',
      '02_variables.md':
        '<div class="scene-variable"><div class="variable-code"><span class="scene-label">ASIGNACIÓN</span><code>puntos <b>=</b> 120</code><small>El nombre apunta al valor.</small></div><div class="variable-arrow"><i data-lucide="arrow-right"></i></div><div class="memory-card"><span class="scene-label">MEMORIA · EJEMPLO</span><div class="memory-name">puntos</div><div class="memory-value">120</div><span class="memory-type">int · entero</span></div></div>',
      '03_tipos_de_datos.md':
        '<div class="scene-types"><div class="type-tile type-int"><b>25</b><span>int</span><small>entero</small></div><div class="type-tile type-float"><b>3.14</b><span>float</span><small>decimal</small></div><div class="type-tile type-str"><b>"Hola"</b><span>str</span><small>texto</small></div><div class="type-tile type-bool"><b>True</b><span>bool</span><small>lógico</small></div><div class="type-tile type-none"><b>None</b><span>NoneType</span><small>sin valor</small></div></div>',
      '04_operadores.md':
        '<div class="scene-operators"><div class="operator-equation"><span class="operator-value">10</span><span class="operator-sign">+</span><span class="operator-value">5</span><span class="operator-equals">=</span><span class="operator-result">15</span></div><div class="operator-groups"><span><i data-lucide="calculator"></i> Aritméticos</span><span><i data-lucide="equal"></i> Comparación</span><span><i data-lucide="brain"></i> Lógicos</span><span><i data-lucide="refresh-cw"></i> Asignación</span></div></div>',
      '05_entrada_y_salida.md':
        '<div class="scene-flow"><div class="scene-node"><span>ENTRADA</span><i data-lucide="keyboard"></i><strong>input()</strong><small>Recibir datos</small></div><b class="scene-arrow">→</b><div class="scene-node scene-node-active"><span>PROCESO</span><i data-lucide="calculator"></i><strong>Operar</strong><small>Transformarlos</small></div><b class="scene-arrow">→</b><div class="scene-node"><span>SALIDA</span><i data-lucide="monitor"></i><strong>print()</strong><small>Mostrar resultado</small></div></div>',
      '01_condiciones.md':
        '<div class="scene-decision"><div class="decision-question"><span class="scene-label">PREGUNTA</span><i data-lucide="git-branch"></i><strong>¿edad &gt;= 18?</strong><small>La condición produce True o False</small></div><div class="decision-branches"><div class="decision-branch branch-yes"><span>TRUE · SÍ</span><strong>if</strong><small>Ejecuta este bloque</small></div><div class="decision-branch branch-no"><span>FALSE · NO</span><strong>else</strong><small>Ejecuta la alternativa</small></div></div></div>',
      '02_ciclos.md':
        '<div class="scene-loop"><div class="loop-track"><div class="loop-step"><span>01</span><strong>Revisar</strong><small>¿continúa?</small></div><b>→</b><div class="loop-step loop-step-active"><span>02</span><strong>Ejecutar</strong><small>Una vuelta</small></div><b>→</b><div class="loop-step"><span>03</span><strong>Actualizar</strong><small>Siguiente dato</small></div></div><div class="loop-return"><i data-lucide="repeat-2"></i><span>Volver a revisar</span></div><div class="loop-exit">Cuando termina la secuencia o la condición es falsa, el ciclo sale.</div></div>',
      '03_control_de_ciclos.md':
        '<div class="scene-controls"><div class="control-lane"><span class="control-pill control-break">break</span><strong>Salir del ciclo</strong><i data-lucide="log-out"></i></div><div class="control-lane"><span class="control-pill control-continue">continue</span><strong>Saltar a la siguiente vuelta</strong><i data-lucide="skip-forward"></i></div><div class="control-lane"><span class="control-pill control-pass">pass</span><strong>No hacer nada por ahora</strong><i data-lucide="pause"></i></div></div>',
      '01_cadenas.md':
        '<div class="scene-string"><div class="string-word"><span>P</span><span>y</span><span>t</span><span>h</span><span>o</span><span>n</span></div><div class="string-index"><span>0</span><span>1</span><span>2</span><span>3</span><span>4</span><span>5</span></div><div class="scene-caption">Cada carácter tiene una posición. En Python, se empieza a contar desde 0.</div></div>',
      '02_listas.md':
        '<div class="scene-list"><div class="list-bracket">[</div><div class="list-slot"><span>0</span><strong>manzana</strong></div><div class="list-slot"><span>1</span><strong>pera</strong></div><div class="list-slot"><span>2</span><strong>uva</strong></div><div class="list-bracket">]</div></div><div class="scene-caption">Ordenada · modificable · índice desde cero</div>',
      '03_tuplas.md':
        '<div class="scene-list scene-tuple"><div class="list-bracket">(</div><div class="list-slot"><span>0</span><strong>x</strong></div><div class="list-slot"><span>1</span><strong>y</strong></div><div class="list-slot"><span>2</span><strong>z</strong></div><div class="list-bracket">)</div></div><div class="scene-caption">La tupla conserva el orden y no permite reasignar sus elementos.</div>',
      '04_diccionarios.md':
        '<div class="scene-dictionary"><div class="dictionary-row"><span class="dictionary-key">"nombre"</span><b>→</b><strong>"Ana"</strong></div><div class="dictionary-row"><span class="dictionary-key">"edad"</span><b>→</b><strong>17</strong></div><div class="dictionary-row"><span class="dictionary-key">"activo"</span><b>→</b><strong>True</strong></div><div class="scene-caption">La clave permite encontrar su valor.</div></div>',
      '05_conjuntos.md':
        '<div class="scene-set"><div><span>ANTES</span><strong>{1, 2, 2, 3, 3}</strong><small>Hay repetidos</small></div><i data-lucide="arrow-right"></i><div class="set-result"><span>DESPUÉS</span><strong>{1, 2, 3}</strong><small>Solo únicos</small></div></div>',
      '01_funciones.md':
        '<div class="scene-function"><div class="function-input"><span>ENTRADA</span><strong>base = 5</strong><strong>altura = 3</strong></div><i data-lucide="arrow-right"></i><div class="function-core"><span>def</span><strong>calcular_area()</strong><small>base × altura</small></div><i data-lucide="arrow-right"></i><div class="function-output"><span>return</span><strong>15</strong><small>Resultado</small></div></div>',
      '02_parametros.md':
        '<div class="scene-function"><div class="function-input"><span>ARGUMENTOS</span><strong>"Ana"</strong><strong>17</strong></div><i data-lucide="arrow-right"></i><div class="function-core"><span>PARÁMETROS</span><strong>nombre, edad</strong><small>Reciben valores</small></div><i data-lucide="arrow-right"></i><div class="function-output"><span>CUERPO</span><strong>Función</strong><small>Usa los datos</small></div></div>',
      '03_retorno_y_alcance.md':
        '<div class="scene-return"><div class="return-local"><span>INTERIOR DE LA FUNCIÓN</span><strong>resultado = 15</strong><small>Variable local</small></div><i data-lucide="arrow-right"></i><div class="return-global"><span>return resultado</span><strong>15</strong><small>Valor entregado</small></div></div>',
      '05_modulos.md':
        '<div class="scene-modules"><div class="module-file module-main"><i data-lucide="file-code-2"></i><strong>main.py</strong><small>Programa principal</small></div><div class="module-import"><i data-lucide="arrow-right"></i><span>importar</span><i data-lucide="arrow-right"></i></div><div class="module-file"><i data-lucide="package"></i><strong>herramientas.py</strong><small>Funciones reutilizables</small></div></div>',
      '01_excepciones.md':
        '<div class="scene-exception"><div class="exception-path exception-safe"><span>TRY</span><i data-lucide="check-circle-2"></i><strong>Todo sale bien</strong><small>El programa continúa</small></div><div class="exception-path exception-error"><span>EXCEPT</span><i data-lucide="shield-alert"></i><strong>Ocurre un error</strong><small>Se maneja el problema</small></div></div>',
      '02_archivos.md':
        '<div class="scene-file"><div class="file-code"><i data-lucide="code-2"></i><strong>Python</strong><small>open()</small></div><div class="file-connector"><span>leer / escribir</span><i data-lucide="arrow-right-left"></i></div><div class="file-document"><i data-lucide="file-text"></i><strong>datos.txt</strong><small>Información guardada</small></div></div>',
      '03_json_csv.md':
        '<div class="scene-datafiles"><div class="datafile-card"><span>CSV</span><div class="mini-table"><i>nombre</i><i>nivel</i><b>Ana</b><b>12</b><b>Luis</b><b>15</b></div><small>Filas y columnas</small></div><div class="datafile-card json-card"><span>JSON</span><div class="mini-json"><b>{</b><i>"nombre":</i><strong>"Ana"</strong><b>}</b></div><small>Claves y valores</small></div></div>',
      '05_poo.md':
        '<div class="scene-class"><div class="class-blueprint"><span>CLASE · MOLDE</span><i data-lucide="box"></i><strong>Videojuego</strong><small>atributos + métodos</small></div><div class="class-arrows"><i data-lucide="arrow-down"></i><i data-lucide="arrow-down"></i></div><div class="class-instances"><div><span>OBJETO 01</span><strong>Minecraft</strong><small>PC</small></div><div><span>OBJETO 02</span><strong>Celeste</strong><small>Switch</small></div></div></div>',
      '04_apis.md':
        '<div class="scene-api"><div class="api-actor"><i data-lucide="laptop"></i><strong>Tu programa</strong><small>requests.get()</small></div><div class="api-exchange"><span class="request">GET · solicitud</span><i data-lucide="arrow-right"></i><span class="response">200 · respuesta</span><i data-lucide="arrow-left"></i></div><div class="api-server"><i data-lucide="server"></i><strong>Servidor / API</strong><small>JSON</small></div></div>',
      '03_sqlite.md':
        '<div class="scene-database"><div class="database-cylinder"><i data-lucide="database"></i><strong>catalogo.db</strong><small>Base local</small></div><div class="database-tables"><span>TABLA · juegos</span><div><b>id</b><b>titulo</b><b>horas</b></div><div><small>1</small><small>Minecraft</small><small>120</small></div><div><small>2</small><small>Celeste</small><small>18</small></div></div></div>',
      '05_pruebas.md':
        '<div class="scene-testing"><div><span>ESPERADO</span><strong>10</strong></div><i data-lucide="equal"></i><div><span>OBTENIDO</span><strong>10</strong></div><div class="test-result"><i data-lucide="check-circle-2"></i><strong>PASS</strong></div></div>'
    };
    return scenes[file] || '<div class="scene-generic"><div class="generic-orbit"><i data-lucide="' + esc(info.icon || 'lightbulb') + '"></i></div><div class="generic-steps"><span>IDEA</span><b>→</b><span>CONCEPTO</span><b>→</b><span>PRÁCTICA</span></div><p>' + esc(info.label || 'Conecta la idea con un ejemplo') + '</p></div>';
  }

  function lessonIntro(doc, module, info) {
    return '<section class="lesson-intro"><div class="intro-copy"><div class="eyebrow">CLASE VISUAL · MÓDULO ' + module.n + ' / 08</div><div class="intro-index">LECCIÓN / ' + esc(module.name.toUpperCase()) + '</div><h2>' + esc(doc.title) + '</h2><p>' + esc(info.note || 'Comprende la idea, observa el ejemplo y ponla en práctica.') + '</p><div class="intro-pills"><span><i data-lucide="eye"></i> VISUALIZA</span><span><i data-lucide="code-2"></i> COMPRENDE</span><span><i data-lucide="keyboard"></i> PRACTICA</span></div><div class="intro-foot">DESLIZA PARA EMPEZAR <i data-lucide="arrow-down"></i></div></div><div class="intro-visual"><div class="intro-visual-label">MODELO VISUAL</div>' + sceneMarkup(doc.path, info) + '</div></section>';
  }

  function visualPanel(info, path, pageNumber) {
    var diagram = info.diagram || 'flowchart LR\n A["Idea"] --> B["Concepto"] --> C["Ejemplo"] --> D["Práctica"]';
    return '<aside class="visual-rail">' +
      '<div class="concept-card"><div class="concept-icon">' + icon(info.icon || 'lightbulb') + '</div><div><span class="card-kicker">IDEA CLAVE</span><h3>' + esc(info.label || 'Entiende el concepto') + '</h3></div><p>' + esc(info.note || 'Conecta la explicación con un ejemplo práctico.') + '</p></div>' +
      '<div class="visual-stage"><div class="visual-stage-head"><span class="card-kicker">EN UNA IMAGEN</span><span>PYTHON LAB / ' + String(pageNumber).padStart(2, '0') + '</span></div>' + sceneMarkup(path, info) + '</div>' +
      '<details class="diagram-details"><summary>' + icon('git-branch') + '<span>Ver diagrama de flujo</span><i data-lucide="chevron-down"></i></summary><div class="diagram-card"><div class="diagram-canvas"><pre class="mermaid">' + esc(diagram) + '</pre></div></div></details>' +
      '<div class="practice-nudge"><span class="nudge-icon">' + icon('mouse-pointer-click') + '</span><div><strong>Hazlo tuyo</strong><p>Predice qué ocurrirá, ejecuta el ejemplo y modifica un valor.</p></div></div>' +
      '</aside>';
  }

  function lessonRecap(doc, module, info) {
    var file = doc.path.split('/').pop();
    var points = {
      '02_variables.md': ['Un nombre se asocia a un valor.', 'El signo = asigna; no compara.', 'Puedes reutilizar o reasignar una variable.'],
      '03_tipos_de_datos.md': ['int y float representan números.', 'str guarda texto; bool representa lógica.', 'type() e isinstance() permiten comprobar tipos.'],
      '04_operadores.md': ['Los operadores aritméticos calculan.', 'Los de comparación producen True o False.', 'and, or y not combinan condiciones.'],
      '01_condiciones.md': ['if comprueba la primera condición.', 'elif revisa alternativas en orden.', 'else cubre los casos restantes.'],
      '02_ciclos.md': ['for recorre una secuencia o un rango.', 'while repite mientras su condición sea verdadera.', 'Una condición de salida evita ciclos infinitos.'],
      '02_listas.md': ['Los índices comienzan en cero.', 'append() agrega elementos al final.', 'copy() crea una copia superficial.'],
      '01_funciones.md': ['def define una función.', 'Los parámetros reciben los datos.', 'return devuelve un resultado.'],
      '04_apis.md': ['Tu programa envía una solicitud.', 'La API responde con datos y un estado HTTP.', 'Valida la respuesta y protege las claves.'],
      '05_poo.md': ['La clase define la estructura.', 'El objeto es una instancia.', 'Atributos guardan datos y métodos realizan acciones.']
    };
    var list = points[file] || [info.label || 'Identifica la idea central.', 'Relaciona el concepto con el ejemplo.', 'Practica y modifica el código para comprobarlo.'];
    return '<section class="lesson-recap"><div class="recap-main"><div class="eyebrow">CIERRE DE LA LECCIÓN · MÓDULO ' + module.n + '</div><h2>Qué debes<br><span>recordar.</span></h2><p>' + esc(info.note || 'Comprueba que puedes explicar y aplicar la idea principal.') + '</p><a class="recap-source" href="https://github.com/JEEM244/Guias/blob/main/' + doc.path + '" target="_blank" rel="noopener">' + icon('file-text') + ' Abrir explicación completa</a></div><div class="recap-points">' + list.map(function (point, index) { return '<div class="recap-point"><span>0' + (index + 1) + '</span><i data-lucide="' + (index === 0 ? 'lightbulb' : index === 1 ? 'git-branch' : 'check-circle-2') + '"></i><strong>' + esc(point) + '</strong></div>'; }).join('') + '</div></section>';
  }

  function visualInfo(doc) {
    return visuals[doc.path.split('/').pop()] || {
      icon: 'lightbulb',
      label: 'Comprende y practica',
      note: 'Identifica la idea principal, observa el ejemplo y prueba qué pasa cuando cambias los datos.',
      diagram: 'flowchart LR\n A["Concepto"] --> B["Ejemplo"] --> C["Prueba"] --> D["Resultado"]'
    };
  }

  function lessonIntroSlide(doc, module, info, number) {
    var diagram = info.diagram || 'flowchart LR\n A["Idea"] --> B["Ejemplo"] --> C["Práctica"]';
    var filePath = doc.path.split('/').map(encodeURIComponent).join('/');
    var moduleIcon = module.n === '00' ? 'compass' : module.n === '01' ? 'braces' : module.n === '02' ? 'git-branch' : module.n === '03' ? 'database' : module.n === '04' ? 'workflow' : module.n === '05' ? 'layers' : module.n === '06' ? 'network' : 'rocket';

    return '<section class="lesson-open-slide">' +
      '<div class="lesson-open-grid">' +
        '<div class="lesson-open-copy">' +
          '<div class="lesson-open-meta">' +
            '<span class="component-badge">' + icon(moduleIcon) + ' MÓDULO ' + module.n + '</span>' +
            '<span class="component-badge component-badge-muted">LECCIÓN ' + String(number).padStart(2, '0') + '</span>' +
          '</div>' +
          '<div class="eyebrow">NUEVO CONCEPTO · PYTHON 3</div>' +
          '<h2>' + esc(doc.title) + '</h2>' +
          '<p class="lesson-open-lede">' + esc(info.note || module.desc) + '</p>' +
          '<div class="lesson-open-tags">' +
            '<span>' + icon('eye') + ' VISUALIZA</span>' +
            '<span>' + icon('brain') + ' COMPRENDE</span>' +
            '<span>' + icon('code-2') + ' PRACTICA</span>' +
          '</div>' +
          '<a class="component-link" href="https://github.com/JEEM244/Guias/blob/main/' + filePath + '" target="_blank" rel="noopener">' +
            'Abrir material original ' + icon('external-link') +
          '</a>' +
        '</div>' +
        '<div class="lesson-open-visual">' +
          '<div class="visual-windowbar"><span class="window-dots"><i></i><i></i><i></i></span><span>MAPA DE LA LECCIÓN</span><span class="live-label">VISUAL</span></div>' +
          '<div class="lesson-open-diagram"><pre class="mermaid">' + esc(diagram) + '</pre></div>' +
          '<div class="lesson-open-caption"><span class="caption-icon">' + icon(info.icon || 'lightbulb') + '</span><span><small>IDEA CENTRAL</small><strong>' + esc(info.label || 'Comprende el concepto') + '</strong></span></div>' +
        '</div>' +
      '</div>' +
      '<div class="lesson-open-footer"><span>PYTHON LAB <b>/</b> APRENDER HACIENDO</span><span>DESLIZA O USA LAS FLECHAS ' + icon('arrow-right') + '</span></div>' +
    '</section>';
  }

  function renderPythonDocSlide(doc, module, info, number) {
    return '<section class="doc-slide">' +
      '<div class="doc-topline"><span>' + icon('file-code-2') + ' MÓDULO ' + module.n + ' · ' + esc(module.name.toUpperCase()) + '</span><span>ARCHIVO PYTHON · ' + String(number).padStart(2, '0') + '</span></div>' +
      '<div class="doc-title-row"><div><div class="eyebrow">EJEMPLO EJECUTABLE</div><h2>' + esc(doc.title) + '</h2></div><div class="page-mark">.PY</div></div>' +
      '<div class="lesson-layout">' +
        '<article class="lesson-copy">' +
          '<div class="python-intro-card"><span class="python-intro-icon">' + icon('terminal') + '</span><div><strong>Prueba este archivo</strong><p>Abre el código en VS Code, ejecútalo y modifica una parte para observar el cambio.</p></div></div>' +
          '<div class="python-source"><pre><code class="language-python">' + esc(doc.markdown) + '</code></pre></div>' +
        '</article>' +
        visualPanel(info, doc.path, number) +
      '</div>' +
    '</section>';
  }

  function lessonSummarySlide(doc, module, info, markdown, number) {
    var tokens = marked.lexer(markdown);
    var topics = [];
    tokens.forEach(function (token) {
      if (token.type === 'heading' && (token.depth === 2 || token.depth === 3) && token.text) {
        if (topics.indexOf(token.text) === -1) topics.push(token.text);
      }
    });

    if (!topics.length) topics.push(info.label || 'Idea principal');
    var iconNames = ['book-open', 'workflow', 'code-2', 'check-circle-2'];
    var cards = topics.slice(0, 4).map(function (topic, index) {
      return '<article class="summary-topic-card">' +
        '<span class="summary-topic-number">' + String(index + 1).padStart(2, '0') + '</span>' +
        '<span class="summary-topic-icon">' + icon(iconNames[index % iconNames.length]) + '</span>' +
        '<strong>' + esc(topic) + '</strong>' +
        '<small>' + (index === 0 ? 'Reconoce esta idea en la explicación.' : index === 1 ? 'Conéctala con el ejemplo visual.' : index === 2 ? 'Busca cómo aparece en el código.' : 'Comprueba que puedes explicarla.') + '</small>' +
      '</article>';
    }).join('');

    return '<section class="lesson-summary-slide">' +
      '<div class="summary-shell">' +
        '<div class="summary-heading">' +
          '<div class="component-badge">' + icon('bookmark-check') + ' CIERRE DE LECCIÓN · ' + module.n + '</div>' +
          '<div class="eyebrow">REPASO RÁPIDO</div>' +
          '<h2>Qué debes <span>llevarte.</span></h2>' +
          '<p>Antes de avanzar, asegúrate de reconocer estas partes de <strong>' + esc(doc.title) + '</strong>.</p>' +
        '</div>' +
        '<div class="summary-topic-grid">' + cards + '</div>' +
        '<div class="summary-practice-panel">' +
          '<div class="summary-practice-head"><span class="summary-practice-icon">' + icon('rocket') + '</span><div><small>MINI RETO</small><strong>Aprende haciendo</strong></div></div>' +
          '<div class="summary-steps">' +
            '<div><span>01</span><p>Abre el ejemplo en VS Code.</p></div>' +
            '<div><span>02</span><p>Cambia un dato o una instrucción.</p></div>' +
            '<div><span>03</span><p>Ejecuta y explica el resultado con tus palabras.</p></div>' +
          '</div>' +
        '</div>' +
        '<div class="summary-footer"><span>' + icon('graduation-cap') + ' MÓDULO ' + module.n + ' · LECCIÓN ' + String(number).padStart(2, '0') + '</span><span>SIGUE CON LA SIGUIENTE DIAPOSITIVA ' + icon('arrow-right') + '</span></div>' +
      '</div>' +
    '</section>';
  }

  function renderDocSlide(tokens, sectionTitle, doc, module, info, number) {
    var h3 = tokens.find(function (token) { return token.type === 'heading' && token.depth === 3; });
    var title = h3 ? h3.text : sectionTitle;
    var bodyTokens = tokens.filter(function (token) {
      return !(token.type === 'heading' && token.depth === 3 && token === h3);
    });
    var raw = bodyTokens.length ? marked.parser(bodyTokens) : '<p>Explora este concepto y conecta la idea con el ejemplo.</p>';
    var safe = DOMPurify.sanitize(raw);

    return '<section class="doc-slide"><div class="doc-topline"><span>' + icon('book-open') + ' MÓDULO ' + module.n + ' · ' + esc(module.name.toUpperCase()) + '</span><span>LECCIÓN ' + String(number).padStart(2,'0') + '</span></div><div class="doc-title-row"><div><div class="eyebrow">APRENDE · ENTIENDE · APLICA</div><h2>' + esc(title) + '</h2></div><div class="page-mark">' + String(number).padStart(2,'0') + '</div></div><div class="lesson-layout"><article class="lesson-copy"><div class="markdown-body">' + safe + '</div></article>' + visualPanel(info, doc.path, number) + '</div></section>';
  }

  function parseSlides(markdown, doc, module) {
    var tokens = marked.lexer(markdown);
    var title = doc.title;
    tokens = tokens.filter(function (token) {
      return !(token.type === 'heading' && token.depth === 1);
    });

    var groups = [];
    var current = [];
    var currentTitle = title;

    tokens.forEach(function (token) {
      if (token.type === 'heading' && token.depth === 2) {
        if (current.length) groups.push({ title: currentTitle, tokens: current });
        currentTitle = token.text;
        current = [];
      } else {
        current.push(token);
      }
    });
    if (current.length) groups.push({ title: currentTitle, tokens: current });
    if (!groups.length) groups = [{ title: title, tokens: tokens }];

    var info = visualInfo(doc);
    if (/\.py$/i.test(doc.path)) return [renderPythonDocSlide(doc, module, info, 1)];

    var output = [lessonIntro(doc, module, info)];
    var page = 1;
    groups.forEach(function (group) {
      var chunks = chunkTokens(group.tokens, 920, 4);
      chunks.forEach(function (chunk) {
        output.push(renderDocSlide(chunk, group.title, doc, module, info, page));
        page += 1;
      });
    });
    output.push(lessonRecap(doc, module, info));
    return output;
  }

  function fetchDocument(path) {
    var controller = new AbortController();
    var timeout = window.setTimeout(function () { controller.abort(); }, 15000);
    var url = new URL(path, document.baseURI).toString();

    return fetch(url, { signal: controller.signal, cache: 'no-cache' })
      .then(function (response) {
        if (!response.ok) throw new Error('HTTP ' + response.status + ' al cargar ' + path);
        return response.text();
      })
      .then(function (markdown) {
        return {
          path: path,
          markdown: markdown,
          title: (markdown.match(/^#\s+(.+)$/m) || [])[1] || path.split('/').pop().replace(/\.(md|py)$/i, '').replace(/^\d+_?/, '').replace(/_/g, ' ')
        };
      })
      .catch(function (error) {
        return { path: path, error: error.name === 'AbortError' ? 'La solicitud tardó demasiado.' : error.message };
      })
      .finally(function () { window.clearTimeout(timeout); });
  }

  function loadDocuments() {
    var queue = [];
    modules.forEach(function (module, moduleIndex) {
      module.files.forEach(function (path) { queue.push({ path: path, moduleIndex: moduleIndex }); });
    });

    var results = {};
    var cursor = 0;
    var completed = 0;

    function worker() {
      if (cursor >= queue.length) return Promise.resolve();
      var job = queue[cursor++];
      return fetchDocument(job.path).then(function (data) {
        results[job.path] = data;
        completed += 1;
        setLoading('CARGANDO ' + completed + ' / ' + totalFiles);
        return worker();
      });
    }

    var workers = [];
    for (var i = 0; i < Math.min(6, queue.length); i += 1) workers.push(worker());
    return Promise.all(workers).then(function () {
      return modules.map(function (module) {
        return module.files.map(function (path) { return results[path]; });
      });
    });
  }

  function errorSlide(data, module) {
    return '<section class="doc-slide"><div class="eyebrow error">DOCUMENTO NO DISPONIBLE</div><h2>' + esc(data.path.split('/').pop()) + '</h2><p>' + esc(data.error || 'No se pudo leer este archivo.') + '</p><a class="action-link" href="https://github.com/JEEM244/Guias/blob/main/' + data.path + '" target="_blank" rel="noopener">Abrir Markdown en GitHub ' + icon('external-link') + '</a></section>';
  }

  function decorateCodeBlocks(root) {
    var blocks = root.querySelectorAll ? root.querySelectorAll('.markdown-body pre:not([data-copy-ready])') : [];
    Array.prototype.forEach.call(blocks, function (pre) {
      pre.setAttribute('data-copy-ready', 'true');
      var code = pre.querySelector('code');
      if (!code) return;
      var button = document.createElement('button');
      button.type = 'button';
      button.className = 'code-copy';
      button.setAttribute('aria-label', 'Copiar código');
      button.innerHTML = '<i data-lucide="copy"></i><span>Copiar</span>';
      button.addEventListener('click', function () {
        var text = code.innerText || code.textContent || '';
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(text).then(function () {
            button.classList.add('copied');
            button.innerHTML = '<i data-lucide="check"></i><span>Copiado</span>';
            if (window.lucide && window.lucide.createIcons) window.lucide.createIcons({ root: button });
            window.setTimeout(function () {
              button.classList.remove('copied');
              button.innerHTML = '<i data-lucide="copy"></i><span>Copiar</span>';
              if (window.lucide && window.lucide.createIcons) window.lucide.createIcons({ root: button });
            }, 1500);
          }).catch(function () {
            button.querySelector('span').textContent = 'No disponible';
          });
        } else {
          button.querySelector('span').textContent = 'Sin permiso';
        }
      });
      pre.appendChild(button);
    });
  }

  function enhanceCodeBlocks(root) {
    if (!root || !root.querySelectorAll) return;
    var blocks = root.querySelectorAll('.lesson-copy pre');

    Array.prototype.forEach.call(blocks, function (pre) {
      if (pre.parentNode && pre.parentNode.classList.contains('code-card')) return;
      var code = pre.querySelector('code');
      var language = 'CÓDIGO';
      if (code && code.className) {
        var match = code.className.match(/language-([a-z0-9+#-]+)/i);
        if (match) language = match[1].toUpperCase();
      }

      var wrapper = document.createElement('div');
      wrapper.className = 'code-card';
      var toolbar = document.createElement('div');
      toolbar.className = 'code-toolbar';
      var label = document.createElement('span');
      label.className = 'code-language';
      label.textContent = language;
      var copyButton = document.createElement('button');
      copyButton.type = 'button';
      copyButton.className = 'copy-code-button';
      copyButton.setAttribute('aria-label', 'Copiar ejemplo de código');
      copyButton.textContent = 'COPIAR';
      copyButton.addEventListener('click', function () {
        var value = code ? code.textContent : pre.textContent;
        if (!window.navigator || !navigator.clipboard || !navigator.clipboard.writeText) {
          copyButton.textContent = 'NO DISPONIBLE';
          return;
        }
        navigator.clipboard.writeText(value).then(function () {
          copyButton.textContent = 'COPIADO';
          copyButton.classList.add('copied');
          window.setTimeout(function () {
            copyButton.textContent = 'COPIAR';
            copyButton.classList.remove('copied');
          }, 1400);
        }).catch(function () {
          copyButton.textContent = 'SELECCIONA EL CÓDIGO';
        });
      });

      toolbar.appendChild(label);
      toolbar.appendChild(copyButton);
      pre.parentNode.insertBefore(wrapper, pre);
      wrapper.appendChild(toolbar);
      wrapper.appendChild(pre);
    });
  }

  function activateVisuals(root) {
    root = root || document;
    decorateCodeBlocks(root);
    if (window.lucide && window.lucide.createIcons) {
      try { window.lucide.createIcons({ root: root, attrs: { 'stroke-width': 1.8 } }); } catch (error) {}
    }

    var detailNodes = root.querySelectorAll ? root.querySelectorAll('.diagram-details:not([data-toggle-ready])') : [];
    Array.prototype.forEach.call(detailNodes, function (details) {
      details.setAttribute('data-toggle-ready', 'true');
      details.addEventListener('toggle', function () {
        if (!details.open || !window.mermaid || !window.mermaid.run) return;
        var hiddenDiagrams = details.querySelectorAll('.mermaid:not([data-processed])');
        if (hiddenDiagrams.length) {
          window.mermaid.run({ nodes: hiddenDiagrams, suppressErrors: true }).then(function () {
            if (window.Reveal && window.Reveal.layout) window.Reveal.layout();
          }).catch(function () {});
        }
      });
    });

    if (window.mermaid && window.mermaid.run) {
      var diagrams = root.querySelectorAll ? root.querySelectorAll('.mermaid:not([data-processed])') : [];
      diagrams = Array.prototype.filter.call(diagrams, function (node) {
        var details = node.closest ? node.closest('details') : null;
        return !details || details.open;
      });
      if (diagrams.length) {
        window.mermaid.run({ nodes: diagrams, suppressErrors: true }).then(function () {
          if (window.Reveal && window.Reveal.layout) window.Reveal.layout();
        }).catch(function () {});
      }
    }
  }

  function updateCounter() {
    if (!window.Reveal || !Reveal.getState) return;
    var state = Reveal.getState();
    counter.textContent = 'DIAPOSITIVA ' + (state.indexh + 1) + ' / ' + Reveal.getTotalSlides();
    var active = Reveal.getCurrentSlide();
    if (active) activateVisuals(active);
  }

  function render(allDocuments) {
    var html = [cover()];
    var navigation = [];
    var failures = 0;

    modules.forEach(function (module, index) {
      html.push(moduleCover(module));
      navigation.push({ title: module.name, index: html.length - 1, number: module.n });

      allDocuments[index].forEach(function (doc) {
        var start = html.length;
        if (doc.error) {
          failures += 1;
          html.push(errorSlide(doc, module));
        } else {
          var info = visualInfo(doc);
          var lessonNumber = module.files.indexOf(doc.path) + 1;
          html.push(lessonIntroSlide(doc, module, info, lessonNumber));
          html = html.concat(parseSlides(doc.markdown, doc, module));
          html.push(lessonSummarySlide(doc, module, info, doc.markdown, lessonNumber));
        }
        navigation.push({ title: doc.title || doc.path.split('/').pop(), index: start, number: module.n });
      });
    });

    html.push('<section class="closing"><div class="closing-art">' + icon('trophy') + '</div><div class="eyebrow">FIN DEL RECORRIDO</div><h2>Ahora toca<br><span>construir.</span></h2><p class="lede">La programación se aprende escribiendo, probando y mejorando código. Abre los ejercicios y crea algo tuyo.</p><div class="tagline">SIGUE PRACTICANDO · PYTHON LAB</div></section>');

    slides.innerHTML = html.join('');
    list.innerHTML = navigation.map(function (item) {
      return '<button class="contents-item" data-index="' + item.index + '"><span>MÓDULO ' + item.number + '</span>' + esc(item.title) + '</button>';
    }).join('');

    Array.prototype.forEach.call(list.querySelectorAll('button'), function (button) {
      button.addEventListener('click', function () {
        Reveal.slide(Number(button.dataset.index));
        setContentsOpen(false);
      });
    });

    if (window.lucide && window.lucide.createIcons) {
      try { window.lucide.createIcons({ attrs: { 'stroke-width': 1.8 } }); } catch (error) {}
    }
    Reveal.sync();
    Reveal.slide(0, 0, 0);
    counter.textContent = Reveal.getTotalSlides() + ' DIAPOSITIVAS · 8 MÓDULOS' + (failures ? ' · ' + failures + ' ARCHIVOS CON ERROR' : '');
    updateCounter();
  }

  function setContentsOpen(open) {
    panel.classList.toggle('open', open);
    panel.setAttribute('aria-hidden', String(!open));
    document.getElementById('contents').setAttribute('aria-expanded', String(open));
  }

  document.getElementById('contents').addEventListener('click', function () {
    setContentsOpen(!panel.classList.contains('open'));
  });
  document.getElementById('closeContents').addEventListener('click', function () {
    setContentsOpen(false);
    document.getElementById('contents').focus();
  });
  document.addEventListener('keydown', function (event) {
    if (event.key === 'Escape') setContentsOpen(false);
  });

  if (!window.Reveal || !window.marked || !window.DOMPurify) {
    counter.textContent = 'ERROR DE LIBRERÍAS';
    slides.innerHTML = '<section class="loading"><div class="eyebrow error">NO SE PUDO INICIAR</div><h1>Falta una librería.</h1><p>Comprueba tu conexión y recarga la página.</p></section>';
    return;
  }

  if (window.mermaid && window.mermaid.initialize) {
    window.mermaid.initialize({
      startOnLoad: false,
      securityLevel: 'strict',
      theme: 'base',
      fontFamily: 'Manrope, sans-serif',
      flowchart: { curve: 'basis', htmlLabels: true, useMaxWidth: true, nodeSpacing: 36, rankSpacing: 44 },
      themeVariables: {
        darkMode: true,
        background: '#111821',
        primaryColor: '#1d3439',
        primaryTextColor: '#edf7f6',
        primaryBorderColor: '#61e4d2',
        lineColor: '#6b8793',
        secondaryColor: '#292a25',
        secondaryTextColor: '#f8ead8',
        secondaryBorderColor: '#ffb86b',
        tertiaryColor: '#202b35',
        tertiaryTextColor: '#edf2f7',
        tertiaryBorderColor: '#526675',
        fontSize: '15px'
      }
    });
  }

  Reveal.initialize({
    hash: true,
    slideNumber: false,
    controls: true,
    progress: true,
    center: false,
    transition: 'fade',
    backgroundTransition: 'fade',
    width: window.innerWidth,
    height: window.innerHeight,
    margin: 0,
    minScale: 1,
    maxScale: 1,
    keyboard: true,
    overview: true,
    touch: true,
    navigationMode: 'linear'
  }).then(function () {
    Reveal.on('slidechanged', updateCounter);
    Reveal.on('ready', updateCounter);
    setLoading('CARGANDO 0 / ' + totalFiles);
    return loadDocuments();
  }).then(render).catch(function (error) {
    counter.textContent = 'ERROR AL CARGAR';
    slides.innerHTML = '<section class="loading"><div class="eyebrow error">ERROR DE PRESENTACIÓN</div><h1>No se pudo preparar el curso.</h1><p>' + esc(error.message || error) + '</p></section>';
    Reveal.sync();
  });

  var resizeTimeout;
  window.addEventListener('resize', function () {
    window.clearTimeout(resizeTimeout);
    resizeTimeout = window.setTimeout(function () {
      Reveal.configure({ width: window.innerWidth, height: window.innerHeight });
      Reveal.layout();
    }, 120);
  });
})();