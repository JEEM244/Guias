# 02. ¿Cómo funciona Python?

## 1. Del código a la ejecución

Un archivo de Python contiene código fuente: instrucciones escritas por el programador. Para ejecutarlas, Python realiza varios pasos internos.

En CPython, el proceso general es:

1. El intérprete lee el código fuente.
2. Comprueba su estructura y lo analiza.
3. Lo compila a bytecode.
4. La máquina virtual de Python ejecuta ese bytecode.

El bytecode es una representación intermedia de las instrucciones. No es lo mismo que el archivo fuente ni que las instrucciones nativas del procesador.

## 2. El intérprete

El intérprete es el programa que procesa y ejecuta código Python. La instalación habitual incluye el intérprete y la biblioteca estándar; también suele incluir herramientas como `pip`.

## 3. Comprobar Python en Windows

Abre PowerShell o la terminal integrada de VS Code:

```powershell
python --version
```

En algunas instalaciones también funciona:

```powershell
py --version
```

La terminal debe mostrar la versión disponible.

## 4. Modo interactivo

Al ejecutar `python` sin indicar un archivo, se puede abrir el intérprete interactivo:

```text
>>> print("Hola desde Python")
Hola desde Python
```

Este modo es útil para probar expresiones pequeñas. Para salir, escribe `exit()`.

## 5. Archivos .py

Los programas se guardan normalmente con la extensión `.py`.

Ejemplo: `mi_programa.py`.

Para ejecutarlo desde la terminal:

```powershell
python mi_programa.py
```

La terminal debe estar ubicada en la carpeta del archivo o se debe proporcionar su ruta.

## 6. ¿Qué es PATH?

PATH es una variable de entorno del sistema operativo que contiene carpetas donde se buscan programas ejecutables. Cuando Python está correctamente agregado a PATH, puedes escribir `python` desde distintas carpetas sin escribir la ruta completa.

Si el comando no funciona, revisa la instalación y la configuración de PATH.

## 7. ¿Qué es pip?

`pip` es una herramienta para instalar y administrar paquetes de Python.

Consultar su versión:

```powershell
python -m pip --version
```

Instalar un paquete:

```powershell
python -m pip install nombre_paquete
```

No necesitas instalar paquetes externos para comenzar esta guía.

## 8. Modo interactivo frente a archivos

| Modo | Cuándo conviene |
|---|---|
| Interactivo | Probar una expresión o idea rápida |
| Archivo `.py` | Crear programas, ejercicios y proyectos |

## 9. Ejercicios

1. Comprueba la versión de Python.
2. Abre el modo interactivo y muestra un mensaje.
3. Crea un archivo `prueba.py`.
4. Ejecútalo desde la terminal.
5. Consulta la versión de pip.

## 10. Resumen

El intérprete procesa los programas de Python. Podemos probar instrucciones en modo interactivo o guardar programas en archivos `.py` y ejecutarlos desde la terminal.
