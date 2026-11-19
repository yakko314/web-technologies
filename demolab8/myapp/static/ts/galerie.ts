// Array cu imaginile din folderul ../MEDIA
const images: string[] = [
"../media/toriel.png", // Exemplu de imagine
"../media/toriel2.png",
"../media/papyrus.png"

// Adauga tu inca 2-3 imagini
];
// Obtinem elementul principal din DOM
const mainImage = document.getElementById("carousel-image") as HTMLImageElement;

// Verificam daca elementul exista
if (!mainImage) throw new Error("...");
let currentIndex = 0;
// Functie care schimba imaginea mare
function showNextImage() {
    currentIndex = (currentIndex + 1) % images.length;
    mainImage.src = images[currentIndex]!;

    mainImage.animate([{ opacity: 0 }, { opacity: 1 }], {
            duration: 500,
            fill: "forwards"
        });
}

setInterval(showNextImage, 2000);