# 03. Preparación del entorno de trabajo

## 1. Herramientas

Para esta guía utilizaremos:
- Python 3.
- Visual Studio Code.
- Extensión **Python** de Microsoft.
- **Pylance**, recomendado para análisis y autocompletado.

Python ejecuta los programas. Visual Studio Code es el editor donde escribimos, organizamos y depuramos el código.

## 2. Comprobar la instalación

En PowerShell:

```powershell
python --version
python -m pip --version
```

Si el primer comando muestra una versión, el intérprete está disponible desde esa terminal.

## 3. Preparar Visual Studio Code

1. Abre VS Code.
2. Entra en Extensiones.
3. Busca e instala **Python**, publicado por Microsoft.
4. Busca e instala **Pylance**, también de Microsoft.

La extensión Python integra ejecución y depuración. Pylance aporta análisis estático, autocompletado y advertencias.

## 4. Crear la carpeta de trabajo

En PowerShell:

```powershell
mkdir GUIA-PYTHON
cd GUIA-PYTHON
code .
```

`code .` abre la carpeta actual en VS Code. Si el comando no está disponible, abre VS Code manualmente y utiliza **Archivo > Abrir carpeta**.

## 5. Seleccionar el intérprete

1. Abre la paleta de comandos con `Ctrl + Shift + P`.
2. Busca `Python: Select Interpreter`.
3. Selecciona la instalación de Python que deseas utilizar.
4. Comprueba que la versión seleccionada sea la esperada.

El editor y la terminal pueden utilizar intérpretes distintos si no se configura correctamente el entorno; revisa ambos cuando algo no funcione.

## 6. Crear y ejecutar un archivo

Crea `hola.py` y escribe:

```python
print("Hola desde VS Code")
```

Guarda el archivo y ejecuta desde la terminal integrada:

```powershell
python hola.py
```

También puedes utilizar el botón de ejecución de Python que aparece en el editor.

## 7. Depurador y puntos de interrupción

El depurador permite pausar el programa y observar qué sucede.

1. Abre un archivo Python.
2. Haz clic junto al número de una línea para colocar un breakpoint.
3. Abre **Run and Debug**.
4. Inicia la depuración.
5. Observa las variables y avanza paso a paso.

Un breakpoint no corrige el programa: solamente pausa su ejecución para que puedas investigar.

## 8. Markdown y Python

Esta guía utiliza dos tipos de archivo:

- `.md`: teoría, explicaciones, tablas y ejercicios.
- `.py`: código ejecutable.

Mantenerlos separados ayuda a estudiar sin mezclar documentación con programas.

## 9. Estructura inicial

```text
GUIA-PYTHON/
├── README.md
├── 00_PREPARACION/
└── 01_FUNDAMENTOS/
```

## 10. Ejercicios

1. Abre la carpeta de la guía en VS Code.
2. Comprueba el intérprete seleccionado.
3. Crea y ejecuta un archivo Python.
4. Coloca un breakpoint y observa la ejecución.
5. Explica la diferencia entre un archivo `.md` y uno `.py`.

## 11. Resumen

El entorno combina Python, que ejecuta el código, y VS Code, que permite escribirlo, organizarlo y depurarlo.
