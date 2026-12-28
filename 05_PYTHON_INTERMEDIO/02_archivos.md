# Archivos y rutas

Python puede leer y escribir archivos para conservar datos entre ejecuciones.

## pathlib

`Path` representa rutas de forma cómoda y multiplataforma.

```python
from pathlib import Path

ruta = Path("datos") / "notas.txt"
print(ruta.name)
print(ruta.suffix)
print(ruta.exists())
```

## Abrir archivos

La forma recomendada es `with open(...)`, porque cierra el archivo automáticamente.

```python
with open("notas.txt", "w", encoding="utf-8") as archivo:
    archivo.write("Estoy aprendiendo Python\n")
```

Modos frecuentes:
- `"r"`: leer; falla si no existe.
- `"w"`: escribir desde cero; reemplaza contenido.
- `"a"`: agregar al final.
- `"x"`: crear; falla si ya existe.
- `"b"`: modo binario, se combina con otros modos.
- `"+"`: lectura y escritura.

## Leer

```python
with open("notas.txt", "r", encoding="utf-8") as archivo:
    contenido = archivo.read()

print(contenido)
```

Para archivos grandes, recorre línea por línea:

```python
with open("notas.txt", encoding="utf-8") as archivo:
    for linea in archivo:
        print(linea.rstrip())
```

## pathlib para crear y consultar

```python
from pathlib import Path

carpeta = Path("datos")
carpeta.mkdir(exist_ok=True)
archivo = carpeta / "registro.txt"
archivo.write_text("Registro de prueba", encoding="utf-8")
print(archivo.read_text(encoding="utf-8"))
```

## Buenas prácticas

- Especifica `encoding="utf-8"` para texto.
- No sobrescribas archivos importantes sin comprobarlo.
- Maneja `FileNotFoundError` y `PermissionError` cuando corresponda.
- Separa rutas de datos de la lógica del programa.
