# return y alcance de variables

## return

`return` termina la función y devuelve un resultado al lugar donde fue llamada.

```python
def sumar(a, b):
    return a + b

resultado = sumar(4, 6)
print(resultado)
```

Si una función no ejecuta `return`, devuelve `None`.

`print()` muestra información en pantalla; `return` entrega un valor para que otro código lo use. No son lo mismo.

Una función puede devolver varios valores separados por comas; Python los empaqueta en una tupla.

```python
def dividir(a, b):
    if b == 0:
        return None
    return a // b, a % b

resultado = dividir(17, 5)
print(resultado)
```

## Variables locales y globales

Una variable creada dentro de una función es local a esa función.

```python
def ejemplo():
    mensaje = "Local"
    print(mensaje)

ejemplo()
```

No puedes utilizar `mensaje` fuera de la función en este ejemplo.

Una variable global se define fuera de las funciones. Aunque se puede leer desde una función, modificarla requiere `global`; normalmente es mejor pasar datos como parámetros y devolver resultados.

```python
contador = 0

def incrementar():
    global contador
    contador += 1
```

Evita abusar de `global`: hace que el comportamiento sea más difícil de seguir y probar.

## LEGB

Python busca nombres siguiendo este orden:
1. Local: dentro de la función actual.
2. Enclosing: funciones externas que contienen la función actual.
3. Global: nivel del módulo.
4. Built-in: nombres integrados como `len` o `print`.

## Funciones puras

Una función pura depende de sus argumentos y devuelve un resultado sin modificar datos externos ni producir efectos secundarios.

```python
def doble(numero):
    return numero * 2
```

Son fáciles de probar y reutilizar. No todas las funciones tienen que ser puras; imprimir, guardar archivos o consultar una API son efectos secundarios normales.
