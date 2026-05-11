import { Link } from "react-router-dom";
import { ART_404 } from "./404art";

export default function NotFound() {
	return (
		<div
			style={{
				background: `radial-gradient(ellipse at center, rgba(0,0,0,0) 50%, rgba(243,33,33,0.2) 250%), #220707`,
				"--main-color": "#f32121",
				"--main-color-40": "#f3212166",
			}}
			className="relative w-screen h-screen overflow-hidden bg-[#220707] flex flex-col justify-center items-center p-4"
		>
			{/* Noise overlay */}
			<div className="noise-overlay fixed inset-0 z-0 pointer-events-none" />
			<div className="grunge-overlay fixed inset-0 z-0 pointer-events-none" />

			{/* Vignette */}
			<div
				className="fixed inset-0 z-0 pointer-events-none"
				style={{
					background:
						"radial-gradient(ellipse at center, transparent 40%, rgba(48, 13, 13, 0.75) 100%)",
				}}
			/>

			{/* ASCII banner */}
			<pre
				className="text-glow-pre font-terminus text-[#f32121] opacity-90 select-none leading-tight text-[1.1vw] max-[1050px]:text-[1.3vw]"
				style={{ fontFamily: "monospace" }}
			>
				{ART_404}
			</pre>

			<div className="mb-4" />

			{/* Body text */}
			<p className="text-glow font-terminus text-[#f32121] z-10 opacity-90 max-[1050px]:text-center max-[1050px]:w-full">
				This page appears to be missing.
			</p>

			<div className="mb-4" />

			<p className="text-glow font-terminus text-[#f32121] z-10 opacity-90 max-[1050px]:text-center max-[1050px]:w-full">
				The requested resource may have been{" "}
				<em className="text-glow underline opacity-100 italic">moved</em>,{" "}
				<em className="text-glow underline opacity-100 italic">removed</em>, or
				may have{" "}
				<em className="text-glow underline opacity-100 italic">
					never existed
				</em>
				.
			</p>

			<div className="mb-8" />

			{/* CTA Button */}
			<Link
				to="/"
				className="text-glow w-max font-terminus text-[#f32121] z-10 opacity-90 no-underline px-4 py-1 border border-[#f32121] transition-all duration-150"
				style={{
					background:
						"linear-gradient(45deg, rgba(255,0,0,0.09) 20%, rgba(255,3,3,0.329) 100%)",
				}}
				onMouseEnter={(e) => {
					e.currentTarget.style.background = "#f32121";
					e.currentTarget.style.color = "white";
				}}
				onMouseLeave={(e) => {
					e.currentTarget.style.background =
						"linear-gradient(45deg, rgba(255,0,0,0.09) 20%, rgba(255,3,3,0.329) 100%)";
					e.currentTarget.style.color = "#f32121";
				}}
			>
				HOMEPAGE
			</Link>

			{/* Footer */}
			<footer className="fixed bottom-0 left-0 right-0 pb-6 text-center z-10">
				<p className="text-glow font-terminus text-[#f32121] opacity-90 text-sm tracking-widest">
					ERROR 404 - PAGE NOT FOUND
				</p>
			</footer>
		</div>
	);
}
