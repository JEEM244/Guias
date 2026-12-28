# Programación orientada a objetos

La programación orientada a objetos (POO) organiza código mediante objetos que reúnen datos y comportamientos.

## Clase y objeto

Una clase define una estructura. Un objeto es una instancia de esa clase.

```python
class Videojuego:
    def __init__(self, titulo, plataforma):
        self.titulo = titulo
        self.plataforma = plataforma

    def mostrar_ficha(self):
        print(f"{self.titulo} - {self.plataforma}")


juego = Videojuego("Minecraft", "PC")
juego.mostrar_ficha()
```

- `class`: define la clase.
- `__init__`: inicializa el objeto.
- `self`: referencia a la instancia actual.
- Atributos: datos del objeto.
- Métodos: funciones definidas dentro de la clase.

## Atributos de instancia y de clase

Los atributos de instancia pertenecen a cada objeto. Los atributos de clase se comparten desde la clase, salvo que una instancia los oculte con otro valor.

```python
class Cuenta:
    tipo = "Ahorro"

    def __init__(self, titular):
        self.titular = titular
```

## Encapsulación por convención

Python no impone privacidad estricta como algunos lenguajes. Un nombre que comienza con guion bajo (`_saldo`) comunica que es de uso interno. El doble guion bajo activa name mangling, no seguridad real.

## Propiedades

```python
class Producto:
    def __init__(self, precio):
        self._precio = precio

    @property
    def precio(self):
        return self._precio

    @precio.setter
    def precio(self, valor):
        if valor < 0:
            raise ValueError("El precio no puede ser negativo")
        self._precio = valor
```

## Métodos especiales

Métodos como `__str__` permiten definir comportamientos para operaciones del lenguaje.

```python
class Persona:
    def __init__(self, nombre):
        self.nombre = nombre

    def __str__(self):
        return self.nombre
```

## Cuándo usar POO

Úsala cuando los datos y comportamientos relacionados formen entidades claras. Para tareas pequeñas, funciones y estructuras simples pueden ser suficientes.
