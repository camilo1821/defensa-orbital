# Defensa Orbital

Defensa Orbital es un videojuego arcade de una sola página, creado con HTML, CSS y JavaScript. El jugador mueve una nave, dispara a los enemigos y evita que lleguen al final del campo.

## Cómo iniciar

No requiere instalación ni compilación:

1. Abre `index.html` en un navegador moderno.
2. Pulsa **Iniciar Defensa Orbital**, cualquier tecla o toca la pantalla para comenzar.

También puedes abrir la carpeta en Visual Studio Code y ejecutar `index.html` con una extensión de servidor local, como Live Server.

## Controles

### Ordenador

- Mueve el mouse sobre el campo para mover la nave.
- Haz clic para disparar.
- Después de iniciar, pulsa cualquier tecla para pausar o reanudar la música.

### Celular o tablet

- Desliza el dedo sobre el campo para mover la nave.
- Toca el campo para disparar.
- Usa la pantalla inicial para comenzar el juego y activar la música.

Los navegadores pueden requerir una interacción antes de permitir reproducir audio.

## Puntuación

- Cada enemigo eliminado suma **100 puntos**.
- Cada enemigo que escapa resta **100 puntos**.

## Estructura del proyecto

```text
videojuego/
├── index.html       # Estructura de la página y pantalla inicial
├── style.css        # Estilos y adaptación a distintos tamaños de pantalla
├── script.js        # Bucle del juego, controles, audio y puntuación
└── assets/          # Imágenes y sonidos del juego
```

El juego utiliza el elemento `canvas` con un área lógica inicial de 1350 × 575 píxeles. Los recursos principales están en `assets/`, como `fondo-4.png`, `nave-2.png`, `enemy-2.png`, `bala-2.png`, `musicafondo.mp3` y `shoot.wav`. `assets/nave.png` se utiliza como favicon.
