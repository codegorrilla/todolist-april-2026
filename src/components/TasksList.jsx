import React, { useState } from 'react';
import RemoveTaskButton from './RemoveTaskButton';

const TasksList = ({ tasks, removeTask, handleCheckBoxChange }) => {
	return (
		<div className='w-100 float-left pt-3'>
			<h2 className='text-2xl font-bold text-blue-500'>Tasks List</h2>
			<h3 className='text-lg text-white text-left'>
				You have {tasks.length} tasks
			</h3>
			<ul>
				{tasks.map((task, index, taskId) => (
					<li
						id={task.id}
						key={index}
						className='text-lg text-blue-900 border-b border-blue-900 py-2'
					>
						<label className='flex items-center gap-2 cursor-pointer'>
							<input
								type='checkbox'
								checked={task.isChecked}
								onChange={() => handleCheckBoxChange(task.id)}
								className={`w-5 h-5 cursor-pointer ${task.isChecked ? 'bg-blue-950' : 'bg-gray-300'} rounded transition-all`}
							/>
							<span
								className={
									task.isChecked ?
										'line-through text-blue-700'
									:	'text-blue-900'
								}
							>
								{task.text}
							</span>
							<RemoveTaskButton onClick={() => removeTask(task.id)} />
						</label>
					</li>
				))}
			</ul>
		</div>
	);
};

export default TasksList;
