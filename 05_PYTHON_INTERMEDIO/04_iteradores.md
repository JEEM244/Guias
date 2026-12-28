# Iterables, iteradores y generadores

## Iterable

Un objeto iterable permite recorrer sus elementos, como una lista, cadena, tupla, diccionario o conjunto.

## Iterador

Un iterador entrega un elemento cada vez mediante `next()`. Cuando termina, produce `StopIteration`.

```python
numeros = [10, 20, 30]
iterador = iter(numeros)

print(next(iterador))
print(next(iterador))
print(next(iterador))
```

El ciclo `for` obtiene y consume elementos automáticamente.

## Generadores

Un generador produce valores de forma progresiva con `yield`.

```python
def contar_hasta(limite):
    numero = 1
    while numero <= limite:
        yield numero
        numero += 1

for valor in contar_hasta(3):
    print(valor)
```

A diferencia de crear una lista completa, un generador puede calcular cada elemento cuando se necesita.

## Expresiones generadoras

```python
cuadrados = (n * n for n in range(1, 6))
for cuadrado in cuadrados:
    print(cuadrado)
```

## ¿Cuándo sirven?

- Procesar archivos grandes.
- Trabajar con secuencias que no necesitas almacenar completas.
- Crear recorridos personalizados.
- Separar la producción de datos de su procesamiento.

Los generadores se consumen: después de recorrerlos por completo, no vuelven automáticamente al inicio.
