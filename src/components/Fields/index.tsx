import React from "react";
import { connect } from "react-redux";
import { RootState } from "../../store";

interface FieldsProps {
  fields: Array<"X" | "O" | "">;
  winCombo: number[] | null;
  dispatch: any;
}

class Fields extends React.Component<FieldsProps> {
  handleClick = (index: number) => {
    this.props.dispatch({ type: "MAKE_MOVE", payload: { index } });
  };

  render() {
    const { fields, winCombo } = this.props;

    return (
      <div className="grid grid-cols-3 grid-rows-3 gap-2 w-80 h-80 my-5">
        {fields.map((field, index) => (
          <div
            onClick={() => this.handleClick(index)}
            className={`
              flex justify-center items-center text-4xl cursor-pointer 
              bg-gray-200 outline-solid outline-1 shadow-md rounded transition-colors duration-200
              ${
                winCombo && winCombo.includes(index)
                  ? "bg-gray-800 text-gray-100 hover:bg-gray-800"
                  : "hover:bg-gray-200"
              }
            `}
            key={index}
          >
            {field}
          </div>
        ))}
      </div>
    );
  }
}

const mapStateToProps = (state: RootState) => ({
  fields: state.fields,
  winCombo: state.winCombo,
});

export default connect(mapStateToProps)(Fields);

export { Fields };
