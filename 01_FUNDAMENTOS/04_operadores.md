# 04. Operadores en Python

## 1. ¿Qué son?

Los operadores son símbolos o palabras que permiten realizar operaciones con valores.

```python
numero1 = 10
numero2 = 5
resultado = numero1 + numero2
print(resultado)  # 15
```

## 2. Operadores aritméticos

| Operador | Nombre | Ejemplo | Resultado |
|---|---|---|---|
| `+` | Suma | `10 + 5` | `15` |
| `-` | Resta | `10 - 5` | `5` |
| `*` | Multiplicación | `10 * 5` | `50` |
| `/` | División | `10 / 5` | `2.0` |
| `//` | División entera | `10 // 3` | `3` |
| `%` | Módulo | `10 % 3` | `1` |
| `**` | Potencia | `2 ** 3` | `8` |

```python
print(20 + 10)  # 30
print(20 - 10)  # 10
print(8 * 4)    # 32
print(20 / 4)   # 5.0
print(17 // 5)  # 3
print(17 % 5)   # 2
print(2 ** 4)   # 16
```

`//` redondea hacia abajo al entero más cercano, incluso con negativos: `-17 // 5` da `-4`. `%` devuelve el residuo. La división entre cero produce `ZeroDivisionError`.

El módulo es útil para identificar números pares:

```python
numero = 8
print(numero % 2 == 0)  # True
```

## 3. Operadores de asignación

| Operador | Ejemplo | Equivalente |
|---|---|---|
| `=` | `x = 10` | Asigna 10 |
| `+=` | `x += 5` | `x = x + 5` |
| `-=` | `x -= 5` | `x = x - 5` |
| `*=` | `x *= 5` | `x = x * 5` |
| `/=` | `x /= 5` | `x = x / 5` |
| `//=` | `x //= 5` | `x = x // 5` |
| `%=` | `x %= 5` | `x = x % 5` |
| `**=` | `x **= 2` | `x = x ** 2` |

```python
puntos = 10
puntos += 5
puntos -= 2
print(puntos)  # 13
```

## 4. Operadores de comparación

Comparan valores y devuelven `True` o `False`.

| Operador | Significado |
|---|---|
| `==` | Igual |
| `!=` | Diferente |
| `>` | Mayor |
| `<` | Menor |
| `>=` | Mayor o igual |
| `<=` | Menor o igual |

```python
print(10 == 10)  # True
print(10 != 5)   # True
print(15 > 10)   # True
print(5 < 10)    # True
print(10 >= 10)  # True
print(5 <= 10)   # True
```

Ejemplo:

```python
calificacion = 85
aprobado = calificacion >= 70
print(aprobado)  # True
```

## 5. Operadores lógicos

Permiten combinar o invertir condiciones.

### and

Es verdadero cuando todas las condiciones son verdaderas.

| A | B | A and B |
|---|---|---|
| True | True | True |
| True | False | False |
| False | True | False |
| False | False | False |

### or

Es verdadero cuando al menos una condición es verdadera.

| A | B | A or B |
|---|---|---|
| True | True | True |
| True | False | True |
| False | True | True |
| False | False | False |

### not

Invierte el resultado lógico.

```python
tiene_cuenta = True
tiene_clave = False

print(tiene_cuenta and tiene_clave)  # False
print(tiene_cuenta or tiene_clave)   # True
print(not tiene_cuenta)              # False
```

Python utiliza evaluación de cortocircuito: en `A and B`, si A ya es falso no necesita evaluar B; en `A or B`, si A ya es verdadero tampoco necesita evaluar B. Esto importa cuando la segunda expresión realiza una operación.

## 6. Operadores de identidad

`is` y `is not` comprueban si dos referencias apuntan al mismo objeto.

```python
resultado = None
print(resultado is None)  # True
```

No confundas identidad con igualdad:

```python
lista1 = [1, 2, 3]
lista2 = [1, 2, 3]

print(lista1 == lista2)  # True: mismo contenido
print(lista1 is lista2)  # False: objetos distintos
```

Utiliza `==` para comparar valores. Una aplicación habitual de `is` es comprobar `None`.

## 7. Operadores de pertenencia

`in` y `not in` comprueban si un elemento aparece en una secuencia o colección.

```python
texto = "Python"
print("P" in texto)     # True
print("z" in texto)     # False
print("z" not in texto) # True
```

También funcionan con listas, tuplas, conjuntos y diccionarios, aunque en diccionarios comprueban las claves.

## 8. Precedencia

La precedencia determina qué operaciones se evalúan primero.

Ejemplo:

```python
print(10 + 5 * 2)    # 20
print((10 + 5) * 2)  # 30
```

Resumen simplificado, de mayor a menor prioridad:

1. Paréntesis y agrupaciones.
2. Potencia: `**`.
3. Signos unarios: `+x`, `-x`, `~x`.
4. Multiplicación, división, división entera y módulo.
5. Suma y resta.
6. Comparaciones, identidad y pertenencia.
7. `not`.
8. `and`.
9. `or`.

La potencia tiene una asociatividad particular; cuando una expresión sea difícil de leer, utiliza paréntesis en lugar de confiar en recordar todos los detalles.

## 9. Ejemplo integrador: calculadora

```python
numero1 = 20
numero2 = 5

print("Suma:", numero1 + numero2)
print("Resta:", numero1 - numero2)
print("Multiplicación:", numero1 * numero2)
print("División:", numero1 / numero2)
print("División entera:", numero1 // numero2)
print("Residuo:", numero1 % numero2)
print("Potencia:", numero1 ** numero2)
```

## 10. Errores comunes

- Confundir `=` con `==`.
- Dividir entre cero.
- Confundir `and` con `or`.
- Utilizar `is` para comparar números o textos.
- Olvidar la precedencia de operaciones.

## 11. Ejercicios

1. Crea dos números y realiza las siete operaciones aritméticas.
2. Utiliza `%` para identificar si un número es par.
3. Compara dos números con todos los operadores de comparación.
4. Prueba `and`, `or` y `not` con variables booleanas.
5. Comienza con 100 puntos: suma 50, resta 20, multiplica por 2 y divide entre 5.
6. Predice y comprueba:

```python
resultado1 = 10 + 5 * 2
resultado2 = (10 + 5) * 2
resultado3 = 20 / 5 + 3
resultado4 = 2 ** 3 * 2
resultado5 = 18 % 5 + 4
```

7. Crea una calificación y una variable de asistencia. Comprueba si ambas condiciones se cumplen.
8. Usa `in` y `not in` para buscar letras dentro de `"Python"`.
9. Reto: un jugador tiene 500 puntos, gana 150, pierde 75 y duplica lo restante. Calcula el total y comprueba si supera 1,000.

## 12. Resumen

Los operadores permiten calcular, asignar, comparar, combinar condiciones, comprobar identidad y buscar elementos. Entender sus resultados y su precedencia es necesario para construir la lógica de un programa.
