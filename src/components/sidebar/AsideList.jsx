const AsideList = ({ title, dataSet }) => {
	return (
		<div className="flex flex-col w-full gap-5">
			<h3 className="font-bold">{title}</h3>
			<div className="flex flex-col w-full gap-3">
				{Object.keys(dataSet).map((item, index) => (
					<div key={index} className="text-paragraph flex flex-col">
						<div className="flex justify-between">
							<h4 className="">{item}</h4>
							<span className="text-green-500">
								{" "}
								{dataSet[item]}%{" "}
							</span>
						</div>
						<div className="w-full rounded flex border-1 border-primary p-[1px] overflow-hidden">
							<div
								className="h-1 bg-primary rounded animate-progress-fill"
								style={{ width: `${dataSet[item]}%`, animationDelay: `${index * 100}ms` }}
							/>
						</div>
					</div>
				))}
			</div>
		</div>
	);
};

export default AsideList;

