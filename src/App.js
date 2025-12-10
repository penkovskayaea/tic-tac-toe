import React from "react";
import { ReduxRenderer } from "./redux/redux-manager";
import { store } from "./redux/store";
import Game from "./components/Game";
import "./assets/styles/main.css";

function App() {
  return (
    <ReduxRenderer store={store}>
      <div className="app-container">
        <h1>Tic Tac Toe</h1>
        <Game />
      </div>
    </ReduxRenderer>
  );
}

export default App;
