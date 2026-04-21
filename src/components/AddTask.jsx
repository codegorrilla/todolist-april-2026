import React, { useState, useRef } from "react";

const AddTask = ({ setTasks }) => {
  const [inputVal, setInputVal] = useState("");

  const handleInputVal = () => {
    if (inputVal.trim() === "") {
      return;
    }

    setTasks(prevTasks => [...prevTasks, inputVal]);
    setInputVal("");
  };
  return (
    <div className="container-sm pt-4">
      <input
        className="w-50 p-1 border border-blue-500 rounded-xl text-black placeholder:text-blue-600"
        type="text"
        onChange={(e) => setInputVal(e.target.value)}
        value={inputVal}
        placeholder="Add a task"
        required
      />
      <button
        className="ml-3 p-1 px-2 bg-blue-500 text-white rounded-2xl cursor-pointer"
        onClick={handleInputVal}
      >
        Add task
      </button>
    </div>
  );
};

export default AddTask;
