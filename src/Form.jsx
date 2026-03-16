import { useRef, useEffect, useState } from "react";

function Form({ onSubmit }) {
  const inputRef = useRef(null);

  useEffect(() => {
    inputRef.current.focus();
  }, []);

  return (
    <form>
      <input ref={inputRef} />

      <button
        type="button"
        onClick={() => onSubmit(inputRef.current.value)}
      >
        Submit
      </button>
    </form>
  );
}

export default Form;