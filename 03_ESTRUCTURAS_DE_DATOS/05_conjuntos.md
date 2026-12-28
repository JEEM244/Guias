# Conjuntos (set)

Un conjunto guarda elementos únicos y no representa un orden posicional. Se crea con llaves o con `set()`.

```python
numeros = {1, 2, 2, 3}
print(numeros)  # El duplicado desaparece

vacio = set()   # {} crea un diccionario vacío
```

Los elementos deben ser hashables. No puedes incluir una lista como elemento de un conjunto.

## Operaciones

- `add(x)`: agrega un elemento.
- `update(iterable)`: agrega varios.
- `remove(x)`: elimina; produce error si no existe.
- `discard(x)`: elimina sin error si no existe.
- `pop()`: elimina y devuelve un elemento arbitrario.
- `clear()`: vacía el conjunto.

## Operaciones matemáticas

```python
a = {"Python", "Java", "C#"}
b = {"Python", "JavaScript", "C#"}

print(a | b)  # Unión
print(a & b)  # Intersección
print(a - b)  # Diferencia
print(a ^ b)  # Diferencia simétrica
```

También puedes usar métodos como `union()`, `intersection()`, `difference()` y `symmetric_difference()`.

## Pertenencia y uso

`in` permite comprobar si un elemento está en el conjunto. Los conjuntos son útiles para eliminar duplicados, comparar grupos y consultar pertenencia.

```python
nombres = ["Ana", "Luis", "Ana", "Mia"]
unicos = set(nombres)
print(unicos)
```

Si necesitas conservar el orden original, no conviertas directamente a conjunto; puedes usar `dict.fromkeys(nombres)`.
