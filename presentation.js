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

  function visualPanel(info, path, pageNumber) {
    var diagram = info.diagram || 'flowchart LR\n A["Idea"] --> B["Concepto"] --> C["Ejemplo"] --> D["Práctica"]';
    return '<aside class="visual-rail">' +
      '<div class="concept-card"><div class="concept-icon">' + icon(info.icon || 'lightbulb') + '</div><div><span class="card-kicker">IDEA CLAVE</span><h3>' + esc(info.label || 'Entiende el concepto') + '</h3></div><p>' + esc(info.note || 'Conecta la explicación con un ejemplo práctico.') + '</p></div>' +
      '<div class="diagram-card"><div class="diagram-heading"><div><span class="card-kicker">MAPA VISUAL</span><h3>Así se conecta</h3></div><span class="diagram-dots"><i></i><i></i><i></i></span></div><div class="diagram-canvas"><pre class="mermaid">' + esc(diagram) + '</pre></div><div class="diagram-foot"><span>' + icon('git-branch') + ' DIAGRAMA DE CONCEPTO</span><span>PY · ' + esc(path.split('/').pop().replace('.md','').slice(0,10).toUpperCase()) + '</span></div></div>' +
      '<div class="practice-nudge"><span class="nudge-icon">' + icon('mouse-pointer-click') + '</span><div><strong>Hazlo tuyo</strong><p>Lee el ejemplo, ejecútalo y modifica un valor para ver qué cambia.</p></div></div>' +
      '</aside>';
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

    var info = visuals[doc.path.split('/').pop()] || {
      icon:'lightbulb',
      label:'Comprende y practica',
      note:'Identifica la idea principal, observa el ejemplo y prueba qué pasa cuando cambias los datos.',
      diagram:'flowchart LR\n A["Concepto"] --> B["Ejemplo"] --> C["Prueba"] --> D["Resultado"]'
    };

    var output = [];
    var page = 1;
    groups.forEach(function (group) {
      var chunks = chunkTokens(group.tokens, 1150, 5);
      chunks.forEach(function (chunk) {
        output.push(renderDocSlide(chunk, group.title, doc, module, info, page));
        page += 1;
      });
    });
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
          title: (markdown.match(/^#\s+(.+)$/m) || [])[1] || path.split('/').pop().replace('.md', '').replace(/_/g, ' ')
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

  function activateVisuals(root) {
    root = root || document;
    if (window.lucide && window.lucide.createIcons) {
      try { window.lucide.createIcons({ root: root, attrs: { 'stroke-width': 1.8 } }); } catch (error) {}
    }

    if (window.mermaid && window.mermaid.run) {
      var diagrams = root.querySelectorAll ? root.querySelectorAll('.mermaid:not([data-processed])') : [];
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
          html = html.concat(parseSlides(doc.markdown, doc, module));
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
        panel.classList.remove('open');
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

  document.getElementById('contents').addEventListener('click', function () { panel.classList.toggle('open'); });
  document.getElementById('closeContents').addEventListener('click', function () { panel.classList.remove('open'); });
  document.addEventListener('keydown', function (event) {
    if (event.key === 'Escape') panel.classList.remove('open');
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