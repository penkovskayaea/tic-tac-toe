import { WIN_PATTERNS } from "../constants";

export const checkWinner = (board, player) => {
  return WIN_PATTERNS.some((pattern) =>
    pattern.every((index) => board[index] === player)
  );
};

export const checkEmptyCell = (board) => {
  return board.some((cell) => cell === null);
};
