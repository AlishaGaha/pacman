let board;
const rowCount = 21;
const columnCount = 19;
const tileSize = 32;
const boardWidth = columnCount * tileSize;
const boardHeight = rowCount * tileSize;
let context;

//images
let blueGhostImage;
let orangeGhostImage;
let pinkGhostImage;
let redGhostImage;
let pacmanUpImage;
let pacmanDownImage;
let pacmanLeftImage;
let pacmanRightImage;

window.onload = function () {
    board = document.getElementById("board");
    board.width = boardWidth;
    board.height = boardHeight;
    context = board.getContext("2d");

    loadImages();
    loadMap();

    update();

    // board = new Board(rowCount, columnCount, tileSize);
    // board.draw(context);
}

const tileMap = [
    "XXXXXXXXXXXXXXXXXXX",
    "X........X........X",
    "X.XXX.XXX.X.XXX.XXX",
    "XOXXX.XXX.X.XXX.XXO",
    "X.................X",
    "X.XXX.X.XXXXX.X.XXX",
    "X.....X...X...X....",
    "XXXXX.XXX X XXX.XXX",
    "    X.X       X.X   ",
    "XXXXX.X XXXXX X.XXX",
    "     .  XXXXX  .     ",
    "XXXXX.X XXXXX X.XXX",
    "    X.X       X.X   ",
    "XXXXX.X XXXXX X.XXX",
    "X........X........X",
    "XOXXX.XXX.X.XXX.XXO",
    "X...X.....P.....X..X",
    "XXX.X.X.XXXXX.X.X.XX",
    "X.....X...X...X....X",
    "X.XXXXXXXX XXXXXXX.X",
    "X.................X",
    "XXXXXXXXXXXXXXXXXXX"
];


const walls = new Set();
const foods = new Set();
const ghosts = new Set();
let pacman;

function loadImages() {
    wallImage = new Image();
    wallImage.src = "./wall.png";

    blueGhostImage = new Image();
    blueGhostImage.src = "./blueGhost.png";

    orangeGhostImage = new Image();
    orangeGhostImage.src = "./orangeGhost.png";

    pinkGhostImage = new Image();
    pinkGhostImage.src = "./pinkGhost.png";

    redGhostImage = new Image();
    redGhostImage.src = "./redGhost.png";

    pacmanUpImage = new Image();
    pacmanUpImage.src = "./pacmanUp.png";

    pacmanDownImage = new Image();
    pacmanDownImage.src = "./pacmanDown.png";

    pacmanLeftImage = new Image();
    pacmanLeftImage.src = "./pacmanLeft.png";

    pacmanRightImage = new Image();
    pacmanRightImage.src = "./pacmanRight.png";
}

function loadMap() {
    walls.clear();
    foods.clear();
    ghosts.clear();

    for (let r = 0; r < rowCount; r++) {
        for (let c = 0; c < columnCount; c++) {
            const row = tileMap[r];
            const tileMapChar = row[c];

            const x = c * tileSize;
            const y = r * tileSize;

            if (tileMapChar === "X") {
                const wall = new Block(wallImage, x, y, tileSize, tileSize);
                walls.add(wall);
            } else if (tileMapChar === "p") {
                const ghost = new Ghost(pinkGhostImage, x, y, tileSize, tileSize);
                ghosts.add(ghost);
            } else if (tileMapChar === "b") {
                const ghost = new Ghost(blueGhostImage, x, y, tileSize, tileSize);
                ghosts.add(ghost);
            } else if (tileMapChar === "r") {
                const ghost = new Ghost(redGhostImage, x, y, tileSize, tileSize);
                ghosts.add(ghost);
            } else if (tileMapChar === "o") {
                const ghost = new Ghost(orangeGhostImage, x, y, tileSize, tileSize);
                ghosts.add(ghost);
            } else if (tileMapChar === "P") {
                pacman = new Block(pacmanRightImage, x, y, tileSize, tileSize);
            } else if (tileMapChar === " ") {   
                const food = new Block(null, x +14, y + 14, 4, 4);
                foods.add(food);    
            }
        }
    }
}

function update() {
    draw();
    setInterval(update, 50);
}

function draw() {
    context.drawImage(pacman.image, pacman.x, pacman.y, pacman.width, pacman.height);
    for (let ghost of ghosts.values()) {
        context.drawImage(ghost.image, ghost.x, ghost.y, ghost.width, ghost.height);
    }
    for (let wall of walls.values()) {
        context.drawImage(wall.image, wall.x, wall.y, wall.width, wall.height);
    }
     
    
    context.fillStyle = "white";
    for (let food of foods.values()) {
        context.fillRect(food.x, food.y, food.width, food.height);
    } 
}


class Block {
    constructor(image, x, y, width, height) {
        this.image = image;
        this.x = x;
        this.y = y;
        this.width = width;
        this.height = height;

        this.startX = x;
        this.startY = y;
    }

    
}