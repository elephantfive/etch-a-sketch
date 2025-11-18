function generateGrid(gridSize) {
    const container = document.querySelector(".container");

    function getRandomInt(max) {
        return Math.floor(Math.random() * max);
    }

    for (let i = 0; i < gridSize ** 2; i++) {
        const gridSquare = document.createElement("div");
        
        gridSquare.className += "gridSquare";
        gridSquare.style.setProperty("flex-basis", `${90 / gridSize}%`);
        gridSquare.opacity = 0;

        gridSquare.addEventListener("mouseover", () => {
            gridSquare.opacity += 0.1
            gridSquare.style.backgroundColor = `rgba(${getRandomInt(255)}, ${getRandomInt(255)}, ${getRandomInt(255)}, ${gridSquare.opacity})`;
        });

        container.appendChild(gridSquare);
    }
}

(function () {
    const gridButton = document.querySelector("button");
    gridButton.addEventListener("click", () => {
        const container = document.querySelector(".container");
        const gridSize = Number(prompt("New grid size:"));

        if (gridSize >= 1 && gridSize <= 100 && Number.isInteger(gridSize)) {
            while(container.firstChild) {
                container.removeChild(container.firstChild);
            }
            generateGrid(gridSize);
        } else {
            alert("Grid size invalid. Enter a number between 1 and 100.")
        }
    });
}) ()

generateGrid(16);