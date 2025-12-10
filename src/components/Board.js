import React from "react";
import { useReduxState } from "../redux/redux-manager";
import Cell from "./Cell";
import "../assets/styles/board.css";

const Board = () => {
  const { field } = useReduxState();

  return (
    <div className="game-board">
      {field.map((cell, index) => (
        <Cell key={index} index={index} value={cell} />
      ))}
    </div>
  );
};

export default Board;
