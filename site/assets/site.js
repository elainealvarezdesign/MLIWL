/* Page behavior (Home, Watch, For parents, For educators, Meet the team, News & media, Story) for the static build. On WordPress the same behaviors come
   from Elementor (Loop Grid / taxonomy filter, Popup, Form). */
(function () {
	'use strict';

	// ---- Story data (Figma: Home › Stories). One entry per story card. ----
	var stories = [
		{ name: 'Amie', topic: 'Suicide survivor', tags: ['suicide'], meta: '4 episodes · trailer', note: 'suicide attempt',
			desc: 'When negative thoughts keep haunting a teenage suicide survivor, the support of her family and boyfriend helps her find purpose.' },
		{ name: 'Kyle', topic: 'Bullying + substance use', tags: ['bullying', 'substance'], meta: '4 episodes · trailer · PSA', note: 'bullying, alcohol use',
			desc: 'Bullied at school, a teen turns to alcohol to drown out the bad feelings and his own negative voice.' },
		{ name: 'Dante', topic: 'LGBTQ+', tags: ['lgbtq'], meta: '4 episodes · trailer', note: 'identity, family conflict',
			desc: 'A football star’s struggles with identity and an overbearing father challenge him to accept support.' },
		{ name: 'Danny', topic: 'Trauma survivor', tags: ['trauma'], meta: '4 episodes · trailer', note: 'serious injury, trauma',
			desc: 'After a life-changing accident, a teen learns to rely on his network of supporters.' },
		{ name: 'Emily', topic: 'Abuse', tags: ['abuse'], meta: '4 episodes · trailer', note: 'abuse at home',
			desc: 'Escaping an abusive home, a teen protects her own wellbeing while shielding her mother from the truth.' },
		{ name: 'Kaia', topic: 'Body image', tags: ['body'], meta: '2 episodes · trailer', note: 'low self-esteem, body image',
			desc: 'Low self-esteem makes Kaia feel she doesn’t measure up, until she finds hope in the people she loves.' },
		{ name: 'Vince', topic: 'Body image', tags: ['body'], meta: '2 episodes · trailer', note: 'body image, anxiety',
			desc: 'Asked to be a groomsman, Vince can’t stand people looking at him. His brother’s support is crucial.' },
		{ name: 'Raquelle', slug: 'raquelle', title: 'Are You OK?', watch: 'Watch “Are You OK?”', lesson: 'Classroom activities (PDF)',
			topic: 'Bullying', tags: ['bullying'], meta: 'Award-winning short film · classroom activities', note: 'bullying',
			desc: 'An award-winning short film about bullying, and how much one simple question — “Are you OK?” — can mean to someone who is struggling.' }
	];

	var grid = document.getElementById('story-grid');
	if (grid) {
		var exclude = grid.getAttribute('data-exclude');
		var limit = Number(grid.getAttribute('data-limit')) || stories.length;
		var level = grid.getAttribute('data-heading') || '3'; // card title level follows the section's headings
		grid.innerHTML = stories.filter(function (s) { return (s.slug || s.name.toLowerCase()) !== exclude; }).slice(0, limit).map(function (s) {
			var slug = s.slug || s.name.toLowerCase();
			var title = s.title || (s.name + '’s story');
			return '<li id="story-' + slug + '" data-tags="' + s.tags.join(' ') + '"><article class="mliwl-story-card">' +
				'<div class="mliwl-story-media"><img src="assets/img/story-' + slug + '.webp" width="576" height="432" alt="" loading="lazy">' +
				'<span class="mliwl-tag mliwl-tag-on-image">' + s.topic + '</span></div>' +
				'<div class="mliwl-story-body">' +
				'<h' + level + ' class="text-heading-h4">' + title + '</h' + level + '>' +
				'<p class="text-body-small desc">' + s.desc + '</p>' +
				'<p class="text-caption meta">' + s.meta + '</p>' +
				'<p class="text-caption note">Includes: ' + s.note + '. Need to talk? Call or text 988.</p>' +
				'<div class="mliwl-story-actions">' +
				'<a class="mliwl-btn mliwl-btn-primary mliwl-btn-sm" href="story-' + slug + '.html"><svg aria-hidden="true"><use href="#i-play"/></svg>' + (s.watch || ('Watch ' + s.name + '’s story')) + '</a>' +
				'<a class="mliwl-text-link" href="story-' + slug + '.html#teach">' + (s.lesson || 'Lesson plan (PDF)') + '<span class="screen-reader-text"> for ' + title + '</span></a>' +
				'</div></div></article></li>';
		}).join('');
	}

	// ---- Resource cards: parent playbooks and lesson plans. Figma: Lesson Card. ----
	// Class activities PDFs from the client (size, pages); stories without one keep a placeholder link.
	var classPdfs = { amie: ['1.1 MB', 8], kyle: ['617 KB', 8], dante: ['644 KB', 8], danny: ['640 KB', 8], emily: ['630 KB', 8], kaia: ['819 KB', 4], vince: ['969 KB', 4] };
	function resourceCards(el, o) {
		el.innerHTML = stories.map(function (s) {
			var slug = s.slug || s.name.toLowerCase();
			var title = s.title || (s.name + '’s story');
			var file = (s.slug && o.altFile) || o.file;
			var pdf = o.pdfs && o.pdfs[slug];
			var href = pdf ? 'assets/pdf/' + slug + '-class-activities.pdf' : '#';
			var meta = pdf ? o.pdfMeta.replace('{size}', pdf[0]).replace('{pages}', pdf[1]) : ((s.slug && o.altMeta) || o.meta);
			var desc = pdf ? o.pdfDesc : o.desc;
			return '<li data-tags="' + s.tags.join(' ') + '" data-grades="6-8 9-12"><article class="mliwl-playbook-card">' +
				'<div class="media"><img src="assets/img/story-' + slug + '.webp" width="576" height="432" alt="" loading="lazy"></div>' +
				'<div class="body"><span class="mliwl-tag">' + s.topic + '</span>' +
				'<h3 class="text-heading-h4">' + title + '</h3>' +
				'<p class="text-body-small desc">' + desc + '</p>' +
				'<p class="text-caption meta">' + meta + '</p>' +
				'<div class="mliwl-actions">' +
				'<a class="mliwl-btn mliwl-btn-primary mliwl-btn-sm" href="' + href + '" download><svg aria-hidden="true"><use href="#i-download"/></svg>' + o.download + '<span class="screen-reader-text"> ' + file + ' for ' + title + ' (PDF)</span></a>' +
				'<a class="mliwl-btn mliwl-btn-outline mliwl-btn-sm" href="story-' + slug + '.html"><svg aria-hidden="true"><use href="#i-play"/></svg>' + o.watch + '<span class="screen-reader-text"> ' + title + '</span></a>' +
				'</div></div></article></li>';
		}).join('');
	}
	// ---- Parent Guidance playbooks and Moments, by story (from the current ParentGuidance Playbooks page, Nov 2026).
	// Playbooks: how-to videos for parents. Moments: short messages for teens. All YouTube videos by ParentGuidance.org. ----
	var guidance = {
		amie: { p: [['nGc5EaahBxc', 'How to support a loved one with their mental health struggles'], ['X2OqxxmjAgk', 'How to be vulnerable with your teen about your own struggles'], ['bKdc0XzjLBs', 'How to guide your teen through the guilt of reporting a suicide attempt'], ['5IC8VfzuTHw', 'How to recognize perfectionism in teens and help them redirect']],
			m: [['IB7zcXnMdK8', 'You are not broken'], ['0vT-KAdNlls', 'Talking can help'], ['2ruAz_PZics', 'Being there helps'], ['qT3znipQGEI', 'You can face your negative voice']] },
		kyle: { p: [['q0ZmOVmZ2J4', 'How to ask the one question that can help save lives'], ['xaflagV0sH8', 'How to be vulnerable with your teen'], ['fzBF9Hw49uo', 'How to provide unshakeable support'], ['jvwvbMvQxXg', 'How to navigate conversations that are emotionally heightened'], ['Sl-bOuUTi8E', 'How to validate your teen’s feelings']],
			m: [['eNKEtw0Oj8E', 'This one question can help save lives'], ['PScLL7d1fII', 'Your struggles are valid'], ['mQ7Bc0-uhVk', 'It takes time to build new habits'], ['1CruWnRGhTU', 'There is support when you are ready'], ['L0hTZGEPEhI', 'Opening up can help']] },
		dante: { p: [['S3EPGpVy8bw', 'How to encourage a growth mindset when your teen meets challenges'], ['QlqwnE31UVg', 'How to support a teen in their struggle to feel accepted'], ['WL9FNwKtXoc', 'How to create a safe space for a teen to share their struggles'], ['19LtEpM0EWw', 'How to show up for your teen and acknowledge your shortcomings'], ['187ma1PHux0', 'How to help your teen recognize their potential']],
			m: [['CN1ryjNsfDQ', 'You’re not moving backwards'], ['IRPnZcyDiMg', 'You deserve to be accepted'], ['D4KOdNhOkv0', 'You can ask for help'], ['50mN92UZ5ek', 'It’s on your parents to accept you'], ['T21yGpsTW8A', 'People in your life care']] },
		danny: { p: [['07nfjDg91NE', 'How to validate your teen’s experience and offer help when they are ready'], ['bj5CaDgHcOI', 'How to be there for difficult conversations with your teen'], ['DtYSK5zNp5o', 'How to be there in times of crisis']],
			m: [['daRVKDvC_s8', 'Adjusting to a new normal'], ['b_LY1nNSREc', 'It’s okay to be vulnerable'], ['ICivAKEjOgw', 'You are going to be okay']] },
		emily: { p: [['ACQXMI9sbuo', 'How to be there for your teen who is supporting a friend in need'], ['9MmW4tm6CZQ', 'How to be emotionally attuned'], ['y3MXVcgoCfA', 'How to offer a new, supportive perspective to a teen in crisis'], ['IH0I_sEHqnI', 'How to support a friend in need']],
			m: [['giG1m5Le46w', 'Listen to a friend in need'], ['jkkEcHlEcIo', 'You can tell someone'], ['qs-KGw-_wkM', 'You can find support'], ['QjAoPDesAhw', 'Remember that people care about you']] },
		kaia: { p: [['jiqwaqnchho', 'Playbook, volume 1'], ['0qSdKqMa-8Y', 'Playbook, volume 2'], ['ARdLV9t2MxA', 'Playbook, volume 3']],
			m: [['UtRwW7LgYuw', 'Moments, volume 1'], ['mrPJAl20pyo', 'Moments, volume 2'], ['U3erdlzITvk', 'Moments, volume 3']] },
		vince: { p: [['ghLACl4EhSY', 'Comparing ourselves to others'], ['K8eRXEmjK1M', 'Navigating negative emotions'], ['mGqL0QLDxwI', 'Peer support']],
			m: [['BsLD7R15Cwo', 'Moments, volume 4'], ['DZ4L_BHpdeg', 'Moments, volume 5'], ['iPU6ToLIz5Y', 'Moments, volume 6']] },
		raquelle: { p: [['KCcDlgUYjW8', 'Bullying in younger vs. older children'], ['aHYlGCjAHWA', 'Being a trusted adult'], ['CmopaR00diM', 'The emotional impact of bullying'], ['M7dXFud2e78', 'The parent–child relationship']], m: [] }
	};
	function videoList(items, label, title) {
		if (!items.length) return '';
		return '<p class="text-label-button-small mliwl-guidance-label">' + label + '</p><ul class="mliwl-guidance-list">' + items.map(function (v) {
			return '<li><a href="https://www.youtube.com/watch?v=' + v[0] + '" data-video-id="' + v[0] + '" data-video-title="' + label.replace(/s$/, '') + ': ' + v[1] + ' (' + title + ')">' +
				'<svg aria-hidden="true"><use href="#i-play"/></svg><span>' + v[1] + '</span></a></li>';
		}).join('') + '</ul>';
	}
	// ---- For Parents hero: pick a worry, the hero takes that story's color and shows three of its playbooks. The button
	// jumps to #playbook-<slug>, which opens that story in the playbooks section below. Canvas: For Parents hero 3 (faces). ----
	var ph = document.querySelector('.mliwl-parents-hero');
	if (ph) {
		var phTopics = [['Suicide', 'amie'], ['Bullying', 'raquelle'], ['Substance use', 'kyle'], ['LGBTQ+', 'dante'], ['Trauma', 'danny'], ['Abuse', 'emily'], ['Body image', 'vince']];
		var phChips = document.getElementById('ph-topics');
		phChips.innerHTML = phTopics.map(function (t, i) {
			return '<button type="button" class="mliwl-guide-chip" data-ph-topic="' + i + '" aria-pressed="false">' + t[0] + '</button>';
		}).join('');
		// Same crops as the story picker faces: left, top, height of the image as % of the circle.
		var phCrop = { amie: [-26, -14, 258], kyle: [-57, -14, 258], dante: [-28, -8, 240], danny: [-33, -16, 210],
			emily: [-49, -14, 224], vince: [-40, -14, 258], raquelle: [-11, 0, 120] };
		var phFace = function (slug, cls, style, topic) {
			var f = phCrop[slug];
			return '<span class="' + cls + '" style="' + style + '"' + (topic >= 0 ? ' data-ph-topic="' + topic + '"' : '') + '><img src="assets/img/character-' + slug +
				'.webp" alt="" style="left:' + f[0] + '%;top:' + f[1] + '%;height:' + f[2] + '%"></span>';
		};
		var renderHero = function (i) {
			var t = phTopics[i], slug = t[1], g = guidance[slug];
			var s = stories.filter(function (x) { return (x.slug || x.name.toLowerCase()) === slug; })[0];
			var title = s.title ? '“' + s.title + '”' : (s.name + '’s story');
			ph.setAttribute('data-story', slug);
			phChips.querySelectorAll('[data-ph-topic]').forEach(function (b) { b.setAttribute('aria-pressed', b.getAttribute('data-ph-topic') === String(i) ? 'true' : 'false'); });
			var others = phTopics.map(function (x, k) { return [x[1], k]; }).filter(function (x) { return x[0] !== slug; });
			document.getElementById('ph-faces').innerHTML = phFace(slug, 'mliwl-ph-face mliwl-ph-face-main', '', -1) + others.map(function (o, k) {
				var a = (-90 + k * 360 / others.length) * Math.PI / 180;
				return phFace(o[0], 'mliwl-ph-face mliwl-ph-face-ring', '--cx:' + Math.cos(a).toFixed(3) + ';--cy:' + Math.sin(a).toFixed(3) + ';', o[1]);
			}).join('');
			document.getElementById('ph-card').innerHTML =
				'<p class="text-eyebrow mliwl-ph-label">' + t[0] + ' · ' + title + '</p>' +
				videoList(g.p.slice(0, 3), 'Playbooks', title).replace(/^<p[^>]*>Playbooks<\/p>/, '') +
				'<p class="text-caption mliwl-ph-meta">' + g.p.length + ' playbooks' + (g.m.length ? ' · ' + g.m.length + ' Moments' : '') + ' · free video · ParentGuidance.org</p>' +
				'<a class="mliwl-btn mliwl-btn-primary" href="#playbook-' + slug + '">' + (s.title ? 'Open the playbooks' : 'Open ' + s.name + '’s playbooks') + '<svg aria-hidden="true"><use href="#i-arrow"/></svg></a>';
		};
		phChips.addEventListener('click', function (e) {
			var b = e.target.closest && e.target.closest('[data-ph-topic]');
			if (b) renderHero(+b.getAttribute('data-ph-topic'));
		});
		document.getElementById('ph-faces').addEventListener('click', function (e) {
			var f = e.target.closest && e.target.closest('[data-ph-topic]');
			if (f) renderHero(+f.getAttribute('data-ph-topic'));
		});
		// Same story picked twice: the hash doesn't change, so nudge the playbooks section ourselves.
		document.getElementById('ph-card').addEventListener('click', function (e) {
			var a = e.target.closest && e.target.closest('a[href^="#playbook-"]');
			if (a && location.hash === a.getAttribute('href')) { e.preventDefault(); window.dispatchEvent(new HashChangeEvent('hashchange')); }
		});
		ph.querySelector('.mliwl-ph-topics').hidden = false;
		renderHero(0);
	}

	// ---- Pick the story you watched (For parents). A row of character faces picks the story; the section takes that
	// story's color and shows its Moments (blue card) and playbooks (red card), which play in the video dialog.
	// #playbook-<slug> in the URL picks that story. Opens on Dante. Canvas: For Parents stories 2, cleaned up. ----
	var guide = document.querySelector('.mliwl-story-guide');
	if (guide) {
		var slugOf = function (s) { return s.slug || s.name.toLowerCase(); };
		// Where each face sits in its circle, as % of the circle: left, top, image height (head and shoulders).
		var faces = { amie: [-26, -14, 258], kyle: [-57, -14, 258], dante: [-28, -8, 240], danny: [-33, -16, 210],
			emily: [-49, -14, 224], kaia: [-58, -12, 240], vince: [-40, -14, 258], raquelle: [-11, 0, 120] };
		var chipsEl = document.getElementById('guide-chips');
		chipsEl.innerHTML = stories.map(function (s) {
			var slug = slugOf(s), f = faces[slug];
			return '<button type="button" class="mliwl-pick-tab" data-guide-story="' + slug + '" aria-pressed="false">' +
				'<span class="mliwl-pick-face"><img src="assets/img/character-' + slug + '.webp" alt="" loading="lazy" style="left:' + f[0] + '%;top:' + f[1] + '%;height:' + f[2] + '%"></span>' +
				'<span class="mliwl-pick-name">' + s.name + '</span></button>';
		}).join('');
		var listOnly = function (items, label, title) { return videoList(items, label, title).replace(/^<p[^>]*>[^<]*<\/p>/, ''); };
		var renderGuide = function (slug) {
			var s = stories.filter(function (x) { return slugOf(x) === slug; })[0];
			var g = guidance[slug];
			var title = s.title ? '“' + s.title + '”' : (s.name + '’s story');
			guide.setAttribute('data-story', slug);
			chipsEl.querySelectorAll('[data-guide-story]').forEach(function (b) { b.setAttribute('aria-pressed', b.getAttribute('data-guide-story') === slug ? 'true' : 'false'); });
			document.getElementById('guide-topic').textContent = s.topic;
			document.getElementById('guide-title').textContent = title;
			document.getElementById('guide-desc').textContent = s.desc;
			document.getElementById('guide-meta').textContent = g.p.length + ' playbooks' + (g.m.length ? ' · ' + g.m.length + ' Moments' : '') + ' · free video · ParentGuidance.org';
			document.getElementById('guide-actions').innerHTML = '<a class="mliwl-btn mliwl-pick-btn" href="story-' + slug + '.html"><svg aria-hidden="true"><use href="#i-play"/></svg>' + (s.watch || ('Watch ' + s.name + '’s story')) + '</a>';
			document.getElementById('guide-m-count').textContent = g.m.length ? g.m.length + ' videos' : 'Coming soon';
			document.getElementById('guide-p-count').textContent = g.p.length + ' videos';
			document.getElementById('guide-moments').innerHTML = g.m.length ? listOnly(g.m, 'Moments', title) :
				'<p class="text-body-small mliwl-pick-empty">This story has no Moments yet. Start with the playbooks.</p>';
			document.getElementById('guide-playbooks').innerHTML = listOnly(g.p, 'Playbooks', title);
		};
		var fromHash = function (scroll) {
			var m = /^#playbook-([a-z]+)$/.exec(location.hash);
			if (!m || !guidance[m[1]]) return false;
			renderGuide(m[1]);
			if (scroll) guide.scrollIntoView();
			return true;
		};
		chipsEl.addEventListener('click', function (e) {
			var b = e.target.closest && e.target.closest('[data-guide-story]');
			if (b) renderGuide(b.getAttribute('data-guide-story'));
		});
		window.addEventListener('hashchange', function () { fromHash(true); });
		chipsEl.hidden = false;
		if (!fromHash(true)) renderGuide('dante');
	}

	// ---- For parents & educators (Home). Pick a role and a story: the steps and button follow the role, and the
	// story card lists that story's parent playbooks or what comes with its lesson plan. Without JS the section keeps
	// its static links. Canvas: option 2, "Pick your role". ----
	var adults = document.querySelector('.mliwl-adults');
	if (adults) {
		var roleViews = {
			parent: { heading: 'Start the conversation at home', steps: [
				['Watch together', 'Each episode is 5–10 minutes. Watch it with your teen, or first on your own.'],
				['Use a playbook', 'Short videos show you what to say, and what to avoid saying.'],
				['Know the warning signs', 'Learn when to step in, and who to call — 988 is free, 24/7.']] },
			educator: { heading: 'Teach it in one class period', steps: [
				['Watch together', 'Show a 5–10 minute episode in class. Captions and Spanish audio are available.'],
				['Talk about it', 'Use the discussion guide to start an open, judgment-free conversation.'],
				['Know where to send help', 'Share 988 and the help lines. The lesson plan explains what to do if a student opens up.']] }
		};
		var storyList = document.getElementById('adults-stories');
		storyList.innerHTML = stories.map(function (s) {
			var slug = s.slug || s.name.toLowerCase();
			return '<li><button type="button" class="mliwl-adults-avatar" data-pick-story="' + slug + '" aria-pressed="false" aria-label="' + s.name + '" title="' + s.name + '">' +
				'<img src="assets/img/character-' + slug + '.webp" alt="" loading="lazy"></button></li>';
		}).join('');
		var renderAdults = function () {
			var role = adults.getAttribute('data-role');
			var slug = adults.getAttribute('data-story');
			var s = stories.filter(function (x) { return (x.slug || x.name.toLowerCase()) === slug; })[0];
			var title = s.title ? '“' + s.title + '”' : (s.name + '’s story');
			var v = roleViews[role];
			var parent = role === 'parent';
			adults.querySelectorAll('[data-pick-role]').forEach(function (b) { b.setAttribute('aria-pressed', b.getAttribute('data-pick-role') === role ? 'true' : 'false'); });
			adults.querySelectorAll('[data-pick-story]').forEach(function (b) { b.setAttribute('aria-pressed', b.getAttribute('data-pick-story') === slug ? 'true' : 'false'); });
			document.getElementById('start-title').textContent = v.heading;
			document.getElementById('adults-steps').innerHTML = v.steps.map(function (st, i) {
				return '<li><span class="mliwl-adults-num" aria-hidden="true">' + (i + 1) + '</span><div><p class="text-body-strong">' + st[0] + '</p><p class="text-body-small">' + st[1] + '</p></div></li>';
			}).join('');
			document.getElementById('adults-cta').innerHTML = '<a class="mliwl-btn mliwl-btn-primary" href="' +
				(parent ? 'parents.html#playbook-' + slug : 'story-' + slug + '.html#teach') + '">' +
				(parent ? 'Open ' + s.name + '’s playbooks' : (s.slug ? 'Get the classroom activities' : 'Get the lesson plan')) + '<svg aria-hidden="true"><use href="#i-arrow"/></svg></a>';
			document.querySelector('.mliwl-adults-art').setAttribute('data-art', slug);
			document.getElementById('adults-art').src = 'assets/img/character-' + slug + '.webp';
			document.getElementById('adults-name').textContent = title;
			document.getElementById('adults-topic').textContent = s.topic;
			var lesson = (s.slug ? 'Classroom activities' : 'Lesson plan') + ' for grades 6–12';
			var items = parent ? guidance[slug].p.map(function (p) { return p[1]; }) : [lesson, 'Discussion guide', 'Safe-viewing checklist', 'Help lines to share with students'];
			var icon = parent ? 'i-play' : 'i-book';
			document.getElementById('adults-resources').innerHTML =
				'<p class="text-eyebrow mliwl-adults-label">' + (parent ? 'Parent playbooks for this story' : 'In the lesson plan') + '</p>' +
				'<ul class="mliwl-adults-list">' + items.map(function (t) { return '<li><svg aria-hidden="true"><use href="#' + icon + '"/></svg><span>' + t + '</span></li>'; }).join('') + '</ul>';
		};
		adults.addEventListener('click', function (e) {
			var b = e.target.closest && e.target.closest('[data-pick-role], [data-pick-story]');
			if (!b) return;
			if (b.hasAttribute('data-pick-role')) adults.setAttribute('data-role', b.getAttribute('data-pick-role'));
			else adults.setAttribute('data-story', b.getAttribute('data-pick-story'));
			renderAdults();
		});
		adults.querySelector('.mliwl-role-toggle').hidden = false;
		adults.querySelector('.mliwl-adults-pick').hidden = false;
		renderAdults();
	}

	// ---- Video dialog (For parents): plays a playbook or Moment. Without JS the link opens YouTube. ----
	var vdlg = document.getElementById('video-dialog');
	if (vdlg && vdlg.showModal) {
		var vOpener = null;
		var vFrame = document.getElementById('video-frame');
		document.addEventListener('click', function (e) {
			var a = e.target.closest && e.target.closest('[data-video-id]');
			if (!a) return;
			e.preventDefault();
			vOpener = a;
			var t = a.getAttribute('data-video-title');
			document.getElementById('video-title').textContent = a.textContent;
			document.getElementById('video-sub').textContent = t.slice(t.lastIndexOf('(') + 1, -1) + ' · ' + t.split(':')[0] + ' · ParentGuidance.org';
			var f = document.createElement('iframe');
			f.src = 'https://www.youtube-nocookie.com/embed/' + a.getAttribute('data-video-id') + '?rel=0&modestbranding=1&autoplay=1';
			f.title = t;
			f.allow = 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share';
			f.allowFullscreen = true;
			f.referrerPolicy = 'strict-origin-when-cross-origin';
			vFrame.innerHTML = '';
			vFrame.appendChild(f);
			vdlg.showModal();
		});
		vdlg.querySelector('.mliwl-dialog-close').addEventListener('click', function () { vdlg.close(); });
		vdlg.addEventListener('click', function (e) { if (e.target === vdlg) vdlg.close(); });
		vdlg.addEventListener('close', function () { vFrame.innerHTML = ''; if (vOpener) vOpener.focus(); });
	}
	var lessons = document.getElementById('lesson-grid');
	if (lessons) resourceCards(lessons, { download: 'Download', watch: 'Watch story', file: 'lesson plan', altFile: 'classroom activities',
		desc: '[Client copy: what students learn in this lesson, in one or two lines.]',
		meta: 'Lesson plan · Grades 6–12 · PDF', altMeta: 'Classroom activities · Grades 6–12 · PDF',
		pdfs: classPdfs, pdfDesc: 'Thought questions, a journal prompt and a group activity for each episode.',
		pdfMeta: 'Class activities · Grades 6–12 · {pages} pages · PDF · {size}' });

	// ---- Filter chips: topic (data-topic) and grade (data-grade), combined ----
	var count = document.getElementById('story-count');
	var filterList = grid || lessons || document.getElementById('article-grid');
	var noun = (count && count.getAttribute('data-noun')) || 'story';
	var plural = noun === 'story' ? 'stories' : noun + 's';
	var active = { topic: 'all', grade: 'all' };
	// Empty state (Figma: Empty State) when a filter combination has no results
	var empty = null;
	function showEmpty(on) {
		if (!filterList) return;
		if (!empty) {
			empty = document.createElement('div');
			empty.className = 'mliwl-empty';
			empty.innerHTML = '<p class="text-body-strong">Nothing here yet for this topic.</p>' +
				'<p class="text-body-small mliwl-muted-text">Try another topic, or see everything.</p>' +
				'<button class="mliwl-btn mliwl-btn-outline mliwl-btn-sm" type="button">Show all</button>';
			empty.querySelector('button').addEventListener('click', function () {
				document.querySelectorAll('[data-topic="all"], [data-grade="all"]').forEach(function (c) { c.click(); });
			});
			filterList.parentNode.insertBefore(empty, filterList.nextSibling);
		}
		empty.hidden = !on;
	}
	['topic', 'grade'].forEach(function (key) {
		var chips = document.querySelectorAll('[data-' + key + ']');
		chips.forEach(function (chip) {
			chip.addEventListener('click', function () {
				active[key] = chip.getAttribute('data-' + key);
				chips.forEach(function (c) { c.setAttribute('aria-pressed', c === chip ? 'true' : 'false'); });
				var shown = 0;
				filterList.querySelectorAll('li').forEach(function (li) {
					var show = (active.topic === 'all' || li.getAttribute('data-tags').split(' ').indexOf(active.topic) > -1) &&
						(active.grade === 'all' || li.getAttribute('data-grades').split(' ').indexOf(active.grade) > -1);
					li.hidden = !show;
					if (show) shown++;
				});
				count.textContent = 'Showing ' + shown + ' ' + (shown === 1 ? noun : plural) + langNote();
				showEmpty(shown === 0);
			});
		});
	});

	// ---- Video language (Watch). On WordPress this is a Loop Grid taxonomy filter. ----
	var langSelect = document.getElementById('story-language');
	function langNote() {
		return langSelect && langSelect.value !== 'en' ? ' in ' + langSelect.options[langSelect.selectedIndex].text : '';
	}
	if (langSelect && count) {
		langSelect.addEventListener('change', function () {
			count.textContent = count.textContent.replace(/ in .*$/, '') + langNote();
		});
	}

	// ---- Mobile carousel arrows ----
	document.querySelectorAll('[data-scroll]').forEach(function (btn) {
		btn.addEventListener('click', function () {
			var item = grid.querySelector('li:not([hidden])');
			var step = item ? item.getBoundingClientRect().width + 16 : 300;
			grid.scrollBy({ left: step * Number(btn.getAttribute('data-scroll')), behavior: 'smooth' });
		});
	});

	// ---- Mobile menu ----
	var menu = document.getElementById('mobile-menu');
	var openBtn = document.querySelector('.site-menu-button');
	if (menu && openBtn && menu.showModal) {
		openBtn.addEventListener('click', function () { menu.showModal(); openBtn.setAttribute('aria-expanded', 'true'); });
		menu.querySelector('.site-menu-close').addEventListener('click', function () { menu.close(); });
		menu.addEventListener('close', function () { openBtn.setAttribute('aria-expanded', 'false'); openBtn.focus(); });
		menu.querySelectorAll('a[href^="#"]').forEach(function (a) { a.addEventListener('click', function () { menu.close(); }); });
	}

	// ---- Story page: YouTube player and episode list ----
	// The poster + play button loads the embed only when clicked (lighter page, no YouTube cookies before play).
	// Without JS the play button is a plain link to the video on YouTube.
	var player = document.getElementById('player');
	var episodeTag = document.getElementById('episode-tag');
	var storyTitle = document.getElementById('story-title');
	function embed(id, title, autoplay) {
		var frame = document.createElement('iframe');
		frame.src = 'https://www.youtube-nocookie.com/embed/' + id + '?rel=0&modestbranding=1' + (autoplay ? '&autoplay=1' : '');
		frame.title = title;
		frame.allow = 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share';
		frame.allowFullscreen = true;
		frame.referrerPolicy = 'strict-origin-when-cross-origin';
		player.innerHTML = '';
		player.appendChild(frame);
		player.classList.add('is-playing');
	}
	function videoTitle(btn) {
		if (document.querySelectorAll('.mliwl-episode').length === 1 && storyTitle) return storyTitle.textContent;
		var which = btn.getAttribute('data-episode') === 'trailer' ? 'Trailer' : 'Episode ' + btn.getAttribute('data-episode');
		return (storyTitle ? storyTitle.textContent + ' — ' : '') + which + ': ' + btn.getAttribute('data-title');
	}
	var playLink = player && player.querySelector('.mliwl-player-play');
	if (playLink && player.getAttribute('data-video')) {
		playLink.addEventListener('click', function (e) {
			e.preventDefault();
			var current = document.querySelector('.mliwl-episode[aria-current]');
			embed(player.getAttribute('data-video'), current ? videoTitle(current) : 'Video', true);
		});
	}
	document.querySelectorAll('.mliwl-episode').forEach(function (btn, i, all) {
		btn.addEventListener('click', function () {
			all.forEach(function (b) { b.removeAttribute('aria-current'); });
			btn.setAttribute('aria-current', 'true');
			var n = btn.getAttribute('data-episode');
			var trailer = n === 'trailer';
			if (episodeTag && episodeTag.getAttribute('data-total') !== '1') {
				episodeTag.textContent = trailer ? 'Trailer' : 'Episode ' + n + ' of ' + episodeTag.getAttribute('data-total');
			}
			var id = btn.getAttribute('data-video');
			if (!player || !id) return;
			player.setAttribute('data-video', id);
			if (player.classList.contains('is-playing')) {
				embed(id, videoTitle(btn), true);
			} else if (playLink) {
				playLink.href = 'https://www.youtube.com/watch?v=' + id;
				playLink.setAttribute('aria-label', 'Play ' + (trailer ? 'the trailer' : 'episode ' + n) + ' of ' + (storyTitle ? storyTitle.textContent : 'this story'));
			}
			player.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
		});
	});

	// ---- Story poster: swap the small video still for the HD one when YouTube has it ----
	// (YouTube answers a missing maxres still with a 120px grey placeholder, so check the size.)
	document.querySelectorAll('.mliwl-meet-scene[data-scene]').forEach(function (el) {
		var hd = new Image();
		hd.onload = function () { if (hd.naturalWidth > 320) el.style.backgroundImage = 'url(' + hd.src + ')'; };
		hd.src = 'https://i.ytimg.com/vi/' + el.getAttribute('data-scene') + '/maxresdefault.jpg';
	});

	// ---- Story poster: the character's Lottie breathing loop, loaded only when the poster comes into view ----
	// The still image stays when motion is reduced, when the player can't load, or before it does.
	// On WordPress, Elementor's Lottie widget plays the same JSON files.
	var meet = document.querySelector('.mliwl-meet-lottie');
	var reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
	if (meet && !reduceMotion && 'IntersectionObserver' in window) {
		var art = meet.closest('.mliwl-meet-art');
		var toggle = art.parentNode.querySelector('.mliwl-meet-toggle');
		var anim = null, userPaused = false, visible = false;  // not "player": that name is the video player above
		var name = (art.parentNode.querySelector('.mliwl-meet-name') || {}).textContent || '';
		function setToggle() {
			var paused = userPaused;
			toggle.setAttribute('aria-label', (paused ? 'Play' : 'Pause') + ' the animation of ' + name.replace(/^Meet /, ''));
			toggle.querySelector('use').setAttribute('href', paused ? '#i-play' : '#i-pause');
		}
		function start() {
			if (!art.isConnected) return;  // the video replaced the poster before the player loaded
			anim = window.lottie.loadAnimation({ container: meet, renderer: 'svg', loop: true, autoplay: visible && !userPaused, path: meet.getAttribute('data-lottie') });
			anim.addEventListener('DOMLoaded', function () { art.classList.add('is-animated'); toggle.hidden = false; setToggle(); });
		}
		function loadPlayer() {
			if (window.lottie) return start();
			var s = document.createElement('script');
			s.src = 'assets/vendor/lottie_light.min.js';
			s.onload = start;
			document.head.appendChild(s);
		}
		toggle.addEventListener('click', function () {
			userPaused = !userPaused;
			if (anim) { if (userPaused) anim.pause(); else anim.play(); }
			setToggle();
		});
		var watcher = new IntersectionObserver(function (entries) {
			visible = entries[0].isIntersecting;
			if (visible && !anim) loadPlayer();
			else if (anim && !userPaused) { if (visible) anim.play(); else anim.pause(); }  // no work off screen
		}, { rootMargin: '200px' });
		watcher.observe(art);
		// When the video starts it replaces the poster: stop the animation for good.
		if (player) new MutationObserver(function () {
			if (!art.isConnected) { watcher.disconnect(); if (anim) { anim.destroy(); anim = null; } }
		}).observe(player, { childList: true });
	}

	// ---- Home hero version D2: the six character squares play their Lottie loops ----
	// Loaded only when the squares come into view, paused off screen, one button pauses them all.
	// Stills stay when motion is reduced or the player can't load.
	var tiles = document.querySelector('.mliwl-tiles');
	if (tiles && !reduceMotion && 'IntersectionObserver' in window) {
		var tileToggle = document.querySelector('.mliwl-tiles-toggle');
		var tileAnims = [], tilesPaused = false, tilesVisible = false, tilesStarted = false;
		function setTileToggle() {
			tileToggle.setAttribute('aria-label', (tilesPaused ? 'Play' : 'Pause') + ' the character animations');
			tileToggle.querySelector('use').setAttribute('href', tilesPaused ? '#i-play' : '#i-pause');
		}
		function runTiles() { tileAnims.forEach(function (a) { if (tilesVisible && !tilesPaused) a.play(); else a.pause(); }); }
		function startTiles() {
			var boxes = tiles.querySelectorAll('.mliwl-tile-lottie'), ready = 0;
			boxes.forEach(function (box) {
				var anim = window.lottie.loadAnimation({ container: box, renderer: 'svg', loop: true, autoplay: false, path: box.getAttribute('data-lottie') });
				anim.addEventListener('DOMLoaded', function () {
					anim.goToAndStop(parseInt(box.getAttribute('data-offset'), 10) || 0, true);  // out of step, so they don't all breathe together
					tileAnims.push(anim);
					if (++ready === boxes.length) { tiles.classList.add('is-animated'); tileToggle.hidden = false; setTileToggle(); }
					runTiles();
				});
			});
		}
		tileToggle.addEventListener('click', function () { tilesPaused = !tilesPaused; setTileToggle(); runTiles(); });
		new IntersectionObserver(function (entries) {
			tilesVisible = entries[0].isIntersecting;
			if (tilesVisible && !tilesStarted) {
				tilesStarted = true;
				if (window.lottie) startTiles();
				else { var s = document.createElement('script'); s.src = 'assets/vendor/lottie_light.min.js'; s.onload = startTiles; document.head.appendChild(s); }
			}
			runTiles();
		}, { rootMargin: '200px' }).observe(tiles);
	}

	// ---- Bio dialog (Meet the team, News & media, Story). Focus returns to the button that opened it. ----
	var bio = document.getElementById('bio-dialog');
	if (bio && bio.showModal) {
		var opener = null;
		document.querySelectorAll('[data-bio-name]').forEach(function (btn) {
			btn.addEventListener('click', function () {
				opener = btn;
				document.getElementById('bio-name').textContent = btn.getAttribute('data-bio-name');
				document.getElementById('bio-role').textContent = btn.getAttribute('data-bio-role');
				var text = document.getElementById('bio-text');
				var src = document.querySelector('[data-bio-for="' + btn.getAttribute('data-bio-id') + '"]');
				if (text) text.innerHTML = src ? src.innerHTML : '';
				bio.showModal();
			});
		});
		bio.querySelector('.mliwl-dialog-close').addEventListener('click', function () { bio.close(); });
		bio.addEventListener('click', function (e) { if (e.target === bio) bio.close(); });
		bio.addEventListener('close', function () { if (opener) opener.focus(); });
	}

	// ---- Newsletter: audience chips (one selected), validation, success state ----
	document.querySelectorAll('#audience-chips .mliwl-chip').forEach(function (chip, i, all) {
		chip.addEventListener('click', function () { all.forEach(function (c) { c.setAttribute('aria-pressed', c === chip ? 'true' : 'false'); }); });
	});
	var form = document.getElementById('newsletter-form');
	if (form) {
		form.addEventListener('submit', function (e) {
			e.preventDefault();
			var input = document.getElementById('nl-email');
			var help = document.getElementById('nl-help');
			var ok = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(input.value.trim());
			if (!ok) {
				input.setAttribute('aria-invalid', 'true');
				help.classList.add('is-error');
				help.textContent = 'Enter a full email address, like name@example.com';
				input.focus();
				return;
			}
			var area = document.getElementById('newsletter-area');
			area.innerHTML = '<div class="mliwl-newsletter-success" role="status"><h3 class="text-heading-h3" tabindex="-1">You’re signed up!</h3>' +
				'<p class="text-body-default mliwl-muted-text">Check your inbox to confirm your email. We’ll send new stories and resources — about once a month.</p>' +
				'<a class="mliwl-btn mliwl-btn-outline" href="#featured-title"><svg aria-hidden="true"><use href="#i-play"/></svg>Watch the newest story</a></div>';
			area.querySelector('h3').focus();
		});
	}
})();
