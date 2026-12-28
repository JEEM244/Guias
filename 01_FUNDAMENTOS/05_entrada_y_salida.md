# 05. Entrada y salida en Python

## 1. ¿Qué es la entrada y salida?

La entrada permite que un programa reciba información. La salida permite comunicar resultados.

Hasta ahora hemos escrito valores directamente en el código. Eso sirve para practicar, pero un programa interactivo debe poder recibir datos que cambien en cada ejecución.

En Python utilizaremos principalmente:
- `input()` para recibir texto desde la terminal.
- `print()` para mostrar información.

## 2. La función print()

La función `print()` muestra valores en la salida estándar, normalmente la terminal.

```python
print("Hola")
print(25)
print(3.14)
```

Podemos mostrar varios valores separados por comas:

```python
nombre = "Alex"
edad = 16

print("Nombre:", nombre, "Edad:", edad)
```

Por defecto, `print()` separa los valores con un espacio y termina con un salto de línea.

## 3. El parámetro sep

`sep` cambia el separador entre los valores.

```python
print("2026", "12", "28", sep="-")
print("A", "B", "C", sep=" | ")
```

Resultado:

```text
2026-12-28
A | B | C
```

## 4. El parámetro end

`end` cambia lo que se imprime al final. Por defecto es un salto de línea.

```python
print("Hola", end=" ")
print("mundo")
```

Resultado:

```text
Hola mundo
```

## 5. Recibir información con input()

`input()` muestra una solicitud opcional y espera a que la persona escriba algo y presione Enter.

```python
nombre = input("Escribe tu nombre: ")
print("Hola", nombre)
```

Lo importante: **input() siempre devuelve una cadena de texto (`str`)**, incluso si la persona escribe números.

```python
edad = input("Escribe tu edad: ")
print(type(edad))  # <class 'str'>
```

## 6. Convertir los datos recibidos

Si necesitamos hacer operaciones numéricas, debemos convertir el texto.

Enteros:

```python
edad = int(input("Escribe tu edad: "))
print(edad + 1)
```

Decimales:

```python
precio = float(input("Escribe el precio: "))
print(precio * 2)
```

Si la persona escribe texto que no representa un número válido, la conversión puede producir `ValueError`. Más adelante aprenderemos a manejar ese error de manera controlada.

## 7. Mostrar resultados con f-strings

Las f-strings permiten insertar valores dentro de una cadena. Se escriben colocando la letra `f` antes de las comillas y encerrando las expresiones entre llaves.

```python
nombre = "Alex"
edad = 16

print(f"Hola, {nombre}. Tienes {edad} años.")
```

También permiten incluir expresiones:

```python
a = 10
b = 5

print(f"La suma es {a + b}")
```

Se pueden dar formatos a números decimales:

```python
precio = 19.9876
print(f"Precio: {precio:.2f}")
```

Resultado:

```text
Precio: 19.99
```

`:.2f` indica que queremos mostrar dos cifras decimales.

## 8. Validación básica

Antes de convertir un dato, podemos comprobar si el texto parece un entero usando `isdigit()`. Este método funciona para cadenas de dígitos no negativos; no acepta directamente signos como `-` ni decimales con punto.

```python
texto = input("Escribe un número entero positivo: ")

if texto.isdigit():
    numero = int(texto)
    print(f"El doble es {numero * 2}")
else:
    print("Debes escribir dígitos sin signos ni decimales.")
```

Aquí aparece `if`, que estudiaremos a fondo en el módulo de lógica. Por ahora observa que permite elegir entre dos caminos.

## 9. Programa completo: ficha de usuario

```python
print("=== FICHA DE USUARIO ===")

nombre = input("Nombre: ")
edad_texto = input("Edad: ")

if edad_texto.isdigit():
    edad = int(edad_texto)
    print("\n=== RESULTADO ===")
    print(f"Nombre: {nombre}")
    print(f"Edad: {edad}")
    print(f"El próximo año tendrás {edad + 1}.")
else:
    print("La edad debe escribirse como un entero positivo.")
```

## 10. Programa completo: calculadora de dos números

```python
print("=== SUMA DE DOS NÚMEROS ===")

numero1 = float(input("Primer número: "))
numero2 = float(input("Segundo número: "))

resultado = numero1 + numero2

print(f"Resultado: {numero1} + {numero2} = {resultado}")
```

Este ejemplo asume que se escriben números válidos. Más adelante agregaremos manejo de errores para evitar que una entrada incorrecta detenga el programa.

## 11. Errores frecuentes

### Pensar que input() devuelve números

```python
a = input("Primer número: ")
b = input("Segundo número: ")
# print(a + b)  # Une textos, no suma
```

Solución: convertir con `int()` o `float()`.

### Olvidar guardar el resultado de input()

```python
input("Escribe tu nombre: ")
```

La entrada se recibe, pero no se guarda en una variable. Si necesitamos utilizarla después, debemos asignarla.

### Utilizar una conversión incorrecta

```python
# edad = int("dieciséis")  # ValueError
```

El texto debe representar un entero válido.

## 12. Ejercicios

Crea el archivo `05_ejercicios_entrada_salida.py`.

1. Pregunta el nombre y muestra un saludo.
2. Pregunta dos números enteros y muestra su suma.
3. Pregunta un precio decimal y muestra el doble con dos decimales.
4. Muestra tres valores usando `sep`.
5. Utiliza `end` para imprimir dos mensajes en una sola línea.
6. Crea una ficha que solicite nombre, ciudad y edad.
7. Reto: pide dos números y muestra suma, resta, multiplicación y división. Evita dividir entre cero.
8. Reto adicional: pide una cantidad de segundos y calcula cuántos minutos completos y segundos sobran, utilizando división entera y módulo.

## 13. Resumen

- `input()` recibe texto.
- `print()` muestra información.
- `sep` cambia el separador entre valores.
- `end` cambia el final de la impresión.
- `int()` y `float()` convierten entradas numéricas.
- Las f-strings permiten presentar valores con claridad.
- Validar entradas evita errores y mejora la experiencia de uso.

**Idea clave:** un programa interactivo recibe datos, los procesa y comunica un resultado comprensible.
