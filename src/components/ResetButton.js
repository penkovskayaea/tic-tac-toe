import React from "react";
import { useReduxState, useDispatch } from "../redux/redux-manager";
import { RESTART_GAME } from "../redux/actions";
import { STATUS } from "../constants";
import "../assets/styles/button.css";

const ResetButton = () => {
  const { status } = useReduxState();
  const dispatch = useDispatch();

  const handleReset = () => {
    dispatch(RESTART_GAME);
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
