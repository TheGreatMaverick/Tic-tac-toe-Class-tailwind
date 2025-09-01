import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { RootState } from "../../store";

export const Fields: React.FC = () => {
  const fields = useSelector((state: RootState) => state.fields);
  const winCombo = useSelector((state: RootState) => state.winCombo);
  const dispatch = useDispatch();

  const handleClick = (index: number) => {
    dispatch({ type: "MAKE_MOVE", payload: { index } });
  };

  return (
    <div className="fields">
      {fields.map((field, index) => (
        <div
          onClick={() => handleClick(index)}
          className={
            "field " + (winCombo && winCombo.includes(index) ? "active" : "")
          }
          key={index}
        >
          {field}
        </div>
      ))}
    </div>
  );
};
