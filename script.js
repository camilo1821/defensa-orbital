let canvas = document.getElementById("gameCanvas");
let ctx = canvas.getContext("2d");
let scoreValue = document.getElementById("scoreValue");
let animationFrameId;
let mouseX = 675;
let mouseY = 287;
//let presionada = "w"; // Variable para almacenar la tecla presionada, por defecto es "w"
//let x, y;  // Variables para almacenar la posición del mouse cuando se presiona una tecla con dos naves
let enemigos = []; // Array para almacenar los enemigos
let balas = []; // Array para almacenar las balas
let contador = 0; // Variable para contar el puntaje por cada enemigo eliminado
let ultimoPuntajeMostrado = null;
const musicaFondo = new Audio("assets/musicafondo.mp3");
musicaFondo.volume = 0.2;
let juegoIniciado = false;

let reproducirMusica = function () {
  musicaFondo.play().catch((error) => {
    console.error("No se pudo reproducir la música de fondo:", error);
  });
};

let actualizarPuntaje = function () {
  if (ultimoPuntajeMostrado !== contador) {
    scoreValue.textContent = contador;
    ultimoPuntajeMostrado = contador;
  }
};

let detectKeyPress = function (event) {
  presionada = event.key;
  if (event.repeat) {
    return;
  }

  if (!juegoIniciado) {
    iniciarJuego();
    return;
  }

  // console.log(presionada); // Nos muestra en consola la tecla que se presiona
  // x = mouseX;  // Guardamos la posición del mouse en x e y cuando se presiona una tecla
  // y = mouseY;  // Guardamos la posición del mouse en x e y cuando se presiona una tecla

  if (musicaFondo.paused) {
    reproducirMusica();
  } else {
    musicaFondo.pause();
  }
};

document.addEventListener("keydown", detectKeyPress);

let tareaProgramada = function () {
  setInterval(() => {
    let enemigo = {
      x: Math.floor(Math.random() * (canvas.width - 20)), // Posición aleatoria en x del enemigo
      y: 0, // Posición inicial en y del enemigo
    };
    enemigos.push(enemigo); // Agregamos el enemigo al array de enemigos
  }, 1000); // Ejecuta la función cada 1000 milisegundos (1 segundo)
};

let render = function () {
  //console.log("Renderizando el juego"); // Nos muestra en consola que se está renderizando el juego
  // constantemente muchas veces por segundo

  // pintar el fondo

  let fondo = new Image();
  fondo.src = "assets/fondo-4.png";
  fondo.onload = function () {
    ctx.drawImage(fondo, 0, 0, canvas.width, canvas.height);
  };

  // pintar la nave

  let nave = new Image();
  nave.src = "assets/nave-2.png";
  nave.onload = function () {
    ctx.drawImage(nave, mouseX, mouseY, 50, 50);
  };

  // pintar los enemigos

  for (let i = 0; i < enemigos.length; i++) {
    // enemigos
    let enemy = new Image();
    enemy.src = "assets/enemy-2.png";
    //enemy.onload = function () {
    ctx.drawImage(enemy, enemigos[i].x, (enemigos[i].y += 3), 50, 50);
    //};

    if (enemigos[i].y > canvas.height) {
      //console.log("Debería eliminar el enemigo"); // Nos muestra en consola que debería eliminar el enemigo
      enemigos.splice(i, 1); // Elimina el enemigo del array si llega al final del canvas
      contador -= 100; // Disminuye el puntaje en 100 por cada enemigo que llega al final del canvas
    }
  }

  // pintar las balas

  for (let i = 0; i < balas.length; i++) {
    // balas
    let bullet = new Image();
    bullet.src = "assets/bala-2.png";
    ctx.drawImage(bullet, balas[i].x, (balas[i].y -= 25), 50, 50);

    if (balas[i].y <= 0) {
      //console.log("Debería eliminar la bala"); // Nos muestra en consola que debería eliminar la bala
      balas.splice(i, 1); // Elimina la bala del array si llega al final del canvas
    }

    if (
      enemigos != undefined &&
      enemigos.length > 0 &&
      balas != undefined &&
      balas.length > 0
    ) {
      let indice = enemigos.findIndex((enemigo) => {
        return (
          balas[i].x <= enemigo.x + 25 && // Verifica si la bala está dentro del rango x a la derecha del enemigo
          balas[i].x >= enemigo.x - 25 && // Verifica si la bala está dentro del rango x a la izquierda del enemigo
          balas[i].y <= enemigo.y + 25 && // Verifica si la bala está dentro del rango y abajo del enemigo
          balas[i].y >= enemigo.y - 25 // Verifica si la bala está dentro del rango y arriba del enemigo
        );
      });

      if (indice != -1) {
        enemigos.splice(indice, 1); // Elimina el enemigo del array si la bala colisiona con él
        balas.splice(i, 1); // Elimina la bala del array si colisiona con un enemigo
        contador += 100; // Aumenta el puntaje en 100 por cada enemigo eliminado
      }
    }
  }

  actualizarPuntaje();
};

// MOVER DOS NAVES AL MISMO TIEMPO

//   let nave = new Image();
//   nave.src = "assets/nave-2.png";
//   nave.onload = function () {
//     if (presionada == "w") {
//       ctx.drawImage(nave, mouseX, mouseY, 80, 80);
//     } else {
//       ctx.drawImage(nave, x, y, 80, 80);
//     }
//   };

//   let nave2 = new Image();
//   nave2.src = "assets/nave-2.png";
//   nave2.onload = function () {
//     if (presionada == "q") {
//       ctx.drawImage(nave2, mouseX, mouseY, 50, 50);
//     } else {
//       ctx.drawImage(nave2, x, y, 50, 50);
//     }
//   };
// };

let detectMousePosition = function (event) {
  // Convierte las coordenadas visuales del canvas a sus coordenadas reales.
  const bounds = canvas.getBoundingClientRect();
  if (bounds.width === 0 || bounds.height === 0) {
    return;
  }

  mouseX =
    (event.clientX - bounds.left) * (canvas.width / bounds.width);
  mouseY =
    (event.clientY - bounds.top) * (canvas.height / bounds.height);

  mouseX = Math.max(0, Math.min(canvas.width - 50, mouseX));
  mouseY = Math.max(0, Math.min(canvas.height - 50, mouseY));
};

canvas.addEventListener("pointermove", function (event) {
  if (!event.isPrimary) {
    return;
  }
  event.preventDefault();
  detectMousePosition(event);
});

canvas.addEventListener("pointerdown", function (event) {
  if (!event.isPrimary) {
    return;
  }

  event.preventDefault();
  detectMousePosition(event);
  disparar();

  if (typeof canvas.setPointerCapture === "function") {
    canvas.setPointerCapture(event.pointerId);
  }
});

const efectoDisparo = new Audio("assets/shoot.wav"); // Crea un objeto de audio para el efecto de disparo

let disparar = function () {
  efectoDisparo.volume = 0.2; // Establece el volumen del efecto de disparo
  efectoDisparo.play(); // Reproduce el efecto de disparo

  let shot = {
    x: mouseX, // Posición de la bala en x
    y: mouseY, // Posición de la bala en y
  };
  balas.push(shot); // Agregamos la bala al array de balas
};

// Función para disparar automáticamente cada 500 milisegundos (0.5 segundos)

// setInterval(() => {
//   disparar(); // Llama a la función disparar cada 500 milisegundos (0.5 segundos)
// }, 500);

let gameLoop = function () {
  render();
  animationFrameId = requestAnimationFrame(() => gameLoop()); // Hace el loop constantemente para cargar el videojuego
  // Por cada microsegundo que tenga un cambio va a llamar al game loop y va a renderizar el juego.
  // Se encarga de borrar y pintar el canvas constantemente
};

let iniciarJuego = function () {
  if (juegoIniciado) {
    return;
  }

  juegoIniciado = true;
  document.getElementById("startOverlay").hidden = true;
  reproducirMusica();
  gameLoop();
  tareaProgramada();
};

document
  .getElementById("startOverlay")
  .addEventListener("click", iniciarJuego);
