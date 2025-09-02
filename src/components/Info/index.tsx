import React from "react";
import { useSelector } from "react-redux";
import { RootState } from "../../store";

export const Info: React.FC = () => {
  const currentPlayer = useSelector((state: RootState) => state.currentPlayer);
  const winCombo = useSelector((state: RootState) => state.winCombo);
  const draw = useSelector((state: RootState) => state.draw);

  const win = !!winCombo;

  const status = draw
    ? "Ничья"
    : win
    ? `Выиграл ${currentPlayer}`
    : `Сейчас ходит ${currentPlayer}`;
  return <span className="turn">{status}</span>;
};
