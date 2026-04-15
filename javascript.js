const container = document.querySelector(".container");
const containerDim = container.clientWidth;
const drawErase = document.querySelector("#drawErase");
const clear = document.querySelector("#clear");
const dim = document.querySelector("#dim");

dim.addEventListener("click",() =>{
    newgridSize = prompt("Text");
    container.replaceChildren();
    makeGrid(Number(newgridSize));
});

function makeGrid(gridSize) {
    for (let i=0; i<(gridSize**2); i++) {
        const div=document.createElement("div");
        div.classList.add("square");
        div.style.width = `${containerDim/gridSize}px`;
        div.style.height = `${containerDim/gridSize}px`;
        container.appendChild(div);
    };
};

makeGrid(16);

const square = document.querySelectorAll(".square");

function draw(event) {
    if (event.buttons === 1) {
        if (drawErase.textContent === "Draw") {
            event.target.style.backgroundColor="white";
            event.target.style.opacity = "0.1";
        }
        else {
            if (!event.target.style.backgroundColor) {
                event.target.style.backgroundColor= `rgb(${Math.floor(Math.random()*256)},${Math.floor(Math.random()*256)},${Math.floor(Math.random()*256)})`;
                event.target.style.opacity = "0.1";
            }
            else {
                event.target.style.backgroundColor= `rgb(${Math.floor(Math.random()*256)},${Math.floor(Math.random()*256)},${Math.floor(Math.random()*256)})`;
                const opacity = Number(window.getComputedStyle(event.target).opacity)*1.5;
                event.target.style.opacity = opacity;
            };
        }
    };
};

square.forEach(element => {
    element.addEventListener("mouseover", draw);
});

drawErase.addEventListener("click", ()=>{
    if (drawErase.textContent === "Draw") {
        drawErase.textContent = "Erase";
    }
    else {
        drawErase.textContent = "Draw";
    }
});

clear.addEventListener("click",()=>{
    square.forEach(element => {
        element.style.backgroundColor = "white";
        element.style.opacity = "0.1";
    })
});

