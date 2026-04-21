import React, { useState } from 'react';
import AddTask from './components/AddTask';
import TasksList from './components/TasksList';

const App = () => {
	const [tasks, setTasks] = useState([]);

	console.log(tasks);

	const handleCheckBoxChange = (taskId) => {
		setTasks((prevTasks) =>
			prevTasks.map((task) =>
				task.id === taskId ? { ...task, isChecked: !task.isChecked } : task,
			),
		);
	};

	const handleDeleteTask = (taskId) => {
		setTasks((prevTasks) => prevTasks.filter((task) => task.id !== taskId));
	};

	return (
		<section className='container flex flex-col flex-wrap justify-center items-center border border-blue-300 rounded-xl mt-3 p-4 bg-blue-500'>
			<AddTask setTasks={setTasks} />
			<TasksList
				tasks={tasks}
				removeTask={handleDeleteTask}
				handleCheckBoxChange={handleCheckBoxChange}
			/>
		</section>
	);
};

export default App;
