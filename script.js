const Gameboard = (() => {
  let board = ["", "", "", "", "", "", "", "", ""];

  const getBoard = () => board;

  const setCell = (index, marker) => {
    if (board[index] === "") {
      board[index] = marker;
      return true;
    }
    return false;
  };

  const reset = () => {
    board = ["", "", "", "", "", "", "", "", ""];
  };

  return { getBoard, setCell, reset };
})();

function Player(name, marker) {
  return { name, marker };
}
const GameController = (() => {
  let player1;
  let player2;
  let currentPlayer;
  let gameOver = false;

  const start = (name1 = "Player 1", name2 = "Player 2") => {
    player1 = Player(name1, "X");
    player2 = Player(name2, "O");
    currentPlayer = player1;
    gameOver = false;
    Gameboard.reset();
  };

  const switchPlayer = () => {
    currentPlayer = currentPlayer === player1 ? player2 : player1;
  };

  const playRound = (index) => {
    if (gameOver) return;

    const success = Gameboard.setCell(index, currentPlayer.marker);
    if (!success) return "Invalid move";

    if (checkWin()) {
      gameOver = true;
      return `${currentPlayer.name} wins!`;
    }

    if (checkTie()) {
      gameOver = true;
      return "It's a tie!";
    }

    switchPlayer();
    return "Next turn";
  };

  const checkWin = () => {
    const b = Gameboard.getBoard();

    const wins = [
      [0,1,2],[3,4,5],[6,7,8], // rows
      [0,3,6],[1,4,7],[2,5,8], // cols
      [0,4,8],[2,4,6]          // diagonals
    ];

    return wins.some(([a,b1,c]) =>
      b[a] &&
      b[a] === b[b1] &&
      b[a] === b[c]
    );
  };

  const checkTie = () => {
    return Gameboard.getBoard().every(cell => cell !== "");
  };

  const getCurrentPlayer = () => currentPlayer;
  const isGameOver = () => gameOver;

  return { start, playRound, getCurrentPlayer, isGameOver };
})();

const DisplayController = (() => {
  const boardDiv = document.getElementById("board");
  const statusDiv = document.getElementById("status");
  const restartBtn = document.getElementById("restart");

  const render = () => {
    boardDiv.innerHTML = "";
    const board = Gameboard.getBoard();

    board.forEach((cell, index) => {
      const square = document.createElement("div");
      square.classList.add("cell");
      square.textContent = cell;

      square.addEventListener("click", () => handleClick(index));

      boardDiv.appendChild(square);
    });
  };

  const handleClick = (index) => {
    const result = GameController.playRound(index);

    render();

    if (result) {
      statusDiv.textContent = result;
    }

    if (!GameController.isGameOver()) {
      statusDiv.textContent =
        `${GameController.getCurrentPlayer().name}'s turn`;
    }
  };

  const init = () => {
    GameController.start();
    render();
    statusDiv.textContent = "Game started!";
  };

  restartBtn.addEventListener("click", init);

  return { init };
})();