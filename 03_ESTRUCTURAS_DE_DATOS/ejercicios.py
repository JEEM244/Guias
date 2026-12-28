# Práctica de estructuras de datos

def inventario():
    productos = []

    while True:
        print("\n1. Agregar producto")
        print("2. Ver inventario")
        print("3. Buscar producto")
        print("0. Salir")
        opcion = input("Opción: ")

        if opcion == "1":
            nombre = input("Producto: ").strip()
            if nombre:
                productos.append(nombre)
                print("Agregado.")
            else:
                print("El nombre no puede estar vacío.")
        elif opcion == "2":
            if not productos:
                print("Inventario vacío.")
            for indice, producto in enumerate(productos, start=1):
                print(indice, producto)
        elif opcion == "3":
            busqueda = input("Buscar: ").strip().lower()
            encontrados = [p for p in productos if busqueda in p.lower()]
            print(encontrados if encontrados else "Sin resultados.")
        elif opcion == "0":
            break
        else:
            print("Opción inválida.")


def contar_palabras():
    frase = input("Escribe una frase: ").lower()
    conteo = {}

    for palabra in frase.split():
        palabra = palabra.strip(".,;:!?¿¡()[]{}")
        if palabra:
            conteo[palabra] = conteo.get(palabra, 0) + 1

    for palabra, cantidad in conteo.items():
        print(f"{palabra}: {cantidad}")


if __name__ == "__main__":
    while True:
        print("\n1. Inventario en memoria")
        print("2. Contador de palabras")
        print("0. Salir")
        opcion = input("Opción: ")

        if opcion == "1":
            inventario()
        elif opcion == "2":
            contar_palabras()
        elif opcion == "0":
            break
        else:
            print("Opción inválida.")
