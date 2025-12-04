import React from "react";
import { useTicTacToe } from "../contexts/TicTacToeContext";
import "../assets/styles/button.css";

const ResetButton = () => {
  const { resetGame, gameOver } = useTicTacToe();

  return (
    <button
      className={`reset-btn ${gameOver ? "pulse" : ""}`}
      onClick={resetGame}
    >
      {gameOver ? "Play Again" : "Restart Game"}
    </button>
  );
};

export default ResetButton;
