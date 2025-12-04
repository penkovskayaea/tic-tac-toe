import React from "react";
import { TicTacToeProvider } from "./contexts/TicTacToeContext";
import Game from "./components/Game";
import "./assets/styles/main.css";

function App() {
  return (
    <TicTacToeProvider>
      <div className="app-container">
        <h1>Tic Tac Toe</h1>
        <Game />
      </div>
    </TicTacToeProvider>
  );
}

export default App;
