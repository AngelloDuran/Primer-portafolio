let currentLocation = 1;
let numOfPapers = 3;
let maxLocation = numOfPapers + 1;

const papers = [
  document.getElementById("p1"),
  document.getElementById("p2"),
  document.getElementById("p3")
];

// Función para reiniciar el libro
function resetBook() {
  papers.forEach((paper, i) => {
    paper.classList.remove("flipped");
    paper.style.zIndex = numOfPapers - i;
  });
  currentLocation = 1;
}

// Función para avanzar a la siguiente página
function goNextPage() {
  if (currentLocation < maxLocation) {
    const currentPaper = papers[currentLocation - 1];
    currentPaper.classList.add("flipped");
    currentPaper.style.zIndex = currentLocation;
    currentLocation++;
  } else {
    resetBook();
  }
}

// Escucha los clics solo dentro del libro, no en todo el body
document.querySelector(".book").addEventListener("click", goNextPage);

// Inicializa el orden del libro
resetBook();
