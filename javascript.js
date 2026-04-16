const container = document.querySelector(".container");
const containerDim = container.getBoundingClientRect().width-4;
const drawErase = document.querySelector("#drawErase");
const clear = document.querySelector("#clear");
const dim = document.querySelector("#dim");

dim.addEventListener("click",() =>{
    const newgridSize = Number(prompt("Enter a side length between 2 and 100 inclusive"));
    if (newgridSize >100 || newgridSize <=1 || !Number.isInteger(newgridSize)){
        alert("Value must be integer between 2 and 100 inclusive");
    }
    else {
        container.replaceChildren();
        makeGrid(Number(newgridSize));
    }

});

function makeGrid(gridSize) {
    for (let i=0; i<(gridSize**2); i++) {
        const div=document.createElement("div");
        div.classList.add("square");
        div.style.width = `${Math.floor(containerDim/gridSize)}px`;
        div.style.height = `${Math.floor(containerDim/gridSize)}px`;
        div.setAttribute("draggable","false");
        // div.textContent = containerDim;
        container.appendChild(div);
        div.addEventListener("mouseover",draw);
    };
};

makeGrid(16);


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

drawErase.addEventListener("click", ()=>{
    if (drawErase.textContent === "Draw") {
        drawErase.textContent = "Erase";
    }
    else {
        drawErase.textContent = "Draw";
    }
});

clear.addEventListener("click",()=>{
    document.querySelectorAll(".square").forEach(element => {
        element.style.backgroundColor = "white";
        element.style.opacity = "0.1";
    })
});

