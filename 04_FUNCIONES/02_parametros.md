# Parámetros y argumentos

Un parámetro es el nombre que aparece en la definición. Un argumento es el valor que se entrega al llamar la función.

## Posicionales

```python
def presentar(nombre, edad):
    print(f"{nombre} tiene {edad} años")

presentar("Alex", 17)
```

El orden importa.

## Por nombre (keyword arguments)

```python
presentar(edad=17, nombre="Alex")
```

Puedes combinar argumentos posicionales antes de los argumentos por nombre.

## Valores predeterminados

```python
def saludar(nombre, saludo="Hola"):
    print(f"{saludo}, {nombre}")

saludar("Ana")
saludar("Luis", "Qué tal")
```

Los parámetros con valor predeterminado deben aparecer después de los parámetros obligatorios.

No uses listas o diccionarios mutables como valores predeterminados si pretendes crear uno nuevo en cada llamada. El objeto predeterminado se crea una sola vez.

```python
def agregar(valor, elementos=None):
    if elementos is None:
        elementos = []
    elementos.append(valor)
    return elementos
```

## Cantidad variable: *args

Recibe argumentos posicionales adicionales en una tupla.

```python
def sumar(*numeros):
    return sum(numeros)

print(sumar(2, 3, 4))
```

## Cantidad variable: **kwargs

Recibe argumentos por nombre adicionales en un diccionario.

```python
def mostrar_datos(**datos):
    for clave, valor in datos.items():
        print(clave, valor)

mostrar_datos(nombre="Ana", ciudad="Monterrey")
```

## Desempaquetar argumentos

```python
def coordenada(x, y):
    print(x, y)

punto = (10, 20)
coordenada(*punto)

datos = {"x": 4, "y": 8}
coordenada(**datos)
```

Usa estas herramientas cuando realmente aporten flexibilidad; no hacen mejor automáticamente una función.
