# HTTP y APIs

Una API permite que dos programas intercambien información. Muchas APIs web utilizan HTTP y devuelven JSON.

## Conceptos HTTP

- GET: consultar.
- POST: enviar o crear.
- PUT/PATCH: actualizar.
- DELETE: eliminar.
- Código 200: respuesta correcta.
- Código 404: recurso no encontrado.
- Código 500: error del servidor.

El significado exacto depende del endpoint y su documentación.

## Primera petición

Para este ejemplo se utiliza la biblioteca externa `requests`.

Instalación:

```powershell
python -m pip install requests
```

Ejemplo:

```python
import requests

url = "https://jsonplaceholder.typicode.com/posts/1"

try:
    respuesta = requests.get(url, timeout=10)
    respuesta.raise_for_status()
    datos = respuesta.json()
    print(datos["title"])
except requests.RequestException as error:
    print("No se pudo consultar la API:", error)
except ValueError:
    print("La respuesta no contiene JSON válido.")
```

## Parámetros y encabezados

```python
respuesta = requests.get(
    "https://api.ejemplo.com/buscar",
    params={"q": "python", "pagina": 1},
    headers={"Accept": "application/json"},
    timeout=10
)
```

No uses una dirección ficticia como si fuera un servicio real; consulta la documentación de la API que elijas.

## Seguridad

- No publiques claves API ni tokens.
- Usa variables de entorno para secretos.
- Respeta límites de solicitudes y condiciones de uso.
- Configura tiempos de espera.
- Comprueba el código HTTP y valida los datos recibidos.
- No envíes datos privados a servicios que no conoces.
