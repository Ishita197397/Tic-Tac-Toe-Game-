// storing  the gameboard as an array inside of a Gameboard object
let moves = 0;
let container = document.querySelector(".container");
function Player(name, symbol) {
  return { name, symbol };
}

const player1 = Player("ishita", "X");
const player2 = Player("rohit", "O");

const createGameboard = (function Gameboard() {
  const gameboard = [];
  container.innerHTML = "";

  for (let i = 0; i < 3; i++) {
    gameboard[i] = [];
    let row = document.createElement("div");
    row.className = "row";
    container.appendChild(row);

    for (let j = 0; j < 3; j++) {
      gameboard[i][j] = "";
      let col = document.createElement("div");
      row.appendChild(col);
      col.className = "col";
      col.addEventListener("click", () => {
        if (checkWinner(gameboard)) {
          console.log("game over ");
          return;
        }
        if (col.textContent !== "") return;
        if (moves % 2 == 0) {
          createGameboard.PlayGame(i, j, player1);

          col.textContent = player1.symbol;
          col.classList.add("X");
        } else {
          createGameboard.PlayGame(i, j, player2);
          col.textContent = player2.symbol;
          col.classList.add("O");
        }
  let winner = document.querySelector(".winner");

        if(moves==9 && !checkWinner(gameboard)){
           winner.innerHTML="Oops!! It's a tie !!"

        }

        checkWinner(gameboard);

      });
    }
  }

  const PlayGame = (i, j, player) => {
    if (gameboard[i][j] == "") {
      gameboard[i][j] = player.symbol;
      moves++;
    }
  };


  let winner = document.querySelector(".winner");

  function checkWinner(b) {
    // check rows
    for (let i = 0; i < 3; i++) {
      if (b[i][0] && b[i][0] === b[i][1] && b[i][0] === b[i][2]) {
        winner.innerHTML = b[i][0] + " is the winner !!";
        return true;
      }
    }

    // check columns
    for (let i = 0; i < 3; i++) {
      if (b[0][i] && b[0][i] === b[1][i] && b[0][i] === b[2][i]) {
        winner.innerHTML = b[0][i] + " is the winner !!";

        return true;
      }
    }

    // check diagonals
    if (b[0][0] && b[0][0] === b[1][1] && b[0][0] === b[2][2]) {
      winner.innerHTML = b[0][0] + " is the winner !!";

      return true;
    }
    if (b[0][2] && b[0][2] === b[1][1] && b[0][2] === b[2][0]) {
      winner.innerHTML = b[0][2] + " is the winner !!";

      return true;
    }
  }

  return { gameboard, PlayGame };
})();
