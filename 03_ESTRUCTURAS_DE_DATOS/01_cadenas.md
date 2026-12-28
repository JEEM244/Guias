# Cadenas de texto (str)

Una cadena representa texto. Se escribe entre comillas simples, dobles o triples.

```python
nombre = "Ana"
mensaje = 'Hola'
texto_largo = """Texto
en varias líneas"""
```

## Índices

Cada carácter tiene una posición. La primera es 0 y también puedes contar desde el final con índices negativos.

```python
lenguaje = "Python"
print(lenguaje[0])   # P
print(lenguaje[-1])  # n
```

Las cadenas son inmutables: no puedes reemplazar un carácter directamente. Puedes crear una nueva cadena.

## Slicing

La forma general es `cadena[inicio:fin:paso]`. El final no se incluye.

```python
texto = "Programacion"
print(texto[0:7])
print(texto[:4])
print(texto[4:])
print(texto[::-1])
```

## Métodos útiles

```python
frase = "  Hola Python  "
print(frase.lower())
print(frase.upper())
print(frase.strip())
print(frase.replace("Python", "mundo"))
print(frase.startswith("  Hola"))
print("Python" in frase)
```

Otros métodos:
- `split(separador)`: divide una cadena y devuelve una lista.
- `join(iterable)`: une cadenas.
- `find(subcadena)`: devuelve la posición o -1.
- `count(subcadena)`: cuenta apariciones.
- `capitalize()`: pone en mayúscula la primera letra y transforma las demás.
- `title()`: pone en mayúscula el inicio de cada palabra.

## Comprobar contenido

- `isdigit()`: comprueba si todos los caracteres son dígitos.
- `isalpha()`: comprueba si son letras.
- `isalnum()`: comprueba si son letras o números.
- `isspace()`: comprueba si son espacios en blanco.

Estos métodos tienen límites: por ejemplo, `isdigit()` no acepta un número negativo ni un decimal con punto.

## Formateo

Las f-strings permiten insertar valores:

```python
producto = "Teclado"
precio = 349.5
print(f"{producto}: ${precio:.2f}")
```

## Unicode

Python trabaja con texto Unicode. Una letra acentuada o un símbolo puede representarse con más de un punto de código; por eso, contar caracteres visibles complejos no siempre equivale a contar elementos visuales.

## Práctica

1. Pide nombre y apellido y crea un nombre completo.
2. Cuenta cuántas veces aparece una letra en una frase.
3. Limpia espacios al inicio y al final de un texto.
4. Separa una frase por espacios y muestra cada palabra.
5. Comprueba si una palabra está dentro de una frase sin distinguir mayúsculas.
