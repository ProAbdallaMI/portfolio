import Home from "./sections/Home";
import Navbar from "./components/navbar/Navbar";
import Footer from "./sections/Footer";
import Education from "./sections/Education";
import Projects from "./sections/Projects";

function App() {
	return (
		<div className="min-h-screen flex flex-col gap-8 sm:gap-10 lg:gap-12 bg-background text-secondary text-sm pt-14 lg:pt-0 lg:flex-row lg:items-start lg:gap-5 lg:pr-5 max-w-[1600px] mx-auto">
			<Navbar />
			<main className="flex flex-col gap-10 sm:gap-12 lg:gap-14 w-full px-4 sm:px-6 lg:px-0 lg:w-3/4 xl:w-[77%]">
				<Home />
				<Education />
				<Projects />
				<Footer />
			</main>
		</div>
	);
}

export default App;
