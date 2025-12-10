import React from "react";
import { useSelector } from "react-redux";
import Cell from "./Cell";
import "../styles/board.css";

const Board = () => {
  const field = useSelector((state) => state.field);

  return (
    <div className="game-board">
      {field.map((cell, index) => (
        <Cell key={index} index={index} value={cell} />
      ))}
    </div>
  );
};

export default Board;
