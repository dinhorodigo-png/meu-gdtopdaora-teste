// Seleciona os elementos do DOM
const player = document.getElementById('player');
const obstacle = document.getElementById('obstacle');
const gameContainer = document.getElementById('game-container');

// Configurações da Física e Jogo
let playerY = 0;       // Posição Y (altura) do jogador
let playerVelY = 0;    // Velocidade Vertical
let gravity = -0.8;    // Força da gravidade (puxa para baixo)
let jumpStrength = 14; // Força do pulo
let isJumping = false;
let gameSpeed = 5;     // Velocidade que o obstáculo se move
let obstacleX = 600;   // Posição X do obstáculo (começa na largura do container)
let gameRunning = true;

// --- O Loop Principal do Jogo ---
function gameLoop() {
    if (!gameRunning) return;

    // 1. Aplicar Física (Gravidade)
    playerVelY += gravity;
    playerY += playerVelY;

    // 2. Checar Chão
    if (playerY <= 0) {
        playerY = 0;
        playerVelY = 0;
        isJumping = false;
    }

    // 3. Mover Obstáculo
    obstacleX -= gameSpeed;
    
    // 4. Resetar Obstáculo quando ele sai da tela
    if (obstacleX < -20) { // -20 (largura do obstáculo)
        obstacleX = 600; // Reseta para a direita
    }

    // 5. Atualizar Posição dos Elementos na Tela
    player.style.bottom = playerY + 'px';
    obstacle.style.left = obstacleX + 'px';

    // 6. Checar Colisão
    if (checkCollision()) {
        alert('Game Over!');
        resetGame();
    }

    // Chama o próximo frame
    requestAnimationFrame(gameLoop);
}

// --- Funções Auxiliares ---

// Função de Pulo
function jump() {
    if (!isJumping) {
        playerVelY = jumpStrength;
        isJumping = true;
    }
}

// Função de Detecção de Colisão (simplificada)
function checkCollision() {
    // Posições do jogador (fixo no X)
    let playerLeft = 50;
    let playerRight = 50 + 30; // 50 (left) + 30 (width)
    let playerBottom = playerY;
    let playerTop = playerY + 30; // playerY + 30 (height)

    // Posições do obstáculo (móvel no X)
    let obstacleLeft = obstacleX;
    let obstacleRight = obstacleX + 20; // obstacleX + 20 (width)
    let obstacleBottom = 0;
    let obstacleTop = 0 + 40; // 0 (bottom) + 40 (height)

    // Checagem de sobreposição (Axis-Aligned Bounding Box)
    const collideX = playerRight > obstacleLeft && playerLeft < obstacleRight;
    const collideY = playerTop > obstacleBottom && playerBottom < obstacleTop;

    return collideX && collideY;
}

// Reinicia o jogo
function resetGame() {
    playerY = 0;
    playerVelY = 0;
    isJumping = false;
    obstacleX = 600;
}

// --- Controles ---
document.addEventListener('keydown', (e) => {
    if (e.code === 'Space' || e.code === 'ArrowUp') {
        jump();
    }
});

// Adiciona pulo ao clique/toque
document.addEventListener('mousedown', jump);
document.addEventListener('touchstart', jump);

// Inicia o jogo
requestAnimationFrame(gameLoop);
