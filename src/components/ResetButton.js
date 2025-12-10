import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { restartGame } from "../redux/actions";
import { STATUS } from "../constants";
import "../styles/button.css";

const ResetButton = () => {
  const status = useSelector((state) => state.status);
  const dispatch = useDispatch();

  const handleReset = () => {
    dispatch(restartGame());
  };

  return (
    <button
      className={`reset-btn ${status !== STATUS.TURN ? "pulse" : ""}`}
      onClick={handleReset}
    >
      {status !== STATUS.TURN ? "Play Again" : "Restart Game"}
    </button>
  );
};

export default ResetButton;
