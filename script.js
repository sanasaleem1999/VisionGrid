(function () {
  'use strict';
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var EMAIL = 'devvisionaries@gmail.com';
  var CAL = 'https://calendly.com/devvisionaries/30min';
  function esc(t) { var d = document.createElement('div'); d.textContent = t; return d.innerHTML; }

  /* ---------- Navbar ---------- */
  var navbar = $('#navbar');
  function onScroll() { navbar.classList.toggle('scrolled', window.scrollY > 24); }
  window.addEventListener('scroll', onScroll, { passive: true }); onScroll();

  var toggle = $('#menuToggle'), links = $('#navLinks');
  function setMenu(open) {
    links.classList.toggle('active', open);
    toggle.classList.toggle('active', open);
    toggle.setAttribute('aria-expanded', open);
    document.body.style.overflow = open ? 'hidden' : '';
  }
  toggle.addEventListener('click', function () { setMenu(!links.classList.contains('active')); });
  $$('a', links).forEach(function (a) { a.addEventListener('click', function () { setMenu(false); }); });

  var navAnchors = $$('.nav-links a[href^="#"]');
  var spy = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (!e.isIntersecting) return;
      navAnchors.forEach(function (a) { a.classList.toggle('active', a.getAttribute('href') === '#' + e.target.id); });
    });
  }, { rootMargin: '-45% 0px -50% 0px' });
  ['home', 'about', 'services', 'ai-lab', 'projects', 'testimonials', 'contact'].forEach(function (id) {
    var el = document.getElementById(id); if (el) spy.observe(el);
  });

  /* ---------- Hero grid spotlight ---------- */
  var hero = $('.hero');
  if (hero && !reduced) {
    hero.addEventListener('pointermove', function (e) {
      var r = hero.getBoundingClientRect();
      hero.style.setProperty('--mx', (e.clientX - r.left) + 'px');
      hero.style.setProperty('--my', (e.clientY - r.top) + 'px');
    });
  }

  /* ---------- Tech marquee ---------- */
  var track = $('#marqueeTrack');
  if (track) {
    $$('li', track).forEach(function (li) {
      var c = li.cloneNode(true); c.setAttribute('aria-hidden', 'true'); track.appendChild(c);
    });
  }

  /* ---------- AI project scoper (runs in the browser, no API) ---------- */
  var form = $('#scoperForm'), input = $('#scoperInput'), out = $('#scopeOut'), acts = $('#scopeActions'), mail = $('#scopeMail');

  $$('#scoperChips .chip').forEach(function (c) {
    c.addEventListener('click', function () { input.value = c.dataset.prompt; input.focus(); });
  });

  function has(t, words) { return words.some(function (w) { return t.indexOf(w) !== -1; }); }

  function analyse(text) {
    var t = text.toLowerCase();
    var industry = 'General business';
    if (has(t, ['jewel', 'store', 'shop', 'ecommerce', 'e-commerce', 'product', 'clothing', 'fashion', 'brand'])) industry = 'E-commerce';
    if (has(t, ['tour', 'travel', 'hotel', 'resort', 'transfer', 'trip', 'rental', 'car '])) industry = 'Travel and hospitality';
    if (has(t, ['real estate', 'property', 'realty', 'agent'])) industry = 'Real estate';
    if (has(t, ['clinic', 'doctor', 'dental', 'care', 'health', 'salon', 'spa', 'beauty'])) industry = 'Health and wellness';
    if (has(t, ['saas', 'dashboard', 'portal', 'platform', 'app', 'software', 'startup'])) industry = 'Software and startups';
    if (has(t, ['restaurant', 'cafe', 'food', 'catering'])) industry = 'Food and dining';

    var custom = has(t, ['saas', 'dashboard', 'portal', 'platform', 'app', 'login', 'accounts', 'custom', 'system', 'marketplace', 'builder']);
    var cms = has(t, ['wordpress', 'blog', 'magazine', 'publish', 'news']);
    var stack, weeks;
    if (custom) { stack = 'MERN stack (MongoDB, Express, React, Node.js)'; weeks = [6, 10]; }
    else if (cms) { stack = 'WordPress with a custom theme'; weeks = [3, 5]; }
    else { stack = 'Wix Studio with Velo for custom logic'; weeks = [2, 4]; }

    var ai = [];
    if (has(t, ['book', 'appointment', 'reserv', 'schedule', 'tour', 'hotel', 'transfer', 'rental'])) ai.push('AI booking assistant with automatic confirmations and reminders');
    if (has(t, ['lead', 'agency', 'real estate', 'consult', 'enquir', 'inquir', 'quote', 'sales', 'clients'])) ai.push('Lead qualification with CRM sync and instant follow-up');
    if (has(t, ['chat', 'assistant', 'whatsapp', 'support', 'questions', 'bot', 'ai'])) ai.push('Website chat assistant trained on your FAQs and services');
    if (has(t, ['document', 'invoice', 'pdf', 'forms', 'data', 'report'])) ai.push('Document and data processing workflow with human review');
    if (has(t, ['store', 'shop', 'ecommerce', 'product', 'jewel'])) ai.push('Shopping assistant that answers product and order questions');
    if (!ai.length) ai.push('Website chat assistant trained on your FAQs and services', 'Enquiry form that scores and routes every lead');
    ai = ai.slice(0, 3);
    weeks = [weeks[0] + (ai.length > 2 ? 1 : 0), weeks[1] + (ai.length > 2 ? 1 : 0)];

    var design = has(t, ['brand', 'logo', 'identity', 'redesign', 'ui', 'ux']) ? 'Brand-led UI/UX design with a custom component system' : 'Custom responsive design, mobile first';
    return { industry: industry, stack: stack, design: design, ai: ai, weeks: weeks, text: text };
  }

  function render(r) {
    var rows = [
      '<span class="k">&gt; analysing brief...</span>',
      '<span class="k">industry</span>   ' + esc(r.industry),
      '<span class="k">build</span>      ' + esc(r.stack),
      '<span class="k">design</span>     ' + esc(r.design)
    ];
    r.ai.forEach(function (a, i) { rows.push('<span class="k">' + (i ? '          ' : 'ai       ') + '</span><span class="hl">+</span> ' + esc(a)); });
    rows.push('<span class="k">timeline</span>   <span class="co">' + r.weeks[0] + ' to ' + r.weeks[1] + ' weeks (estimate)</span>');
    return rows;
  }

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var v = input.value.trim();
    if (v.length < 8) { input.focus(); input.placeholder = 'Add a few more details about your business'; return; }
    var r = analyse(v), rows = render(r);
    out.hidden = false; acts.hidden = true; out.innerHTML = '';
    out.classList.toggle('instant', reduced);
    rows.forEach(function (html, i) {
      setTimeout(function () {
        var s = document.createElement('span'); s.className = 'ln'; s.innerHTML = html; out.appendChild(s);
        if (i === rows.length - 1) {
          acts.hidden = false;
          var body = 'Hi Vision Grid,\n\nProject brief:\n' + v + '\n\nSuggested scope from your site:\n- Industry: ' + r.industry + '\n- Build: ' + r.stack + '\n- AI features: ' + r.ai.join('; ') + '\n- Estimated timeline: ' + r.weeks[0] + ' to ' + r.weeks[1] + ' weeks\n\nName:\nBest way to reach me:\n';
          mail.href = 'mailto:' + EMAIL + '?subject=' + encodeURIComponent('Project brief from visiongrid website') + '&body=' + encodeURIComponent(body);
        }
      }, reduced ? 0 : i * 380);
    });
  });

  /* ---------- AI lab tabs ---------- */
  var tabs = $$('.lab-tab');
  function openTab(tab) {
    tabs.forEach(function (t) {
      var on = t === tab;
      t.classList.toggle('is-active', on); t.setAttribute('aria-selected', on); t.tabIndex = on ? 0 : -1;
      var p = document.getElementById(t.getAttribute('aria-controls'));
      p.hidden = !on; p.classList.toggle('is-active', on);
    });
  }
  tabs.forEach(function (t, i) {
    t.addEventListener('click', function () { openTab(t); });
    t.addEventListener('keydown', function (e) {
      var n = e.key === 'ArrowDown' || e.key === 'ArrowRight' ? 1 : e.key === 'ArrowUp' || e.key === 'ArrowLeft' ? -1 : 0;
      if (!n) return; e.preventDefault();
      var nx = tabs[(i + n + tabs.length) % tabs.length]; openTab(nx); nx.focus();
    });
  });

  // Demo 1: hotel assistant
  var demoAns = {
    'Do you have rooms free next weekend?': 'Yes, we have 3 rooms open for Friday and Saturday. Want me to hold one and send a booking link?',
    'Can I bring my dog?': 'Pets under 15 kg are welcome in garden rooms for a small cleaning fee. I can add a pet note to your booking.',
    'What is your cancellation policy?': 'Free cancellation up to 48 hours before check-in. After that, the first night is charged.'
  };
  var chat = $('#demoChat');
  $$('#demoQs .chip').forEach(function (c) {
    c.addEventListener('click', function () {
      var q = c.dataset.q;
      addMsg(chat, q, 'user');
      var typing = addTyping(chat);
      setTimeout(function () { typing.remove(); addMsg(chat, demoAns[q], 'bot'); }, reduced ? 0 : 900);
    });
  });

  // Demo 2: lead scoring
  var list = $('#leadList'), runQ = $('#runQualify');
  runQ.addEventListener('click', function () {
    var items = $$('li', list);
    items.forEach(function (li, i) {
      setTimeout(function () {
        var s = +li.dataset.score;
        li.classList.remove('hot', 'warm', 'cold');
        li.classList.add(s > 80 ? 'hot' : s > 50 ? 'warm' : 'cold');
        $('.score', li).textContent = s + ' ' + (s > 80 ? 'hot' : s > 50 ? 'warm' : 'cold');
        if (i === items.length - 1) setTimeout(sortLeads, reduced ? 0 : 400);
      }, reduced ? 0 : i * 350);
    });
    function sortLeads() {
      items.sort(function (a, b) { return b.dataset.score - a.dataset.score; }).forEach(function (li) { list.appendChild(li); });
    }
  });

  // Demo 3: follow-up flow
  var steps = $$('#flowList li'), runF = $('#runFlow');
  runF.addEventListener('click', function () {
    steps.forEach(function (s) { s.classList.remove('on'); });
    steps.forEach(function (s, i) { setTimeout(function () { s.classList.add('on'); }, reduced ? 0 : 200 + i * 650); });
  });

  /* ---------- Testimonials running row ---------- */
  var rt = $('#reviewsTrack');
  if (rt && !reduced) {
    var originals = $$('.quote', rt), set = originals.slice();
    var need = window.innerWidth * 1.2, w = originals.reduce(function (s, q) { return s + q.offsetWidth + 20; }, 0), k = 0;
    while (w < need && k < 6) { originals.forEach(function (q) { var c = q.cloneNode(true); rt.appendChild(c); set.push(c); w += q.offsetWidth + 20; }); k++; }
    set.forEach(function (q) { var c = q.cloneNode(true); c.setAttribute('aria-hidden', 'true'); rt.appendChild(c); });
  }

  /* ---------- Process progress line ---------- */
  var stepsEl = $('#steps');
  function prog() {
    var r = stepsEl.getBoundingClientRect(), vh = window.innerHeight;
    var p = Math.min(1, Math.max(0, (vh * 0.65 - r.top) / r.height));
    stepsEl.style.setProperty('--prog', (p * 100) + '%');
  }
  window.addEventListener('scroll', prog, { passive: true }); prog();

})();
