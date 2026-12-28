# Funciones avanzadas

## Funciones como valores

En Python las funciones son objetos. Puedes guardarlas en variables o pasarlas a otras funciones.

```python
def saludar():
    return "Hola"

accion = saludar
print(accion())
```

## Funciones internas y closures

Una función puede definirse dentro de otra. La función interna puede recordar valores de su entorno.

```python
def crear_multiplicador(factor):
    def multiplicar(numero):
        return numero * factor
    return multiplicar

duplicar = crear_multiplicador(2)
print(duplicar(8))
```

## lambda

Una función anónima pequeña de una sola expresión.

```python
cuadrado = lambda numero: numero ** 2
print(cuadrado(5))
```

Para lógica extensa, usa `def`.

## map y filter

```python
numeros = [1, 2, 3, 4, 5]
dobles = list(map(lambda n: n * 2, numeros))
pares = list(filter(lambda n: n % 2 == 0, numeros))
```

Las comprensiones suelen ser más fáciles de leer:

```python
dobles = [n * 2 for n in numeros]
pares = [n for n in numeros if n % 2 == 0]
```

## Recursividad

Una función recursiva se llama a sí misma. Necesita un caso base que detenga las llamadas.

```python
def factorial(n):
    if n < 0:
        raise ValueError("No se acepta un número negativo")
    if n <= 1:
        return 1
    return n * factorial(n - 1)
```

La recursividad es útil para algunos problemas, pero las llamadas tienen un límite de profundidad. Para recorrer grandes cantidades de datos, un ciclo puede ser mejor.

## Anotaciones de tipos

```python
def sumar(a: int, b: int) -> int:
    return a + b
```

Las anotaciones documentan los tipos esperados y ayudan a herramientas como Pylance. Python no las convierte automáticamente en validaciones obligatorias.
