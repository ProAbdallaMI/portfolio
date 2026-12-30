import ProjectCard from "../components/projects/ProjectCard";
import Reveal from "../components/Reveal";
import sudamallIcon from "../assets/sudamall.jpg"
import doItIcon from "../assets/doItIcon.png"
import eplantIcon from "../assets/eplantIcon.webp";

const sudamall = {
    image: sudamallIcon,
    url: "https://sudamall.me",
    title: "Sudamall - Ecommerce",
    about: "Mobile-first web app special to fit sudanese unique shopping experience for users as well as increase sales for Stores"
}
const doIt = {
	image: doItIcon,
	url: "https://proabdallami.github.io/Do-it/",
	title: "Do-it - To Do List",
	about: "this app can help you orgnize your daily tasks and increase your productivity"
}
const plantShopping = {
	image: eplantIcon,
	url: "https://proabdallami.github.io/e-plantShopping/",
	title: "Plant Shopping",
	about: "for people who love plants can shop online and find great different experience for plant shopping"
}

const Projects = () => {
	return (
		<section id="projects" className="flex flex-col gap-5 justify-center items-center">
			<Reveal>
				<h1 className="text-2xl font-bold">Projects</h1>
			</Reveal>
			<Reveal delay={100} className="w-70/100">
				<p className="text-paragraph text-center">
					Here is my live projects along with there links to take a look for different functionalities
				</p>
			</Reveal>
			<div className="flex justify-center items-stretch flex-wrap gap-5 w-full p-10">
				<Reveal delay={100} className="max-w-sm md:w-30/100 flex">
					<ProjectCard projectCard={sudamall} />
				</Reveal>
				<Reveal delay={200} className="max-w-sm md:w-30/100 flex">
					<ProjectCard projectCard={doIt} />
				</Reveal>
				<Reveal delay={300} className="max-w-sm md:w-30/100 flex">
					<ProjectCard projectCard={plantShopping} />
				</Reveal>
			</div>
		</section>
	);
};

export default Projects;
