import React from 'react';

const RemoveTaskButton = ({ ...props }) => {
	return (
		<button
			type='button'
			className='ml-auto cursor-pointer'
			{...props}
		>
			Delete
		</button>
	);
};

export default RemoveTaskButton;
