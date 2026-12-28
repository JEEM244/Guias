# Proyecto 1 - Calculadora de consola

## Objetivo
Crear una calculadora que permita sumar, restar, multiplicar y dividir.

## Requisitos
- Mostrar un menú.
- Pedir dos números.
- Validar que las entradas sean numéricas.
- Evitar división entre cero.
- Permitir realizar varias operaciones.
- Tener una opción para salir.

## Diseño sugerido
Divide el programa en funciones: `mostrar_menu()`, `pedir_numero(mensaje)`, `calcular(operacion, a, b)` y `main()`.

## Pasos
1. Resuelve primero una operación con dos variables fijas.
2. Convierte cada operación en una función.
3. Agrega el menú con `while`.
4. Usa `try/except` para entradas incorrectas.
5. Prueba valores positivos, negativos, decimales y divisor cero.

## Mejoras
- Potencia y módulo.
- Historial de operaciones.
- Guardar historial en un archivo de texto.
- Permitir continuar usando el último resultado.

**Terminado cuando:** el programa no se cierra por una entrada inválida, muestra resultados correctos y permite salir de forma controlada.
