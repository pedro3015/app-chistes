const JOKE_API = "https://v2.jokeapi.dev/joke/Programming?lang=es";
const chisteTexto = document.getElementById("chiste");
const btnChiste = document.getElementById("btn-chiste");

async function obtenerChiste() {
  try {
    const url = JOKE_API;
    const repuesta = await fetch(url);
    if (!repuesta.ok) {
      throw new Error(`Error: ${repuesta.status}`);
    }

    const datos = await repuesta.json();
    return datos;
  } catch (error) {
    return error;
  }
}

function mostrarChiste(chiste) {
  if (!chiste) {
    chisteTexto.textContent = "Error";
    return;
  }

  if (chiste.type == "twopart") {
    chisteTexto.innerHTML = `${chiste.setup} <br>${chiste.delivery}`;
  } else {
    chisteTexto.textContent = `${chiste.joke}`;
  }
}

async function main() {
  chisteTexto.textContent = "Cargando...";
  const chiste = await obtenerChiste();
  mostrarChiste(chiste);
}

btnChiste.addEventListener("click", main);
