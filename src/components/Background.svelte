<script lang="ts">
	import { onMount } from 'svelte';

	let el: HTMLDivElement;

	// A dot grid that only shows up around the cursor. It is skipped for
	// touch devices and when the user prefers reduced motion.
	onMount(() => {
		const canHover = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
		const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
		if (!canHover || reduceMotion) return;

		let frame = 0;
		let x = window.innerWidth / 2;
		let y = window.innerHeight / 3;

		const update = () => {
			frame = 0;
			el.style.setProperty('--x', `${x}px`);
			el.style.setProperty('--y', `${y}px`);
		};

		const onMove = (event: PointerEvent) => {
			x = event.clientX;
			y = event.clientY;
			el.style.opacity = '1';
			if (!frame) frame = requestAnimationFrame(update);
		};

		const onLeave = () => (el.style.opacity = '0');

		update();
		window.addEventListener('pointermove', onMove);
		document.documentElement.addEventListener('pointerleave', onLeave);

		return () => {
			window.removeEventListener('pointermove', onMove);
			document.documentElement.removeEventListener('pointerleave', onLeave);
			if (frame) cancelAnimationFrame(frame);
		};
	});
</script>

<div bind:this={el} class="background" aria-hidden="true" />

<style>
	:global(.dark) .background {
		--dot: #737373;
	}

	.background {
		position: fixed;
		inset: 0;
		z-index: -1;
		pointer-events: none;
		opacity: 0;
		transition: opacity 0.6s ease;
		background-image: radial-gradient(circle, var(--dot) 1px, transparent 1px);
		background-size: 24px 24px;
		--dot: #a3a3a3;
		-webkit-mask-image: radial-gradient(
			circle 220px at var(--x, 50%) var(--y, 30%),
			rgba(0, 0, 0, 0.55),
			transparent
		);
		mask-image: radial-gradient(
			circle 220px at var(--x, 50%) var(--y, 30%),
			rgba(0, 0, 0, 0.55),
			transparent
		);
	}
</style>
