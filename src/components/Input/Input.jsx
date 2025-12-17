import React from "react";

function Input({ sectionName, type, id, value, name, onChange, min, max }) {
  const inputProps = {
    type,
    id,
    value,
    name,
    onChange,
  };

  if (type === "date") {
    inputProps.min = min;
    inputProps.max = max;
  }

  return (
    <>
      <label htmlFor={name}>{sectionName}</label>
      <input {...inputProps} />
    </>
  );
}

export default Input;
