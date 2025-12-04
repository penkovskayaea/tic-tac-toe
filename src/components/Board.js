import React from "react";
import { useTicTacToe } from "../contexts/TicTacToeContext";
import Cell from "./Cell";
import "../assets/styles/board.css";

const Board = () => {
  const { board } = useTicTacToe();

  return (
    <div className="game-board">
      {board.map((cell, index) => (
        <Cell key={index} index={index} value={cell} />
      ))}
    </div>
  );
};

export default Board;
