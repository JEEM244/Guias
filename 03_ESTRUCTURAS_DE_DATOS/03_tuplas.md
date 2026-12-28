# Tuplas

Una tupla guarda varios elementos en un orden, pero no permite cambiar sus posiciones después de crearla. Se escribe normalmente con paréntesis.

```python
coordenada = (10, 20)
colores = ("rojo", "verde", "azul")
```

Una tupla de un solo elemento necesita coma:

```python
uno = (5,)
```

## Acceso y operaciones

Puedes usar índices, slicing, `len()`, `in` y recorrerla con `for`.

```python
punto = (4, 8)
x, y = punto
print(x, y)
```

## Desempaquetado

El número de variables debe coincidir con los elementos, salvo que uses `*`:

```python
datos = ("Alex", 17, "Python")
nombre, edad, lenguaje = datos

primero, *resto = (10, 20, 30, 40)
```

## Métodos

Las tuplas tienen principalmente:
- `count(valor)`
- `index(valor)`

## ¿Cuándo usar una tupla?

Cuando los datos representan un conjunto fijo de valores, por ejemplo coordenadas RGB, una fecha o una posición.

Una tupla no garantiza que todo lo que contiene sea inmutable: si contiene una lista, esa lista puede cambiar.
