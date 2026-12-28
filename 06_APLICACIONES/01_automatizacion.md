# Automatización y sistema de archivos

Python puede automatizar tareas repetitivas como organizar archivos, generar reportes y procesar carpetas.

## pathlib

```python
from pathlib import Path

carpeta = Path("documentos")
for archivo in carpeta.glob("*.txt"):
    print(archivo.name, archivo.stat().st_size)
```

`glob()` busca patrones en una carpeta; `rglob()` también recorre subcarpetas.

## Crear carpetas y mover archivos

```python
from pathlib import Path
import shutil

origen = Path("entrada.txt")
destino = Path("archivados") / origen.name
destino.parent.mkdir(exist_ok=True)
if origen.exists():
    shutil.move(str(origen), str(destino))
```

Prueba primero con una carpeta de práctica y copias de archivos. Una automatización mal configurada puede mover o reemplazar información importante.

## Fechas

```python
from datetime import datetime, date, timedelta

ahora = datetime.now()
hoy = date.today()
manana = hoy + timedelta(days=1)
print(ahora.strftime("%d/%m/%Y %H:%M"))
```

## Expresiones regulares

El módulo `re` busca patrones en texto.

```python
import re

texto = "Pedido #1234"
resultado = re.search(r"\d+", texto)
if resultado:
    print(resultado.group())
```

Las expresiones regulares son potentes; para validar datos complejos, define claramente el formato que aceptas.

## Argumentos de terminal

`argparse` permite crear programas configurables desde la terminal.

```python
import argparse

parser = argparse.ArgumentParser(description="Saluda a una persona")
parser.add_argument("nombre")
args = parser.parse_args()
print(f"Hola, {args.nombre}")
```

Ejecuta: `python saludo.py Alex`.
