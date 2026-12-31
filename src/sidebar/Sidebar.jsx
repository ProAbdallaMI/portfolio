import { FaLinkedinIn } from "react-icons/fa";
import photo from "../assets/photo.png";
import { PiGithubLogoFill } from "react-icons/pi";
import AsideList from "../components/sidebar/AsideList";
import skillsIcon from "../assets/skillsIcon.svg";
import downloadIcon from "../assets/downloadIcon.svg";
import { MdOutlineMail } from "react-icons/md";
import { TbWorld } from "react-icons/tb";

const aboutMe = {
	Residence: "UAE",
	Freelance: <span className="text-green-500"> Available </span>,
};
const languages = {
	Arabic: 100,
	English: 70,
};

const skillGroups = [
	{
		category: "Core Frontend",
		items: ["HTML5", "CSS3", "JavaScript (ES6+)", "React", "Tailwind CSS"],
	},
	{
		category: "State & Routing",
		items: ["Redux Toolkit", "Context API", "React Router", "REST APIs (Fetch/Axios)"],
	},
	{
		category: "Tools & Testing",
		items: ["Vite", "Vitest", "Git & GitHub", "Docker", "Nginx"],
	},
];

const extraSkills = [
  "React Router – SPA routing and navigation",
  "Redux Toolkit & Context API – State management",
  "Git & GitHub – Version control and collaboration",
  "Responsive Design – Flexbox, Grid, and mobile-first layouts",
  "API Integration – Fetch and Axios for RESTful services",
  "Deployment – Nginx, Docker and GitHub Pages",
];

const navItems = [
	{ label: "Home", href: "#home" },
	{ label: "Education", href: "#education" },
	{ label: "Projects", href: "#projects" },
];

const Sidebar = ({ onNavigate }) => {
	return (
		<aside className="flex flex-col justify-center items-center my-5 gap-5">
			{/* picture, name, links */}
			<div className="flex flex-col justify-center items-center gap-5">
				{/* profile picture */}
				<img
					src={photo}
					alt="Abdalla Mohamed"
					className="rounded w-20 ring-2 ring-primary/40 shadow-sm transition-transform duration-300 hover:scale-105"
				/>

				{/* name and links */}
				<div className="flex flex-col justify-center items-center">
					<h2 className="text-secondary font-bold">
						ABDALLA MOHAMED
					</h2>
					<p className="text-paragraph">Front-End Developer</p>
				</div>
				<div className="flex gap-2">
					<a
						href="https://www.linkedin.com/in/abdalla-mohamed-ashag/"
						target="_blank"
						rel="noreferrer"
						aria-label="LinkedIn profile"
						title="LinkedIn"
						className="transition-transform duration-200 hover:-translate-y-1"
					>
						<FaLinkedinIn className="size-7 p-2 rounded-md bg-primary transition-shadow duration-200 hover:shadow-md" />
					</a>
					<a
						href="https://github.com/proabdallami"
						target="_blank"
						rel="noreferrer"
						aria-label="GitHub profile"
						title="GitHub"
						className="transition-transform duration-200 hover:-translate-y-1">
						<PiGithubLogoFill className="size-7 p-2 rounded-md bg-primary transition-shadow duration-200 hover:shadow-md" />
					</a>
					<a
						href="https://abdallamohamed.com"
						target="_blank"
						rel="noreferrer"
						aria-label="Personal website"
						title="Personal website"
						className="transition-transform duration-200 hover:-translate-y-1"
					>
						<TbWorld className="size-7 p-2 rounded-md bg-primary transition-shadow duration-200 hover:shadow-md" />
					</a>
					<a
						href="mailto:abdallamohamedb11@gmail.com"
						aria-label="Send email"
						title="Email"
						className="transition-transform duration-200 hover:-translate-y-1"
					>
						<MdOutlineMail className="size-7 p-2 rounded-md bg-primary transition-shadow duration-200 hover:shadow-md" />
					</a>
				</div>
			</div>

			<hr className="text-background w-full" />

			{/* quick section navigation */}
			<div className="flex w-full justify-between gap-2">
				{navItems.map((item) => (
					<a
						key={item.href}
						href={item.href}
						onClick={onNavigate}
						className="flex-1 text-center py-1.5 px-2 rounded-xs bg-background/70 hover:bg-primary hover:text-secondary font-medium text-xs transition-colors"
					>
						{item.label}
					</a>
				))}
			</div>

			<hr className="text-background w-full" />

			{/* details about me */}
			<div className="flex flex-col w-full gap-3">
				{Object.keys(aboutMe).map((item, index) => (
					<div key={index} className="flex justify-between">
						<h4 className="px-2">{item}:</h4>
						<span> {aboutMe[item]} </span>
					</div>
				))}
			</div>

			<hr className="text-background w-full" />

			{/* languages and skills*/}
			<AsideList title="Languages" dataSet={languages} />
			<hr className="text-background w-full" />
			<div className="flex flex-col w-full gap-4">
				<h3 className="font-bold">Skills</h3>
				{skillGroups.map((group) => (
					<div key={group.category} className="flex flex-col gap-1.5">
						<h4 className="text-xs font-semibold text-secondary/80">{group.category}</h4>
						<div className="flex flex-wrap gap-1.5">
							{group.items.map((skill) => (
								<span
									key={skill}
									className="bg-background text-secondary text-xs px-2 py-0.5 rounded-xs"
								>
									{skill}
								</span>
							))}
						</div>
					</div>
				))}
			</div>

			<hr className="text-background w-full" />

			{/* extra skills */}
			<div className="flex flex-col w-full gap-3">
				<h3 className="font-bold">Extra Skills</h3>
				{extraSkills.map((el, index) => (
					<div key={index} className="flex gap-x-2 text-paragraph">
						<img src={skillsIcon} alt="" aria-hidden="true" className="w-3" />
						<span>{el}</span>
					</div>
				))}
			</div>

			<hr className="text-background w-full" />

			{/* download CV button */}
			<a
				href="https://drive.google.com/uc?export=download&id=1Aw4T8xL5U0SQ31zkWNTkd3TvxMeUe3ZL"
				download={"Frontend Developer.pdf"}
				target="_blank"
				rel="noreferrer"
				className="group flex justify-center items-center gap-x-3 bg-primary text-secondary px-5 py-2.5 w-full font-bold rounded-sm shadow-xs transition-all duration-300 hover:-translate-y-0.5 hover:shadow-md active:translate-y-0"
			>
				<span>Download CV</span>
				<img src={downloadIcon} alt="" aria-hidden="true" className="transition-transform duration-300 group-hover:translate-y-0.5" />
			</a>
		</aside>
	);
};

export default Sidebar;

