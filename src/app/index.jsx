'use client'
import React from 'react';

export default ({ data = {}, filename, __html = '' }) => {
	console.log(data)

	return (<>
		{filename && <div className='filename'>{filename}</div>}
		<div dangerouslySetInnerHTML={{ __html }}>
		</div>
	</>);
}
