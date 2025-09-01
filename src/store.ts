import { createStore } from "redux";
import { checkWin, checkDraw } from "./actions";
import { defaultFields } from "./constants";
import { Player } from "./types";

type GameState = {
  fields: Array<"X" | "O" | "">;
  currentPlayer: Player;
  winCombo: number[] | null;
  draw: boolean;
};

type Action =
  | { type: "MAKE_MOVE"; payload: { index: number } }
  | { type: "RESET_GAME" };

const initialState: GameState = {
  fields: defaultFields,
  currentPlayer: "X",
  winCombo: null,
  draw: false,
};

function gameReducer(state = initialState, action: Action): GameState {
  switch (action.type) {
    case "MAKE_MOVE": {
      const { index } = action.payload;
      if (state.fields[index] || state.winCombo || state.draw) {
        return state;
      }

      const newFields = [...state.fields];
      newFields[index] = state.currentPlayer;

      const winCombo = checkWin(newFields, state.currentPlayer);
      if (winCombo) {
        return { ...state, fields: newFields, winCombo };
      }

      if (checkDraw(newFields)) {
        return { ...state, fields: newFields, draw: true };
      }

      return {
        ...state,
        fields: newFields,
        currentPlayer: state.currentPlayer === "O" ? "X" : "O",
      };
    }

    case "RESET_GAME":
      return initialState;

    default:
      return state;
  }
}

export const store = createStore(gameReducer);

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
