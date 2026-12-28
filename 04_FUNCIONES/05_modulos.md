# Módulos y paquetes

Un módulo es un archivo Python que contiene código reutilizable. Un paquete organiza módulos en carpetas.

## import

Supón que tienes `matematicas.py`:

```python
def doble(numero):
    return numero * 2
```

Desde otro archivo de la misma carpeta:

```python
import matematicas
print(matematicas.doble(5))
```

También puedes importar nombres concretos:

```python
from matematicas import doble
print(doble(5))
```

Puedes asignar un alias:

```python
import math as matematicas
print(matematicas.sqrt(25))
```

Evita `from modulo import *`: puede ocultar de dónde viene cada nombre.

## Módulos estándar

Python incluye muchos módulos:
- `math`: operaciones matemáticas.
- `random`: selección y generación pseudoaleatoria.
- `datetime`: fechas y horas.
- `pathlib`: rutas de archivos.
- `os`: interacción con el sistema operativo.
- `json`: lectura y escritura JSON.
- `csv`: archivos CSV.

Ejemplo:

```python
from pathlib import Path

ruta = Path("datos") / "archivo.txt"
print(ruta)
```

## Punto de entrada

```python
def main():
    print("Programa iniciado")

if __name__ == "__main__":
    main()
```

Esto permite que el archivo se ejecute como programa principal sin iniciar automáticamente `main()` cuando se importa desde otro módulo.

## Paquetes

Una carpeta puede agrupar módulos relacionados. En proyectos reales conviene separar lógica, interfaz y acceso a datos.

## Errores de importación

- El archivo no está en una ruta que Python busca.
- El nombre del archivo coincide con un módulo estándar (por ejemplo, llamar `random.py` a tu archivo).
- Hay errores de sintaxis en el módulo importado.
- Existe una importación circular.

No llames a tus archivos `json.py`, `random.py`, `email.py` o `math.py`.
