'use client';

import { useEffect, useRef } from 'react';
import { Game } from './Game';

export default function Home() {
	const containerRef = useRef<HTMLDivElement>(null);

	useEffect(() => {
		if (containerRef.current) {
			new Game(800, 600, 10, 3, containerRef.current).init();
		}
	}, []);
	return (
		<div className={`grid grid-rows-[20px_1fr_20px] items-center justify-items-center min-h-screen p-8 pb-20 gap-16 sm:p-20`}>
			<header className='row-start-1 flex gap-[24px] flex-wrap items-center justify-center'>Herdsman Game</header>
			<main ref={containerRef}></main>
			<footer className='row-start-3 flex gap-[24px] flex-wrap items-center justify-center'>Footer by Apis</footer>
		</div>
	);
}
