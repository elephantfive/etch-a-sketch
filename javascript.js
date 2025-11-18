const container = document.querySelector(".container");

for (let i = 0; i < 15; i++) {
    const gridSquare = document.createElement("div");
    gridSquare.className += "gridSquare";
    container.appendChild(gridSquare)
}
