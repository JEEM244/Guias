# Práctica de funciones

def celsius_a_fahrenheit(celsius: float) -> float:
    """Convierte Celsius a Fahrenheit."""
    return (celsius * 9 / 5) + 32


def estadisticas(numeros):
    """Devuelve mínimo, máximo y promedio de una colección no vacía."""
    if not numeros:
        raise ValueError("La lista no puede estar vacía")
    return min(numeros), max(numeros), sum(numeros) / len(numeros)


def crear_producto(nombre, precio, cantidad=1):
    return {
        "nombre": nombre,
        "precio": precio,
        "cantidad": cantidad,
        "total": precio * cantidad
    }


def main():
    print("25 °C =", celsius_a_fahrenheit(25), "°F")
    print("Estadísticas:", estadisticas([10, 8, 9, 10]))
    print("Producto:", crear_producto("Mouse", 250, cantidad=2))


if __name__ == "__main__":
    main()
