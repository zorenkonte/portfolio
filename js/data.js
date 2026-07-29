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
		'Full stack developer with 7 years of experience building responsive websites and complex web applications.',

	// Long version — the About section.
	summaryHtml:
		"<p>As a full stack developer with 7 years of experience, I have a proven track record of creating responsive websites and building complex web applications. I possess expertise in both client-side and server-side programming, with a focus on delivering clean, efficient code. I'm always up-to-date with the latest technologies and am dedicated to staying ahead of the curve in a fast-paced industry.</p>",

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
		{ href: 'projects.html', icon: 'code', label: 'Projects' }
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
	 * Project cards, newest first. This array is the single source of truth —
	 * the homepage and projects.html both filter it rather than duplicating entries.
	 *
	 *   featured: true   shows the project on the homepage. Keep this to a handful.
	 *                    Right now it marks the four that have real screenshots,
	 *                    since a card without one falls back to a plain lettered
	 *                    tile. Screenshot 2fatui or Pamasahe and you can promote it
	 *                    by adding this one key.
	 *   group: 'work'    files it under "Work Systems" on projects.html. Anything
	 *                    without the key is treated as a side project.
	 *   links            chips in the card footer; `icon` accepts 'globe' or 'github'.
	 *   image            screenshot in assets/projects/, or '' for the lettered tile.
	 */
	projects: [
		{
			title: '2fatui',
			href: 'https://github.com/zorenkonte/2fatui',
			dates: 'Jul 2026 - Present',
			active: true,
			descriptionHtml:
				'<p>Keeps your login codes on your computer instead of your phone, so signing in is one keystroke away. Bring your accounts over from Google Authenticator, Aegis, 2FAS, Bitwarden, or 1Password — even from a photo of a setup QR code — and everything stays locked behind a single password.</p>',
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
				'<p>Tells jeepney passengers what their fare should actually be. Tap where you got on and off, say who is riding — student, senior, or PWD — and it works out the fare from the official government rate table with the discounts already applied, so overcharging is easy to spot. No signal? Type the distance instead. Works on Android and iPhone.</p>',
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
			featured: true,
			descriptionHtml:
				'<p>Portfolio pages built one at a time, each shaped around what the person actually does for a living rather than poured into the same template. A QA analyst gets a page that reads like a test report; a developer gets one that reads like source code. Three people have theirs so far.</p>',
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
				'<p>Saves the text messages on your phone to a file you keep. It catches the ones other backup apps skip — the messages that never made it out — and you can save everything or just one conversation, either as a spreadsheet or as a page that reads like a real chat. Nothing is ever uploaded anywhere.</p>',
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
			featured: true,
			descriptionHtml:
				'<p>A running record of every project I have bookmarked on GitHub, so the useful ones stay findable even after someone deletes them. Search it, narrow it down by language, and see at a glance which ones have since vanished.</p>',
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
			featured: true,
			descriptionHtml:
				'<p>Keeps track of the clothes you own. Log what you wore each day, see what is clean and what is still in the wash, and find out which things you actually reach for and what each one has cost you per wear. No account to sign up for, and nothing leaves your phone.</p>',
			technologies: ['Kotlin', 'Jetpack Compose', 'Material 3', 'Room', 'Hilt', 'Android'],
			image: 'assets/projects/wardove.png',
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
				'<p>Lets you draw on top of any website, which is handy for walking someone through a page or recording a demo. Point with a laser trail that fades behind you, sketch freehand, drag out shapes, or stamp emoji that disappear on their own. Each tool has its own keyboard shortcut, and Escape clears everything.</p>',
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
			group: 'work',
			descriptionHtml:
				'<p>One shared workspace for fourteen departments that used to each keep their own files — sales, operations, design, printing, and the installation crews. A job now moves from one team to the next inside the same system, so nobody has to walk over and ask where something stands.</p>',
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
			group: 'work',
			descriptionHtml:
				'<p>Tracks what is in stock and what it costs in the same place. Before this, both were typed up separately and rarely agreed; now what is on the shelf and what is on the books stay in step, with far less retyping.</p>',
			technologies: ['Laravel Framework', 'PHP', 'MySQL Database', 'HTML/CSS/JavaScript'],
			image: '',
			links: []
		},
		{
			title: 'Employee Hub',
			href: 'https://hub.tigergraphics.com.ph/',
			dates: '2020 - 2021',
			active: true,
			featured: true,
			group: 'work',
			descriptionHtml:
				'<p>Where staff file leave requests, swap shifts, log overtime, and check how much leave they have left — all from their own screen, instead of filling in a form and carrying it to someone else&rsquo;s desk.</p>',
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
