const Certificate = ({ certData }) => {
	return (
		<div className="group w-full flex flex-col gap-3 sm:gap-4 p-2 sm:p-3 -m-2 sm:-m-3 rounded-sm transition-all duration-300 hover:bg-background/40 md:flex-row md:items-start">
			<div className="flex flex-col gap-1.5 sm:gap-2 md:w-2/5 md:gap-4">
				<h3 className="text-base sm:text-lg font-bold transition-colors duration-300group-hover:text-primary">{certData.school}</h3>
                <span className="flex flex-wrap items-center gap-2 text-xs sm:text-sm">Student<span className="text-white text-xs bg-primary px-2 py-0.5 rounded-xs inline-block transition-transform duration-300 group-hover:scale-105">{certData.date}</span></span>
			</div>
            <div className="flex flex-col gap-2 sm:gap-3 md:w-3/5 md:gap-4">
                <h4 className="text-base font-bold sm:text-lg">{certData.field}</h4>
                <p className="text-paragraph leading-relaxed">{certData.about}</p>
            </div>
		</div>
	);
};

export default Certificate;
