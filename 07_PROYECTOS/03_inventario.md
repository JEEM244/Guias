# Proyecto 3 - Inventario con JSON

## Objetivo
Crear un inventario sencillo que guarde productos en un archivo JSON.

## Campos
ID, nombre, precio y cantidad disponible.

## Funciones sugeridas
- Cargar datos al iniciar.
- Guardar datos después de cada cambio.
- Agregar producto.
- Mostrar inventario.
- Buscar por nombre o ID.
- Actualizar cantidad.
- Eliminar producto.
- Calcular el valor total del inventario.

## Reglas
- El precio no puede ser negativo.
- La cantidad debe ser un entero no negativo.
- No permitas IDs repetidos.
- Si el archivo no existe, inicia con una lista vacía.
- Si el JSON está dañado, informa el problema y evita sobrescribirlo automáticamente.

## Mejoras
Exportar a CSV, alertar cuando el stock sea bajo y registrar movimientos de entrada y salida. Separa la lógica del inventario y el menú.
