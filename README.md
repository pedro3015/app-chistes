# App Cuenta Chistes 💻😄

Una aplicación web interactiva y ligera que consume la **JokeAPI** para obtener y mostrar chistes sobre programación en español de forma aleatoria.

🚀 **[Ver el proyecto en vivo en Netlify](https://app-cuenta-chistes.netlify.app/)**

## Características Principales

* **Chistes Temáticos:** Obtiene chistes enfocados exclusivamente en el ámbito de la programación y desarrollo.
* **Soporte para Formatos Flexibles:** Detecta automáticamente si el chiste consta de una sola parte o de dos partes (*pregunta y remate*) para mostrarlos correctamente en pantalla.
* **Indicador de Carga:** Ofrece retroalimentación visual al usuario mostrando un estado de "Cargando..." mientras se consulta la API.
* **Interfaz "Dark Mode":** Estilizada desde cero con un esquema de colores oscuros, contraste fluido y efectos de transición en los botones.

## Tecnologías Utilizadas

* **Frontend:** HTML5, CSS3 puro (utilizando Custom Properties) y JavaScript Vanilla (ES6+).
* **API Externa:** [JokeAPI](https://jokeapi.dev/) (Categoría: *Programming*, Idioma: *Español*).
* **Fuentes:** [Google Fonts](https://fonts.google.com/) (Noto Sans).
* **Despliegue:** [Netlify](https://www.netlify.com/).

## Aspectos Técnicos Destacados

* **Asincronismo con Async/Await:** Implementación de peticiones HTTP asíncronas con la API nativa `fetch` y manejo de errores mediante bloques `try...catch`.
* **Lógica de Renderizado Dinámico:** Discriminación en el frontend para manejar las estructuras `single` y `twopart` devueltas por la API en formato JSON.
* **CSS Moderno:** Uso de variables `:root` para gestionar la paleta de colores y layouts dinámicos con Flexbox para el centrado del contenido.

## Instalación y Uso Local

1. Clona este repositorio:
   ```bash
   git clone [https://github.com/pedro3015/app-cuenta-chistes.git](https://github.com/pedro3015/app-cuenta-chistes.git)
