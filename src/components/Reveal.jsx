import { useEffect, useRef, useState } from "react";

const Reveal = ({
	children,
	className = "",
	delay = 0,
	direction = "up",
	distance = 24,
}) => {
	const [isVisible, setIsVisible] = useState(
		() => typeof IntersectionObserver === "undefined"
	);
	const ref = useRef(null);

	useEffect(() => {
		const node = ref.current;
		if (!node || typeof IntersectionObserver === "undefined") return;

		const observer = new IntersectionObserver(
			([entry]) => {
				if (entry.isIntersecting) {
					setIsVisible(true);
					observer.disconnect();
				}
			},
			{ threshold: 0.12 }
		);

		observer.observe(node);
		return () => observer.disconnect();
	}, []);

	const getInitialTransform = () => {
		switch (direction) {
			case "down":
				return `translateY(-${distance}px)`;
			case "left":
				return `translateX(${distance}px)`;
			case "right":
				return `translateX(-${distance}px)`;
			case "scale":
				return "scale(0.95)";
			case "up":
			default:
				return `translateY(${distance}px)`;
		}
	};

	return (
		<div
			ref={ref}
			className={className}
			style={{
				opacity: isVisible ? 1 : 0,
				transform: isVisible ? "translate(0, 0) scale(1)" : getInitialTransform(),
				transition: `opacity 0.65s cubic-bezier(0.22, 1, 0.36, 1) ${delay}ms, transform 0.65s cubic-bezier(0.22, 1, 0.36, 1) ${delay}ms`,
				willChange: "opacity, transform",
			}}
		>
			{children}
		</div>
	);
};

export default Reveal;
