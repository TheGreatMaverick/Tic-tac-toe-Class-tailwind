import React from "react";
import { connect } from "react-redux";
import { Info, Fields } from "./components";
import { AppDispatch } from "./store";

interface AppProps {
  dispatch: AppDispatch;
}

class App extends React.Component<AppProps> {
  handleReset = () => {
    this.props.dispatch({ type: "RESET_GAME" });
  };

  render() {
    return (
      <div className="flex flex-col justify-center items-center h-screen w-screen">
        <h1 className="text-3xl font-bold mb-4">Крестики-Нолики</h1>
        <Info />
        <Fields />
        <button
          onClick={this.handleReset}
          className="cursor-pointer mt-4 px-5 py-2 rounded-md bg-green-500 text-white border-none text-base transition-colors duration-200 hover:bg-green-600"
        >
          Новая Игра
        </button>
      </div>
    );
  }
}

export default connect()(App);
