# Listas

Una lista guarda varios elementos en un orden y permite modificarlos. Se crea con corchetes.

```python
frutas = ["manzana", "pera", "uva"]
numeros = [10, 20, 30]
mixta = ["Ana", 16, True]
```

## Acceso y modificación

```python
frutas = ["manzana", "pera", "uva"]
print(frutas[0])
frutas[1] = "naranja"
print(frutas)
```

Los índices comienzan en 0. Un índice fuera del rango produce `IndexError`.

## Métodos principales

- `append(x)`: agrega al final.
- `extend(iterable)`: agrega varios elementos.
- `insert(i, x)`: inserta en una posición.
- `remove(x)`: elimina la primera coincidencia.
- `pop(i)`: elimina y devuelve un elemento.
- `clear()`: vacía la lista.
- `index(x)`: busca la posición.
- `count(x)`: cuenta coincidencias.
- `sort()`: ordena la lista en el lugar.
- `reverse()`: invierte el orden en el lugar.
- `copy()`: crea una copia superficial.

```python
tareas = ["estudiar", "practicar"]
tareas.append("descansar")
tareas.remove("practicar")
print(tareas)
```

## Recorrer listas

```python
for tarea in tareas:
    print(tarea)

for indice, tarea in enumerate(tareas):
    print(indice, tarea)
```

## Slicing y operaciones

```python
numeros = [2, 4, 6, 8, 10]
print(numeros[1:4])
print(len(numeros))
print(6 in numeros)
print(numeros + [12, 14])
```

## Referencias y copias

Asignar una lista a otra variable no la copia:

```python
original = [1, 2, 3]
referencia = original
referencia.append(4)
print(original)  # También cambia
```

Para una copia superficial usa `copy()` o slicing:

```python
copia = original.copy()
```

Si hay listas u objetos mutables dentro de otras estructuras, una copia superficial sigue compartiendo los elementos internos. Para copias profundas existe `copy.deepcopy()`.

## Comprensiones de listas

Forma compacta de crear una lista:

```python
cuadrados = [numero ** 2 for numero in range(1, 6)]
pares = [numero for numero in range(10) if numero % 2 == 0]
```

Primero domina los ciclos normales; usa comprensiones cuando mejoren la claridad.

## Práctica

1. Crea una lista de cinco videojuegos y recórrela.
2. Agrega, cambia y elimina elementos.
3. Calcula suma, promedio, mínimo y máximo de una lista numérica.
4. Crea una lista nueva con los números pares.
5. Elimina duplicados conservando el orden (sin usar conjuntos).
