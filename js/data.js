/*
 * All site content lives here. This is the only file you need to edit to update
 * the portfolio — main.js renders everything from these two globals.
 *
 * Plain <script> (not a module) on purpose, so index.html can be opened straight
 * from disk without a server.
 *
 * Fields named `descriptionHtml` / `summaryHtml` are injected with innerHTML,
 * so they may contain markup. Every other string is inserted as plain text.
 */

window.DATA = {
	name: 'Renzo Bringino',
	initials: 'RB',
	firstName: 'Renzo',
	title: 'Software Developer',
	url: 'https://github.com/zorenkonte',
	location: 'Metro Manila, Philippines',
	locationLink: 'https://www.google.com/maps/place/Metro+Manila',

	/*
	 * DiceBear "Notionists" avatar by Zoish (CC0 1.0, no attribution required),
	 * generated with seed "zorenkonte" and saved locally so the site makes no
	 * request to dicebear.com at runtime. To try a different face, fetch a new one:
	 *   curl -o assets/avatar.svg "https://api.dicebear.com/10.x/notionists/svg?seed=YOUR-SEED"
	 * Swap in a real photo any time by pointing this at it instead.
	 */
	avatarUrl: 'assets/avatar.svg',

	// Short version — hero subtitle, <meta description>, social cards.
	description:
		'Full stack developer with 5 years of experience building responsive websites and complex web applications.',

	// Long version — the About section.
	summaryHtml:
		"<p>As a full stack developer with 5 years of experience, I have a proven track record of creating responsive websites and building complex web applications. I possess expertise in both client-side and server-side programming, with a focus on delivering clean, efficient code. I'm always up-to-date with the latest technologies and am dedicated to staying ahead of the curve in a fast-paced industry.</p>",

	skills: [
		'PostgreSQL',
		'HTML/CSS/JavaScript',
		'TypeScript',
		'Java',
		'Kotlin',
		'Go',
		'C#',
		'PHP',
		'VueJS Framework',
		'Laravel Framework',
		'Spring Boot Framework',
		'Git/GitHub',
		'MySQL Database'
	],

	navbar: [
		{ href: 'index.html', icon: 'home', label: 'Home' },
		{ href: 'blog.html', icon: 'notebook', label: 'Blog' },
		{ href: 'index.html#projects', icon: 'code', label: 'Projects' }
	],

	contact: {
		email: 'bringino.renzo36@gmail.com',
		social: {
			GitHub: {
				name: 'GitHub',
				url: 'https://github.com/zorenkonte',
				icon: 'assets/icons/github.svg',
				darkIcon: 'assets/icons/github-dark.svg',
				navbar: true
			},
			LinkedIn: {
				name: 'LinkedIn',
				url: 'https://linkedin.com/in/zorenkonte',
				icon: 'assets/icons/linkedin.svg',
				darkIcon: 'assets/icons/linkedin-dark.svg',
				navbar: true
			},
			Email: {
				name: 'Send Email',
				url: 'mailto:bringino.renzo36@gmail.com',
				icon: 'assets/icons/gmail.svg',
				darkIcon: 'assets/icons/gmail-dark.svg',
				navbar: true
			}
		}
	},

	// Most recent first. `logoUrl: ''` falls back to a first-letter avatar.
	work: [
		{
			company: 'Tigergraphics Inc.',
			href: '',
			badges: ['San Juan City'],
			location: 'San Juan City',
			title: 'Programmer',
			logoUrl: 'assets/logos/tigergraphics.png',
			start: '07/2019',
			end: 'Present',
			subtitle: 'Print company specializing in high-quality wide-format prints.',
			descriptionHtml:
				'<ul>' +
				'<li>Successfully deployed the employee hub, an internal portal that allows employees to submit leave requests, update their schedules, file crunch requests, and check their available leave balances.</li>' +
				'<li>Implemented an inventory management system with integrated accounting capabilities, reducing manual data entry and increasing efficiency of tracking and recording product usage and financial data.</li>' +
				'<li>Developed and implemented &ldquo;Jarvis&rdquo; an enterprise web app that integrated and streamlined operations across 14 departments, including sales, operations, design, printing, and installers. I collaborated with cross-functional teams to gather requirements, provide technical guidance, and ensure the seamless integration of all components.</li>' +
				'</ul>'
		},
		{
			company: 'Monarch Solutions and Technology Services One',
			href: '',
			badges: ['Quezon City'],
			location: 'Quezon City',
			title: 'Software Developer Intern',
			logoUrl: 'assets/logos/monarch.png',
			start: '02/2019',
			end: '06/2019',
			subtitle: 'Premier website developer creating effective website.',
			descriptionHtml:
				'<ul>' +
				'<li>Worked with minimal supervision to study client requirements and business needs. Customized applications per client specifications and ensured seamless operation by addressing any errors that surfaced.</li>' +
				'<li>Designed, developed, and implemented .NET-based desktop applications.</li>' +
				'<li>Assisted in testing and debugging, noting flaws and rectifying them.</li>' +
				'</ul>'
		}
	],

	education: [
		{
			school: 'Pamantasan ng Lungsod ng Marikina',
			href: '',
			degree: 'Bachelor of Science in Information Technology',
			logoUrl: 'assets/logos/plmar.png',
			start: '2015',
			end: '2019'
		}
	],

	/*
	 * Project cards. `links` renders chips in the card footer — `icon` accepts
	 * 'globe' or 'github'. An empty `image` falls back to a lettered gradient
	 * tile; point `image` at a screenshot in assets/projects/ to use that instead.
	 */
	projects: [
		{
			title: '2fatui',
			href: 'https://github.com/zorenkonte/2fatui',
			dates: 'Jul 2026 - Present',
			active: true,
			descriptionHtml:
				'<p>A 2FA authenticator that lives in your terminal. Generates TOTP, HOTP, and Steam Guard codes with per-second countdowns from a vault encrypted with <strong>Argon2id + XChaCha20-Poly1305</strong> — nothing is ever written in plain text. Imports from the apps people already use: Google Authenticator transfer QRs, Aegis, 2FAS, Bitwarden, and 1Password exports, including the password-encrypted ones, plus QR codes decoded straight from a screenshot. Copies via the native clipboard, falling back to OSC52 so it still works over SSH.</p>',
			technologies: ['Go', 'Bubble Tea', 'TUI', 'Cryptography'],
			image: '',
			links: [
				{
					type: 'Source',
					href: 'https://github.com/zorenkonte/2fatui',
					icon: 'github'
				}
			]
		},
		{
			title: 'Pamasahe',
			href: 'https://github.com/zorenkonte/Maps',
			dates: 'Jul 2026',
			active: true,
			descriptionHtml:
				'<p>A jeepney fare calculator for Filipino commuters, built with Kotlin Multiplatform for both Android and iOS. Computes fares straight from the official LTFRB matrix — tap your <em>sakayan</em> and <em>babaan</em> on a MapLibre map (or type the distance when there is no signal), count Regular / Estudyante / Senior / PWD passengers, and get an itemized breakdown so overcharging is easy to spot. All fare logic is pure functions in <strong>commonMain</strong>, unit-tested and shared unchanged between platforms.</p>',
			technologies: [
				'Kotlin Multiplatform',
				'Compose Multiplatform',
				'MapLibre',
				'Ktor',
				'Android',
				'iOS'
			],
			image: '',
			links: [
				{
					type: 'Source',
					href: 'https://github.com/zorenkonte/Maps',
					icon: 'github'
				}
			]
		},
		{
			title: 'Porpolyo',
			href: 'https://zorenkonte.github.io/porpolyo/',
			dates: 'Jul 2026 - Present',
			active: true,
			descriptionHtml:
				'<p>Hand-crafted portfolio pages, where each one is designed around what its owner does — a QA analyst gets a test report, a front-end developer gets source code, a Salesforce developer gets a CRM record. No shared template between them. Three portfolios shipped so far.</p>',
			technologies: ['HTML/CSS/JavaScript', 'GitHub Pages'],
			image: 'assets/projects/porpolyo.png',
			links: [
				{
					type: 'Website',
					href: 'https://zorenkonte.github.io/porpolyo/',
					icon: 'globe'
				},
				{
					type: 'Source',
					href: 'https://github.com/zorenkonte/porpolyo',
					icon: 'github'
				}
			]
		},
		{
			title: 'Textport',
			href: 'https://github.com/zorenkonte/textport',
			dates: 'Jul 2026',
			active: true,
			descriptionHtml:
				'<p>A native Android app that reads the SMS and MMS stored on your device and exports them to JSON, CSV, or a self-contained HTML page you save yourself. It reads every box — including <strong>failed and queued</strong> messages, which most backup tools miss — and has no network code at all: messages are formatted on-device and written wherever you point the file picker.</p>',
			technologies: ['Kotlin', 'Jetpack Compose', 'Material 3', 'MVVM', 'Android'],
			image: '',
			links: [
				{
					type: 'Source',
					href: 'https://github.com/zorenkonte/textport',
					icon: 'github'
				}
			]
		},
		{
			title: 'Stars',
			href: 'https://zorenkonte.github.io/stars/',
			dates: 'Jul 2026 - Present',
			active: true,
			descriptionHtml:
				'<p>An append-only archive of my starred GitHub repositories, so a project I found useful stays findable even after it disappears. A GitHub Actions workflow snapshots the stars into <strong>stars.json</strong>; the page renders entirely in the browser from that file, with filtering by language and status (active or gone) and sorting by stars, recency, or name.</p>',
			technologies: ['Python', 'GitHub Actions', 'HTML/CSS/JavaScript', 'GitHub Pages'],
			image: 'assets/projects/stars.png',
			links: [
				{
					type: 'Website',
					href: 'https://zorenkonte.github.io/stars/',
					icon: 'globe'
				},
				{
					type: 'Source',
					href: 'https://github.com/zorenkonte/stars',
					icon: 'github'
				}
			]
		},
		{
			title: 'Wardove',
			href: 'https://zorenkonte.github.io/wardove/',
			dates: 'Jun 2026 - Jul 2026',
			active: true,
			descriptionHtml:
				'<p>An Android wardrobe tracker with no account and no backend. Catalogue your clothes with photos and tags, log what you wear each day, manage laundry cycles, and see stats like most-worn items and cost per wear. Everything stays on the device.</p>',
			technologies: ['Kotlin', 'Jetpack Compose', 'Material 3', 'Room', 'Hilt', 'Android'],
			image: '',
			links: [
				{
					type: 'Website',
					href: 'https://zorenkonte.github.io/wardove/',
					icon: 'globe'
				},
				{
					type: 'Source',
					href: 'https://github.com/zorenkonte/wardove',
					icon: 'github'
				}
			]
		},
		{
			title: 'Visboard',
			href: 'https://github.com/zorenkonte/visboard-extension',
			dates: 'Mar 2026 - Jun 2026',
			active: true,
			descriptionHtml:
				'<p>A browser annotation extension for drawing on top of any page — useful for demos, reviews, and screen shares. Four tools sit behind a single <code>ToolManager</code> so only one is ever active: a laser pointer with a self-decaying trail built from custom stroke-outline geometry on a <code>requestAnimationFrame</code> loop, freehand pen, click-and-drag shapes, and emoji stickers that auto-expire. Drawing happens on a full-screen SVG overlay; settings live in a Pinia store and persist through typed WXT storage, with per-tool shortcuts you can rebind from the popup.</p>',
			technologies: ['TypeScript', 'Vue 3', 'WXT', 'Pinia', 'Tailwind CSS', 'Chrome MV3'],
			image: '',
			links: [
				{
					type: 'Source',
					href: 'https://github.com/zorenkonte/visboard-extension',
					icon: 'github'
				}
			]
		},
		{
			title: 'Jarvis',
			href: 'https://monitor.tigergraphics.com.ph/',
			dates: '2022 - Present',
			active: true,
			descriptionHtml:
				'<p>An enterprise web app that integrated and streamlined operations across <strong>14 departments</strong> — sales, operations, design, printing, and installers. Gathered requirements from cross-functional teams and provided the technical guidance to keep every component working as one system.</p>',
			technologies: ['VueJS Framework', 'Laravel Framework', 'PHP', 'MySQL Database', 'Git/GitHub'],
			image: '',
			links: [
				{
					type: 'Website',
					href: 'https://monitor.tigergraphics.com.ph/',
					icon: 'globe'
				}
			]
		},
		{
			title: 'Inventory Management System',
			href: '',
			dates: '2021 - 2022',
			active: true,
			descriptionHtml:
				'<p>Inventory management with integrated accounting capabilities. Cut manual data entry and improved the accuracy of tracking and recording both product usage and financial data.</p>',
			technologies: ['Laravel Framework', 'PHP', 'MySQL Database', 'HTML/CSS/JavaScript'],
			image: '',
			links: []
		},
		{
			title: 'Employee Hub',
			href: 'https://hub.tigergraphics.com.ph/',
			dates: '2020 - 2021',
			active: true,
			descriptionHtml:
				'<p>An internal portal where employees submit leave requests, update their schedules, file crunch requests, and check available leave balances — replacing a paper-and-spreadsheet process.</p>',
			technologies: ['VueJS Framework', 'PHP', 'MySQL Database', 'HTML/CSS/JavaScript'],
			image: 'assets/projects/employee-hub.png',
			links: [
				{
					type: 'Website',
					href: 'https://hub.tigergraphics.com.ph/',
					icon: 'globe'
				}
			]
		}
	],

	awards: [
		{
			title: 'BIG IDEA AWARD',
			dates: '12/2022',
			issuer: 'Tigergraphics Inc.',
			image: '',
			descriptionHtml:
				'<p>&ldquo;A Tiger whose new idea contributed to the improved quality output and production efficiency of the company.&rdquo;</p>',
			links: []
		}
	]
};

// Blog index entries. Each `slug` maps to blog/<slug>.html.
window.POSTS = [
	{
		title: 'Hello world',
		slug: 'hello-world',
		date: '2026-07-29',
		summary: 'Why I built this site by hand, and what I plan to write about here.'
	}
];
