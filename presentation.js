/* Presentación Reveal.js: carga progresiva y robusta de las lecciones. */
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

  var slides = document.getElementById('slides');
  var list = document.getElementById('contentsList');
  var counter = document.getElementById('counter');
  var panel = document.getElementById('contentsPanel');
  var contentsButton = document.getElementById('contents');
  var closeButton = document.getElementById('closeContents');
  var totalFiles = modules.reduce(function (sum, module) { return sum + module.files.length; }, 0);

  function esc(value) {
    return String(value).replace(/[&<>"]/g, function (char) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[char];
    });
  }

  function setLoading(message) {
    counter.textContent = message;
    var paragraph = slides.querySelector('.loading p');
    if (paragraph) paragraph.textContent = message;
  }

  function cover() {
    return '<section class="cover"><div class="eyebrow">CURSO VISUAL · PYTHON 3</div><h1>Aprende<br><span style="color:var(--cyan)">Python</span><br>desde cero.</h1><p class="lede">Una presentación para entender cómo piensa un programa, escribir código y construir proyectos reales.</p><div class="tagline">8 MÓDULOS · TEORÍA · EJEMPLOS · PRÁCTICA</div><div class="hero-art"><svg viewBox="0 0 360 360" fill="none" xmlns="http://www.w3.org/2000/svg"><circle cx="180" cy="180" r="142" stroke="#61e4d2" stroke-opacity=".22" stroke-width="2"/><circle cx="180" cy="180" r="105" stroke="#ffb86b" stroke-opacity=".35" stroke-dasharray="5 10" stroke-width="2"/><rect x="91" y="91" width="178" height="178" rx="42" fill="#1b3038" stroke="#61e4d2" stroke-width="3"/><path d="M130 151h100M130 181h70M130 211h90" stroke="#61e4d2" stroke-width="9" stroke-linecap="round"/><circle cx="238" cy="151" r="7" fill="#ffb86b"/></svg></div></section>';
  }

  function moduleCover(module) {
    return '<section class="module-slide"><div class="eyebrow">MÓDULO ' + module.n + ' / 08</div><h2>' + esc(module.name) + '</h2><p class="lede">' + esc(module.desc) + '</p><div class="module-index">' + module.n + '</div></section>';
  }

  function parseSlides(markdown, title, path) {
    var tokens = marked.lexer(markdown);
    var groups = [];
    var current = [];

    tokens.forEach(function (token) {
      if (token.type === 'heading' && token.depth <= 2 && current.length) {
        groups.push(current);
        current = [token];
      } else {
        current.push(token);
      }
    });
    if (current.length) groups.push(current);
    if (!groups.length) groups = [tokens];

    return groups.map(function (group) {
      var heading = group.find(function (token) { return token.type === 'heading'; });
      var headingText = heading ? heading.text : title;
      var bodyTokens = group.slice();
      if (bodyTokens[0] && bodyTokens[0].type === 'heading') bodyTokens.shift();
      var raw = bodyTokens.length ? marked.parser(bodyTokens) : '';
      var safe = DOMPurify.sanitize(raw);
      return '<section class="doc-slide"><div class="eyebrow">LECCIÓN · ' + esc(path.split('/')[0].replace(/_/g, ' ')) + '</div><h2>' + esc(headingText) + '</h2><div class="markdown-body">' + safe + '</div></section>';
    });
  }

  function fetchDocument(path) {
    var controller = new AbortController();
    var timeout = window.setTimeout(function () { controller.abort(); }, 15000);
    // Los Markdown se solicitan desde GitHub Pages (mismo origen), no desde raw.githubusercontent.com.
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
      .finally(function () {
        window.clearTimeout(timeout);
      });
  }

  function loadDocuments() {
    var queue = [];
    modules.forEach(function (module, moduleIndex) {
      module.files.forEach(function (path) {
        queue.push({ path: path, moduleIndex: moduleIndex });
      });
    });

    var results = {};
    var cursor = 0;
    var completed = 0;

    function worker() {
      if (cursor >= queue.length) return Promise.resolve();
      var job = queue[cursor++];
      return fetchDocument(job.path).then(function (documentData) {
        results[job.path] = documentData;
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

  function errorSlide(documentData) {
    return '<section class="doc-slide"><div class="eyebrow error">DOCUMENTO NO DISPONIBLE</div><h2>' + esc(documentData.path.split('/').pop()) + '</h2><p>' + esc(documentData.error || 'No se pudo leer este archivo.') + '</p><p><a href="https://github.com/JEEM244/Guias/blob/main/' + documentData.path + '" target="_blank" rel="noopener">Abrir Markdown en GitHub</a></p></section>';
  }

  function render(allDocuments) {
    var html = [cover()];
    var navigation = [];

    modules.forEach(function (module, index) {
      html.push(moduleCover(module));
      navigation.push({ title: module.name, index: html.length - 1, number: module.n });

      allDocuments[index].forEach(function (documentData) {
        var start = html.length;
        if (documentData.error) {
          html = html.concat(errorSlide(documentData));
        } else {
          html = html.concat(parseSlides(documentData.markdown, documentData.title, documentData.path));
        }
        navigation.push({ title: documentData.title || documentData.path.split('/').pop(), index: start, number: module.n });
      });
    });

    html.push('<section class="closing"><div class="eyebrow">FIN DEL RECORRIDO</div><h2>Ahora toca<br><span style="color:var(--cyan)">construir.</span></h2><p class="lede">La programación se aprende escribiendo, rompiendo y mejorando código. El siguiente paso es abrir los ejercicios y hacerlos tuyos.</p><div class="tagline">SIGUE PRACTICANDO · PYTHON LAB</div></section>');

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

    Reveal.sync();
    Reveal.slide(0, 0, 0);
    counter.textContent = Reveal.getTotalSlides() + ' DIAPOSITIVAS · 8 MÓDULOS';
  }

  function updateCounter() {
    var state = Reveal.getState();
    counter.textContent = 'DIAPOSITIVA ' + (state.indexh + 1) + ' / ' + Reveal.getTotalSlides();
  }

  contentsButton.addEventListener('click', function () { panel.classList.toggle('open'); });
  closeButton.addEventListener('click', function () { panel.classList.remove('open'); });
  document.addEventListener('keydown', function (event) {
    if (event.key === 'Escape') panel.classList.remove('open');
  });

  if (!window.Reveal || !window.marked || !window.DOMPurify) {
    counter.textContent = 'ERROR DE LIBRERÍAS';
    slides.innerHTML = '<section class="loading"><div class="eyebrow error">NO SE PUDO INICIAR</div><h1>Falta una librería.</h1><p>Comprueba tu conexión y recarga la página. También puedes abrir el repositorio en GitHub.</p></section>';
    return;
  }

  // Reveal se inicia antes de descargar los documentos para que nunca quede la pantalla vacía.
  Reveal.initialize({
    hash: true,
    slideNumber: 'c/t',
    controls: true,
    progress: true,
    center: false,
    transition: 'fade',
    backgroundTransition: 'fade',
    width: 1280,
    height: 720,
    margin: 0.04,
    minScale: 0.2,
    maxScale: 1.5,
    keyboard: true,
    overview: true
  }).then(function () {
    Reveal.on('slidechanged', updateCounter);
    setLoading('CARGANDO 0 / ' + totalFiles);
    return loadDocuments();
  }).then(render).catch(function (error) {
    counter.textContent = 'ERROR AL CARGAR';
    slides.innerHTML = '<section class="loading"><div class="eyebrow error">ERROR DE PRESENTACIÓN</div><h1>No se pudo preparar el curso.</h1><p>' + esc(error.message || error) + '</p><p>Recarga la página o abre el repositorio desde el botón superior.</p></section>';
    Reveal.sync();
  });
})();