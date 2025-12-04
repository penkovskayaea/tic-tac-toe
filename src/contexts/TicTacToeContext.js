import React, { createContext, useContext, useState, useCallback } from "react";
import PropTypes from "prop-types";
import { checkWinner, checkDraw } from "../utils/gameLogic";

const TicTacToeContext = createContext();

const initialBoard = Array(9).fill(null);
const initialPlayer = "X";

export const useTicTacToe = () => {
  const context = useContext(TicTacToeContext);
  if (!context) {
    throw new Error("useTicTacToe must be used within a TicTacToeProvider");
  }
  return context;
};

export const TicTacToeProvider = ({ children }) => {
  const [board, setBoard] = useState(initialBoard);
  const [currentPlayer, setCurrentPlayer] = useState(initialPlayer);
  const [winner, setWinner] = useState(null);
  const [isDraw, setIsDraw] = useState(false);

  const gameOver = !!winner || isDraw;

  const makeMove = useCallback(
    (index) => {
      if (board[index] || winner || isDraw) return;

      const newBoard = [...board];
      newBoard[index] = currentPlayer;
      setBoard(newBoard);

      const hasWinner = checkWinner(newBoard, currentPlayer);
      if (hasWinner) {
        setWinner(currentPlayer);
        return;
      }

      const isGameDraw = checkDraw(newBoard);
      if (isGameDraw) {
        setIsDraw(true);
        return;
      }

      setCurrentPlayer(currentPlayer === "X" ? "O" : "X");
    },
    [board, currentPlayer, winner, isDraw]
  );

  const resetGame = useCallback(() => {
    setBoard(initialBoard);
    setCurrentPlayer(initialPlayer);
    setWinner(null);
    setIsDraw(false);
  }, []);

  const value = {
    board,
    currentPlayer,
    winner,
    isDraw,
    gameOver,
    makeMove,
    resetGame,
  };

  return (
    <TicTacToeContext.Provider value={value}>
      {children}
    </TicTacToeContext.Provider>
  );
};

TicTacToeProvider.propTypes = {
  children: PropTypes.node.isRequired,
};
