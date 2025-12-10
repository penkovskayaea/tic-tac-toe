import React from "react";
import { useReduxState } from "../redux/redux-manager";
import { STATUS } from "../constants";
import "../assets/styles/info.css";

const GameInfo = () => {
  const { status, currentPlayer } = useReduxState();

  const getStatusMessage = () => {
    if (status === STATUS.WIN) {
      return `🎉 Winner: ${currentPlayer === "X" ? "✕" : "○"}!`;
    }
    if (status === STATUS.DRAW) {
      return "🤝 Game ended in a draw!";
    }
    return `Current player: ${currentPlayer === "X" ? "✕" : "○"}`;
  };

  return (
    <div className="game-info">
      <div className="status-message">{getStatusMessage()}</div>
      {status === STATUS.TURN && (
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
