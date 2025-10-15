'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useSelector } from 'react-redux';
import cls from './style.module.scss';
import { motion, AnimatePresence } from 'framer-motion';

export default function Navigation() {
	const { pages } = useSelector(state => state.base);
	const [openIndexes, setOpenIndexes] = useState({});

	const toggleItem = (key) => {
		setOpenIndexes(prev => ({
			...prev,
			[key]: !prev[key],
		}));
	};

	const renderItem = (el, path = []) => {
		const currentKey = [...path, el.name].join('/');
		const isOpen = openIndexes[currentKey];

		return (
			<div className={cls.item} key={currentKey}>
				<div className={cls.itemHeader} onClick={() => toggleItem(currentKey)}>
					<Link href={el.route}>
						{el.name.replace(/\.md$/, '')}
					</Link>
					{el.children?.length > 0 && (
						<span className={cls.toggleButton}>
							{isOpen ? '-' : '+'}
						</span>
					)}
				</div>

				<AnimatePresence initial={false}>
					{isOpen && el.children?.length > 0 && (
						<motion.div
							className={cls.list}
							initial={{ height: 0, opacity: 0 }}
							animate={{ height: "auto", opacity: 1 }}
							exit={{ height: 0, opacity: 0 }}
						>
							{el.children.map(child => renderItem(child, [...path, el.name]))}
						</motion.div>
					)}
				</AnimatePresence>
			</div>
		);
	};

	return (
		<div className={cls.wrap}>
			{pages.map(page => renderItem(page))}
		</div>
	);
}