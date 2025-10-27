document.addEventListener('DOMContentLoaded', () => {
    const board = document.getElementById('board');
    const cells = document.querySelectorAll('[data-cell]');
    const statusMessage = document.getElementById('status-message');
    const restartButton = document.getElementById('restart-button');
    const xScoreElement = document.getElementById('x-score');
    const oScoreElement = document.getElementById('o-score');
    let isXTurn = true;
    let gameActive = true;
    let xScore = 0;
    let oScore = 0;

    const winningCombinations = [
        [0, 1, 2], [3, 4, 5], [6, 7, 8], 
        [0, 3, 6], [1, 4, 7], [2, 5, 8], 
        [0, 4, 8], [2, 4, 6]
    ];

    const checkWin = (currentPlayer) => {
        return winningCombinations.find(combination => {
            return combination.every(index => cells[index].classList.contains(currentPlayer));
        });
    };

    const checkDraw = () => {
        return [...cells].every(cell => cell.classList.contains('x') || cell.classList.contains('o'));
    };

    const highlightWinningCells = (winningCombo) => {
        winningCombo.forEach(index => {
            cells[index].classList.add('win');
        });
    };

    const endGame = (draw, winningCombo) => {
        gameActive = false;
        if (draw) {
            statusMessage.textContent = "It's a draw!";
            statusMessage.className = '';
        } else {
            const winner = isXTurn ? 'X' : 'O';
            statusMessage.textContent = `${winner} wins!🎉`;
            statusMessage.className = '';
            highlightWinningCells(winningCombo);
            if (winner === 'X') {
                xScore++;
                xScoreElement.textContent = xScore;
            } else {
                oScore++;
                oScoreElement.textContent = oScore;
            }
        }
    };

    const handleCellClick = (e) => {
        const cell = e.target;
        if (!gameActive || cell.classList.contains('x') || cell.classList.contains('o')) {
            return;
        }

        const currentPlayer = isXTurn ? 'x' : 'o';
        cell.classList.add(currentPlayer);
        cell.textContent = currentPlayer.toUpperCase();

        const winningCombo = checkWin(currentPlayer);
        if (winningCombo) {
            endGame(false, winningCombo);
            return;
        }

        if (checkDraw()) {
            endGame(true);
            return;
        }

        isXTurn = !isXTurn;
        updateStatus();
    };

    const updateStatus = () => {
        statusMessage.textContent = `${isXTurn ? 'X' : 'O'}'s turn`;
        statusMessage.className = isXTurn ? 'x-turn' : 'o-turn';
    };

    const startGame = () => {
        cells.forEach(cell => {
            cell.classList.remove('x', 'o', 'win');
            cell.textContent = '';
            cell.addEventListener('click', handleCellClick);
        });
        gameActive = true;
        isXTurn = true;
        updateStatus();
    };

    restartButton.addEventListener('click', startGame);
    startGame();
});
