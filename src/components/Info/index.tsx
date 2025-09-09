import React from "react";
import { connect } from "react-redux";
import { RootState } from "../../store";

interface InfoProps {
  currentPlayer: "X" | "O";
  winCombo: number[] | null;
  draw: boolean;
}

class Info extends React.Component<InfoProps> {
  render() {
    const { currentPlayer, winCombo, draw } = this.props;
    const win = !!winCombo;

    const status = draw
      ? "Ничья"
      : win
      ? `Выиграл ${currentPlayer}`
      : `Сейчас ходит ${currentPlayer}`;

    return <span className="text-2xl font-bold">{status}</span>;
  }
}

const mapStateToProps = (state: RootState) => ({
  currentPlayer: state.currentPlayer,
  winCombo: state.winCombo,
  draw: state.draw,
});

export default connect(mapStateToProps)(Info);

export { Info };
