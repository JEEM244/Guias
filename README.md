# Guía de Python desde cero

Guía práctica en español para aprender Python desde los fundamentos hasta desarrollar proyectos propios. Está organizada en módulos progresivos: primero se entiende cada concepto, después se practica y finalmente se integra en programas.

## Cómo estudiar

1. Sigue el orden numérico de las carpetas y archivos.
2. Lee la explicación y ejecuta los ejemplos en Visual Studio Code.
3. Antes de ejecutar un ejemplo, intenta predecir su resultado.
4. Resuelve los ejercicios por tu cuenta y modifica los programas.
5. Guarda tus soluciones en archivos separados para conservar los ejemplos originales.

## Requisitos

- Python 3 instalado.
- Visual Studio Code.
- Extensión **Python** de Microsoft.
- **Pylance** recomendado.

Comprueba Python desde la terminal:

```powershell
python --version
```

Ejecuta un archivo:

```powershell
python nombre_del_archivo.py
```

## Ruta de aprendizaje

| Módulo | Contenido |
|---|---|
| [00 - Preparación](00_PREPARACION/) | Programación, Python, intérprete, entorno y primer programa |
| [01 - Fundamentos](01_FUNDAMENTOS/) | Sintaxis, variables, tipos de datos, operadores y entrada/salida |
| [02 - Lógica](02_LOGICA/) | Condiciones, ciclos y control del flujo |
| [03 - Estructuras de datos](03_ESTRUCTURAS_DE_DATOS/) | Cadenas, listas, tuplas, diccionarios y conjuntos |
| [04 - Funciones](04_FUNCIONES/) | Funciones, parámetros, retorno, alcance y módulos |
| [05 - Python intermedio](05_PYTHON_INTERMEDIO/) | Excepciones, archivos, comprensiones y programación orientada a objetos |
| [06 - Aplicaciones](06_APLICACIONES/) | Automatización, datos, bases de datos y APIs |
| [07 - Proyectos](07_PROYECTOS/) | Calculadora, tareas, inventario, análisis CSV y proyecto final |

## Estructura

Cada módulo contiene explicaciones en Markdown (`.md`) y, cuando corresponda, ejemplos o ejercicios ejecutables en Python (`.py`).

La guía se construye de forma progresiva. No es necesario instalar bibliotecas externas para comenzar; cuando un tema las necesite, se explicará qué hacen y cómo instalarlas. Los módulos de aplicaciones incluyen SQLite, APIs, automatización y pruebas.

## Convenciones

- Los ejemplos pequeños muestran un concepto a la vez.
- Los ejemplos integradores combinan conceptos anteriores.
- Los ejercicios no dependen de soluciones ocultas.
- Los términos técnicos se explican antes de utilizarlos de forma avanzada.

## Estado

La ruta principal ya está organizada desde cero hasta proyectos integradores. El material puede ampliarse con prácticas adicionales, soluciones comentadas y proyectos más grandes.


## Aula visual

El repositorio también incluye una página web interactiva para estudiar la guía:

- `index.html`: carga de la presentación.
- `presentation.css`: diseño visual, componentes HTML/CSS y adaptación a pantallas.
- `presentation.js`: generación de diapositivas, navegación y escenas explicativas.
- Reveal.js controla la presentación; Mermaid dibuja diagramas y Lucide aporta iconos.

La página obtiene el contenido de los archivos Markdown directamente desde la rama `main`. Por eso, cuando actualices una lección, el sitio mostrará el nuevo contenido al recargar.

### Publicar con GitHub Pages

1. Abre **Settings** del repositorio.
2. Entra en **Pages**.
3. En **Build and deployment**, en **Source**, selecciona **GitHub Actions**.
4. Guarda los cambios.
5. Abre la pestaña **Actions**, selecciona **Deploy Python Lab to GitHub Pages** y ejecuta **Run workflow** si el primer despliegue no se inició automáticamente.

Cuando GitHub termine la publicación, la página estará disponible en:

`https://jeem244.github.io/Guias/`

La primera carga requiere conexión a internet porque el sitio descarga las lecciones desde GitHub y utiliza las bibliotecas Markdown desde CDN.

### Probar en tu computadora

Después de clonar o descargar el repositorio, abre una terminal dentro de su carpeta y ejecuta:

```powershell
python -m http.server 8000
```

Abre `http://localhost:8000` en el navegador. No abras `index.html` haciendo doble clic: el servidor local permite que el navegador cargue los archivos Markdown como corresponde.


### Cómo se estudia en Python Lab

Cada lección se presenta como una clase por diapositivas:

- Portada para ubicar el tema.
- Mapa visual del concepto.
- Pantallas de explicación divididas en partes pequeñas.
- Ejemplos de código en pantallas separadas, con botón para copiar.
- Resumen final y comprobación rápida cuando la lección incluye una pregunta.

Usa los botones **Anterior** y **Siguiente** o las flechas izquierda y derecha del teclado. Las ilustraciones se dibujan en SVG y cambian según el tema de la diapositiva. El texto completo sigue viniendo de los archivos Markdown originales.


## Referencias visuales y tecnología

La interfaz toma como referencia patrones de componentes y diseño de:

- [Flowbite](https://github.com/themesberg/flowbite): tarjetas, paneles, botones y componentes HTML con patrones accesibles.
- [shadcn/ui](https://github.com/shadcn-ui/ui) y [Radix Themes](https://github.com/radix-ui/themes): tokens visuales, estados, contraste y consistencia.
- [Magic UI](https://github.com/magicuidesign/magicui): detalles de composición y movimiento, adaptados con CSS ligero.
- [Lucide](https://github.com/lucide-icons/lucide): iconografía SVG.
- [Mermaid](https://github.com/mermaid-js/mermaid): diagramas de flujo y relaciones entre conceptos.

Los patrones visuales se adaptan a HTML, CSS y JavaScript nativos. No se agregan React, Tailwind ni dependencias de compilación: la página sigue siendo estática y compatible con GitHub Pages.

## Juegos y experimentos

El repositorio también contiene proyectos interactivos independientes de la ruta de Python:

- [Neon Drift — juego arcade de carreras 3D](08_JUEGOS/drift-3d/): creado con Three.js. Incluye pista cerrada, cámara detrás del auto, controles de teclado y táctiles, derrapes, humo y puntuación.
- [Abrir Neon Drift en GitHub Pages](https://jeem244.github.io/Guias/08_JUEGOS/drift-3d/).

Para conocer los controles y ejecutar el juego localmente, consulta el [README de Neon Drift](08_JUEGOS/drift-3d/README.md).