import { useState } from "react";

// ─── DeepSea palette ────────────────────────────────────────────────────────
// bgColor   : rgb(9, 95, 92)   → teal-900-ish
// mainColor : #cbe9d1          → mint
// selection : #56705a

const ASCII_TITLE = `
██╗███╗   ██╗     ██╗██╗██╗     ██╗████████╗███████╗ ██████╗██╗  ██╗
██║████╗  ██║     ██║██║██║     ██║╚══██╔══╝██╔════╝██╔════╝██║  ██║
██║██╔██╗ ██║     ██║██║██║     ██║   ██║   █████╗  ██║     ███████║
██║██║╚██╗██║██   ██║██║██║     ██║   ██║   ██╔══╝  ██║     ██╔══██║
██║██║ ╚████║╚█████╔╝██║███████╗██║██╗██║   ███████╗╚██████╗██║  ██║
╚═╝╚═╝  ╚═══╝ ╚════╝ ╚═╝╚══════╝╚═╝╚═╝╚═╝   ╚══════╝ ╚═════╝╚═╝  ╚═╝
                                                                    `;

const TABS = ["home", "projects", "pictures", "blog", "resources", "about"];

const UPDATES = [
	{
		date: "FEBRUARY 10TH, 2026",
		text: "Some new effects on the title, boxes and theme selectors :). Also made sure information is up-to-date.",
	},
	{
		date: "NOVEMBER 11TH, 2024",
		text: "Adding collapsible sections to improve the experience on mobile devices, a lot of other small enhancements and new effects.",
	},
	{
		date: "AUGUST 8TH, 2024",
		text: "More themes, a lot of QoL-improvements and a updated welcome post.",
	},
	{
		date: "JUNE 30TH, 2024",
		text: "Added Themes! You can switch between them to the right of the update list. 'cherry' is my favorite one :).",
	},
	{
		date: "JUNE 15TH, 2024",
		text: "Some important changes! Font-weight reduced to make everything sharper, optimized the background videos for faster loading times and fixed the 404 page. :)",
	},
	{
		date: "MAY 24TH, 2024",
		text: "New animations, added another background, improved the about-page and a lot of minor improvements!",
	},
];

const PROJECTS = [
	{
		title: "RichardApps-web",
		desc: "The public repository of the website's source code.",
		info: "Feel free to report bugs, add features and contribute if you'd like! :)",
		tags: [
			{ label: "HTML" },
			{ label: "CSS" },
			{ label: "JS" },
			{ label: "Open-Source", type: "open-source" },
			{ label: "Ongoing", type: "active" },
		],
		link: {
			href: "https://github.com/Richard-Apps/richardapps-web",
			label: "[SOURCE CODE]",
		},
	},
	{
		title: "Firefox-ASCII",
		desc: "A simple userContent.css file that edits the appearance of the new-tab in Firefox by adding an ASCII title, animations, and some other tweaks.",
		tags: [
			{ label: "CSS" },
			{ label: "Open-Source", type: "open-source" },
			{ label: "Ongoing", type: "active" },
		],
		link: {
			href: "https://github.com/Richard-Apps/firefox-ascii",
			label: "[SOURCE CODE]",
		},
	},
	{
		title: "NameGEN",
		desc: "Generate random, but good sounding, names for your everyday needs! Simple, yet effective tool if you need a nickname, project name, or anything else!",
		tags: [
			{ label: "HTML" },
			{ label: "CSS" },
			{ label: "JS" },
			{ label: "Done", type: "active" },
		],
		link: { href: "https://namegen.richardapps.net", label: "[VISIT PAGE]" },
	},
	{
		title: "Archive",
		desc: "A list of abandoned projects.",
		tags: [],
		link: { href: "/archive.html", label: "[VISIT PAGE]" },
	},
];

const THEMES = [
	"ocean",
	"terminal",
	"cherry",
	"amber",
	"deepsea",
	"rainy",
	"winter",
];

function Tag({ label, type }) {
	const base = "px-1 py-px border text-xs tracking-wide";
	if (type === "active")
		return (
			<span
				className={`${base} border-[#b7f15f] text-[#b7f15f] bg-green-950/40`}
			>
				{label}
			</span>
		);
	if (type === "open-source")
		return (
			<span
				className={`${base} border-purple-400 text-purple-300 bg-purple-950/40`}
			>
				{label}
			</span>
		);
	return (
		<span className={`${base} border-[#cbe9d1]/50 text-[#cbe9d1]/80`}>
			{label}
		</span>
	);
}

function NavLink({ id, active, onClick }) {
	return (
		<a
			onClick={(e) => {
				e.preventDefault();
				onClick(id);
			}}
			className={`px-2 py-1 text-sm uppercase tracking-widest transition-all duration-100 no-underline
        ${
					active
						? "bg-[#cbe9d1] !text-[#091f1e] font-bold"
						: "text-[#cbe9d1] hover:bg-[#cbe9d1]/50 hover:!text-[#091f1e]"
				}`}
		>
			{id}
		</a>
	);
}

function SectionBox({ children, className = "" }) {
	return (
		<div className={`border border-[#cbe9d1]/50 p-3 w-full ${className}`}>
			{children}
		</div>
	);
}

// ── Tabs ────────────────────────────────────────────────────────────────────

function HomeTab() {
	const [open, setOpen] = useState(true);
	return (
		<div className="flex flex-col gap-3">
			<div className="flex flex-col lg:flex-row gap-3">
				<SectionBox>
					<h2 className="text-lg border-b border-[#cbe9d1]/50 pl-1 mb-2 pb-2">
						WELCOME
					</h2>

					<div className="flex flex-col gap-4">
						<p className="text-sm">
							Welcome to my portfolio. Here you'll find selected projects that
							showcase my experience in designing and developing modern web
							applications.
						</p>

						<p className="text-sm">
							I am a frontend-focused full-stack developer specializing in
							React, Laravel, and modern UI design. I help businesses build
							responsive, high-performing websites and custom web applications.
						</p>

						<p className="text-sm">
							Learn more about my background, technical skills, and development
							process on the
							<a
								href="#about"
								className="underline px-1.5 mx-1 hover:bg-[#cbe9d1] hover:!text-[#091f1e]"
							>
								ABOUT
							</a>
							section.
						</p>
					</div>
				</SectionBox>
			</div>

			{/* <div className="flex flex-col lg:flex-row gap-3">
			
				<SectionBox className="flex-1">
					<button
						onClick={() => setOpen((o) => !o)}
						className="w-full text-left flex items-center gap-2 border-b border-[#cbe9d1]/50 pl-1 py-0.5 mb-2 hover:bg-[#cbe9d1] hover:text-[#091f1e] transition-colors"
					>
						<span className="text-xl">{open ? "▾" : "▸"}</span>
						<h2 className="text-sm font-normal inline">Latest Updates</h2>
					</button>
					{open && (
						<div className="flex flex-col gap-2">
							{UPDATES.map((u) => (
								<p key={u.date} className="text-sm">
									<em className="not-italic opacity-70">★ {u.date}:</em>{" "}
									{u.text}
								</p>
							))}
						</div>
					)}
				</SectionBox>

			
				<SectionBox className="lg:max-w-xs flex-shrink">
					<div className="outline outline-1 outline-[#cbe9d1]/50 pl-1 py-0.5 mb-2 bg-gradient-to-r from-transparent to-teal-900/50">
						<h2 className="text-sm font-normal inline">Themes</h2>
					</div>
					<div className="flex flex-col gap-1">
						{THEMES.map((t) => (
							<div key={t} className="border border-[#56705a]/60 h-7">
								<button
									className={`w-full h-full text-xs uppercase tracking-widest transition-all flex items-center justify-center
                  hover:bg-[#cbe9d1]/20 hover:outline hover:outline-1 hover:outline-[#cbe9d1]
                  ${t === "deepsea" ? "outline outline-1 outline-[#cbe9d1] text-[#cbe9d1] bg-[#cbe9d1]/10 font-bold" : "text-[#cbe9d1]/70"}`}
								>
									{t === "deepsea" ? `> ${t} <` : t}
								</button>
							</div>
						))}
					</div>
				</SectionBox>
			</div> */}
		</div>
	);
}

function ProjectsTab() {
	return (
		<div>
			<h2 className="text-base mb-1">PROJECTS</h2>
			<h3 className="text-sm font-normal opacity-70 mb-3">
				A short list of projects made by me!
			</h3>
			<ul className="flex flex-col gap-4 p-0 list-none">
				{PROJECTS.map((p) => (
					<li
						key={p.title}
						className="border border-[#cbe9d1]/60 bg-gradient-to-br from-teal-950/10 to-teal-900/20"
					>
						<p className="bg-[#cbe9d1] text-black px-2 py-0.5 text-sm mb-2">
							{p.title}
						</p>
						<div className="px-2">
							<p className="text-sm mb-1">{p.desc}</p>
							{p.info && (
								<p className="text-sm opacity-70 mb-1">[?] {p.info}</p>
							)}
							{p.tags.length > 0 && (
								<div className="flex flex-wrap gap-1 my-1">
									{p.tags.map((t) => (
										<Tag key={t.label} {...t} />
									))}
								</div>
							)}
							<a
								href={p.link.href}
								target="_blank"
								rel="noreferrer"
								className="text-sm underline hover:bg-[#cbe9d1] hover:text-[#091f1e] hover:no-underline inline-block mt-1"
							>
								{p.link.label}
							</a>
						</div>
					</li>
				))}
			</ul>
		</div>
	);
}

function PicturesTab() {
	return (
		<div>
			<h2 className="text-base mb-3">PICTURES</h2>
			<p className="text-sm opacity-60 italic">
				Pictures tab — images load from /assets/images/pictures-tab/
			</p>
			<div className="grid grid-cols-2 gap-3 mt-3">
				{["Blender art", "Photography", "3D Renders", "Concepts"].map(
					(label) => (
						<div
							key={label}
							className="border border-dotted border-[#cbe9d1]/40 aspect-video flex items-center justify-center text-xs opacity-40 uppercase tracking-widest"
						>
							{label}
						</div>
					),
				)}
			</div>
			<p className="text-sm mt-3">
				Visit my{" "}
				<a
					href="https://www.artstation.com/richardapps"
					target="_blank"
					rel="noreferrer"
					className="underline hover:bg-[#cbe9d1] hover:text-[#091f1e]"
				>
					ArtStation
				</a>{" "}
				or{" "}
				<a
					href="https://instagram.com/luqiedesign"
					target="_blank"
					rel="noreferrer"
					className="underline hover:bg-[#cbe9d1] hover:text-[#091f1e]"
				>
					Instagram
				</a>{" "}
				profile.
			</p>
		</div>
	);
}

function BlogTab() {
	return (
		<div>
			<h1 className="text-base mb-3">Blog</h1>
			<div className="flex flex-col gap-2">
				{[
					"Writing about terminals",
					"Deep sea color theory",
					"Open source journey",
				].map((title, i) => (
					<div
						key={i}
						className="border border-[#cbe9d1]/50 p-2 flex justify-between items-start
            hover:bg-gradient-to-br hover:from-teal-950/10 hover:to-teal-900/40 cursor-pointer transition-all"
					>
						<div>
							<p className="text-sm font-bold">{title}</p>
							<p className="text-xs opacity-60 mt-0.5">
								A short preview of the post content would go here...
							</p>
						</div>
						<span className="text-xs border border-[#cbe9d1]/40 px-2 py-0.5 bg-teal-900/30 whitespace-nowrap ml-3">
							{3 + i} min
						</span>
					</div>
				))}
			</div>
		</div>
	);
}

function ResourcesTab() {
	const sections = [
		{
			heading: "- development -",
			items: [
				{
					name: "vercel",
					href: "https://www.vercel.com",
					desc: "A really good web-hosting platform that offers many features for free!",
				},
				{
					name: "MDN-Docs",
					href: "https://developer.mozilla.org/en-US/",
					desc: "My go-to platform if I have any problems with HTML/CSS/JS.",
				},
				{
					name: "fontshare",
					href: "https://www.fontshare.com/",
					desc: "Fonts for your website, similar to google-fonts, without trackers!",
				},
			],
		},
		{
			heading: "- graphics -",
			items: [
				{
					name: "photopea",
					href: "https://www.photopea.com",
					desc: "A good browser-based image editor for quick edits!",
				},
				{
					name: "postimages",
					href: "https://postimages.org",
					desc: "Best service for hosting your images, without compressing them!",
				},
				{
					name: "raw therapee",
					href: "https://www.rawtherapee.com/",
					desc: "A free Lightroom alternative for high quality color grading.",
				},
			],
		},
	];
	return (
		<div>
			<h2 className="text-base mb-2">Resources</h2>
			<p className="text-sm mb-3">
				Here are some good websites and useful resources I use regularly:
			</p>
			<div className="flex flex-col lg:flex-row gap-3">
				{sections.map((s) => (
					<SectionBox key={s.heading} className="flex-1">
						<p className="text-xs opacity-60 mb-2">{s.heading}</p>
						{s.items.map((item) => (
							<p key={item.name} className="text-sm mb-1">
								{"-> "}
								<a
									href={item.href}
									target="_blank"
									rel="noreferrer"
									className="underline hover:bg-[#cbe9d1] hover:text-[#091f1e]"
								>
									{item.name}
								</a>{" "}
								<em className="opacity-60 not-italic">{item.desc}</em>
							</p>
						))}
					</SectionBox>
				))}
			</div>
		</div>
	);
}

function AboutTab() {
	return (
		<div className="flex flex-col gap-3">
			<div className="flex flex-col lg:flex-row gap-3">
				<SectionBox>
					<h2 className="text-sm mb-2 outline outline-1 outline-[#cbe9d1]/40 pl-1 bg-gradient-to-r from-transparent to-teal-900/40">
						About me
					</h2>
					<p className="text-sm mb-1">
						Hi! Firstly, thank you for visiting my website! Glad to have you
						here.
					</p>
					<p className="text-sm mb-1">
						My name is Richard. <em className="opacity-70">(Crazy, right?)</em>{" "}
						I'm really interested in everything computer related!
					</p>
					<p className="text-sm opacity-70">
						I've done some coding, 3D-art, game-development — even digital
						drawing!
					</p>
				</SectionBox>
				<SectionBox>
					<h2 className="text-sm mb-2 outline outline-1 outline-[#cbe9d1]/40 pl-1 bg-gradient-to-r from-transparent to-teal-900/40">
						Skills
					</h2>
					{["Blender", "HTML/CSS/JS", "GD-Script", "Python"].map((s) => (
						<p key={s} className="text-sm mb-1">
							{"-> "}
							{s}
						</p>
					))}
				</SectionBox>
			</div>
			<div className="flex flex-col lg:flex-row gap-3">
				<SectionBox>
					<h2 className="text-sm mb-2 outline outline-1 outline-[#cbe9d1]/40 pl-1">
						Social Media
					</h2>
					{[
						{
							icon: "fab fa-instagram",
							label: "Instagram",
							href: "https://instagram.com/luqiedesign",
						},
						{
							icon: "fab fa-github",
							label: "GitHub",
							href: "https://github.com/richard-apps",
						},
						{
							icon: "fab fa-artstation",
							label: "ArtStation",
							href: "https://www.artstation.com/richardapps",
						},
					].map((s) => (
						<p key={s.label} className="text-sm mb-1">
							<i className={`${s.icon} mr-2`} />
							<a
								href={s.href}
								target="_blank"
								rel="noreferrer"
								className="underline hover:bg-[#cbe9d1] hover:text-[#091f1e]"
							>
								{s.label}
							</a>
						</p>
					))}
				</SectionBox>
				<SectionBox>
					<h2 className="text-sm mb-2 outline outline-1 outline-[#cbe9d1]/40 pl-1">
						Contact
					</h2>
					<p className="text-sm mb-1">
						Questions, wishes, inquiries — everything goes to:
					</p>
					<a
						href="mailto:support@richardapps.net"
						className="text-sm underline hover:bg-[#cbe9d1] hover:text-[#091f1e]"
					>
						support@richardapps.net
					</a>
				</SectionBox>
			</div>
		</div>
	);
}

const TAB_COMPONENTS = {
	home: HomeTab,
	projects: ProjectsTab,
	pictures: PicturesTab,
	blog: BlogTab,
	resources: ResourcesTab,
	about: AboutTab,
};

// ── Main ────────────────────────────────────────────────────────────────────

export default function Home() {
	const [active, setActive] = useState("home");
	const TabContent = TAB_COMPONENTS[active];

	return (
		<div
			className="min-h-screen font-spacemnono"
			style={{
				background:
					"radial-gradient(ellipse at center, rgba(0,0,0,0) 50%, rgba(9,95,92,0.2) 250%), rgba(9,95,92,0.15)",
				backgroundColor: "black",
				color: "#cbe9d1",
			}}
		>
			<div className="noise-overlay fixed inset-0 z-0 pointer-events-none" />
			<div className="grunge-overlay fixed inset-0 z-0 pointer-events-none" />
			{/* font-awesome */}

			{/* subtle radial vignette */}
			<div
				className="fixed inset-0 pointer-events-none z-0"
				style={{
					background:
						"radial-gradient(ellipse at center, transparent 30%, rgba(9,95,92,0.25) 100%)",
				}}
			/>

			<div className="relative z-10 p-6 max-w-screen-xl mx-auto">
				<header className="mb-6">
					<pre
						className="text-xs sm:text-sm leading-tight mb-4 select-none overflow-x-auto"
						style={{
							fontFamily: "monospace",
							animation: "moveText 13.5s linear infinite",
						}}
					>
						{ASCII_TITLE}
					</pre>
					<h1 className="text-sm my-6 font-normal">
						I build fast, modern web applications for businesses.
					</h1>
				</header>

				{/* ── Nav ── */}
				<p className="text-sm mb-4 opacity-70">
					Some things you might be interested in:
				</p>
				<nav className="mb-6">
					<ul className="flex flex-wrap gap-2 list-none p-0 m-0 cursor-pointer">
						{TABS.map((id) => (
							<li key={id}>
								<NavLink id={id} active={active === id} onClick={setActive} />
							</li>
						))}
					</ul>
				</nav>

				{/* ── Tab panel ── */}
				<div
					style={{
						backdropFilter: "blur(4px)",
						background:
							"linear-gradient(45deg, rgba(9,95,92,0.05) 70%, rgba(9,95,92,0.2) 110%)",
					}}
				>
					<TabContent />
				</div>
			</div>

			<style>{`
        @keyframes moveText {
          0%   { transform: translateY(0); }
          50%  { transform: translateY(10%); }
          100% { transform: translateY(0); }
        }
        ::selection { background-color: #56705a; }
        a { color: #cbe9d1; }
      `}</style>
		</div>
	);
}
