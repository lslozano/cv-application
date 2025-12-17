import React from "react";

function Button({ type = "button", onClick, children }) {
  return (
    <button
      type={type}
      {...(onClick && { onClick })}
      onClick={onClick}
    >
      {children}
    </button>
  );
}

export default Button;
