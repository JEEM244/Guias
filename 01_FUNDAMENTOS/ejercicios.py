# Ejercicios integradores de fundamentos
#
# Ejecuta este archivo con:
# python ejercicios.py
#
# Cuando domines cada sección, intenta resolverla sin mirar los ejemplos.

print("=== 1. VARIABLES Y TIPOS ===")

nombre = "Alex"
edad = 16
altura = 1.70
es_estudiante = True
dato_pendiente = None

print(f"Nombre: {nombre}")
print(f"Edad: {edad}")
print(f"Altura: {altura}")
print(f"Estudiante: {es_estudiante}")
print(f"Dato pendiente: {dato_pendiente}")

print("\nTipos:")
print(type(nombre))
print(type(edad))
print(type(altura))
print(type(es_estudiante))
print(type(dato_pendiente))


print("\n=== 2. CONVERSIONES ===")

edad_como_texto = str(edad)
numero_como_texto = "250"
numero_convertido = int(numero_como_texto)

print("Edad como texto:", edad_como_texto)
print("250 + 50 =", numero_convertido + 50)


print("\n=== 3. OPERADORES ARITMÉTICOS ===")

numero1 = 17
numero2 = 5

print("Suma:", numero1 + numero2)
print("Resta:", numero1 - numero2)
print("Multiplicación:", numero1 * numero2)
print("División:", numero1 / numero2)
print("División entera:", numero1 // numero2)
print("Residuo:", numero1 % numero2)
print("Potencia:", numero1 ** numero2)


print("\n=== 4. COMPARACIONES Y LÓGICA ===")

calificacion = 85
asistencia = True

aprobo = calificacion >= 70
cumple_asistencia = asistencia
puede_acreditar = aprobo and cumple_asistencia

print("¿Aprobó?", aprobo)
print("¿Cumple asistencia?", cumple_asistencia)
print("¿Puede acreditar?", puede_acreditar)


print("\n=== 5. ACTUALIZAR PUNTOS ===")

puntos = 500
puntos += 150
puntos -= 75
puntos *= 2

print("Puntos finales:", puntos)
print("¿Supera 1,000?", puntos > 1000)


print("\n=== 6. PERTENENCIA ===")

lenguaje = "Python"
print("¿La letra P está en el texto?", "P" in lenguaje)
print("¿La letra z está en el texto?", "z" in lenguaje)


# ============================================================
# RETOS PARA RESOLVER
# ============================================================
#
# 1. Crea tres variables con datos de un videojuego:
#    nombre del personaje, nivel y vida.
#    Muestra sus valores y sus tipos.
#
# 2. Convierte el texto "42" a entero y multiplícalo por 3.
#
# 3. Crea dos números y calcula su promedio.
#
# 4. Comprueba si un número es par utilizando el operador %.
#
# 5. Crea dos listas con los mismos elementos y comprueba:
#    - Si tienen el mismo contenido con ==.
#    - Si son el mismo objeto con is.
#
# 6. Pide al usuario dos números, conviértelos a float y muestra
#    suma, resta, multiplicación y división. Comprueba que el
#    segundo número no sea cero antes de dividir.
#
# 7. Calcula cuántos minutos completos y segundos sobran
#    a partir de una cantidad total de segundos.
