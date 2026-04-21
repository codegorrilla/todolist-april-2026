import React from "react";

const TasksList = ({ tasks }) => {
  return (
    <div className="container-sm float-left pt-3">
      <h2 className="text-2xl font-bold text-blue-500">Tasks List</h2>
      <h4 className="text-md text-gray-600">You have {tasks.length} tasks</h4>
      <ul>
        {tasks.map((task, index) => (
          <li key={index} className="text-lg text-gray-700 border-b">
            {task}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default TasksList;
