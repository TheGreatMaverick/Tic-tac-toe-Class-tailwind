import "./App.css";
import { Info, Fields } from "./components";
import { useDispatch } from "react-redux";

function App() {
  const dispatch = useDispatch();

  const handleReset = () => {
    dispatch({ type: "RESET_GAME" });
  };

  return (
    <div className="app">
      <h1>Крестики-Нолики</h1>
      <Info />
      <Fields />
      <button onClick={handleReset} className="reset">
        Новая Игра
      </button>
    </div>
  );
}

export default App;
