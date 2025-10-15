'use client'
import React, { useEffect } from 'react';
import { useActions } from '@/hooks';


export default ({ data = [] }) => {
	const { SET_PAGES } = useActions();

	useEffect(() => {
		SET_PAGES(data)
	}, [data])
}
