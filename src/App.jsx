import React, { useState } from "react";
import "./App.css";

function App() {
  const [board, setBoard] = useState(Array(9).fill(null));
  const [isXturn, setIsXturn] = useState(true);

  // Check winner
  const checkWinner = (board) => {
    const winningCombos = [
      [0,1,2],[3,4,5],[6,7,8],
      [0,3,6],[1,4,7],[2,5,8],
      [0,4,8],[2,4,6]
    ];

    for (let combo of winningCombos) {
      const [a,b,c] = combo;
      if (board[a] && board[a] === board[b] && board[a] === board[c]) {
        return board[a];
      }
    }
    return null;
  };

  const winner = checkWinner(board);

  // Handle click
  const handleClick = (index) => {
    if (board[index] || winner) return;

    const newBoard = [...board];
    newBoard[index] = isXturn ? "X" : "O";

    setBoard(newBoard);
    setIsXturn(!isXturn);
  };

  // Restart game
  const resetGame = () => {
    setBoard(Array(9).fill(null));
    setIsXturn(true);
  };

  return (
    <div className="container">
      <h1>TIC TAC TOE</h1>

      <div className="board">
        {board.map((cell, index) => (
          <button
            key={index}
            onClick={() => handleClick(index)}
            className={cell === "X" ? "x" : cell === "O" ? "o" : ""}
          >
            {cell}
          </button>
        ))}
      </div>

      <h2>
        {winner
          ? `🎉 Winner: ${winner}`
          : `👉 Turn: ${isXturn ? "X" : "O"}`}
      </h2>

      <button className="reset" onClick={resetGame}>
        Restart
      </button>
    </div>
  );
}

export default App;