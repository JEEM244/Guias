# Condiciones en Python

Una condición es una expresión que produce `True` o `False`. Python utiliza ese resultado para decidir qué instrucciones ejecutar.

## 1. if

```python
edad = 18

if edad >= 18:
    print("Puedes registrarte")
```

La línea que termina en dos puntos abre un bloque. Las instrucciones del bloque llevan sangría, normalmente cuatro espacios.

Si la condición es falsa, Python simplemente salta ese bloque.

## 2. else

Se ejecuta cuando la condición del `if` no se cumple.

```python
temperatura = 12

if temperatura > 25:
    print("Hace calor")
else:
    print("No hace tanto calor")
```

Un `else` no lleva condición.

## 3. elif

Permite probar otra condición cuando las anteriores fueron falsas.

```python
calificacion = 85

if calificacion >= 90:
    print("Excelente")
elif calificacion >= 80:
    print("Muy bien")
elif calificacion >= 70:
    print("Bien")
else:
    print("Hay que repasar")
```

Python revisa las condiciones de arriba hacia abajo y ejecuta solamente el primer bloque verdadero. Por eso importa el orden.

## 4. Operadores de comparación

| Operador | Significado |
|---|---|
| `==` | Igual |
| `!=` | Diferente |
| `>` | Mayor que |
| `<` | Menor que |
| `>=` | Mayor o igual |
| `<=` | Menor o igual |

No confundas `=` con `==`: el primero asigna un valor; el segundo compara.

## 5. Operadores lógicos

- `and`: ambas condiciones deben ser verdaderas.
- `or`: al menos una debe ser verdadera.
- `not`: invierte el resultado booleano.

```python
edad = 17
tiene_permiso = True

if edad >= 18 or tiene_permiso:
    print("Se cumple al menos una condición")

if edad >= 13 and edad <= 19:
    print("Está en el rango de adolescencia")

if not tiene_permiso:
    print("Falta autorización")
```

Las comparaciones encadenadas también son válidas:

```python
edad = 16
print(13 <= edad <= 19)
```

## 6. Condiciones anidadas

Una condición puede estar dentro de otra. Úsala cuando una decisión dependa de una decisión anterior.

```python
usuario = "alex"
contrasena_correcta = True

if usuario != "":
    if contrasena_correcta:
        print("Acceso de demostración")
    else:
        print("Contraseña incorrecta")
else:
    print("Escribe un usuario")
```

No anides condiciones sin necesidad. A veces `and` expresa la misma idea de forma más sencilla.

## 7. Valores verdaderos y falsos

En una condición, Python puede evaluar valores que no son literalmente `True` o `False`.

Se consideran falsos, entre otros:
- `False`
- `None`
- `0` y `0.0`
- `""` (cadena vacía)
- `[]`, `()`, `{}` y `set()` vacíos

Ejemplo:

```python
nombre = input("Nombre: ")

if nombre:
    print(f"Hola, {nombre}")
else:
    print("No escribiste un nombre")
```

## Errores frecuentes

1. Usar `=` en vez de `==` en una comparación.
2. Olvidar los dos puntos.
3. No indentar el bloque.
4. Poner primero una condición demasiado general y bloquear las siguientes.
5. Comparar datos de tipos incompatibles, por ejemplo un número con una cadena.

## Práctica

1. Pide un número e indica si es positivo, negativo o cero.
2. Pide dos números e imprime cuál es mayor o si son iguales.
3. Pide una calificación de 0 a 100 y clasifícala en rangos.
4. Pide un nombre y una edad. Comprueba que ambos datos estén presentes y que la edad sea válida.
5. Crea una decisión con tres condiciones usando `and`, `or` y `not`.

