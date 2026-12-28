# Errores y excepciones

Un error puede impedir que el programa funcione o detenerlo durante su ejecución.

## Tipos generales

- Sintaxis: el código no respeta las reglas del lenguaje.
- Ejecución: ocurre un problema mientras se ejecuta.
- Lógica: el programa corre, pero produce un resultado incorrecto.

## try y except

```python
try:
    numero = int(input("Número entero: "))
    print(10 / numero)
except ValueError:
    print("Debes escribir un entero.")
except ZeroDivisionError:
    print("No se puede dividir entre cero.")
```

Captura excepciones específicas. Un `except:` general puede ocultar errores que deberías detectar.

## else y finally

- `else`: se ejecuta si no hubo excepción en el `try`.
- `finally`: se ejecuta al salir del bloque, haya ocurrido una excepción o no.

```python
try:
    valor = int("25")
except ValueError:
    print("Dato inválido")
else:
    print("Conversión:", valor)
finally:
    print("Proceso terminado")
```

## raise

Permite generar una excepción cuando una regla del programa no se cumple.

```python
def dividir(a, b):
    if b == 0:
        raise ValueError("El divisor no puede ser cero")
    return a / b
```

## Excepciones propias

```python
class SaldoInsuficienteError(Exception):
    pass
```

Puedes crear excepciones propias cuando una aplicación tiene errores de dominio específicos.

## Depuración

1. Lee el tipo y mensaje de la excepción.
2. Identifica el archivo y línea indicados en el traceback.
3. Reproduce el error con los mismos datos.
4. Inspecciona variables con el depurador o `print()`.
5. Corrige la causa, no solo el síntoma.

No uses excepciones para controlar cada decisión normal del programa; primero valida condiciones cuando sea apropiado.
