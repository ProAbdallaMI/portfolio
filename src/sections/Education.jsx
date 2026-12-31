import Certificate from "../components/education/Certificate";
import Reveal from "../components/Reveal";

const IT = {
	school: "University Of Sudan",
	date: "Aug 2021 - Aug 2025",
	field: "Information Technology",
	about: "Sudan University of Science and Technology provides an excellent learning environment that encourages students to grow together and explore a variety of courses offered both online and in person, including Networking, Programming, and Operating Systems.",
};

const IBM = {
	school: "IBM - Technology Company",
	date: "Jun 2024 - Jun 2025",
	field: "Professional Frontend",
	about: "IBM’s Front-End Developer Professional Certificate on Coursera is a compact, project-focused program that teaches core frontend skills — HTML, CSS, JavaScript — and key tools/topics like React, Git & GitHub, Bootstrap, UI/UX design, plus a capstone project to build a portfolio-ready app.",
};

const education = () => {
	return (
		<section id="education" className="flex flex-col gap-4 sm:gap-5 justify-center items-center">
			<Reveal>
				<h2 className="text-xl sm:text-2xl lg:text-3xl font-bold">Education</h2>
			</Reveal>
			<Reveal delay={100} className="w-full sm:w-[85%] lg:w-[70%] px-2 sm:px-0">
				<p className="text-paragraph text-center text-sm sm:text-base">
					Education has given me the foundation to think critically, solve
					problems, and keep learning. It has opened opportunities for me
					to grow personally and professionally toward my career goals.
				</p>
			</Reveal>
			<div className="bg-white w-full p-5 sm:p-8 lg:p-10 rounded-sm shadow-xs">
				<Reveal direction="left" delay={150}>
					<Certificate certData={IT} />
				</Reveal>
				<hr className="text-background w-full my-5" />
				<Reveal direction="left" delay={250}>
					<Certificate certData={IBM} />
				</Reveal>
			</div>
		</section>
	);
};

export default education;

