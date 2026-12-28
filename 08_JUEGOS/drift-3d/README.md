# Neon Drift — juego de carreras 3D

Juego arcade de drift para navegador, construido con Three.js y JavaScript nativo. Es un proyecto independiente de la guía de Python.

## Jugar en línea

https://jeem244.github.io/Guias/08_JUEGOS/drift-3d/

## Ejecutar en tu computadora

Necesitas un navegador actualizado con WebGL 2 y conexión a internet para cargar Three.js desde jsDelivr.

1. Descarga o clona el repositorio.
2. Abre PowerShell dentro de la carpeta 08_JUEGOS/drift-3d.
3. Inicia un servidor estático:

   ```powershell
   python -m http.server 8000
   ```

4. Abre http://localhost:8000.

No abras index.html haciendo doble clic. Los módulos JavaScript del navegador necesitan servirse mediante HTTP.

## Controles

| Acción | Teclado | Pantalla táctil |
|---|---|---|
| Acelerar | W o flecha arriba | GAS |
| Frenar / reversa | S o flecha abajo | BRAKE |
| Girar | A / D o flechas | ◀ / ▶ |
| Freno de mano / drift | Espacio | DRIFT |
| Reiniciar sesión | R | RESET en pausa |
| Pausar / continuar | Esc | Botón II |

## Características

- Cámara de persecución detrás del coche, con campo de visión dinámico según la velocidad.
- Pista ovalada cerrada con asfalto, bordillos, línea central, barreras, conos, árboles y lámparas.
- Controles de teclado y controles táctiles con botones que se mantienen pulsados.
- Conducción arcade con aceleración, frenado, reversa, inercia lateral, dirección dependiente de la velocidad y menor agarre al activar el freno de mano.
- Ángulo de drift calculado a partir de la velocidad lateral y longitudinal.
- Humo mediante un conjunto reutilizable de partículas detrás de las ruedas traseras.
- Puntuación por mantener velocidad y ángulo sobre la pista; el multiplicador aumenta al enlazar derrapes.
- Récord personal guardado en localStorage del navegador.

La conducción es deliberadamente arcade: no pretende simular un modelo profesional de neumáticos ni daños mecánicos.

## Estructura

```text
drift-3d/
├── index.html
├── styles.css
├── README.md
└── src/
    └── main.js
```

## Tecnología

- Three.js 0.188.0 para escena, cámara, geometrías y renderizado 3D.
- HTML y CSS para la interfaz.
- JavaScript con módulos ES para conducción, controles, partículas y puntuación.
- No necesita React, Node.js, npm, backend ni proceso de compilación.
- WebGLRenderer.setAnimationLoop() para el ciclo de dibujo.

## Ajustes rápidos

Los principales valores se encuentran al inicio de src/main.js:

- TRACK_RX y TRACK_RZ: dimensiones del circuito.
- TRACK_HALF_WIDTH: ancho útil de la pista.
- MAX_SPEED: límite de velocidad.
- lateralGrip: agarre lateral; un valor menor permite más deslizamiento.
- turnRate: respuesta de dirección.
- state.combo: multiplicador de puntuación.

## Referencias

- https://github.com/mrdoob/three.js
- https://threejs.org/manual/#en/creating-a-scene
- https://threejs.org/docs/#api/en/renderers/WebGLRenderer