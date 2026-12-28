# Relaciones entre clases

## Herencia

Una clase puede extender otra y reutilizar o especializar su comportamiento.

```python
class Animal:
    def __init__(self, nombre):
        self.nombre = nombre

    def hablar(self):
        return "Sonido"


class Perro(Animal):
    def hablar(self):
        return "Guau"
```

## super()

Permite utilizar métodos de la clase base siguiendo el orden de resolución de métodos.

```python
class Empleado:
    def __init__(self, nombre):
        self.nombre = nombre


class Programador(Empleado):
    def __init__(self, nombre, lenguaje):
        super().__init__(nombre)
        self.lenguaje = lenguaje
```

## Polimorfismo

Objetos de clases distintas pueden responder al mismo método de manera diferente.

```python
animales = [Perro("Toby"), Animal("Genérico")]
for animal in animales:
    print(animal.hablar())
```

## Composición

Una clase puede contener objetos de otras clases. Muchas veces es más flexible que crear jerarquías profundas.

```python
class Motor:
    def encender(self):
        return "Motor encendido"


class Auto:
    def __init__(self):
        self.motor = Motor()

    def arrancar(self):
        return self.motor.encender()
```

## Métodos de clase y estáticos

- `@classmethod`: recibe la clase como `cls`; suele servir para constructores alternativos.
- `@staticmethod`: no recibe automáticamente instancia ni clase; agrupa una función relacionada con la clase.

## Principios de diseño

- Mantén cada clase enfocada.
- Prefiere composición cuando la relación sea “tiene un”.
- Usa herencia cuando exista una relación real de especialización.
- Evita clases que solo guardan datos si un diccionario o dataclass resuelve mejor el problema.
