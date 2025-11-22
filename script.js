// Canvas
const canvas = document.getElementById("cenario");
const ctx = canvas.getContext("2d");

// Botões e texto
const btnStart = document.getElementById("começarJogo");
const pontuacaoTxt = document.getElementById("pontuacao");
const botoesMobile = document.querySelectorAll(".btn.set");

let box = 20;
let snake = [];
let direction = "right";
let food;
let game;
let pontos = 0;

// === GERAR COMIDA ===
function gerarComida() {
  food = {
    x: Math.floor(Math.random() * 20) * box,
    y: Math.floor(Math.random() * 20) * box
  };
}

// === INICIAR ===
function iniciarJogo() {
  snake = [{ x: 9 * box, y: 9 * box }];
  direction = "right";
  pontos = 0;

  pontuacaoTxt.textContent = "Pontos: 0";

  gerarComida();

  clearInterval(game);
  game = setInterval(loopJogo, 110);
}

// === CONTROLES PC (TECLADO) ===
document.addEventListener("keydown", (event) => {
  if (event.key === "ArrowUp" && direction !== "down") direction = "up";
  if (event.key === "ArrowDown" && direction !== "up") direction = "down";
  if (event.key === "ArrowLeft" && direction !== "right") direction = "left";
  if (event.key === "ArrowRight" && direction !== "left") direction = "right";
});

// === CONTROLES MOBILE (TOUCH) ===
botoesMobile.forEach(btn => {
  btn.addEventListener("touchstart", () => {
    const move = btn.getAttribute("data-move");

    if (move === "up" && direction !== "down") direction = "up";
    if (move === "down" && direction !== "up") direction = "down";
    if (move === "left" && direction !== "right") direction = "left";
    if (move === "right" && direction !== "left") direction = "right";
  });
});

// === LOOP DO JOGO ===
function loopJogo() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  // desenhar comida
  ctx.fillStyle = "red";
  ctx.fillRect(food.x, food.y, box, box);

  // desenhar cobra
  ctx.fillStyle = "#00ff88";
  snake.forEach((parte) => {
    ctx.fillRect(parte.x, parte.y, box, box);
  });

  let head = { ...snake[0] };

  // movimentar
  if (direction === "up") head.y -= box;
  if (direction === "down") head.y += box;
  if (direction === "left") head.x -= box;
  if (direction === "right") head.x += box;

  // colisão parede
  if (
    head.x < 0 || head.x >= canvas.width ||
    head.y < 0 || head.y >= canvas.height
  ) {
    clearInterval(game);
alert(`Você fez ${pontos} pontos`);
    return;
  }

  // colisão com o corpo
  for (let i = 1; i < snake.length; i++) {
    if (head.x === snake[i].x && head.y === snake[i].y) {
      clearInterval(game);
      alert("Game Over!");
      return;
    }
  }

  // comer comida
  if (head.x === food.x && head.y === food.y) {
    pontos++;
    pontuacaoTxt.textContent = "Pontos: " + pontos;
    gerarComida();
  } else {
    snake.pop();
  }

  snake.unshift(head);
}

// botão iniciar
btnStart.addEventListener("click", iniciarJogo);
function mostrarPontuacao(pontuacao) {

  if (pontuacao < 0) {
    console.log("Pontuação inválida!");
    return;
  }}