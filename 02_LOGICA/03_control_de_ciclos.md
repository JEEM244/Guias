# Control del flujo de los ciclos

Python incluye instrucciones para alterar el comportamiento normal de un ciclo.

## break

Termina inmediatamente el ciclo más cercano.

```python
for numero in range(1, 10):
    if numero == 5:
        break
    print(numero)
```

Se imprimen los números del 1 al 4.

## continue

Salta el resto de la vuelta actual y pasa a la siguiente.

```python
for numero in range(1, 6):
    if numero == 3:
        continue
    print(numero)
```

El 3 no se imprime.

## pass

No hace nada. Sirve como marcador temporal cuando la sintaxis necesita un bloque, pero todavía no has escrito su contenido.

```python
if True:
    pass  # Pendiente de implementar
```

No confundas `pass` con `continue`: uno no hace nada; el otro salta a la siguiente vuelta.

## else en ciclos

Un `else` después de un ciclo se ejecuta si el ciclo terminó normalmente, sin que se haya ejecutado `break`.

```python
for numero in range(2, 5):
    print(numero)
else:
    print("El ciclo terminó normalmente")
```

## Menús con while

```python
while True:
    print("\n1. Saludar")
    print("2. Mostrar ayuda")
    print("0. Salir")

    opcion = input("Elige: ")

    if opcion == "1":
        print("Hola")
    elif opcion == "2":
        print("Este es un menú de práctica")
    elif opcion == "0":
        print("Hasta luego")
        break
    else:
        print("Opción no válida")
```

## Buenas prácticas

- Asegúrate de que el usuario tenga una forma de salir de un menú.
- Evita ciclos infinitos accidentales.
- Usa nombres claros para contadores y acumuladores.
- No agregues `break` o `continue` si una condición normal hace el código más entendible.
