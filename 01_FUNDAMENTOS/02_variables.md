# 02. Variables en Python

## 1. ¿Qué es una variable?

Una variable es un nombre que utilizamos para acceder a un valor durante la ejecución de un programa.

```python
nombre = "Carlos"
edad = 16
```

Aquí, `nombre` está asociado al texto `"Carlos"` y `edad` al número `16`.

El símbolo `=` realiza una asignación: evalúa lo que está a la derecha y asocia ese resultado con el nombre de la izquierda.

## 2. Crear variables

La forma general es:

```python
nombre_variable = valor
```

Ejemplos:

```python
ciudad = "Monterrey"
temperatura = 28
precio = 19.99
activo = True
```

No es necesario declarar previamente el tipo de una variable.

## 3. Mostrar variables

```python
nombre = "Carlos"
print(nombre)
```

Resultado:

```text
Carlos
```

También se pueden mostrar varios valores:

```python
nombre = "Carlos"
edad = 16
print(nombre, edad)
```

## 4. Modificar una variable

Una variable puede asociarse después con otro valor:

```python
puntos = 10
print(puntos)

puntos = 20
print(puntos)
```

Resultado:

```text
10
20
```

## 5. Utilizar variables en operaciones

```python
numero1 = 10
numero2 = 5

resultado = numero1 + numero2
print(resultado)
```

Guardar el resultado permite reutilizarlo más adelante.

## 6. Reasignación

Podemos calcular un nuevo valor a partir del valor actual:

```python
contador = 1
contador = contador + 1
print(contador)  # 2
```

Python evalúa primero el lado derecho y después asigna el resultado.

## 7. Nombres claros

Buenas prácticas:
- Utiliza nombres descriptivos.
- No comiences con números.
- No uses espacios.
- Evita palabras reservadas.
- Utiliza `snake_case` para nombres de varias palabras.

```python
nombre_usuario = "Ana"
total_compra = 250
cantidad_productos = 4
```

## 8. Asignación múltiple

Se pueden asignar varios valores en una instrucción:

```python
nombre, edad, ciudad = "Ana", 17, "Monterrey"
```

También se puede asignar el mismo valor a varios nombres:

```python
a = b = c = 0
```

## 9. Intercambiar valores

Python permite intercambiar valores de forma directa:

```python
a = 10
b = 20

a, b = b, a

print(a)  # 20
print(b)  # 10
```

## 10. Variables y objetos

En Python, una variable es un nombre asociado a un objeto. El objeto es el valor real y tiene un tipo. Más adelante estudiaremos con detalle referencias, mutabilidad y objetos.

## 11. Constantes por convención

Python no impide cambiar una variable usada como constante, pero por convención se escribe su nombre en mayúsculas:

```python
PI = 3.14159
IVA = 0.16
```

Las mayúsculas comunican que ese valor no debería modificarse.

## 12. Errores comunes

### Usar una variable antes de asignarle un valor

```python
# print(total)  # NameError
total = 100
```

### Confundir el nombre con el texto

```python
nombre = "Ana"
print(nombre)    # Muestra el valor
print("nombre")  # Muestra la palabra nombre
```

### Escribir mal el identificador

```python
edad_usuario = 16
# print(edad_usuarios)  # Nombre diferente
```

## 13. Ejercicios

1. Crea variables para nombre, edad y ciudad.
2. Muestra sus valores.
3. Cambia el valor de una variable y vuelve a mostrarlo.
4. Guarda el resultado de sumar dos variables.
5. Intercambia los valores de dos variables.
6. Crea tres constantes por convención.
7. Identifica nombres de variables inválidos.

## 14. Resumen

Una variable es un nombre asociado a un valor. Permite guardar información, reutilizarla y actualizarla durante la ejecución. Elegir nombres claros facilita comprender y mantener el código.
