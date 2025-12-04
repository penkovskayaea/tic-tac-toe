import React from "react";
import Board from "./Board";
import GameInfo from "./GameInfo";
import ResetButton from "./ResetButton";
import "../assets/styles/game.css";

const Game = () => {
  return (
    <div className="game-wrapper">
      <GameInfo />
      <Board />
      <ResetButton />
    </div>
  );
};

export default Game;
