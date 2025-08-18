import "./App.css";
import { Info, Fields } from "./components";
import { useDispatch, useSelector } from "react-redux";
import {
  selectDraw,
  selectCurrentPlayer,
  selectWinCombo,
  selectFields,
} from "./selectors";

function App() {
  const currentPlayer = useSelector(selectCurrentPlayer);
  const draw = useSelector(selectDraw);
  const winCombo = useSelector(selectWinCombo);
  const fields = useSelector(selectFields);

  const dispatch = useDispatch();

  const handleClick = (index: number) => {
    dispatch({ type: "MAKE_MOVE", payload: { index } });
  };

  const handleReset = () => {
    dispatch({ type: "RESET_GAME" });
  };

  return (
    <div className="app">
      <h1>Крестики-Нолики</h1>
      <Info currentPlayer={currentPlayer} draw={draw} win={!!winCombo} />
      <Fields fields={fields} onClick={handleClick} winCombo={winCombo} />
      <button onClick={handleReset} className="reset">
        Новая Игра
      </button>
    </div>
  );
}

export default App;
