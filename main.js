 
let defSize = 16;

const gridBtn = document.querySelector('.new-grid');
const clearBtn = document.querySelector('.clear');
const eraser = document.querySelector('.eraser');
const container = document.querySelector('.container');
const rgb = document.querySelector('.rgb');
const pickColor = document.querySelector('.pick-color');
const colorTable = document.querySelector('.color-table');



// FUNCTIONS

function createRow() {
    const row = document.createElement('div');
    row.classList.add("row")
    row.style.cssText = "display: flex; flex-direction: row; flex: 1";
    return row;
}


function createColumn() {
    const column = document.createElement('div');
    column.classList.add("column")
    column.style.cssText = "flex: 1;  flex-direction: column";
    return column;
}

function createNewGrid() {
    let user; 
    while (true) {
        user = prompt("Enter between 1 and 100: ")
        if (user === null) {
            break;
        } else if (user >= 1 && user <= 100) {
            return user;
        } else {
            alert("Invalid input, Try again!");
        }
    } 
}


function createGrid(size) {
    container.innerHTML = ""

    for (let i = 0; i < size; i++) {
        const row = createRow();
        container.appendChild(row);
    
        for (let j = 0; j < size; j++) {
            const column = createColumn();
            row.appendChild(column)
        }
    }
}


function getRGBnum() {
    let num = Math.random() * 255
    let random = Math.ceil(num);
    return random;
}



// Buttons


gridBtn.addEventListener('click', () => {
    eraser.textContent = "Eraser Off";
    eraser.style.backgroundColor = "white";
    isErasing = false;
    createGrid(createNewGrid());
})


clearBtn.addEventListener('click', () => {
    document.querySelectorAll('.column').forEach((col) => {
        col.style.backgroundColor = "white"; 
       
    });

    container.style.borderRadius = "20px"; 
    eraser.textContent = "Eraser Off";
    eraser.style.backgroundColor = "white";
    isErasing = false;
});




let isErasing = false;
let isHolding = false;
let isRgbColor = false;
let isPickColor = false;

eraser.addEventListener("click", () => {
    isErasing = !isErasing;
    eraser.textContent = isErasing ? "Eraser On" : "Eraser Off";
    eraser.style.backgroundColor = isErasing ? "yellow" : "white";
});


rgb.addEventListener('click', () => {
    isRgbColor = !isRgbColor;   
    if(isRgbColor) colorTable.innerHTML = ""
    rgb.textContent = isRgbColor ? "RGB On" : "RGB Off";
    rgb.style.backgroundColor = isRgbColor ? "yellow" : "white";
})


let selectColor = "black";
pickColor.addEventListener('click', () => {
    isPickColor = !isPickColor;
    isRgbColor = false;
    rgb.style.backgroundColor = "white";

    if (isPickColor) {
        colorTable.innerHTML = `<input type="color" id = "colorID" > `
        let chosenColor = document.getElementById("colorID");

    if (chosenColor) {
        chosenColor.addEventListener('input', () => {
            selectColor = chosenColor.value
            isRgbColor = false;
            rgb.textContent = "RGB Off";
        })
    }
    } else {
        colorTable.innerHTML = ""
    }
})



    container.addEventListener("mousedown", (event) => { 
        if (event.target.classList.contains("column")) {
            isHolding = true;
            if (isHolding && !isErasing && isRgbColor) {
                event.target.style.backgroundColor = `rgb(${getRGBnum()}, ${getRGBnum()}, ${getRGBnum()})`;
            } else if (isHolding && !isErasing ) {
                event.target.style.backgroundColor = selectColor 
            }else if (isHolding && isErasing ) {
                event.target.style.backgroundColor = "white"
            }
        }
    });

    container.addEventListener("mouseover", (event) => { 
        if (event.target.classList.contains("column")) {
            if (isHolding && !isErasing && isRgbColor) {
                event.target.style.backgroundColor = `rgb(${getRGBnum()}, ${getRGBnum()}, ${getRGBnum()})`;
            } else if (isHolding && !isErasing ) {
                event.target.style.backgroundColor = selectColor
            }else if (isHolding && isErasing) {
                event.target.style.backgroundColor = "white"
            }
        }
    });

container.addEventListener("mouseup", () => {
    isHolding = false;
}); 
    


createGrid(defSize);