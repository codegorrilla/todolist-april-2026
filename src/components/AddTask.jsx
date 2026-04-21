import React, { useState } from 'react';

const AddTask = ({ setTasks }) => {
	const [inputVal, setInputVal] = useState('');
	const [showAlertMsg, setShowAlertMsg] = useState(false);

	//handling button click for adding tasks
	const handleInputVal = () => {
		//when the input field is blank
		if (inputVal.trim() === '') {
			setShowAlertMsg(true);
			return;
		}

		const newtTask = {
			id: Date.now(),
			text: inputVal,
			isChecked: false,
		};

		//adding to the task array
		setTasks((prevTasks) => [...prevTasks, newtTask]);
		setShowAlertMsg(false);
		setInputVal('');
	};

	//handling Enter key press for adding tasks
	const handleInputKeyDown = (e) => {
		if (e.key === 'Enter' && inputVal.trim() === '') {
			setShowAlertMsg(true);
			return;
		}

		if (e.key === 'Enter' && inputVal.trim() !== '') {
			console.log('Pressed enter key');

			const newtTask = {
				id: Date.now(),
				text: inputVal,
				isChecked: false,
			};

			//adding to the task array
			setTasks((prevTasks) => [...prevTasks, newtTask]);
			setShowAlertMsg(false);
			setInputVal('');
		}
	};

	return (
		<div className='w-full flex flex-col'>
			<div className='p-0 bg-white rounded-3xl'>
				<input
					className='w-80 bg-transparent outline-0 p-3 border-0 text-black placeholder:text-gray-400'
					type='text'
					onChange={(e) => setInputVal(e.target.value)}
					onKeyDown={handleInputKeyDown}
					value={inputVal}
					placeholder='Add a task'
					required
					autoComplete='off'
				/>

				<button
					className='p-3 bg-blue-800 text-white rounded-full cursor-pointer font-bold capitalize'
					onClick={handleInputVal}
				>
					Add task
				</button>
			</div>
			{showAlertMsg && (
				<span className='text-blue-950 w-full ml-3'>Please enter a task</span>
			)}
		</div>
	);
};

export default AddTask;
