# Herramientas de la biblioteca estándar

## math

```python
import math
print(math.sqrt(81))
print(math.pi)
print(math.ceil(4.2))
print(math.floor(4.8))
```

## random

```python
import random
print(random.randint(1, 10))
print(random.choice(["A", "B", "C"]))
```

Los resultados de `random` son pseudoaleatorios y no deben usarse para contraseñas o seguridad. Para ello existe el módulo `secrets`.

## statistics

```python
import statistics

datos = [10, 8, 9, 10, 7]
print(statistics.mean(datos))
print(statistics.median(datos))
```

## logging

Permite registrar información del funcionamiento de un programa.

```python
import logging

logging.basicConfig(level=logging.INFO)
logging.info("Aplicación iniciada")
logging.warning("Este es un aviso")
```

En aplicaciones reales conviene usar niveles adecuados y evitar registrar contraseñas, tokens o datos privados.
