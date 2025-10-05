import React, { useEffect, useState } from "react";
import { RiSunLine, RiMoonLine } from "@remixicon/react";

const ToggleTheme = () => {
	const [isDark, setIsDark] = useState(true);

	//Save in locale storage
	useEffect(() => {
		const savedTheme = localStorage.getItem("theme") || "dark";
		setIsDark(savedTheme === "dark");
		document.documentElement.classList.toggle("dark", savedTheme === "dark");
		savedTheme === "dark";
	}, []);

	const toggleTheme = () => {
		const newTheme = !isDark;
		setIsDark(newTheme);
		document.documentElement.classList.toggle("dark", newTheme);
		localStorage.setItem("theme", newTheme ? "dark" : "light");
	};
	return (
		<button
			className="size-7 flex items-center justify-center hover:bg-zinc-200 dark:bg-zinc-800 transition-colors rounded-full p-1"
			onClick={toggleTheme}
		>
			{isDark ? <RiSunLine /> : <RiMoonLine />}
		</button>
	);
};

export default ToggleTheme;
