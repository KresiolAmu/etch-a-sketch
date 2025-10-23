const container = document.querySelector(".container");
const numBtn = document.querySelector(".numBtn");
let isMouseDown = false;

numBtn.addEventListener("click", getGridCount);

function getGridCount() {
    let gridCount;

    while (true) {
        gridCount = Number(prompt(`Enter grid count: 
        16 = 16x16
        32 = 32x32
        Input must be an integer less than or equal to 100`
        ));

        if (Number.isNaN(gridCount) || !Number.isInteger(gridCount)) {
            alert(`Please enter a valid number`);
            continue;
        }

        if (gridCount > 100) {
            alert(`Try less than 100`)
            continue;
        }

        break;
    }
    container.innerHTML = ``;
    generateGrid(gridCount);
}

function generateGrid(gridCount) {
    for (let i = 0; i < gridCount * gridCount; i++) {
        let square = document.createElement("div");
        square.classList.add(`box${i + 1}`, `square`);
        container.appendChild(square);
        square.style.width = `calc(100% / ${gridCount})`;
    }
}

container.addEventListener("mouseover", (e) => {
    if (isMouseDown && e.target.classList.contains('square')) {
        e.target.style.backgroundColor = `yellow`;
    }
});

addEventListener("mousedown", (mouseEvent) => {
    isMouseDown = true;
    console.log(`Mouse is down`);
    if (mouseEvent.target.classList.contains("square")) {
        mouseEvent.target.style.backgroundColor = "yellow";
    }
})

addEventListener("mouseup", (mouseEvent) => {
    isMouseDown = false;
    console.log(`Mouse is up`);
})
