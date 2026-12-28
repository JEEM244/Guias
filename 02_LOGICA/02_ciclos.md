# Ciclos: repetir instrucciones

Un ciclo ejecuta un bloque varias veces. Sirve para evitar copiar y pegar instrucciones.

## 1. while

Repite mientras su condición sea verdadera.

```python
contador = 1

while contador <= 5:
    print(contador)
    contador += 1
```

Recorrido:
1. Comprueba la condición.
2. Si es verdadera, ejecuta el bloque.
3. Regresa a comprobar la condición.
4. Termina cuando es falsa.

La actualización de `contador` es importante. Si nunca cambia y la condición sigue siendo verdadera, el ciclo no termina.

## 2. for

Recorre los elementos de una secuencia o colección.

```python
for letra in "Python":
    print(letra)
```

En cada vuelta, la variable `letra` recibe el siguiente elemento.

También puede recorrer una lista:

```python
lenguajes = ["Python", "JavaScript", "C#"]

for lenguaje in lenguajes:
    print(lenguaje)
```

## 3. range

`range()` genera una secuencia de números, muy útil con `for`.

- `range(5)`: 0, 1, 2, 3, 4.
- `range(2, 6)`: 2, 3, 4, 5.
- `range(1, 10, 2)`: 1, 3, 5, 7, 9.

El límite final no se incluye.

```python
for numero in range(1, 6):
    print(numero)
```

También puede contar hacia atrás:

```python
for numero in range(5, 0, -1):
    print(numero)
```

## 4. Acumuladores y contadores

Un contador registra cuántas veces sucede algo. Un acumulador guarda una suma u otro resultado progresivo.

```python
suma = 0

for numero in range(1, 6):
    suma += numero

print("Suma:", suma)
```

Ejemplo con contador:

```python
cantidad_pares = 0

for numero in range(1, 11):
    if numero % 2 == 0:
        cantidad_pares += 1

print("Pares:", cantidad_pares)
```

## 5. Bucles anidados

Un ciclo puede estar dentro de otro. El ciclo interior termina todas sus vueltas por cada vuelta del exterior.

```python
for fila in range(1, 4):
    for columna in range(1, 4):
        print(f"({fila}, {columna})")
```

Se usan para tablas, matrices y combinaciones. Ten cuidado: muchos niveles pueden multiplicar rápidamente el trabajo.

## 6. ¿while o for?

Usa normalmente:
- `for` cuando recorres elementos o sabes el rango de repeticiones.
- `while` cuando repites hasta que una condición cambie, por ejemplo hasta que el usuario escriba una opción de salida.

## Errores frecuentes

- Olvidar modificar la variable de control de un `while`.
- Creer que `range(1, 5)` incluye el 5.
- Modificar una colección mientras se recorre sin comprender el efecto.
- Confundir la variable del ciclo con el índice de una lista.

## Práctica

1. Imprime los números del 1 al 100.
2. Imprime los múltiplos de 3 entre 1 y 60.
3. Calcula la suma de los números del 1 al número que escriba el usuario.
4. Pide números hasta que el usuario escriba 0 y muestra cuántos ingresó (sin contar el 0).
5. Crea una tabla de multiplicar.
6. Dibuja un rectángulo de asteriscos usando dos ciclos.
