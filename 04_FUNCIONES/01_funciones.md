# Crear y utilizar funciones

Una función es un bloque reutilizable que realiza una tarea. Se define con `def`.

```python
def saludar():
    print("Hola")

saludar()
saludar()
```

Definir una función no ejecuta su contenido. La ejecución ocurre cuando la llamas.

## Partes de una función

```python
def mostrar_mensaje(mensaje):
    print(mensaje)

mostrar_mensaje("Estoy aprendiendo Python")
```

- `def`: inicia la definición.
- `mostrar_mensaje`: nombre.
- `mensaje`: parámetro.
- El bloque indentado: cuerpo.
- La última línea: llamada con un argumento.

## Docstrings

Un docstring describe qué hace una función. Se coloca como primera instrucción dentro de ella.

```python
def calcular_area(base, altura):
    """Devuelve el área de un rectángulo."""
    return base * altura
```

Puedes consultar la documentación con `help(calcular_area)`.

## Buenas prácticas

- Una función debe tener una responsabilidad clara.
- Usa nombres que indiquen acciones: `calcular_total`, `mostrar_menu`.
- Evita funciones enormes.
- No dependas de variables globales si puedes recibir los datos como parámetros.
- Documenta funciones cuyo propósito o reglas no sean evidentes.

## Ejercicio

Crea funciones para convertir grados Celsius a Fahrenheit, calcular el área de un círculo y mostrar una ficha de un producto.
