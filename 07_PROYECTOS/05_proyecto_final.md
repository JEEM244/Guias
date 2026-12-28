# Proyecto final - Biblioteca personal

## Objetivo
Construir una aplicación para administrar libros, cómics, manga u otros materiales de lectura.

## Funcionalidades mínimas
1. Registrar un elemento.
2. Listar todos los elementos.
3. Buscar por título.
4. Cambiar estado de lectura.
5. Editar información.
6. Eliminar un registro.
7. Guardar y cargar información desde JSON.
8. Validar entradas y manejar errores.

## Modelo de datos sugerido
Cada elemento puede contener `id`, `titulo`, `autor`, `tipo`, `estado` y `calificacion` opcional.

## Organización sugerida
```text
biblioteca/
├── main.py
├── modelos.py
├── operaciones.py
├── almacenamiento.py
├── datos/
│   └── biblioteca.json
└── README.md
```

- `modelos.py`: estructura de los datos o clases.
- `operaciones.py`: altas, consultas, cambios y bajas.
- `almacenamiento.py`: lectura y escritura JSON.
- `main.py`: menú y coordinación.

## Fases
1. Versión en memoria usando listas y diccionarios.
2. Separar funciones en módulos.
3. Persistir datos en JSON.
4. Agregar validaciones y excepciones.
5. Escribir pruebas para las operaciones principales.
6. Mejorar la interfaz de consola.

## Retos opcionales
SQLite, exportación CSV, estadísticas de lectura, interfaz gráfica o aplicación web y API para consultar información externa.

## Entrega
Incluye un README con requisitos, instalación, ejecución, estructura, funciones y ejemplos de uso. El proyecto está terminado cuando otra persona puede ejecutarlo siguiendo tus instrucciones.
