const container = document.querySelector(".container");

for (let i = 0; i < 256; i++) {
    const gridSquare = document.createElement("div");
    gridSquare.className += "gridSquare";
    container.appendChild(gridSquare);
}

const gridSquares = document.querySelectorAll(".gridSquare");

gridSquares.forEach(gridSquare => {
    gridSquare.addEventListener("mouseover", () => {
        console.log("AYO!")
        gridSquare.style.backgroundColor = "black";
    });
});
