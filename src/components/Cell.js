import React from "react";
import PropTypes from "prop-types";
import { useDispatch, useSelector } from "react-redux";
import { checkWinner, checkEmptyCell } from "../utils/gameLogic";
import { setField, setStatus, setCurrentPlayer } from "../redux/actions";
import { PLAYER, STATUS } from "../constants";
import "../styles/cell.css";

const Cell = ({ index, value }) => {
  const field = useSelector((state) => state.field);
  const currentPlayer = useSelector((state) => state.currentPlayer);
  const status = useSelector((state) => state.status);
  const dispatch = useDispatch();

  const getDisplayValue = () => {
    if (value === "X") return "✕";
    if (value === "O") return "○";
    return "";
  };

  const handleClick = () => {
    if (value !== null || status !== STATUS.TURN) {
      return;
    }

    const newField = [...field];
    newField[index] = currentPlayer;

    dispatch(setField(newField));

    if (checkWinner(newField, currentPlayer)) {
      dispatch(setStatus(STATUS.WIN));
    } else if (checkEmptyCell(newField)) {
      const nextPlayer =
        currentPlayer === PLAYER.CROSS ? PLAYER.NOUGHT : PLAYER.CROSS;
      dispatch(setCurrentPlayer(nextPlayer));
    } else {
      dispatch(setStatus(STATUS.DRAW));
    }
  };

  return (
    <button
      className={`cell ${value ? "occupied" : ""} ${
        status !== STATUS.TURN ? "disabled" : ""
      }`}
      onClick={handleClick}
      disabled={value !== null || status !== STATUS.TURN}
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
