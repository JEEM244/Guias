# 03. Tipos de datos en Python

## 1. ¿Qué es un tipo de dato?

Un tipo de dato indica qué clase de valor estamos utilizando y qué operaciones tienen sentido con él.

```python
edad = 16
nombre = "Carlos"
```

El valor `16` es un entero y `"Carlos"` es texto.

## 2. Tipos básicos

| Tipo | Nombre | Ejemplo |
|---|---|---|
| `int` | Entero | `25` |
| `float` | Decimal | `3.14` |
| `str` | Cadena de texto | `"Hola"` |
| `bool` | Booleano | `True` |
| `NoneType` | Ausencia de valor | `None` |

### Enteros: int

Representan números sin parte decimal. Pueden ser positivos, negativos o cero.

```python
edad = 16
temperatura = -5
cantidad = 0
print(edad + 4)  # 20
```

### Decimales: float

Representan números con parte decimal. Se utiliza punto, no coma.

```python
precio = 19.99
altura = 1.75
print(10.5 + 2.5)  # 13.0
```

Al mezclar `int` y `float` en una operación, el resultado normalmente es `float`.

### Cadenas: str

Representan texto y se escriben entre comillas simples o dobles.

```python
nombre = "Carlos"
mensaje = 'Estoy aprendiendo Python'
texto_vacio = ""
```

Se pueden concatenar cadenas con `+`:

```python
nombre = "Carlos"
apellido = "García"
print(nombre + " " + apellido)
```

No se puede sumar directamente una cadena y un entero:

```python
edad = 16
# print("Edad: " + edad)  # TypeError
```

### Booleanos: bool

Solo tienen dos valores: `True` y `False`. Se utilizan para representar resultados lógicos.

```python
es_estudiante = True
tiene_tarea = False
```

Deben escribirse con la primera letra en mayúscula.

### None

`None` representa ausencia de valor. No equivale a cero, a una cadena vacía ni a `False`.

```python
resultado = None
print(type(resultado))  # <class 'NoneType'>
```

Para comprobarlo se recomienda `is None`.

## 3. Conocer y comprobar tipos

`type()` muestra el tipo de un valor:

```python
print(type(16))       # <class 'int'>
print(type(3.14))     # <class 'float'>
print(type("Hola"))   # <class 'str'>
print(type(True))     # <class 'bool'>
print(type(None))     # <class 'NoneType'>
```

`isinstance()` comprueba si un valor pertenece a un tipo:

```python
edad = 16
print(isinstance(edad, int))  # True
print(isinstance(edad, str))  # False
```

También considera relaciones de herencia. Por eso `isinstance(True, int)` devuelve `True`: `bool` es un subtipo de `int`. En programas normales conviene seguir tratando los booleanos como valores lógicos.

## 4. Conversión de tipos

Convertir un valor significa obtener una representación de otro tipo cuando la conversión es válida.

### int()

```python
print(int(15.8))    # 15
print(int("250"))   # 250
```

`int()` elimina la parte decimal; no redondea. Una cadena que no represente un entero válido produce `ValueError`.

### float()

```python
print(float(10))       # 10.0
print(float("19.99")) # 19.99
```

### str()

```python
edad = 16
texto = str(edad)
print(type(texto))  # <class 'str'>
```

### bool()

```python
print(bool(0))        # False
print(bool(1))        # True
print(bool(""))       # False
print(bool("Hola"))   # True
print(bool(None))     # False
```

En general, cero y los valores vacíos son falsos; los valores no vacíos y distintos de cero son verdaderos. Atención: `bool("False")` devuelve `True`, porque la cadena no está vacía. Python no interpreta el significado de esas letras.

## 5. Compatibilidad entre tipos

```python
numero = 10
texto = "5"

# numero + texto  # TypeError

resultado = numero + int(texto)
print(resultado)  # 15
```

Antes de realizar una operación, comprueba que los tipos sean compatibles.

## 6. Tipado dinámico

Python utiliza tipado dinámico: un nombre puede asociarse con valores de diferentes tipos durante la ejecución.

```python
dato = 10
print(type(dato))

dato = "Hola"
print(type(dato))

dato = True
print(type(dato))
```

Los valores siguen teniendo tipos; lo que cambia es el objeto asociado al nombre.

## 7. Asignación y comparación

- `=` asigna un valor.
- `==` compara dos valores.

```python
edad = 16
print(edad == 16)  # True
```

## 8. Programa de práctica

```python
nombre = "Carlos"
edad = 16
altura = 1.75
es_estudiante = True
telefono = None

print("Nombre:", nombre)
print("Edad:", edad)
print("Altura:", altura)
print("Estudiante:", es_estudiante)
print("Teléfono:", telefono)

print("\nTipos:")
print(type(nombre))
print(type(edad))
print(type(altura))
print(type(es_estudiante))
print(type(telefono))

edad_texto = str(edad)
print("Edad como texto:", edad_texto)
print(type(edad_texto))
```

## 9. Errores comunes

- Escribir decimales con coma en lugar de punto.
- Sumar texto y números sin convertirlos.
- Escribir `true` o `false` en minúsculas.
- Convertir texto no numérico a entero.
- Confundir una cadena numérica con un número.

## 10. Ejercicios

1. Crea un valor de cada tipo principal y muestra su tipo.
2. Convierte `"250"` a entero y súmale 50.
3. Convierte `99.50` a texto y comprueba su tipo.
4. Explica por qué `"16" + 5` produce un error.
5. Predice `bool(0)`, `bool(1)`, `bool("")`, `bool("Python")` y `bool(None)`.
6. Crea una ficha con nombre, edad, estatura, estado de estudiante y teléfono inicialmente en `None`.
7. Convierte dos cadenas numéricas a enteros y súmalas.

## 11. Resumen

- `int`: enteros.
- `float`: decimales.
- `str`: texto.
- `bool`: valores lógicos.
- `None`: ausencia de valor.
- `type()`: identifica el tipo.
- `isinstance()`: comprueba pertenencia a un tipo.
- `int()`, `float()`, `str()` y `bool()`: convierten valores.

**Idea clave:** antes de operar, identifica los tipos de datos involucrados.
