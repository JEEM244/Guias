# Elegir y recorrer estructuras

## Comparación rápida

| Estructura | Orden | Modificable | Duplicados | Acceso típico |
|---|---|---|---|---|
| `str` | Sí | No | Sí | Índice |
| `list` | Sí | Sí | Sí | Índice |
| `tuple` | Sí | No | Sí | Índice |
| `dict` | Inserción | Sí | Claves únicas | Clave |
| `set` | No posicional | Sí | No | Pertenencia |

## Elegir según el problema

- Lista: colección ordenada que cambiará.
- Tupla: grupo de valores que no necesita cambiar.
- Diccionario: buscar datos mediante una clave.
- Conjunto: valores únicos o comparaciones entre grupos.
- Cadena: texto.

## Recorridos

```python
lenguajes = ["Python", "JavaScript", "C#"]

for lenguaje in lenguajes:
    print(lenguaje)

for indice, lenguaje in enumerate(lenguajes, start=1):
    print(indice, lenguaje)
```

Para recorrer dos secuencias al mismo tiempo:

```python
nombres = ["Ana", "Luis"]
edades = [16, 17]

for nombre, edad in zip(nombres, edades):
    print(nombre, edad)
```

`zip()` termina cuando se acaba la secuencia más corta.

## Ordenar sin modificar la lista original

`sorted(iterable)` devuelve una nueva lista ordenada. `list.sort()` modifica la lista existente.

```python
numeros = [8, 2, 5]
ordenados = sorted(numeros)
print(ordenados)
print(numeros)
```

## Mutabilidad

Los tipos mutables pueden cambiar después de crearse (listas, diccionarios y conjuntos). Los inmutables no cambian en el mismo objeto (números, cadenas y tuplas, aunque una tupla puede contener objetos mutables).

Entender esto ayuda a evitar errores al pasar estructuras a funciones o compartir referencias.
