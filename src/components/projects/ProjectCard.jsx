import { FaArrowRight } from "react-icons/fa";

const ProjectCard = ({ projectCard }) => {
	return (
		<div className="group w-full bg-white border border-background rounded-sm shadow-sm overflow-hidden flex flex-col justify-between transition-all duration-300 hover:-translate-y-2 hover:shadow-xl hover:border-primary/40">
			<a target="_blank" href={projectCard.url} rel="noreferrer" className="overflow-hidden block bg-background/30">
				<img
					className="h-48 w-full object-contain m-auto transition-transform duration-500 group-hover:scale-105"
					src={projectCard.image}
					alt="card image"
				/>
			</a>
			<div className="flex flex-col flex-1 justify-between p-5">
				<div>
					<h5 className="mb-2 text-2xl font-bold tracking-tight transition-colors duration-300 group-hover:text-primary">
						{projectCard.title}
					</h5>
					<p className="mb-3 font-normal text-paragraph">
						{projectCard.about}
					</p>
				</div>
				<a
					target="_blank"
					href={projectCard.url}
					className="inline-flex w-fit items-center px-3 py-1.5 font-medium text-center text-secondary bg-primary rounded-sm transition-all duration-300 hover:shadow-md focus:ring-4 focus:outline-none" rel="noreferrer"
				>
					Visit
					<FaArrowRight className="ml-2 transition-transform duration-300 group-hover:translate-x-1" />
				</a>
			</div>
		</div>
	);
};

export default ProjectCard;

