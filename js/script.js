const grid = document.getElementById("grid");
let snake = [
    { x: 0, y: 1 },
    { x: 1, y: 1 },
    { x: 2, y: 1 }
];
let direction = { x: 1, y: 0 };
let lastDirection = { x: 1, y: 0 };
let apple;
let gameOver = false;
let score = 0;
let gameSpeed = 200;
let gameInterval;

function createGrid() {
    for (let i = 0; i < 10; i++) {
        const row = document.createElement("div");
        row.classList.add("row");
        grid.appendChild(row);
        
        for (let j = 0; j < 10; j++) {
            const cell = document.createElement("div");
            cell.classList.add("cell");
            row.appendChild(cell);
        }
    }
}

function initializeScore() {
    const scoreElement = document.createElement('div');
    scoreElement.id = 'score';
    document.body.appendChild(scoreElement);
    updateScore();
}

function updateScore() {
    const scoreElement = document.getElementById('score');
    scoreElement.textContent = `Score: ${score}`;
}

function generateApple() {
    let newApple;
    do {
        newApple = {
            x: Math.floor(Math.random() * 10),
            y: Math.floor(Math.random() * 10)
        };
    } while (isAppleOnSnake(newApple));
    return newApple;
}

function isAppleOnSnake(apple) {
    return snake.some(segment => segment.x === apple.x && segment.y === apple.y);
}

function checkCollision() {
    const head = snake[snake.length - 1];
    return snake.slice(0, -1).some(segment => 
        segment.x === head.x && segment.y === head.y
    );
}

function gameReset() {
    snake = [
        { x: 0, y: 1 },
        { x: 1, y: 1 },
        { x: 2, y: 1 }
    ];
    direction = { x: 1, y: 0 };
    lastDirection = { x: 1, y: 0 };
    apple = generateApple();
    gameOver = false;
    score = 0;
    gameSpeed = 200;
    updateScore();
    clearInterval(gameInterval);
    gameInterval = setInterval(moveSnake, gameSpeed);
}

function drawSnake() {
    const cells = document.querySelectorAll('.cell');
    cells.forEach(cell => {
        cell.classList.remove('snake');
        cell.classList.remove('apple');
    });

    snake.forEach(segment => {
        const cell = cells[segment.y * 10 + segment.x];
        cell.classList.add('snake');
    });

    const appleCell = cells[apple.y * 10 + apple.x];
    appleCell.classList.add('apple');
}

function moveSnake() {
    if (gameOver) return;

    const head = { ...snake[snake.length - 1] }; 
    head.x += direction.x; 
    head.y += direction.y;

    if (head.x < 0) head.x = 9;
    else if (head.x > 9) head.x = 0;
    if (head.y < 0) head.y = 9;
    else if (head.y > 9) head.y = 0;

    snake.push(head);

    if (head.x === apple.x && head.y === apple.y) {
        score++;
        updateScore();
        gameSpeed = Math.max(50, gameSpeed - 10);
        clearInterval(gameInterval);
        gameInterval = setInterval(moveSnake, gameSpeed);
        snake.unshift({ ...snake[0] });
        apple = generateApple();
    } else {
        snake.shift();
    }

    if (checkCollision()) {
        gameOver = true;
        alert(`Game Over! Final Score: ${score}\nPress OK to restart`);
        gameReset();
    }

    lastDirection = { ...direction };
    drawSnake();
}

function changeDirection(event) {
    if (gameOver) return;

    const newDirection = { ...direction };

    switch (event.key) {
        case "ArrowUp":
            if (lastDirection.y === 1) return;
            newDirection.x = 0;
            newDirection.y = -1;
            break;
        case "ArrowDown":
            if (lastDirection.y === -1) return;
            newDirection.x = 0;
            newDirection.y = 1;
            break;
        case "ArrowLeft":
            if (lastDirection.x === 1) return;
            newDirection.x = -1;
            newDirection.y = 0;
            break;
        case "ArrowRight":
            if (lastDirection.x === -1) return;
            newDirection.x = 1;
            newDirection.y = 0;
            break;
        default:
            return;
    }

    direction = newDirection;
}

function initGame() {
    createGrid();
    initializeScore();
    apple = generateApple();
    drawSnake();
    document.addEventListener("keydown", changeDirection);
    gameInterval = setInterval(moveSnake, gameSpeed);
}

initGame();