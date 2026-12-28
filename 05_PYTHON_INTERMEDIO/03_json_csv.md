# JSON y CSV

Son formatos comunes para guardar e intercambiar datos.

## JSON

JSON representa objetos, arreglos, cadenas, números, booleanos y valores nulos. En Python se trabaja con el módulo `json`.

```python
import json

persona = {
    "nombre": "Ana",
    "edad": 17,
    "activo": True,
    "materias": ["Python", "Matemáticas"]
}

texto = json.dumps(persona, ensure_ascii=False, indent=4)
print(texto)

recuperado = json.loads(texto)
print(recuperado["nombre"])
```

Para archivos:

```python
with open("persona.json", "w", encoding="utf-8") as archivo:
    json.dump(persona, archivo, ensure_ascii=False, indent=4)

with open("persona.json", encoding="utf-8") as archivo:
    datos = json.load(archivo)
```

JSON no conserva todos los tipos específicos de Python; por ejemplo, una tupla se convierte en arreglo.

## CSV

CSV guarda datos tabulares. Usa el módulo `csv`, que maneja correctamente comillas y separadores.

```python
import csv

filas = [
    ["nombre", "puntos"],
    ["Ana", 90],
    ["Luis", 85]
]

with open("puntos.csv", "w", newline="", encoding="utf-8") as archivo:
    escritor = csv.writer(archivo)
    escritor.writerows(filas)
```

Leer filas:

```python
with open("puntos.csv", newline="", encoding="utf-8") as archivo:
    lector = csv.reader(archivo)
    for fila in lector:
        print(fila)
```

Con encabezados puedes utilizar `csv.DictReader` y `csv.DictWriter`.

## ¿Cuál usar?

- CSV: tablas sencillas que se abren fácilmente en Excel.
- JSON: datos estructurados, anidados o usados por APIs.

## Práctica

Crea un registro de videojuegos con título, plataforma y horas jugadas. Guarda los datos en JSON y genera un CSV con los campos principales.
