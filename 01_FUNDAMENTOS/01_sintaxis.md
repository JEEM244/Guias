# 01. Sintaxis de Python

## 1. ¿Qué es la sintaxis?

La sintaxis es el conjunto de reglas que debemos respetar para escribir instrucciones válidas. Un programa puede tener una buena idea, pero si su código no respeta la sintaxis, Python no podrá ejecutarlo.

## 2. Python distingue mayúsculas y minúsculas

Python es *case-sensitive*:

```python
nombre = "Ana"
Nombre = "Luis"

print(nombre)
print(Nombre)
```

Son dos variables diferentes.

## 3. Indentación

La indentación consiste en colocar espacios al inicio de una línea para indicar que pertenece a un bloque.

```python
if True:
    print("Dentro del bloque")

print("Fuera del bloque")
```

Por convención se utilizan cuatro espacios por nivel. En Python la indentación forma parte de la sintaxis, no es solamente decoración.

## 4. Dos puntos

Las instrucciones que comienzan ciertos bloques terminan con dos puntos:

```python
if True:
    print("Se cumple")
```

Los dos puntos indican que comienza un bloque indentado.

## 5. Paréntesis

Se utilizan en llamadas a funciones y para agrupar expresiones:

```python
print("Hola")
resultado = (5 + 3) * 2
```

Cada paréntesis de apertura debe tener su cierre.

## 6. Comillas y cadenas

Las cadenas se escriben entre comillas simples o dobles:

```python
mensaje1 = "Hola"
mensaje2 = 'Mundo'
```

Las comillas de apertura y cierre deben coincidir.

## 7. Comentarios

El símbolo `#` inicia un comentario de una línea:

```python
# Esta línea explica el propósito del código.
print("Hola")
```

Los comentarios deben aportar contexto útil, no repetir lo que ya resulta evidente.

## 8. Identificadores

Los identificadores son nombres de variables, funciones y otros elementos.

Reglas:
- Pueden contener letras, números y guion bajo.
- No pueden comenzar con un número.
- No pueden contener espacios.
- No deben utilizar palabras reservadas.
- Distinguen mayúsculas y minúsculas.

Ejemplos válidos:

```python
nombre = "Ana"
edad_usuario = 16
numero2 = 20
```

Ejemplos inválidos:

```python
# 2numero = 20
# nombre usuario = "Ana"
```

## 9. Palabras reservadas

Palabras como `if`, `else`, `for`, `while`, `class` y `return` tienen funciones propias del lenguaje. No deben utilizarse como nombres de variables.

## 10. Instrucciones y líneas

Lo habitual es escribir una instrucción por línea:

```python
nombre = "Ana"
edad = 16
print(nombre, edad)
```

Esto facilita la lectura y la detección de errores. Python también permite expresiones en varias líneas cuando se utilizan paréntesis, corchetes o llaves de forma adecuada.

## 11. Errores frecuentes

- Olvidar cerrar comillas.
- Olvidar cerrar paréntesis.
- Escribir mal una palabra reservada.
- Utilizar indentación incorrecta.
- Confundir mayúsculas y minúsculas.
- Olvidar los dos puntos al iniciar un bloque.

## 12. Ejercicios

1. Escribe tres variables con nombres válidos.
2. Crea un comentario que explique una instrucción.
3. Corrige un programa que tenga un paréntesis sin cerrar.
4. Explica por qué `2nombre` no es un identificador válido.
5. Escribe un bloque `if` con indentación correcta.

## 13. Resumen

La sintaxis establece cómo escribir instrucciones válidas. En Python debemos cuidar nombres, comillas, paréntesis, dos puntos y, especialmente, la indentación.
