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
const skills = {
  HTML5: 100,
  CSS3: 95,
  TailwindCSS: 100,
  JavaScript: 90,
  React: 100,
  Vite: 80,
  Vitest: 80,
};

const extraSkills = [
  "React Router – SPA routing and navigation",
  "Redux Toolkit & Context API – State management",
  "Git & GitHub – Version control and collaboration",
  "Responsive Design – Flexbox, Grid, and mobile-first layouts",
  "API Integration – Fetch and Axios for RESTful services",
  "Deployment – Nginx, Docker and GitHub Pages",
];

const Sidebar = () => {
	return (
		<aside className="flex flex-col justify-center items-center my-5 gap-5">
			{/* picture, name, links */}
			<div className="flex flex-col justify-center items-center gap-5">
				{/* profile picture */}
				<img
					src={photo}
					alt="profile"
					className="rounded w-20 ring-2 ring-primary/40 shadow-sm transition-transform duration-300 hover:scale-105"
				/>

				{/* name and links */}
				<div className="flex flex-col justify-center items-center">
					<h1 className="text-secondary font-bold">
						ABDALLA MOHAMED
					</h1>
					<h1 className="text-paragraph">Front-End Developer</h1>
				</div>
				<div className="flex gap-2">
					<a
						href="https://www.linkedin.com/in/abdalla-mohamed-ashag/"
						className="transition-transform duration-200 hover:-translate-y-1"
					>
						<FaLinkedinIn className="size-7 p-2 rounded-md bg-primary transition-shadow duration-200 hover:shadow-md" />
					</a>
					<a href="https://github.com/proabdallami" className="transition-transform duration-200 hover:-translate-y-1">
						<PiGithubLogoFill className="size-7 p-2 rounded-md bg-primary transition-shadow duration-200 hover:shadow-md" />
					</a>
					<a href="https://abdallamohamed.com" className="transition-transform duration-200 hover:-translate-y-1">
						<TbWorld className="size-7 p-2 rounded-md bg-primary transition-shadow duration-200 hover:shadow-md" />
					</a>
					<a href="mailto:abdallamohamedb11@gmail.com" className="transition-transform duration-200 hover:-translate-y-1">
						<MdOutlineMail className="size-7 p-2 rounded-md bg-primary transition-shadow duration-200 hover:shadow-md" />
					</a>
				</div>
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
			<AsideList title="Skills" dataSet={skills} />

			<hr className="text-background w-full" />

			{/* extra skills */}
			<div className="flex flex-col w-full gap-3">
				<h1 className="font-bold">Extra Skills</h1>
				{extraSkills.map((el, index) => (
					<div key={index} className="flex gap-x-2 text-paragraph">
						<img src={skillsIcon} alt="item icon" className="w-3" />
						<span>{el}</span>
					</div>
				))}
			</div>

			<hr className="text-background w-full" />

			{/* download CV button */}
			<a
				href="https://drive.google.com/uc?export=download&id=1Aw4T8xL5U0SQ31zkWNTkd3TvxMeUe3ZL"
				download={"Frontend Developer.pdf"}
				className="group flex justify-center items-center gap-x-3 bg-primary text-secondary px-5 py-2.5 w-full font-bold rounded-sm shadow-xs transition-all duration-300 hover:-translate-y-0.5 hover:shadow-md active:translate-y-0"
			>
				<span>Download CV</span>
				<img src={downloadIcon} alt="download icon" className="transition-transform duration-300 group-hover:translate-y-0.5" />
			</a>
		</aside>
	);
};

export default Sidebar;

