# Bases de datos con SQLite

SQLite es una base de datos relacional que guarda la información en un archivo. Python incluye el módulo `sqlite3`, por lo que no necesitas instalar un servidor para practicar.

## Crear conexión y tabla

```python
import sqlite3

conexion = sqlite3.connect("tienda.db")
cursor = conexion.cursor()

cursor.execute("""
CREATE TABLE IF NOT EXISTS productos (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    nombre TEXT NOT NULL,
    precio REAL NOT NULL
)
""")
conexion.commit()
conexion.close()
```

## Insertar datos de forma segura

```python
import sqlite3

with sqlite3.connect("tienda.db") as conexion:
    conexion.execute(
        "INSERT INTO productos (nombre, precio) VALUES (?, ?)",
        ("Teclado", 350.0)
    )
```

Utiliza parámetros (`?`) en vez de concatenar texto SQL. Esto evita errores de formato y reduce el riesgo de inyección SQL.

## Consultar

```python
with sqlite3.connect("tienda.db") as conexion:
    filas = conexion.execute(
        "SELECT id, nombre, precio FROM productos ORDER BY nombre"
    ).fetchall()

for fila in filas:
    print(fila)
```

## Operaciones básicas

- `INSERT`: agregar.
- `SELECT`: consultar.
- `UPDATE`: modificar.
- `DELETE`: eliminar.
- `CREATE TABLE`: crear estructura.

Antes de actualizar o eliminar, comprueba la condición `WHERE`. Sin ella puedes afectar todos los registros.

## Modelo mental

Una tabla organiza registros en filas y campos en columnas. La clave primaria identifica cada registro. Una clave foránea relaciona tablas.
