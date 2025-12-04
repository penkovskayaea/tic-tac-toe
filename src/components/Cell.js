import React from "react";
import PropTypes from "prop-types";
import { useTicTacToe } from "../contexts/TicTacToeContext";
import "../assets/styles/cell.css";

const Cell = ({ index, value }) => {
  const { makeMove, gameOver, currentPlayer } = useTicTacToe();

  const getDisplayValue = () => {
    if (value === "X") return "✕";
    if (value === "O") return "○";
    return "";
  };

  const handleClick = () => {
    if (!value && !gameOver) {
      makeMove(index);
    }
  };

  return (
    <button
      className={`cell ${value ? "occupied" : ""} ${
        gameOver ? "disabled" : ""
      }`}
      onClick={handleClick}
      disabled={!!value || gameOver}
      aria-label={`Cell ${index + 1}, ${value ? `contains ${value}` : "empty"}`}
    >
      <span className="cell-content">{getDisplayValue()}</span>
    </button>
  );
};

Cell.propTypes = {
  index: PropTypes.number.isRequired,
  value: PropTypes.string,
};

export default Cell;
