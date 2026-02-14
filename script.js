

function mostrarContenido() {
    document.getElementById("inicioPantalla").style.display = "none";
    document.getElementById("contenido").style.display = "block";

    const musica = document.getElementById("musica");
    musica.volume = 0.3;
    musica.play();
}




function crearCorazon() {
    const corazon = document.createElement("div");
    corazon.classList.add("corazon");
    corazon.innerHTML = "☁️";

    corazon.style.left = Math.random() * 100 + "vw";
    corazon.style.fontSize = Math.random() * 20 + 10 + "px";

    document.body.appendChild(corazon);

    setTimeout(() => {
        corazon.remove();
    }, 5000);
}

setInterval(crearCorazon, 300);


