const grid = document.getElementById("grid");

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

let snake = [
    { x: 0, y: 1 },
    { x: 1, y: 1 },
    { x: 2, y: 1 }
];

function drawSnake() {
    const cells = document.querySelectorAll('.cell');
    cells.forEach(cell => cell.classList.remove('snake'));


    snake.forEach(segment => {
        const cell = cells[segment.y * 10 + segment.x];
        cell.classList.add('snake');
    });
}

function moveSnake() {
    const head = { ...snake[snake.length - 1] }; 
    head.x += 1; 
    snake.push(head);
    snake.shift();

    drawSnake();
}

drawSnake();

setInterval(moveSnake, 200);

