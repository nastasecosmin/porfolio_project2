import About from "./components/About";
import Contact from "./components/Contact";
import Header from "./components/Header";
import Hero from "./components/Hero";
import Projects from "./components/Projects";
import Testimonials from "./components/Testimonials";

const App = () => {
	return (
		<>
			<Header />
			<main>
				<Hero />
				<About />
				<Projects />
				<Testimonials />
				<Contact />
			</main>
			<p className="text-center py-4 text-sm">
				&copy; {new Date().getFullYear()} All Rights Reserved.
			</p>
		</>
	);
};

export default App;
