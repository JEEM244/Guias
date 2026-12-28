# 00. ¿Qué es programar?

## 1. Programar es resolver problemas con instrucciones

Programar consiste en diseñar y escribir instrucciones para que una computadora realice una tarea. La computadora ejecuta instrucciones con precisión, pero necesita que nosotros definamos qué debe hacer y en qué orden.

Ejemplo: queremos calcular el promedio de tres calificaciones.

1. Obtener las tres calificaciones.
2. Sumarlas.
3. Dividir la suma entre tres.
4. Mostrar el resultado.

La solución todavía puede describirse sin elegir un lenguaje. Eso es importante: primero entendemos el problema y después lo convertimos en código.

## 2. Algoritmos

Un algoritmo es una secuencia finita y ordenada de pasos para resolver un problema.

Un algoritmo debe ser:
- **Claro:** cada paso debe entenderse.
- **Ordenado:** los pasos deben seguir una secuencia lógica.
- **Finito:** debe terminar después de cierta cantidad de pasos.
- **Efectivo:** sus pasos deben poder realizarse.

Ejemplo en pseudocódigo:

```text
INICIO
    LEER calificacion1
    LEER calificacion2
    LEER calificacion3
    promedio = (calificacion1 + calificacion2 + calificacion3) / 3
    MOSTRAR promedio
FIN
```

El pseudocódigo describe la solución sin depender de las reglas exactas de un lenguaje.

## 3. Programa y lenguaje de programación

Un programa es un conjunto de instrucciones que una computadora puede ejecutar mediante el software correspondiente.

Un lenguaje de programación permite expresar esas instrucciones. Algunos ejemplos son Python, JavaScript, Java, C, C++ y C#.

Cada lenguaje tiene:
- **Sintaxis:** reglas para escribir instrucciones.
- **Semántica:** significado de esas instrucciones.
- **Herramientas:** intérpretes, compiladores, bibliotecas y editores.

## 4. Entrada, procesamiento y salida

Muchos programas se pueden entender con este modelo:

| Etapa | Qué sucede | Ejemplo |
|---|---|---|
| Entrada | Se reciben datos | Tres calificaciones |
| Procesamiento | Se realizan operaciones | Calcular el promedio |
| Salida | Se entrega un resultado | Mostrar 87.5 |

No todos los programas reciben datos directamente de una persona: también pueden leer archivos, sensores, bases de datos o servicios web.

## 5. Errores y depuración

Un error es un problema que impide que el programa funcione como se espera.

Categorías comunes:
- **Sintaxis:** el código no respeta las reglas del lenguaje.
- **Ejecución:** ocurre un problema mientras el programa corre, como dividir entre cero.
- **Lógica:** el programa se ejecuta, pero produce un resultado incorrecto.

Depurar significa investigar el comportamiento del programa para localizar y corregir errores. Leer el mensaje de error, revisar los valores y probar casos pequeños son hábitos fundamentales.

## 6. Ejercicios

1. Describe con tus palabras qué significa programar.
2. Escribe un algoritmo para calcular el área de un rectángulo.
3. Identifica entrada, procesamiento y salida en un cajero automático.
4. Explica la diferencia entre algoritmo y programa.
5. Inventa un ejemplo de error de sintaxis, uno de ejecución y uno lógico.

## 7. Resumen

Programar es resolver problemas mediante instrucciones. Antes de escribir código conviene entender el problema, diseñar un algoritmo y definir qué datos entran y qué resultado debe producirse.
