import React, { useState } from "react";
import AddTask from "./components/AddTask";
import TasksList from "./components/TasksList";

const App = () => {
  const [tasks, setTasks] = useState([]);

  console.log(tasks);

  return (
    <section className="container flex flex-col justify-center items-center">
      <AddTask setTasks={setTasks} />
      <TasksList tasks={tasks} />
    </section>
  );
};

export default App;
