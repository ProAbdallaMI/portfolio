import { useEffect, useRef, useState } from "react";
import HamburgerToggle from "./HamburgerToggle";
import Sidebar from "../../sidebar/Sidebar";

const navLinks = [
	{ label: "Home", href: "#home" },
	{ label: "Education", href: "#education" },
	{ label: "Projects", href: "#projects" },
];

const Navbar = () => {
	const [navbarStatus, setNavbarStatus] = useState(false);
	const [stickyHeight, setStickyHeight] = useState(0);
	const component = useRef(null);

	useEffect(() => {
		const updateStickyHeight = () => {
			if (component.current) {
				setStickyHeight(
					Math.max(0, component.current.scrollHeight - window.innerHeight),
				);
			}
		};

		updateStickyHeight();
		window.addEventListener("resize", updateStickyHeight);

		const observer = typeof ResizeObserver !== "undefined" ? new ResizeObserver(updateStickyHeight) : null;
		if (observer && component.current) {
			observer.observe(component.current);
		}

		return () => {
			window.removeEventListener("resize", updateStickyHeight);
			if (observer) observer.disconnect();
		};
	}, []);

	return (
		<nav
			ref={component}
			aria-label="Primary navigation"
			style={{ "--sticky-top": `-${stickyHeight}px` }}
			className="bg-white px-4 py-3.5 sm:px-6 text-gray-800 fixed w-full top-0 left-0 z-20 shadow-xs lg:shadow-none lg:w-1/4 xl:w-[23%] lg:min-w-[270px] lg:h-fit lg:sticky lg:left-0 lg:p-0 lg:top-[var(--sticky-top)]"
		>
			<div className="container mx-auto flex justify-between items-center lg:block">
				<div className="flex items-center gap-3 lg:hidden">
					<HamburgerToggle
						className="lg:hidden"
						onClick={() => setNavbarStatus(!navbarStatus)}
						isOpen={navbarStatus}
					/>
					<a href="#home" className="text-lg sm:text-xl font-bold tracking-tight">
						Abdalla<span className="text-primary">.</span>
					</a>
				</div>
				<div className="flex items-center gap-3 sm:gap-5 text-xs sm:text-sm font-medium lg:hidden">
					{navLinks.map((link) => (
						<a
							key={link.href}
							href={link.href}
							className="text-secondary hover:text-primary transition-colors py-1"
						>
							{link.label}
						</a>
					))}
				</div>

				<div
					onClick={() => setNavbarStatus((prev) => !prev)}
					className={`fixed inset-0 h-dvh top-0 w-full -left-full transition-all duration-300 ease-out lg:static lg:inset-auto lg:left-0 lg:h-auto ${
						navbarStatus ? "translate-x-full bg-black/30 backdrop-blur-[1px] lg:translate-0 lg:bg-transparent" : ""
					}`}
				>
					<div
						onClick={(e) => e.stopPropagation()}
						className="w-[82%] max-w-xs sm:max-w-sm h-dvh overflow-y-auto absolute top-0 left-0 z-10 shadow-2xl bg-white p-6 sm:p-8 lg:max-w-none lg:h-auto lg:shadow-none lg:static lg:w-full lg:p-6 xl:p-8 lg:overflow-y-visible"
					>
						<Sidebar onNavigate={() => setNavbarStatus(false)} />
					</div>
				</div>
			</div>
		</nav>
	);
};

export default Navbar;

