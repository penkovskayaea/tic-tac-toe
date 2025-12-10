import { ACTION_TYPE } from "./actions";
import { PLAYER, STATUS } from "../constants";

const initialState = {
  field: Array(9).fill(null),
  currentPlayer: PLAYER.CROSS,
  status: STATUS.TURN,
};

export const reducer = (state = initialState, { type, payload }) => {
  switch (type) {
    case ACTION_TYPE.SET_FIELD:
      return { ...state, field: payload };
    case ACTION_TYPE.SET_STATUS:
      return { ...state, status: payload };
    case ACTION_TYPE.SET_CURRENT_PLAYER:
      return { ...state, currentPlayer: payload };
    case ACTION_TYPE.RESTART_GAME:
      return initialState;
    default:
      return state;
  }
};
