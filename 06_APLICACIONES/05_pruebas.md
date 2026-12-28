# Pruebas y calidad del código

Las pruebas ayudan a comprobar que el programa hace lo que se espera.

## assert

```python
def sumar(a, b):
    return a + b

assert sumar(2, 3) == 5
assert sumar(-1, 1) == 0
```

`assert` es útil para comprobaciones de desarrollo, pero puede desactivarse al ejecutar Python con optimizaciones. No lo uses para validar datos de usuarios o seguridad.

## unittest

```python
import unittest

def es_par(numero):
    return numero % 2 == 0


class PruebasEsPar(unittest.TestCase):
    def test_numero_par(self):
        self.assertTrue(es_par(4))

    def test_numero_impar(self):
        self.assertFalse(es_par(5))


if __name__ == "__main__":
    unittest.main()
```

Guarda el ejemplo como `test_es_par.py` y ejecútalo con:

```powershell
python -m unittest
```

## Tipos de pruebas

- Unitarias: prueban una unidad pequeña.
- Integración: revisan cómo trabajan juntas varias partes.
- Sistema: prueban la aplicación completa.
- Regresión: comprueban que cambios nuevos no rompan funciones anteriores.

## Calidad

- Nombres claros.
- Funciones pequeñas.
- Manejo correcto de excepciones.
- Pruebas para casos normales y límites.
- Formato consistente.
- Comentarios que expliquen motivos, no cada línea obvia.
