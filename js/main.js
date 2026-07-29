/*
 * Renders the page from window.DATA and wires up the interactions:
 * scroll-in reveal, dock magnification, tooltips, theme toggle, expandable
 * resume cards.
 *
 * Classic script, no modules, no fetch — so the site works both from a plain
 * file:// open and from a GitHub Pages subpath.
 *
 * One file serves index.html, blog.html and blog/*.html, so every render/init
 * function bails out when its target element isn't on the page.
 */
(function () {
	'use strict';

	var DATA = window.DATA;
	var POSTS = window.POSTS || [];

	if (!DATA) {
		console.error('main.js: window.DATA is missing — is js/data.js loaded first?');
		return;
	}

	// Prefix for paths that live in data.js. Pages inside blog/ set data-root="../".
	var ROOT = document.body.getAttribute('data-root') || '';

	var BLUR_FADE_DELAY = 0.04;
	var prefersReducedMotion =
		window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

	/* ------------------------------------------------------------------ utils */

	function $(selector, scope) {
		return (scope || document).querySelector(selector);
	}

	function withRoot(path) {
		if (!path) return path;
		// Absolute URLs, protocol links and fragments are already resolvable.
		if (/^(https?:|mailto:|tel:|#|\/)/.test(path)) return path;
		return ROOT + path;
	}

	function el(tag, className, text) {
		var node = document.createElement(tag);
		if (className) node.className = className;
		if (text != null) node.textContent = text;
		return node;
	}

	// Icons used in the dock and inline links, as raw SVG (lucide paths).
	var ICONS = {
		home: '<path d="M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8"/><path d="M3 10a2 2 0 0 1 .709-1.528l7-5.999a2 2 0 0 1 2.582 0l7 5.999A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>',
		notebook:
			'<path d="M2 6h4"/><path d="M2 10h4"/><path d="M2 14h4"/><path d="M2 18h4"/><rect width="16" height="20" x="4" y="2" rx="2"/><path d="M16 2v20"/>',
		code: '<path d="m16 18 6-6-6-6"/><path d="m8 6-6 6 6 6"/>',
		sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m17.66 17.66 1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m6.34 17.66-1.41 1.41"/><path d="m19.07 4.93-1.41 1.41"/>',
		moon: '<path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/>',
		globe:
			'<circle cx="12" cy="12" r="10"/><path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20"/><path d="M2 12h20"/>',
		github:
			'<path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.4 5.4 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"/><path d="M9 18c-4.51 2-5-2-7-2"/>',
		chevron: '<path d="m9 18 6-6-6-6"/>'
	};

	function svgIcon(name, className) {
		return (
			'<svg class="' +
			(className || '') +
			'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" ' +
			'stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
			ICONS[name] +
			'</svg>'
		);
	}

	/**
	 * Fills an .avatar element: image when a URL is given, otherwise the first
	 * letter of the label. Falls back to the letter if the image fails to load.
	 */
	function fillAvatar(node, url, label, fallbackText) {
		if (!node) return;
		node.innerHTML = '';
		var text = fallbackText != null ? fallbackText : (label || '?').charAt(0).toUpperCase();
		var fallback = el('span', 'avatar__fallback', text);

		if (!url) {
			node.appendChild(fallback);
			return;
		}

		var img = document.createElement('img');
		img.alt = label || '';
		img.addEventListener('error', function () {
			node.innerHTML = '';
			node.appendChild(fallback);
		});
		img.src = withRoot(url);
		node.appendChild(img);
	}

	function badge(text, variant) {
		return el('span', 'badge' + (variant ? ' badge--' + variant : ''), text);
	}

	/* ----------------------------------------------------------------- render */

	function renderHero() {
		var greeting = $('[data-hero-greeting]');
		if (greeting) greeting.textContent = "Hi, I'm " + (DATA.firstName || DATA.name) + ' 👋';

		var description = $('[data-hero-description]');
		if (description) description.textContent = DATA.description || '';

		fillAvatar($('[data-hero-avatar]'), DATA.avatarUrl, DATA.name, DATA.initials);
	}

	function renderAbout() {
		var target = $('[data-about]');
		if (target) target.innerHTML = DATA.summaryHtml || '';
	}

	/**
	 * Work and education share the resume-card template. Education rows have no
	 * description, so they render as non-expandable.
	 */
	function renderResumeCards(target, items, mapper) {
		if (!target || !items) return;
		var tpl = $('#tpl-resume-card');
		if (!tpl) return;

		items.forEach(function (raw, index) {
			var item = mapper(raw);
			var frag = tpl.content.cloneNode(true);
			var wrapper = frag.querySelector('.blur-fade');
			var trigger = frag.querySelector('.resume-card__trigger');

			wrapper.style.setProperty('--delay', BLUR_FADE_DELAY * 1.2 + index * 0.05 + 's');

			fillAvatar(frag.querySelector('[data-logo]'), item.logoUrl, item.company);
			frag.querySelector('[data-company]').textContent = item.company || '';
			frag.querySelector('[data-dates]').textContent =
				(item.start || '') + ' - ' + (item.end || 'Present');

			var role = frag.querySelector('[data-role]');
			if (item.title) role.textContent = item.title;
			else role.remove();

			var subtitle = frag.querySelector('[data-subtitle]');
			if (item.subtitle) subtitle.textContent = item.subtitle;
			else subtitle.remove();

			var badgeHost = frag.querySelector('[data-badges]');
			if (item.badges && item.badges.length) {
				item.badges.forEach(function (text) {
					badgeHost.appendChild(badge(text, 'secondary'));
				});
			} else {
				badgeHost.remove();
			}

			if (item.descriptionHtml) {
				frag.querySelector('[data-desc-inner]').innerHTML = item.descriptionHtml;
				trigger.setAttribute('data-expandable', 'true');
			} else {
				// No detail to reveal: drop the collapsible region and the affordance.
				frag.querySelector('[data-desc]').remove();
				frag.querySelector('.resume-card__chevron').remove();
				trigger.removeAttribute('aria-expanded');
				trigger.disabled = true;
			}

			target.appendChild(frag);
		});
	}

	function renderWork() {
		renderResumeCards($('[data-work]'), DATA.work, function (job) {
			return job;
		});
	}

	function renderEducation() {
		renderResumeCards($('[data-education]'), DATA.education, function (edu) {
			return {
				company: edu.school,
				title: edu.degree,
				logoUrl: edu.logoUrl,
				start: edu.start,
				end: edu.end,
				badges: []
			};
		});
	}

	function renderSkills() {
		var target = $('[data-skills]');
		if (!target || !DATA.skills) return;

		DATA.skills.forEach(function (skill, index) {
			var wrapper = el('div', 'blur-fade');
			wrapper.style.setProperty('--delay', BLUR_FADE_DELAY * index + 0.002 + 's');
			wrapper.appendChild(badge(skill));
			target.appendChild(wrapper);
		});
	}

	/**
	 * Renders project cards into `selector`. Called once per grid: the homepage
	 * passes only the featured projects, projects.html passes each group. Bails
	 * when the container isn't on the current page.
	 */
	function renderProjects(selector, projects) {
		var target = $(selector);
		var tpl = $('#tpl-project-card');
		if (!target || !tpl || !projects || !projects.length) return;

		projects.forEach(function (project, index) {
			var frag = tpl.content.cloneNode(true);
			var wrapper = frag.querySelector('.blur-fade');
			wrapper.style.setProperty('--delay', BLUR_FADE_DELAY * 1.5 + index * 0.05 + 's');

			var media = frag.querySelector('[data-media]');
			if (project.href) {
				media.href = project.href;
				media.target = '_blank';
				media.rel = 'noopener';
			}
			if (project.image) {
				var img = document.createElement('img');
				img.src = withRoot(project.image);
				img.alt = project.title;
				media.appendChild(img);
			} else {
				// Stand-in for the original template's video thumbnail.
				var placeholder = el('div', 'project-card__placeholder');
				placeholder.appendChild(el('span', null, project.title.charAt(0).toUpperCase()));
				media.appendChild(placeholder);
			}

			frag.querySelector('[data-title]').textContent = project.title;
			frag.querySelector('[data-dates]').textContent = project.dates || '';
			frag.querySelector('[data-desc]').innerHTML = project.descriptionHtml || '';

			var tags = frag.querySelector('[data-tags]');
			if (project.technologies && project.technologies.length) {
				project.technologies.forEach(function (tech) {
					tags.appendChild(badge(tech, 'tag'));
				});
			} else {
				tags.remove();
			}

			var links = frag.querySelector('[data-links]');
			if (project.links && project.links.length) {
				project.links.forEach(function (link) {
					var anchor = el('a');
					anchor.href = link.href;
					anchor.target = '_blank';
					anchor.rel = 'noopener';
					var chip = badge('');
					chip.innerHTML = svgIcon(link.icon || 'globe', '');
					chip.appendChild(document.createTextNode(link.type));
					anchor.appendChild(chip);
					links.appendChild(anchor);
				});
			} else {
				links.remove();
			}

			target.appendChild(frag);
		});
	}

	/** Splits DATA.projects for the three grids across the two pages. */
	function renderAllProjectGrids() {
		var all = DATA.projects || [];

		// Homepage: a small featured selection plus a link to the full list.
		renderProjects(
			'[data-projects]',
			all.filter(function (p) {
				return p.featured;
			})
		);

		// projects.html: everything, split into side projects and work systems.
		renderProjects(
			'[data-projects-side]',
			all.filter(function (p) {
				return p.group !== 'work';
			})
		);
		renderProjects(
			'[data-projects-work]',
			all.filter(function (p) {
				return p.group === 'work';
			})
		);

		// Count comes from the data so the link text can't drift out of date.
		var count = $('[data-projects-count]');
		if (count) count.textContent = String(all.length);
	}

	function renderAwards() {
		var target = $('[data-awards]');
		var tpl = $('#tpl-timeline-item');
		if (!target || !tpl || !DATA.awards) return;

		var intro = $('[data-awards-intro]');
		if (intro) {
			intro.textContent =
				'Recognition I picked up along the way for work that made a measurable difference to the teams around me.';
		}

		DATA.awards.forEach(function (award) {
			var frag = tpl.content.cloneNode(true);
			fillAvatar(frag.querySelector('[data-logo]'), award.image, award.title);
			frag.querySelector('[data-dates]').textContent = award.dates || '';
			frag.querySelector('[data-title]').textContent = award.title;

			var issuer = frag.querySelector('[data-issuer]');
			if (award.issuer) issuer.textContent = award.issuer;
			else issuer.remove();

			frag.querySelector('[data-desc]').innerHTML = award.descriptionHtml || '';
			target.appendChild(frag);
		});
	}

	function renderContact() {
		var email = $('[data-contact-email]');
		if (email && DATA.contact && DATA.contact.email) {
			email.href = 'mailto:' + DATA.contact.email;
		}

		var linkedin = $('[data-contact-linkedin]');
		var social = DATA.contact && DATA.contact.social;
		if (linkedin && social && social.LinkedIn) {
			linkedin.href = social.LinkedIn.url;
		}
	}

	/* ------------------------------------------------------------------- dock */

	function dockItem(href, label, innerHtml) {
		var item = el('div', 'dock__item');
		var link = el('a', 'dock__btn');
		link.href = href;
		link.setAttribute('aria-label', label);
		if (/^(https?:|mailto:)/.test(href)) {
			link.target = '_blank';
			link.rel = 'noopener';
		}
		link.innerHTML = innerHtml;
		item.appendChild(link);
		item.appendChild(el('div', 'tooltip', label));
		return item;
	}

	function renderDock() {
		var dock = $('[data-dock]');
		if (!dock) return;

		(DATA.navbar || []).forEach(function (nav) {
			dock.appendChild(dockItem(withRoot(nav.href), nav.label, svgIcon(nav.icon)));
		});

		dock.appendChild(el('div', 'dock__separator'));

		var social = (DATA.contact && DATA.contact.social) || {};
		Object.keys(social).forEach(function (key) {
			var entry = social[key];
			if (!entry.navbar) return;
			var img =
				'<img data-icon-light="' +
				withRoot(entry.icon) +
				'" data-icon-dark="' +
				withRoot(entry.darkIcon || entry.icon) +
				'" alt="" />';
			dock.appendChild(dockItem(entry.url, entry.name, img));
		});

		dock.appendChild(el('div', 'dock__separator'));

		// Theme toggle — a button rather than a link, so it gets its own markup.
		var item = el('div', 'dock__item');
		var button = el('button', 'dock__btn');
		button.type = 'button';
		button.setAttribute('data-theme-toggle', '');
		button.innerHTML =
			svgIcon('sun', 'theme-toggle__sun') +
			svgIcon('moon', 'theme-toggle__moon') +
			'<span class="sr-only">Toggle theme</span>';
		item.appendChild(button);
		item.appendChild(el('div', 'tooltip', 'Theme'));
		dock.appendChild(item);

		applySocialIcons();
	}

	/* ------------------------------------------------------------------ blog */

	function formatDate(iso) {
		var parts = String(iso).split('-');
		var date = new Date(Number(parts[0]), Number(parts[1]) - 1, Number(parts[2]));
		if (isNaN(date.getTime())) return iso;
		return date.toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' });
	}

	function renderPosts() {
		var target = $('[data-posts]');
		if (!target) return;

		if (!POSTS.length) {
			target.appendChild(el('li', 'post-list__meta', 'No posts yet.'));
			return;
		}

		POSTS.forEach(function (post, index) {
			var li = el('li');
			var wrapper = el('div', 'blur-fade');
			wrapper.style.setProperty('--delay', BLUR_FADE_DELAY * 2 + index * 0.05 + 's');

			var link = el('a');
			link.href = 'blog/' + post.slug + '.html';
			link.appendChild(el('p', 'post-list__title', post.title));
			link.appendChild(el('p', 'post-list__meta', formatDate(post.date)));
			if (post.summary) link.appendChild(el('p', 'post-list__summary', post.summary));

			wrapper.appendChild(link);
			li.appendChild(wrapper);
			target.appendChild(li);
		});
	}

	/* -------------------------------------------------------------- blur fade */

	function initBlurFade() {
		var nodes = document.querySelectorAll('.blur-fade');
		if (!nodes.length) return;

		// Fall back to "just show it" when the observer is unavailable or motion
		// is unwelcome; the reveal is decoration, not content.
		if (prefersReducedMotion || !('IntersectionObserver' in window)) {
			Array.prototype.forEach.call(nodes, function (node) {
				node.classList.add('is-visible');
			});
			return;
		}

		var observer = new IntersectionObserver(
			function (entries) {
				entries.forEach(function (entry) {
					if (!entry.isIntersecting) return;
					entry.target.classList.add('is-visible');
					observer.unobserve(entry.target); // reveal once, like the original
				});
			},
			{ rootMargin: '-20px' }
		);

		Array.prototype.forEach.call(nodes, function (node) {
			// Elements without an explicit stagger get the base delay.
			if (!node.style.getPropertyValue('--delay')) {
				node.style.setProperty('--delay', BLUR_FADE_DELAY + 's');
			}
			observer.observe(node);
		});
	}

	/* ------------------------------------------------------- dock magnification */

	var DOCK_BASE = 38;
	var DOCK_MAX = 60;
	var DOCK_RANGE = 140;

	function initDock() {
		var dock = $('[data-dock]');
		if (!dock) return;

		var items = Array.prototype.slice.call(dock.querySelectorAll('.dock__item'));
		if (!items.length) return;

		// Magnification is a pointer affordance; skip it where it can't apply.
		var isFinePointer = window.matchMedia && window.matchMedia('(pointer: fine)').matches;
		if (prefersReducedMotion || !isFinePointer) return;

		var state = items.map(function () {
			return { current: DOCK_BASE, target: DOCK_BASE };
		});
		var mouseX = Infinity;
		var frame = null;

		function computeTargets() {
			items.forEach(function (item, i) {
				var rect = item.getBoundingClientRect();
				var distance = mouseX - (rect.left + rect.width / 2);
				var abs = Math.abs(distance);
				var width =
					abs >= DOCK_RANGE
						? DOCK_BASE
						: DOCK_BASE + (DOCK_MAX - DOCK_BASE) * (1 - abs / DOCK_RANGE);
				state[i].target = width;
			});
		}

		// Eased approach toward the target, which reads closer to the spring in the
		// original than a plain CSS width transition does.
		function tick() {
			var settled = true;
			items.forEach(function (item, i) {
				var s = state[i];
				s.current += (s.target - s.current) * 0.2;
				if (Math.abs(s.target - s.current) > 0.1) settled = false;
				else s.current = s.target;
				item.style.width = s.current.toFixed(2) + 'px';
			});
			frame = settled ? null : requestAnimationFrame(tick);
		}

		function start() {
			if (frame == null) frame = requestAnimationFrame(tick);
		}

		dock.addEventListener('mousemove', function (event) {
			mouseX = event.clientX;
			computeTargets();
			start();
		});

		dock.addEventListener('mouseleave', function () {
			mouseX = Infinity;
			state.forEach(function (s) {
				s.target = DOCK_BASE;
			});
			start();
		});
	}

	/* --------------------------------------------------------------- tooltips */

	function initTooltips() {
		var items = document.querySelectorAll('.dock__item');

		Array.prototype.forEach.call(items, function (item) {
			var timer = null;

			function open() {
				clearTimeout(timer);
				timer = setTimeout(function () {
					item.setAttribute('data-tooltip-open', 'true');
				}, 300);
			}

			function close() {
				clearTimeout(timer);
				item.removeAttribute('data-tooltip-open');
			}

			item.addEventListener('mouseenter', open);
			item.addEventListener('mouseleave', close);
			// Keyboard users get the label too, which the original tooltip skipped.
			item.addEventListener('focusin', open);
			item.addEventListener('focusout', close);
		});
	}

	/* ------------------------------------------------------------------ theme */

	function applySocialIcons() {
		var isDark = document.documentElement.classList.contains('dark');
		var icons = document.querySelectorAll('[data-icon-light]');
		Array.prototype.forEach.call(icons, function (img) {
			var next = isDark ? img.getAttribute('data-icon-dark') : img.getAttribute('data-icon-light');
			if (img.getAttribute('src') !== next) img.setAttribute('src', next);
		});
	}

	function initTheme() {
		var toggle = $('[data-theme-toggle]');
		if (!toggle) return;

		toggle.addEventListener('click', function () {
			var isDark = document.documentElement.classList.toggle('dark');
			try {
				localStorage.setItem('theme', isDark ? 'dark' : 'light');
			} catch (e) {
				/* storage blocked — theme still applies for this page view */
			}
			applySocialIcons();
		});
	}

	/* ----------------------------------------------------- expandable cards */

	var QUART_OUT = 'cubic-bezier(0.165, 0.84, 0.44, 1)';
	var EXPAND_MS = 700;

	function initResumeCards() {
		var triggers = document.querySelectorAll('.resume-card__trigger[data-expandable]');

		Array.prototype.forEach.call(triggers, function (trigger) {
			// The collapsible region is the trigger's sibling.
			var region = trigger.parentNode.querySelector('[data-desc]');
			if (!region) return;

			trigger.addEventListener('click', function () {
				var expanding = trigger.getAttribute('aria-expanded') !== 'true';
				trigger.setAttribute('aria-expanded', String(expanding));

				if (prefersReducedMotion) {
					region.style.height = expanding ? 'auto' : '0px';
					return;
				}

				region.style.transition = 'height ' + EXPAND_MS + 'ms ' + QUART_OUT;

				if (expanding) {
					region.style.height = region.scrollHeight + 'px';
					// Release the fixed height once open so reflow (resize, font swap)
					// doesn't clip the content.
					window.setTimeout(function () {
						if (trigger.getAttribute('aria-expanded') === 'true') region.style.height = 'auto';
					}, EXPAND_MS);
				} else {
					// Pin the measured height first so there's a value to animate from.
					region.style.height = region.scrollHeight + 'px';
					requestAnimationFrame(function () {
						region.style.height = '0px';
					});
				}
			});
		});
	}

	/* ------------------------------------------------------------------- boot */

	renderHero();
	renderAbout();
	renderWork();
	renderEducation();
	renderSkills();
	renderAllProjectGrids();
	renderAwards();
	renderContact();
	renderPosts();
	renderDock();

	initResumeCards();
	initTooltips();
	initTheme();
	initDock();
	initBlurFade();
})();
