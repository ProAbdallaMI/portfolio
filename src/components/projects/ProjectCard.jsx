import { FaArrowRight, FaGithub } from "react-icons/fa";

const ProjectCard = ({ projectCard }) => {
	return (
		<div className="group w-full bg-white border border-background rounded-sm shadow-sm overflow-hidden flex flex-col justify-between transition-all duration-300 hover:-translate-y-2 hover:shadow-xl hover:border-primary/40">
			<a target="_blank" href={projectCard.url} rel="noreferrer" className="overflow-hidden block bg-background/30">
				<img
					className="h-44 sm:h-48 w-full object-contain m-auto transition-transform duration-500 group-hover:scale-105"
					src={projectCard.image}
					alt={projectCard.title}
				/>
			</a>
			<div className="flex flex-col flex-1 justify-between p-4 sm:p-5">
				<div>
					<h3 className="mb-2 text-lg sm:text-xl lg:text-2xl font-bold tracking-tight transition-colors duration-300 group-hover:text-primary">
						{projectCard.title}
					</h3>
					<p className="mb-3 font-normal text-paragraph">
						{projectCard.about}
					</p>
					{projectCard.tags?.length > 0 && (
						<div className="mb-4 flex flex-wrap gap-1.5">
							{projectCard.tags.map((tag) => (
								<span
									key={tag}
									className="bg-background text-secondary text-xs font-medium px-2 py-0.5 rounded-xs"
								>
									{tag}
								</span>
							))}
						</div>
					)}
				</div>
				<div className="flex flex-wrap items-center gap-2">
					<a
						target="_blank"
						href={projectCard.url}
						className="inline-flex w-fit items-center px-3 py-1.5 font-medium text-center text-secondary bg-primary rounded-sm transition-all duration-300 hover:shadow-md focus:ring-4 focus:outline-none"
						rel="noreferrer"
					>
						Visit
						<FaArrowRight className="ml-2 transition-transform duration-300 group-hover:translate-x-1" />
					</a>
					{projectCard.repoUrl && (
						<a
							target="_blank"
							href={projectCard.repoUrl}
							aria-label={`${projectCard.title} GitHub repository`}
							className="inline-flex w-fit items-center gap-1.5 px-3 py-1.5 font-medium text-secondary border border-secondary/20 rounded-sm transition-all duration-200 hover:bg-background"
							rel="noreferrer"
						>
							<FaGithub />
							Code
						</a>
					)}
				</div>
			</div>
		</div>
	);
};

export default ProjectCard;

