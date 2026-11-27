import { useEffect, useRef } from 'react';

function mulberry32(seed) {
	let value = seed >>> 0;
	return () => {
		value += 0x6D2B79F5;
		let result = value;
		result = Math.imul(result ^ (result >>> 15), result | 1);
		result ^= result + Math.imul(result ^ (result >>> 7), result | 61);
		return ((result ^ (result >>> 14)) >>> 0) / 4294967296;
	};
}

function shadeColor(hex, amount) {
	const clean = hex.replace('#', '');
	if (!/^([0-9a-f]{3}|[0-9a-f]{6})$/i.test(clean)) return hex;
	const normalized = clean.length === 3
		? clean.split('').map((character) => character + character).join('')
		: clean;
	const number = parseInt(normalized, 16);
	const red = Math.max(0, Math.min(255, (number >> 16) + amount));
	const green = Math.max(0, Math.min(255, ((number >> 8) & 255) + amount));
	const blue = Math.max(0, Math.min(255, (number & 255) + amount));
	return `rgb(${red}, ${green}, ${blue})`;
}

function HomeCard({
	title,
	body,
	classes = '',
	className = '',
	image,
	imageSrc,
	imageAlt = '',
	primaryColor = '#b56cff',
	color,
	seed = 1,
	number,
}) {
	const sectionRef = useRef(null);
	const source = imageSrc ?? image;
	const activeColor = color ?? primaryColor;
	const lightSeed = number ?? seed;

	useEffect(() => {
		const bg1 = document.getElementById('bg1');
		if (!bg1) return;

		const random = mulberry32(Number(lightSeed) || 1);
		bg1.querySelectorAll('.disco-light').forEach((light) => light.remove());

		for (let index = 0; index < 7; index += 1) {
			const light = document.createElement('div');
			light.className = 'disco-light';
			light.style.left = `${8 + random() * 84}%`;
			light.style.top = `${8 + random() * 84}%`;
			light.style.width = `${180 + random() * 240}px`;
			light.style.height = light.style.width;
			light.style.background = shadeColor(activeColor, 35 - index * 10);
			light.style.animationDelay = `${random() * -5}s`;
			bg1.appendChild(light);
		}
	}, [activeColor, lightSeed]);

	const showBackground = () => {
		const bg1 = document.getElementById('bg1');
		const bg2 = document.getElementById('bg2');
		if (!bg1 || !bg2) return;

		bg2.querySelectorAll('.disco-light').forEach((light) => light.remove());
		const random = mulberry32(Number(lightSeed) || 1);

		for (let index = 0; index < 9; index += 1) {
			const light = document.createElement('div');
			light.className = 'disco-light';
			light.style.left = `${5 + random() * 82}%`;
			light.style.top = `${5 + random() * 82}%`;
			light.style.width = `${220 + random() * 300}px`;
			light.style.height = light.style.width;
			light.style.background = shadeColor(activeColor, (index % 3) * 18 - 18);
			light.style.animationDelay = `${random() * -6}s`;
			bg2.appendChild(light);
		}

		bg1.classList.add('bg-faded');
		bg2.classList.remove('bg-faded');
		bg2.classList.add('bg-active');
	};

	const hideBackground = () => {
		const bg1 = document.getElementById('bg1');
		const bg2 = document.getElementById('bg2');
		if (!bg1 || !bg2) return;
		bg1.classList.remove('bg-faded');
		bg2.classList.remove('bg-active');
		bg2.classList.add('bg-faded');
	};

	return (
		<section
			ref={sectionRef}
			className={`home-card ${classes} ${className}`.trim()}
			onMouseEnter={showBackground}
			onMouseLeave={hideBackground}
		>
			<div className="home-card__content">
				<h2>{title}</h2>
				<p>{body}</p>
			</div>
			{source && (
				<img className="home-card__image" src={source} alt={imageAlt} />
			)}
		</section>
	);
}

export default HomeCard;