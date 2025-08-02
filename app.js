let nombres = [];
let amigoSecreto = "";

// Agrega el nombre ingresado
function agregarAmigo() {
  const input = document.getElementById("amigo");
  const nombre = input.value.trim();
  if (nombre && !nombres.includes(nombre)) {
    nombres.push(nombre);
    actualizarLista();
    input.value = "";
  }
}

// Actualiza la lista visual de nombres ingresados
function actualizarLista() {
  const lista = document.getElementById("listaAmigos");
  lista.innerHTML = "";
  nombres.forEach(n => {
    const item = document.createElement("li");
    item.textContent = n;
    lista.appendChild(item);
  });
}

// Sortea aleatoriamente un nombre como amigo secreto
function sortearAmigo() {
  if (nombres.length < 2) {
    alert("Agrega al menos dos personas para sortear.");
    return;
  }
  amigoSecreto = nombres[Math.floor(Math.random() * nombres.length)];
  const resultado = document.getElementById("resultado");
  resultado.innerHTML = `<li> Se ha elegido un amigo secreto. Intenta adivinar quién es.</li>`;
}
function adivinarAmigo() {
  if (!amigoSecreto) {
    alert("Primero debes sortear un amigo secreto.");
    return;
  }

  const intento = prompt("¿Quién crees que es tu amigo secreto?");
  const mensaje = document.getElementById("adivinanza");

  if (!intento) {
    mensaje.textContent = "No escribiste ningún nombre.";
    return;
  }

  if (intento.trim().toLowerCase() === amigoSecreto.toLowerCase()) {
    mensaje.textContent = ` ¡Correcto! Tu amigo secreto es ${amigoSecreto}.`;
  } else {
    mensaje.textContent = ` Ups... No es ${intento}. Intenta otra vez.`;
  }
}