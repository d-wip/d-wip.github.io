let block0 = document.getElementById("block0");
let block1 = document.getElementById("block1");
let block2 = document.getElementById("block2");
let block3 = document.getElementById("block3");
let block4 = document.getElementById("block4");
let block5 = document.getElementById("block5");
let block6 = document.getElementById("block6");
let block7 = document.getElementById("block7");
let block8 = document.getElementById("block8");
let block9 = document.getElementById("block9");
let blockArray = [block0, block1, block2, block3, block4, block5, block6, block7, block8, block9];

const mouse ={x:0,y:0};

document.addEventListener("mousemove", (e) => {
    mouse.x = e.clientX;
    mouse.y = e.clientY;
});

function RandomPos(element) {
    let xPos = (Math.floor(Math.random() * 80) + 10);
    let yPos = (Math.floor(Math.random() * 80) + 10);

    element.style.position = "absolute";
    blockArray.forEach(other => {
        if (other === element) return;
        //element.style.left = `${Math.floor(Math.random() * 80) + 10}%`;
        //element.style.top = `${Math.floor(Math.random() * 80) + 10}%`;

        //console.log(element.offsetHeight);
        //console.log(element.offsetWidth);

        const collision =
            !(element.offsetLeft + element.offsetWidth < other.offsetLeft ||
            element.offsetLeft > other.offsetLeft + other.offsetWidth ||
            element.offsetTop + element.offsetHeight < other.offsetTop ||
            element.offsetTop > other.offsetTop + other.offsetHeight);
        //console.log(collision);
        if (collision) {
            console.log('before collision', element, other);
          element.style.left = `${Math.floor(Math.random() * 80) + 10}%`;
          element.style.top = `${Math.floor(Math.random() * 80) + 10}%`;
            console.log('after collision', element, other);
        }

        /*
        while (element.offsetLeft + element.offsetWidth >= other.offsetLeft && element.offsetLeft <= other.offsetLeft) {
          element.style.left = `${Math.floor(Math.random() * 80) + 10}%`;
          console.log('x');
          //console.log(other.offsetLeft <= element.offsetLeft + element.offsetWidth && other.offsetLeft >= element.offsetLeft + element.offsetWidth);
          //console.log(other.offsetTop < element.offsetTop + element.offsetHeight && other.offsetTop > element.offsetTop);
          while (
            element.offsetTop + element.offsetHeight > other.offsetTop &&
            element.offsetTop < other.offsetTop
          ) {
            element.style.top = `${Math.floor(Math.random() * 80) + 10}%`;
            console.log('Y');
          }
        }
        */
    })
}

function placeWithoutCollision(element, blockArray) {
    let collision;
    let loop = 0;

    do {
        collision = false;

        const newLeft = Math.floor(Math.random() * 80) + 10;
        const newTop = Math.floor(Math.random() * 80) + 10;
        element.style.left = `${newLeft}%`;
        element.style.top = `${newTop}%`;

        for (let other of blockArray) {
            if (other === element) continue;

            const isOverlapping = !(
                element.offsetLeft + element.offsetWidth < other.offsetLeft ||
                element.offsetLeft > other.offsetLeft + other.offsetWidth ||
                element.offsetTop + element.offsetHeight < other.offsetTop ||
                element.offsetTop > other.offsetTop + other.offsetHeight
            );

            if (isOverlapping) {
                collision = true;
                break;
            }
        }
    } while (collision);
}


// Used for debugging (does mouse work)
function mousePos() {
    //console.log(mouse.x,mouse.y);
    moveBlock.innerHTML = "X:" + mouse.x + " Y:" + mouse.y;
    requestAnimationFrame(mousePos);
}

function onCursor(element) {
    element.style.left = `${mouse.x - element.offsetWidth/2}px`;
    element.style.top = `${mouse.y - element.offsetHeight/2}px`;
    //console.log(mouse.x,mouse.y);
    requestAnimationFrame(() => onCursor(element));
}

function goToCursor(element) {
    const centX = (element.offsetLeft + element.offsetWidth/2);
    const centY = (element.offsetTop + element.offsetHeight/2);

    let dx = (mouse.x - centX)*0.01;
    let dy = (mouse.y - centY)*0.01;

    //This is a bit cursed but prevents the blocks from stopping or going too slow when approaching the mouse
    if (dx<0.5 && dx>0 && Math.abs(mouse.x - centX)>0.1) {dx = 0.5;
    } else if (dx>-0.51 && dx<0 && Math.abs(mouse.x - centX)>0.1) {dx = -0.51;}
    if (dy<0.5 && dy>0 && Math.abs(mouse.y - centY)>0.1) {dy = 0.5;
    } else if (dy>-0.51 && dy<0 && Math.abs(mouse.y - centY)>0.1) {dy = -0.51;}

    let x = element.offsetLeft + dx;
    let y = element.offsetTop + dy;
    //console.log(dx, dy);
    blockArray.forEach(other => {
        if (other === element) return;

        const offsetX = other.offsetLeft;
        const offsetY = other.offsetTop;

        if (x < offsetX + other.offsetWidth && x + element.offsetWidth > offsetX &&
            y < offsetY + other.offsetHeight &&
            y + element.offsetHeight > offsetY) {
            x -=dx;
            y -=dy;
        }
    })

    element.style.left = `${x}px`;
    element.style.top = `${y}px`;
    //console.log((mouse.x - (element.offsetLeft + element.offsetWidth/2))*0.04,mouse.y);
    requestAnimationFrame(() => goToCursor(element));
}


blockArray.forEach((element) => placeWithoutCollision(element, blockArray));

document.addEventListener("mousemove", () => {
    for (let i = 0; i < blockArray.length; i++) {
        goToCursor(blockArray[i]);
    }
    //onCursor(moveBlock);
}, { once: true });

//console.log((mouse.x - (moveBlock.offsetLeft + moveBlock.offsetWidth/2))*0.04,mouse.y);


