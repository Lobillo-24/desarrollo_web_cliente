const boton = () => {

    let boton = document.getElementById("boton");
    boton.addEventListener("click", () => {
        getDatosJSON();
    });

}

const getDatosJSON = () => {

    fetch('https://fakestoreapi.com/products')
    .then(response => response.json())
    .then((datos) => {
        // console.log(datos);
        showDatos(datos);
        console.log("Datos cargados");
    });

}

const getDatos = () => {

    fetch('https://fakestoreapi.com/products')
    .then(response => response.text())
    .then((texto) => {
        console.log(texto);
        showTexto(texto);
        console.log("Datos cargados");
    });

}

const showTexto = (strDatos) => {
    document.getElementById("idRespuesta").innerText = strDatos;
}

const showDatos = (datos) => {

    console.log("datos", datos);
    // document.getElementById("idRespuesta").textContent = datos[0].title;
    
    // Mostrar todos los productos, id, title, precio

    let respuesta = document.getElementById("idRespuesta");
    respuesta.innerHTML = "";

    for (let i = 0; i < datos.length; i++) {

        let producto = datos[i];

        let div = document.createElement("div");

        let id = document.createElement("h2");
        id.textContent = "id: " + producto.id;

        let titulo = document.createElement("h3");
        titulo.textContent = producto.title;

        let precio = document.createElement("p");
        precio.textContent = "precio: " + producto.price + " €";

        div.appendChild(id);
        div.appendChild(titulo);
        div.appendChild(precio);

        respuesta.appendChild(div);

    }

}



(function (){
    console.log("Hola desde script.js");
    boton();
})();