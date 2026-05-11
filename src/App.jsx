import { ART_404 } from "./404art";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import NotFound from "./404page";
import Home from "./pages/Home";

export default function App() {
	return (
		<BrowserRouter>
			<Routes>
				<Route path="/" element={<Home />} />

				<Route path="*" element={<NotFound art={ART_404} />} />
			</Routes>
		</BrowserRouter>
	);
}
