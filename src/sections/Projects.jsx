import ProjectCard from "../components/projects/ProjectCard";
import Reveal from "../components/Reveal";
import sudamallIcon from "../assets/sudamall.jpg"
import doItIcon from "../assets/doItIcon.png"
import eplantIcon from "../assets/eplantIcon.webp";

const sudamall = {
    image: sudamallIcon,
    url: "https://sudamall.me",
    title: "Sudamall - Ecommerce",
    about: "Mobile-first e-commerce web app tailored to the Sudanese shopping experience for buyers while helping stores grow their sales.",
    tags: ["React", "Tailwind CSS", "REST API", "Responsive UI"],
}
const doIt = {
	image: doItIcon,
	url: "https://proabdallami.github.io/Do-it/",
	repoUrl: "https://github.com/ProAbdallaMI/Do-it",
	title: "Do-it - To Do List",
	about: "This app helps you organize your daily tasks and boost your productivity.",
	tags: ["React", "JavaScript", "CSS3"],
}
const plantShopping = {
	image: eplantIcon,
	url: "https://proabdallami.github.io/e-plantShopping/",
	repoUrl: "https://github.com/ProAbdallaMI/e-plantShopping",
	title: "Plant Shopping",
	about: "An online plant storefront offering plant lovers a smooth browsing and shopping experience.",
	tags: ["React", "Redux Toolkit", "CSS3"],
}

const Projects = () => {
	return (
		<section id="projects" className="flex flex-col gap-4 sm:gap-5 justify-center items-center">
			<Reveal>
				<h2 className="text-xl sm:text-2xl lg:text-3xl font-bold">Projects</h2>
			</Reveal>
			<Reveal delay={100} className="w-full sm:w-[85%] lg:w-[70%] px-2 sm:px-0">
				<p className="text-paragraph text-center text-sm sm:text-base">
					Here are my live projects along with their links to explore different functionalities.
				</p>
			</Reveal>
			<div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5 sm:gap-6 w-full py-2 sm:py-4">
				<Reveal delay={100} className="flex">
					<ProjectCard projectCard={sudamall} />
				</Reveal>
				<Reveal delay={200} className="flex">
					<ProjectCard projectCard={doIt} />
				</Reveal>
				<Reveal delay={300} className="flex sm:col-span-2 sm:max-w-md sm:mx-auto sm:w-full xl:col-span-1 xl:max-w-none">
					<ProjectCard projectCard={plantShopping} />
				</Reveal>
			</div>
		</section>
	);
};

export default Projects;
