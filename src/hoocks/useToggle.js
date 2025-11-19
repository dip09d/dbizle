"use client";
import { useState } from "react";

const useToggle = (initialValue = {}) => {
  const [value, setValue] = useState(initialValue);

  const toggle = (keyName, newValue) => {
    setValue((prev) => ({
      ...prev,
      [keyName]:
        newValue !== undefined ? newValue : !prev[keyName] 
    }));
  };

  const closeToggle = (keyName) => {
    setValue((prev) => ({
      ...prev,
      [keyName]: false
    }));
  };

  return {
    value,
    setValue,
    toggle,
    closeToggle
  };
};

export default useToggle;
