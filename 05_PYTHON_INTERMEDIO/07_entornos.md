# Entornos virtuales y dependencias

Un entorno virtual mantiene las bibliotecas de un proyecto separadas de otros proyectos.

Desde la carpeta del proyecto, en Windows PowerShell:

```powershell
python -m venv .venv
.venv\Scripts\Activate.ps1
```

En CMD:

```bat
.venv\Scripts\activate.bat
```

Si PowerShell bloquea la activación por políticas del sistema, puedes ejecutar el intérprete directamente:

```powershell
.venv\Scripts\python.exe --version
```

## pip

`pip` instala paquetes desde el índice configurado.

```powershell
python -m pip install requests
python -m pip show requests
python -m pip uninstall requests
```

Es preferible usar `python -m pip` para asociar pip al intérprete correcto.

## requirements.txt

Guarda dependencias para reproducir el entorno:

```powershell
python -m pip freeze > requirements.txt
python -m pip install -r requirements.txt
```

No subas la carpeta `.venv` al repositorio. Añádela a `.gitignore`.

## Seleccionar intérprete en VS Code

1. Abre la paleta de comandos.
2. Busca **Python: Select Interpreter**.
3. Selecciona el intérprete dentro de `.venv`.
4. Comprueba la ruta en la terminal.

Un entorno virtual no instala otra versión de Python por sí solo; utiliza una instalación base existente.
