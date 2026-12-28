# Proyecto 2 - Gestor de tareas

## Objetivo
Crear una aplicación de consola para administrar tareas.

## Datos de una tarea
Identificador, título, descripción opcional y estado (pendiente o completada). Representa cada tarea con un diccionario y guarda las tareas en una lista.

## Funciones sugeridas
- `agregar_tarea(tareas)`
- `listar_tareas(tareas)`
- `completar_tarea(tareas, id_tarea)`
- `eliminar_tarea(tareas, id_tarea)`
- `buscar_tarea(tareas, texto)`
- `main()`

## Pasos
1. Construye el menú.
2. Agrega tareas en memoria.
3. Lista las tareas con su identificador y estado.
4. Permite completar una tarea.
5. Permite eliminar por identificador.
6. Valida que el identificador exista.
7. Guarda y carga datos JSON para conservarlos entre ejecuciones.

## Mejoras
Prioridad, fecha de vencimiento, filtro por estado, búsqueda por texto y ordenamiento.

**Importante:** no uses la posición de la lista como identificador permanente si vas a eliminar elementos; crea IDs independientes.
