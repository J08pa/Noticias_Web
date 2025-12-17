setTimeout(() => {
  document.getElementById("pantallaInicio").style.display = "none";
  document.getElementById("contenido").style.display = "block";
}, 2500);

const API_URL_1 =
  "https://newsapi.org/v2/top-headlines?apiKey=3b815ad99ebb44b28426ec93837a7c99&lang=es&category=sports";
const API_URL_2 =
  "https://newsapi.org/v2/top-headlines?apiKey=3b815ad99ebb44b28426ec93837a7c99&lang=es&category=technology";

function cargarNoticias(apiUrl, contenedorId) {
  const contenedor = document.getElementById(contenedorId);
  contenedor.innerHTML = "Cargando noticias...";

  const peticion = new XMLHttpRequest();
  peticion.open("GET", apiUrl, true);

  peticion.onreadystatechange = function () {
    if (peticion.readyState === 4) {
      if (peticion.status === 200) {
        try {
          const datos = JSON.parse(peticion.responseText);
          const noticias = (
            datos.articles ||
            datos.news ||
            datos.data ||
            []
          ).slice(0, 10);

          if (noticias.length === 0) {
            contenedor.innerHTML =
              "No hay noticias por el momento. Regrese más tarde";
            return;
          }

          contenedor.innerHTML = "";
          noticias.forEach((noticia) => {
            const link = noticia.url || noticia.source?.url || "#";
            const articulo = document.createElement("div");
            articulo.className = "nuevoArt";
            articulo.innerHTML = `
                    <h3>
                    <a href="${link}" target ="_blank">${noticia.title}</a>
                    </h3>
                    <p>${
                      noticia.description ||
                      noticia.content ||
                      "No hay descripción"
                    }</p>
                    <img src="${noticia.urlToImage}"
                    alt="Imagen de la noticia"/>
                    `;
            contenedor.appendChild(articulo);
          });
        } catch (error) {
          contenedor.innerHTML = "Error con JSON";
          console.error(error);
        }
      } else {
        contenedor.innerHTML = "Error al intentar cargar las noticias";
      }
    }
  };
  peticion.send();
}
document
  .getElementById("btn1")
  .addEventListener("click", () => cargarNoticias(API_URL_1, "contenedor1"));
document
  .getElementById("btn2")
  .addEventListener("click", () => cargarNoticias(API_URL_2, "contenedor2"));

cargarNoticias(API_URL_1, "contenedor1");
cargarNoticias(API_URL_2, "contenedor2");
