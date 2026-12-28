# Ejercicios del módulo 02 - Lógica
# Ejecuta este archivo y elige el ejercicio que quieras practicar.

def ejercicio_clasificar_numero():
    numero = float(input("Escribe un número: "))
    if numero > 0:
        print("Positivo")
    elif numero < 0:
        print("Negativo")
    else:
        print("Cero")


def ejercicio_tabla():
    numero = int(input("¿Qué tabla quieres? "))
    for multiplicador in range(1, 11):
        print(f"{numero} x {multiplicador} = {numero * multiplicador}")


def ejercicio_suma_hasta_cero():
    suma = 0
    cantidad = 0

    while True:
        dato = input("Número (0 para terminar): ")
        try:
            numero = float(dato)
        except ValueError:
            print("Escribe un número válido.")
            continue

        if numero == 0:
            break

        suma += numero
        cantidad += 1

    print(f"Cantidad: {cantidad}")
    print(f"Suma: {suma}")


def ejercicio_adivinar():
    secreto = 7
    intentos = 0

    while True:
        try:
            propuesta = int(input("Adivina el número (1-10): "))
        except ValueError:
            print("Debes escribir un entero.")
            continue

        intentos += 1
        if propuesta == secreto:
            print(f"Correcto. Intentos: {intentos}")
            break
        elif propuesta < secreto:
            print("Es mayor.")
        else:
            print("Es menor.")


def menu():
    while True:
        print("\n--- PRÁCTICA DE LÓGICA ---")
        print("1. Clasificar número")
        print("2. Tabla de multiplicar")
        print("3. Sumar hasta ingresar cero")
        print("4. Adivinar el número")
        print("0. Salir")

        opcion = input("Opción: ")

        if opcion == "1":
            ejercicio_clasificar_numero()
        elif opcion == "2":
            ejercicio_tabla()
        elif opcion == "3":
            ejercicio_suma_hasta_cero()
        elif opcion == "4":
            ejercicio_adivinar()
        elif opcion == "0":
            print("Fin de la práctica.")
            break
        else:
            print("Opción no válida.")


if __name__ == "__main__":
    menu()
