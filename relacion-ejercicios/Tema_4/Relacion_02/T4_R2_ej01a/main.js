// Tema normal: cambio el objeto style de cada elemento desde JavaScript
const temaNormal = () => {
  console.log("Aplicando tema normal");

  document.body.style.margin = "0";
  document.body.style.padding = "10px 20px";
  document.body.style.minHeight = "100vh";
  document.body.style.boxSizing = "border-box";
  document.body.style.backgroundColor = "#ffffcc";
  document.body.style.borderLeft = "40px solid #1fb5e0";
  document.body.style.fontFamily = "Arial, Helvetica, sans-serif";
  document.body.style.fontSize = "14px";

  document.getElementById("menu").style.fontWeight = "bold";
  document.getElementById("parrafoOculto").style.display = "block";

  const marco = document.getElementById("marco");
  marco.style.width = "400px";
  marco.style.padding = "4px";
  marco.style.border = "1px solid #000000";
  marco.style.backgroundColor = "#ffff00";
};

// Tema minimalista: fondo blanco, letra serif, sin barra y sin el párrafo oculto
const temaMinimalista = () => {
  console.log("Aplicando tema minimalista");

  document.body.style.backgroundColor = "#ffffff";
  document.body.style.borderLeft = "none";
  document.body.style.fontFamily = "Georgia, 'Times New Roman', serif";
  document.body.style.fontSize = "16px";

  document.getElementById("menu").style.fontWeight = "normal";
  document.getElementById("parrafoOculto").style.display = "none";

  const marco = document.getElementById("marco");
  marco.style.padding = "0";
  marco.style.border = "none";
  marco.style.backgroundColor = "transparent";
};

const inicializaEventos = () => {
  document.getElementById("temaNormal").addEventListener("click", (event) => {
    event.preventDefault(); // Para que el enlace no recargue la página
    temaNormal();
  });

  document.getElementById("temaMinimalista").addEventListener("click", (event) => {
    event.preventDefault();
    temaMinimalista();
  });
};

(function () {
  console.log("ejecutando main.js");
  temaNormal(); // Al entrar se ve el tema normal
  inicializaEventos();
})();