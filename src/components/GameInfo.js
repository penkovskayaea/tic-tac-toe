import React from "react";
import { useTicTacToe } from "../contexts/TicTacToeContext";
import "../assets/styles/info.css";

const GameInfo = () => {
  const { winner, gameOver, isDraw, currentPlayer } = useTicTacToe();

  const getStatusMessage = () => {
    if (winner) {
      return `🎉 Winner: ${winner === "X" ? "✕" : "○"}!`;
    }
    if (isDraw) {
      return "🤝 Game ended in a draw!";
    }
    return `Current player: ${currentPlayer === "X" ? "✕" : "○"}`;
  };

  return (
    <div className="game-info">
      <div className="status-message">{getStatusMessage()}</div>
      {!gameOver && (
        <div className="turn-indicator">
          It's{" "}
          <span className="player-highlight">
            {currentPlayer === "X" ? "✕" : "○"}'s
          </span>{" "}
          turn
        </div>
      )}
    </div>
  );
};

export default GameInfo;
