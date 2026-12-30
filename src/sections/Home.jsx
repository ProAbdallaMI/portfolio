import profile from "../assets/profile.png";
import arrow from "../assets/arrow.svg";
import greenCircle from "../assets/green-circle.svg";
import rectangle26 from "../assets/rectangle-26.svg";
import rectangleBlue from "../assets/rectangle-26-blue.svg";
import yellowCircle from "../assets/yellow-circle.svg";
import triangle from "../assets/triangle.svg";

const Home = () => {
	return (
		<section
			id="home"
			className="flex flex-col h-180 w-full justify-center gap-5 items-center bg-white md:flex-row-reverse"
		>

			{/* picture shape */}
			<img src={greenCircle} alt="shape" className="w-3 absolute left-10 top-20 md:left-65/100 md:top-20/100 animate-float-slow" />
			<img src={rectangle26} alt="shape" className="hidden w-3 absolute left-90/100 top-25/100 md:block animate-float-reverse" />
			<img src={yellowCircle} alt="shape" className="hidden w-3 absolute left-70/100 top-80/100 md:block animate-float-slow" />
			<img src={triangle} alt="shape" className="w-3 absolute right-15 top-80 md:top-85/100 md:left-95/100 animate-float-reverse" />

			<div className="flex justify-center items-center animate-hero-up" style={{ animationDelay: "150ms" }}>
				<img
					src={profile}
					alt="profile picture"
					className="rounded-full w-6/10 ring-4 ring-primary/30 shadow-lg transition-transform duration-500 hover:scale-105 animate-pulse-glow"
				/>
			</div>

			{/* text shapes */}
			<img src={yellowCircle} alt="shape" className="hidden absolute w-3 top-25/100 left-30/100 md:block animate-float-reverse" />
			<img src={greenCircle} alt="shape" className="hidden absolute w-3 top-75/100 left-35/100 md:block animate-float-slow" />
			<img src={rectangleBlue} alt="shape" className="w-3 absolute right-35 top-150 md:top-60/100 md:left-50/100 animate-float-reverse" />

			<div className="w-full p-10 flex flex-col justify-center gap-y-5 md:w-5/10">
				<h1 className="text-3xl font-bold animate-hero-up">
					{/* eslint-disable-next-line react/no-unescaped-entities */}
					Hello, I'm Abdalla Mohamed
					<br />
					<span className="text-primary opacity-95">
						Front-end
					</span>{" "}
					Developer
				</h1>
				<p className="text-paragraph animate-hero-up" style={{ animationDelay: "120ms" }}>
					With 1 year of freelance experience in
					React, web design, and e-commerce platforms.
				</p>
				<button
					onClick={() => {
						location.href = "mailto:abdallamohamedb11@gmail.com";
					}}
					style={{ animationDelay: "240ms" }}
					className="group bg-primary w-fit text-secondary font-medium py-2.5 px-5 rounded flex items-center cursor-pointer shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:shadow-md active:translate-y-0 animate-hero-up"
				>
					HIRE ME
					<img
						src={arrow}
						alt="arrow"
						className="pl-2 transition-transform duration-300 group-hover:translate-x-1"
					/>
				</button>
			</div>
		</section>
	);
};

export default Home;

