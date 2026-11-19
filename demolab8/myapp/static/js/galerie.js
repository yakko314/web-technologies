"use strict";
// Array cu imaginile din folderul /static/media
const images = [
    "/static/media/toriel.png",
    "/static/media/toriel2.png",
    "/static/media/papyrus.png"
];

// Obtinem elementul principal din DOM
const mainImage = document.getElementById("carousel-image");

// Verificam daca elementul exista
if (!mainImage)
    throw new Error("...");

let currentIndex = 0;

// Functie care schimba imaginea mare
function showNextImage() {
    currentIndex = (currentIndex + 1) % images.length;
    mainImage.src = images[currentIndex];
    mainImage.animate([{ opacity: 0 }, { opacity: 1 }], {
        duration: 500,
        fill: "forwards"
    });
}

setInterval(showNextImage, 2000);