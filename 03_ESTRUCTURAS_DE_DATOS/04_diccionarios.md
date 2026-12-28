# Diccionarios

Un diccionario almacena pares de clave y valor. Las claves deben ser únicas y ser de un tipo hashable.

```python
persona = {
    "nombre": "Alex",
    "edad": 17,
    "lenguaje": "Python"
}
```

## Consultar y modificar

```python
print(persona["nombre"])
persona["edad"] = 18
persona["ciudad"] = "Monterrey"
```

Acceder con corchetes a una clave inexistente produce `KeyError`. `get()` permite un valor alternativo:

```python
telefono = persona.get("telefono", "No registrado")
```

## Métodos útiles

- `keys()`: vista de claves.
- `values()`: vista de valores.
- `items()`: pares clave-valor.
- `get(clave, default)`: consulta segura.
- `update(otro)`: agrega o actualiza pares.
- `pop(clave)`: elimina y devuelve un valor.
- `popitem()`: elimina y devuelve el último par.
- `setdefault(clave, default)`: obtiene o crea una clave.
- `clear()`: vacía el diccionario.

## Recorrer

```python
for clave in persona:
    print(clave, persona[clave])

for clave, valor in persona.items():
    print(f"{clave}: {valor}")
```

## Diccionarios anidados

```python
alumno = {
    "nombre": "Alex",
    "materias": {
        "programacion": 95,
        "matematicas": 88
    }
}

print(alumno["materias"]["programacion"])
```

## Comprensión de diccionarios

```python
cuadrados = {numero: numero ** 2 for numero in range(1, 6)}
```

## Práctica

1. Crea un diccionario para describir un videojuego.
2. Permite agregar y actualizar campos.
3. Recorre sus pares e imprime una ficha.
4. Cuenta cuántas veces aparece cada palabra de una frase.
5. Representa varios alumnos con un diccionario anidado.
