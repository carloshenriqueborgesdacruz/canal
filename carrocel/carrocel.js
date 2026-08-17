const slide = document.querySelector(".carousel-slide");
const imagens = document.querySelectorAll(".carousel-slide img");

let contador = 0;

document.getElementById("nextBtn").addEventListener("click", () => {
    contador++;

    if (contador >= imagens.length) {
        contador = 0;
    }

    slide.style.transform = `translateX(-${contador * 100}%)`;
});

document.getElementById("prevBtn").addEventListener("click", () => {
    contador--;

    if (contador < 0) {
        contador = imagens.length - 1;
    }

    slide.style.transform = `translateX(-${contador * 100}%)`;
});