import { useState } from "react";
import { FiCheck, FiCopy } from "react-icons/fi";
import profile from "../assets/profile.png";
import arrow from "../assets/arrow.svg";
import greenCircle from "../assets/green-circle.svg";
import rectangle26 from "../assets/rectangle-26.svg";
import rectangleBlue from "../assets/rectangle-26-blue.svg";
import yellowCircle from "../assets/yellow-circle.svg";
import triangle from "../assets/triangle.svg";

const EMAIL = "abdallamohamedb11@gmail.com";

const Home = () => {
	const [copied, setCopied] = useState(false);

	const handleCopyEmail = async () => {
		try {
			await navigator.clipboard.writeText(EMAIL);
			setCopied(true);
			setTimeout(() => setCopied(false), 2000);
		} catch {
			location.href = `mailto:${EMAIL}`;
		}
	};

	return (
		<section
			id="home"
			className="relative overflow-hidden flex flex-col min-h-[30rem] sm:min-h-[34rem] py-10 sm:py-14 lg:py-16 w-full justify-center gap-6 sm:gap-8 lg:gap-6 items-center bg-white rounded-sm shadow-xs md:flex-row-reverse md:px-8 lg:px-12"
		>

			{/* picture shape */}
			<img src={greenCircle} alt="" aria-hidden="true" className="w-2.5 sm:w-3 pointer-events-none absolute left-6 top-8 sm:left-12 md:left-[65%] md:top-[20%] animate-float-slow" />
			<img src={rectangle26} alt="" aria-hidden="true" className="hidden w-3 pointer-events-none absolute left-[90%] top-[25%] md:block animate-float-reverse" />
			<img src={yellowCircle} alt="" aria-hidden="true" className="hidden w-3 pointer-events-none absolute left-[70%] top-[80%] md:block animate-float-slow" />
			<img src={triangle} alt="" aria-hidden="true" className="w-2.5 sm:w-3 pointer-events-none absolute right-6 top-48 sm:right-12 sm:top-56 md:top-[85%] md:left-[92%] animate-float-reverse" />

			<div className="flex justify-center items-center md:w-5/12 animate-hero-up" style={{ animationDelay: "150ms" }}>
				<img
					src={profile}
					alt="Abdalla Mohamed profile photo"
					className="rounded-full w-40 sm:w-48 md:w-52 lg:w-60 ring-4 ring-primary/30 shadow-lg transition-transform duration-500 hover:scale-105 animate-pulse-glow"
				/>
			</div>

			{/* text shapes */}
			<img src={yellowCircle} alt="" aria-hidden="true" className="hidden pointer-events-none absolute w-3 top-[25%] left-[30%] md:block animate-float-reverse" />
			<img src={greenCircle} alt="" aria-hidden="true" className="hidden pointer-events-none absolute w-3 top-[75%] left-[35%] md:block animate-float-slow" />
			<img src={rectangleBlue} alt="" aria-hidden="true" className="w-2.5 sm:w-3 pointer-events-none absolute right-10 bottom-8 sm:right-16 sm:bottom-10 md:top-[60%] md:left-[50%] animate-float-reverse" />

			<div className="w-full px-6 sm:px-10 md:px-4 flex flex-col items-center text-center md:items-start md:text-left justify-center gap-y-4 sm:gap-y-5 md:w-7/12">
				<h1 className="text-2xl sm:text-3xl lg:text-4xl leading-tight font-bold animate-hero-up">
					Hello, I&apos;m Abdalla Mohamed
					<br />
					<span className="text-primary opacity-95">
						Front-end
					</span>{" "}
					Developer
				</h1>
				<p className="text-paragraph max-w-md text-sm sm:text-base animate-hero-up" style={{ animationDelay: "120ms" }}>
					With 1 year of freelance experience in
					React, web design, and e-commerce platforms.
				</p>
				<div className="flex flex-wrap justify-center md:justify-start items-center gap-3 animate-hero-up" style={{ animationDelay: "240ms" }}>
					<a
						href={`mailto:${EMAIL}`}
						className="group bg-primary w-fit text-secondary font-medium py-2.5 px-5 rounded flex items-center cursor-pointer shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:shadow-md active:translate-y-0"
					>
						HIRE ME
						<img
							src={arrow}
							alt=""
							aria-hidden="true"
							className="pl-2 transition-transform duration-300 group-hover:translate-x-1"
						/>
					</a>
					<button
						type="button"
						onClick={handleCopyEmail}
						aria-label="Copy email address"
						className="inline-flex items-center gap-2 border border-secondary/20 bg-background/60 hover:bg-background text-secondary font-medium py-2.5 px-4 rounded cursor-pointer transition-all duration-200"
					>
						{copied ? <FiCheck className="text-green-600" /> : <FiCopy />}
						<span>{copied ? "Copied!" : "Copy Email"}</span>
					</button>
				</div>
			</div>
		</section>
	);
};

export default Home;

