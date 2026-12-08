/* Portfolio engine. You should not need to edit this file: edit content.js. */
{
const S = window.SITE;
const $ = (q, r = document) => r.querySelector(q);
const $$ = (q, r = document) => [...r.querySelectorAll(q)];
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

const I18N = {
  fr: {
    skip: "Aller aux projets",
    'nav.projects': "Projets", 'nav.skills': "Compétences", 'nav.method': "Méthode", 'nav.path': "Parcours", 'nav.contact': "Contact",
    'stage.raw': "Données brutes", 'stage.clean': "Nettoyage", 'stage.model': "Analyse", 'stage.decide': "Décision",
    'hero.role': "Data & Business Analyst", 'hero.avail': "Stage de Master 1", 'hero.from': "dès",
    'hero.thesis': "Je pars d'une question métier, je fiabilise les chiffres et je livre une décision claire : tableau de bord, analyse ou recommandation, avec Power BI, SQL, Python et Excel.",
    'hero.cta1': "Voir les 10 études de cas", 'hero.cta2': "Télécharger mon CV",
    'facts.h': "En bref", 'facts.look': "Je cherche", 'facts.lookv': "Stage data analyst, business analyst ou BI, convention de stage fournie",
    'facts.when': "Disponibilité", 'facts.where': "Lieu", 'facts.school': "Formation", 'facts.schoolv': "Master Informatique (IA et IoT), Université Jean Monnet",
    'facts.cloud': "Cloud", 'facts.cloudv': "Azure AZ-104 · AWS Solutions Architect", 'facts.lang': "Langues",
    'proj.h': "Dix études de cas sur des données publiques réelles",
    'proj.lede': "Chaque projet part d'une question métier, documente ses données et ses limites, et se termine par une recommandation. Ouvrez une carte pour lire l'étude complète.",
    'sk.h': "Compétences, avec la preuve", 'sk.lede': "Chaque compétence renvoie aux projets où elle est utilisée.",
    'me.h': "Ma méthode, du besoin à la décision", 'me.lede': "Les mêmes cinq étapes dans chaque projet, pour que le résultat soit juste et utile.",
    'me.checks': "Ce que je vérifie avant de livrer un chiffre",
    'pa.h': "Pourquoi l'analyse de données",
    'pa.p1': "Ce qui me motive, c'est le moment où un chiffre change une décision : quels clients relancer, quel produit mettre en avant, où envoyer une équipe. Je pars toujours de la question métier, puis je trouve les données, je les nettoie, je les analyse et je présente le résultat pour qu'un responsable puisse agir. Mes projets couvrent le commerce, l'immobilier, le transport, l'énergie et l'industrie.",
    'pa.p2': "Mon parcours m'a appris d'où viennent les données : ingénieur électronicien de formation, développeur mobile pendant deux ans (SQLite, Firestore), puis ingénieur infrastructure cloud pendant un an (supervision, logs, automatisation en Python). Mon master en IA et IoT y ajoute l'habitude des données volumineuses et imparfaites, et mes certifications Azure (AZ-104) et AWS (Solutions Architect) me permettent de mener une analyse dans le cloud, de la collecte au tableau de bord.",
    'pa.edu': "Formation", 'pa.exp': "Expérience", 'pa.cert': "Certifications", 'pa.lang': "Langues",
    'co.h': "Parlons de votre prochain projet data", 'co.lede': "Disponible pour un stage de M1 (avril – septembre 2027), puis un stage de fin d'études (dès janvier 2028). Je réponds sous 24 heures.",
    'co.copy': "Copier l'adresse", 'co.li': "LinkedIn", 'co.gh': "GitHub", 'co.cv': "CV (PDF)",
    'foot.p': "Toutes les données utilisées sont publiques et citées dans chaque étude de cas. Site statique, sans cookies ni suivi.",
    all: "Tous", multi: "Multi-outils", filterLabel: "Filtrer par outil",
    done: "Terminé", wip: "En cours", read: "Lire l'étude de cas",
    context: "Contexte et problème", questions: "Questions métier", data: "Données", steps: "Démarche", kpis: "Indicateurs suivis",
    deliverables: "Livrables", skills: "Compétences mises en œuvre", results: "Résultats clés", reco: "Recommandation", limits: "Limites", links: "Voir le travail",
    repo: "Code sur GitHub", report: "Rapport (PDF)", dashboard: "Tableau de bord",
    phRes: "À compléter : 2 ou 3 résultats chiffrés, par exemple « [N] liaisons concentrent [X] % des trains en retard ». Ajoutez-les dans results.",
    phReco: "À compléter : la décision que vous proposez, avec son impact estimé. Ajoutez-la dans recommendation.",
    phLinks: "À compléter : liens vers le dépôt GitHub, le rapport ou le tableau de bord publié.",
    pubRes: "Analyse en cours. Les résultats seront publiés ici.",
    prev: "← Précédent", next: "Suivant →", close: "Fermer", proof: "Utilisé dans :",
    copied: "Adresse copiée", copyFail: "Sélectionnez l'adresse pour la copier",
    draft: (n, d, t) => `<b>Mode brouillon</b> · ${n} champs « TODO » à remplacer dans assets/js/content.js · projets terminés : ${d}/${t} · passez draft: false avant d'envoyer le lien.`,
    photoAlt: "Photo de"
  },
  en: {
    skip: "Skip to projects",
    'nav.projects': "Projects", 'nav.skills': "Skills", 'nav.method': "Method", 'nav.path': "Background", 'nav.contact': "Contact",
    'stage.raw': "Raw data", 'stage.clean': "Cleaning", 'stage.model': "Analysis", 'stage.decide': "Decision",
    'hero.role': "Data & Business Analyst", 'hero.avail': "Master's (M1) internship", 'hero.from': "from",
    'hero.thesis': "I start from a business question, make the numbers reliable and deliver a clear decision: a dashboard, an analysis or a recommendation, with Power BI, SQL, Python and Excel.",
    'hero.cta1': "See the 10 case studies", 'hero.cta2': "Download my CV",
    'facts.h': "At a glance", 'facts.look': "Looking for", 'facts.lookv': "Data analyst, business analyst or BI internship, with a French internship agreement",
    'facts.when': "Availability", 'facts.where': "Location", 'facts.school': "Education", 'facts.schoolv': "Master's in Computer Science (AI and IoT), Université Jean Monnet",
    'facts.cloud': "Cloud", 'facts.cloudv': "Azure AZ-104 · AWS Solutions Architect", 'facts.lang': "Languages",
    'proj.h': "Ten case studies on real public data",
    'proj.lede': "Each project starts from a business question, documents its data and limits, and ends with a recommendation. Open a card to read the full case study.",
    'sk.h': "Skills, with proof", 'sk.lede': "Every skill links to the projects where it is used.",
    'me.h': "My method, from request to decision", 'me.lede': "The same five steps in every project, so the result is both correct and useful.",
    'me.checks': "What I check before I hand over a number",
    'pa.h': "Why data analysis",
    'pa.p1': "What drives me is the moment a number changes a decision: which customers to win back, which product to push, where to send a team. I always start from the business question, then find the data, clean it, analyse it and present the result so a manager can act on it. My projects cover retail, real estate, transport, energy and industry.",
    'pa.p2': "My background taught me where data comes from: I trained as an electronic engineer, spent two years as a mobile developer (SQLite, Firestore), then a year as a cloud infrastructure engineer (monitoring, logs, Python automation). My master's in AI and IoT adds experience with large, imperfect datasets, and my Azure (AZ-104) and AWS (Solutions Architect) certifications let me run an analysis in the cloud, from collection to dashboard.",
    'pa.edu': "Education", 'pa.exp': "Experience", 'pa.cert': "Certifications", 'pa.lang': "Languages",
    'co.h': "Let's talk about your next data project", 'co.lede': "Available for an M1 internship (April – September 2027), then an end-of-studies internship (from January 2028). I reply within 24 hours.",
    'co.copy': "Copy address", 'co.li': "LinkedIn", 'co.gh': "GitHub", 'co.cv': "CV (PDF)",
    'foot.p': "All data used is public and cited in each case study. Static site, no cookies, no tracking.",
    all: "All", multi: "Multi-tool", filterLabel: "Filter by tool",
    done: "Done", wip: "In progress", read: "Read the case study",
    context: "Context and problem", questions: "Business questions", data: "Data", steps: "Approach", kpis: "Metrics tracked",
    deliverables: "Deliverables", skills: "Skills used", results: "Key results", reco: "Recommendation", limits: "Limits", links: "See the work",
    repo: "Code on GitHub", report: "Report (PDF)", dashboard: "Dashboard",
    phRes: "To fill in: 2 or 3 key figures, for example \"[N] routes account for [X]% of late trains\". Add them in results.",
    phReco: "To fill in: the decision you recommend, with its estimated impact. Add it in recommendation.",
    phLinks: "To fill in: links to the GitHub repo, the report or the published dashboard.",
    pubRes: "Analysis in progress. Results will be published here.",
    prev: "← Previous", next: "Next →", close: "Close", proof: "Used in:",
    copied: "Address copied", copyFail: "Select the address to copy it",
    draft: (n, d, t) => `<b>Draft mode</b> · ${n} "TODO" fields to replace in assets/js/content.js · finished projects: ${d}/${t} · set draft: false before sharing the link.`,
    photoAlt: "Photo of"
  }
};
const TOOLS = { powerbi: "Power BI", sql: "SQL", python: "Python", excel: "Excel" };

let lang = 'fr';
try { const q = new URLSearchParams(location.search).get('lang'); lang = q === 'en' || q === 'fr' ? q : (localStorage.getItem('pf-lang') || 'fr'); } catch (e) {}
if (lang !== 'en') lang = 'fr';
let filter = 'all';

const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const L = v => (v && typeof v === 'object' && !Array.isArray(v)) ? (v[lang] ?? v.fr ?? '') : (v ?? '');
const T = v => {
  v = String(L(v)); const i = v.indexOf('TODO:');
  if (i < 0) return esc(v);
  const rest = esc(v.slice(i + 5));
  return esc(v.slice(0, i)) + (S.draft ? `<span class="todo">${rest}</span>` : rest);
};
const plain = v => String(L(v)).replace('TODO:', '');
const url = v => { v = L(v); return (!v || String(v).includes('TODO')) ? '#' : v; };
const t = k => I18N[lang][k] ?? I18N.fr[k] ?? k;
const rank = p => { const i = (S.order || []).indexOf(p.id); return i < 0 ? 999 : i; };
const projects = () => S.projects.filter(p => !(S.hideUnfinished && !p.done)).sort((a, b) => rank(a) - rank(b));
const pById = id => S.projects.find(p => p.id === id);

/* ---------- seeded decorative charts for cards ---------- */
function rng(seed) { let h = 2166136261; for (const c of seed) h = Math.imul(h ^ c.charCodeAt(0), 16777619); return () => { h += 0x6D2B79F5; let x = Math.imul(h ^ h >>> 15, 1 | h); x ^= x + Math.imul(x ^ x >>> 7, 61 | x); return ((x ^ x >>> 14) >>> 0) / 4294967296; }; }
function walk(r, n, lo, hi, s = 10) { const pts = []; let y = (lo + hi) / 2; for (let i = 0; i < n; i++) { y = Math.max(lo, Math.min(hi, y + (r() - .5) * s)); pts.push(y); } return pts; }
const path = (ys, w) => ys.map((y, i) => `${i ? 'L' : 'M'}${(i * w / (ys.length - 1)).toFixed(1)},${y.toFixed(1)}`).join('');
function viz(p) {
  const r = rng(p.id), W = 320, H = 96; let g = '';
  switch (p.viz) {
    case 'bars': case 'funnel': {
      const n = 16; let hs = Array.from({ length: n }, () => 14 + r() * 74);
      if (p.viz === 'funnel') hs = hs.sort((a, b) => b - a);
      const top = [...hs].sort((a, b) => b - a)[2];
      hs.forEach((h, i) => { g += `<rect class="br${(p.viz === 'bars' ? h >= top : i === n - 1) ? ' hi' : ''}" style="--i:${i}" x="${i * 20 + 2}" y="${H - h}" width="14" height="${h}" rx="2"/>`; });
      break; }
    case 'line': g = `<path class="ln b" d="${path(walk(r, 40, 20, 80), W)}"/><path class="ln" d="${path(walk(r, 40, 14, 70, 14), W)}"/>`; break;
    case 'wave': {
      const raw = [], sm = [];
      for (let i = 0; i < 80; i++) { const b = 48 + 22 * Math.sin(i / 9) + 8 * Math.sin(i / 3.3); sm.push(b); raw.push(b + (r() - .5) * 26 + (r() > .95 ? -24 : 0)); }
      g = `<path class="ln b" d="${path(raw, W)}"/><path class="ln" d="${path(sm, W)}"/>`; break; }
    case 'heat': {
      let i = 0; for (let y = 0; y < 6; y++) for (let x = 0; x < 24; x++) { const v = .5 + .4 * Math.sin(x / 3.8 + y) * Math.cos(y / 2) + (r() - .5) * .25; g += `<rect class="cl" style="--i:${i++};--o:${Math.max(.08, Math.min(1, v)).toFixed(2)}" x="${x * 13.3}" y="${y * 16}" width="12" height="14.5" rx="2"/>`; }
      break; }
    case 'cohort': {
      let i = 0; for (let y = 0; y < 6; y++) for (let x = 0; x < 12 - y; x++) { const v = x === 0 ? 1 : .55 * Math.exp(-x / 5) + r() * .12; g += `<rect class="cl" style="--i:${i++};--o:${v.toFixed(2)}" x="${x * 26.6}" y="${y * 16}" width="24.5" height="14.5" rx="2"/>`; }
      break; }
    case 'scatter': {
      for (let i = 0; i < 70; i++) { const x = r() * 300 + 10, y = 86 - x * .22 - (r() - .5) * 40; g += `<circle class="cl" style="--i:${i};--o:${(.35 + r() * .6).toFixed(2)}" cx="${x.toFixed(1)}" cy="${Math.max(6, Math.min(90, y)).toFixed(1)}" r="${(2 + r() * 2.5).toFixed(1)}"/>`; }
      break; }
    case 'map': {
      for (let i = 0; i < 90; i++) { const a = r() * 6.283, d = Math.sqrt(r()); const x = 160 + Math.cos(a) * d * 150, y = 48 + Math.sin(a) * d * 42; const hot = r() > .86; g += `<circle class="cl" style="--i:${i};--o:${hot ? 1 : .6}${hot ? '' : ';fill:var(--dusk)'}" cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${hot ? 4 : 2.6}"/>`; }
      break; }
    case 'flow': {
      const xs = [10, 92, 174, 256];
      xs.forEach((x, i) => { g += `<rect class="br${i === 3 ? ' hi' : ''}" style="--i:${i * 2}" x="${x}" y="30" width="54" height="36" rx="8"/>`; });
      g += `<path class="ln" d="M64,48 L92,48 M146,48 L174,48 M228,48 L256,48"/>`; break; }
  }
  return `<svg class="viz" viewBox="0 0 ${W} ${H}" aria-hidden="true" focusable="false">${g}</svg>`;
}
function measure(root) { $$('.ln', root).forEach(el => { try { el.style.setProperty('--len', Math.ceil(el.getTotalLength()) + 1); } catch (e) {} }); }

/* ---------- render ---------- */
const tags = tools => `<div class="tags">${tools.map(k => `<span class="tag ${k}">${TOOLS[k]}</span>`).join('')}</div>`;
const match = (p, f) => f === 'all' || (f === 'multi' ? p.tools.length > 1 : p.tools.includes(f));

function renderFilters() {
  const ps = projects(), opts = ['all', 'powerbi', 'sql', 'python', 'excel', 'multi'];
  $('#filters').setAttribute('aria-label', t('filterLabel'));
  $('#filters').innerHTML = opts.map(f => `<button type="button" data-f="${f}" aria-pressed="${f === filter}">${f === 'all' ? t('all') : f === 'multi' ? t('multi') : TOOLS[f]} <span class="n">${ps.filter(p => match(p, f)).length}</span></button>`).join('');
}
function renderGrid() {
  $('#grid').innerHTML = projects().map(p => `<article class="card rv" data-id="${p.id}"${match(p, filter) ? '' : ' hidden'}>
    <div class="top"><span>${esc(L(p.sector))}</span><span class="status${p.done ? ' ok' : ''}">${p.done ? t('done') : t('wip')}</span></div>
    ${viz(p)}
    <h3><a class="stretch" href="#projet-${p.id}">${esc(L(p.title))}</a></h3>
    <p>${esc(L(p.hook))}</p>
    ${tags(p.tools)}
    <span class="more">${t('read')} <i>→</i></span>
  </article>`).join('');
  measure($('#grid')); observe($$('#grid .rv')); tilt();
}
function renderSkills() {
  $('#skills').innerHTML = S.skills.map(s => `<div class="sk rv ${s.tool}"><h3>${esc(L(s.name))}</h3><ul>${L(s.items).map(i => `<li>${esc(i)}</li>`).join('')}</ul>
    <div class="proof">${t('proof')} ${s.proof.filter(pById).map(id => `<button type="button" data-open="${id}">${esc(plain(pById(id).title).split(/ ?[:?]/)[0])}</button>`).join('')}</div></div>`).join('');
  $('#pipe').innerHTML = S.method.map((m, i) => `<li><span class="k">${i + 1}</span><h3>${esc(L(m.t))}</h3><p>${esc(L(m.d))}</p><span class="out">→ ${esc(L(m.out))}</span></li>`).join('');
  $('#checks').innerHTML = S.checks.map(c => `<li>${esc(L(c))}</li>`).join('');
  $('#edu').innerHTML = S.education.map(e => `<li><span class="when">${T(e.when)}</span><span class="t">${T(e.title)}</span><span class="w">${T(e.where)}</span><span class="d">${T(e.text)}</span></li>`).join('');
  $('#exp').innerHTML = S.experience.map(e => `<li><span class="when">${T(e.when)}</span><span class="t">${T(e.title)}</span><span class="w">${T(e.where)}</span><ul>${e.bullets.map(b => `<li>${T(b)}</li>`).join('')}</ul><span class="x">${T(e.transfer)}</span></li>`).join('');
  $('#cert').innerHTML = S.certifications.map(c => { const u = url(c.url); return `<li><span class="when">${T(c.year)}</span><span class="t">${u === '#' ? T(c.name) : `<a href="${esc(u)}">${T(c.name)}</a>`}</span></li>`; }).join('');
  $('#langs').innerHTML = S.profile.languages.map(l => `<li>${T(l)}</li>`).join('');
  $('#facts-lang').innerHTML = S.profile.languages.slice(0, 2).map(l => T(l).replace(/^[^:]*:\s*/, m => m)).join(' · ');
  observe($$('.sk.rv'));
}
function renderProfile() {
  const P = S.profile;
  $$('[data-p]').forEach(el => { const v = P[el.dataset.p]; if (v != null) el.innerHTML = T(v); });
  const nm = plain(P.name);
  $$('.photo').forEach(img => { img.src = P.photo; img.alt = `${t('photoAlt')} ${nm}`; });
  const mail = plain(P.email); $('#mail-link').href = String(P.email).includes('TODO') ? '#contact' : 'mailto:' + mail;
  $('#li-link').href = url(P.linkedin); $('#gh-link').href = url(P.github);
  $('#cv-link').href = $('#cv-hero').href = L(P.cv);
  if (!String(P.phone).includes('TODO') || S.draft) $('.phone').innerHTML = T(P.phone); else $('.phone').textContent = '';
  document.title = `${nm} · Data & Business Analyst`;
}
function renderDraft() {
  const bar = $('#draftbar'); document.body.classList.toggle('draft', !!S.draft);
  let hid = false; try { hid = !!sessionStorage.getItem('pf-draft-x'); } catch (e) {}
  if (!S.draft || hid) { bar.hidden = true; return; }
  const n = (JSON.stringify(S).match(/TODO:/g) || []).length;
  bar.innerHTML = I18N[lang].draft(n, S.projects.filter(p => p.done).length, S.projects.length) + `<button class="x" type="button" aria-label="${lang === 'en' ? 'Hide' : 'Masquer'}">×</button>`; bar.hidden = false;
  bar.querySelector('.x').onclick = () => { bar.hidden = true; try { sessionStorage.setItem('pf-draft-x', '1'); } catch (e) {} };
}

/* ---------- case study dialog ---------- */
const dlg = $('#case');
function caseHTML(p) {
  const ps = projects(), i = ps.indexOf(p), prev = ps[(i - 1 + ps.length) % ps.length], next = ps[(i + 1) % ps.length];
  const list = (a, cls = '') => `<ul class="${cls}">${a.map((x, k) => `<li style="--i:${k}">${esc(L(x))}</li>`).join('')}</ul>`;
  const res = p.results && p.results.length
    ? `<div class="res">${p.results.map(r => `<div class="r"><b>${esc(L(r.value))}</b>${esc(L(r.label))}</div>`).join('')}</div>`
    : `<p class="ph">${S.draft ? t('phRes') : t('pubRes')}</p>`;
  const reco = p.recommendation ? `<p>${esc(L(p.recommendation))}</p>` : (S.draft ? `<p class="ph">${t('phReco')}</p>` : '');
  const ln = Object.entries(p.links || {}).filter(([, v]) => v);
  const links = ln.length ? `<div class="lnk">${ln.map(([k, v]) => `<a class="btn small" href="${esc(v)}">${t(k)}</a>`).join('')}</div>` : (S.draft ? `<p class="ph">${t('phLinks')}</p>` : '');
  return `<div class="case-top">${tags(p.tools)}<span class="status${p.done ? ' ok' : ''}">${p.done ? t('done') : t('wip')}</span><span class="sp"></span><button class="ib" type="button" data-close aria-label="${t('close')}">✕</button></div>
  <div class="case-hero"><span class="w" style="color:var(--muted)">${esc(L(p.sector))}</span><h2 id="case-title">${esc(L(p.title))}</h2><p class="lede">${esc(L(p.hook))}</p>${viz(p)}</div>
  <section class="case-sec"><h3>${t('context')}</h3><p>${esc(L(p.context))}</p></section>
  <section class="case-sec"><h3>${t('questions')}</h3><ol>${p.questions.map(q => `<li>${esc(L(q))}</li>`).join('')}</ol></section>
  <section class="case-sec"><h3>${t('data')}</h3><p class="src"><a href="${esc(p.data.url)}">${esc(p.data.name)}</a><span>${esc(L(p.data.meta))}</span></p></section>
  <section class="case-sec"><h3>${t('steps')}</h3>${list(p.steps, 'steps')}</section>
  <section class="case-sec"><h3>${t('kpis')}</h3>${list(p.kpis, 'kpis')}</section>
  <section class="case-sec two"><div><h3>${t('deliverables')}</h3>${list(p.deliverables)}</div><div><h3>${t('skills')}</h3><div class="tags">${p.skills.map(s => `<span class="tag">${esc(s)}</span>`).join('')}</div></div></section>
  <section class="case-sec"><h3>${t('results')}</h3>${res}</section>
  ${reco ? `<section class="case-sec"><h3>${t('reco')}</h3>${reco}</section>` : ''}
  <section class="case-sec"><h3>${t('limits')}</h3><p>${esc(L(p.limits))}</p></section>
  ${links ? `<section class="case-sec"><h3>${t('links')}</h3>${links}</section>` : ''}
  <div class="nav-case"><a class="btn small" href="#projet-${prev.id}">${t('prev')}</a><a class="btn small" href="#projet-${next.id}">${t('next')}</a></div>`;
}
function openCase(id) {
  const p = pById(id); if (!p || (S.hideUnfinished && !p.done)) return;
  $('#case-body').innerHTML = caseHTML(p); measure(dlg); frTypo(dlg);
  if (!dlg.open) { try { dlg.showModal(); } catch (e) { dlg.setAttribute('open', ''); } }
  dlg.scrollTop = 0;
  requestAnimationFrame(() => requestAnimationFrame(() => $('.case-hero', dlg).classList.add('in')));
}
function route() {
  const h = decodeURIComponent(location.hash || '');
  if (h.startsWith('#projet-')) openCase(h.slice(8));
  else if (dlg.open) dlg.close();
}
dlg.addEventListener('click', e => { if (e.target === dlg || e.target.closest('[data-close]')) dlg.close(); });
dlg.addEventListener('close', () => { if (location.hash.startsWith('#projet-')) { try { history.replaceState(null, '', location.pathname + location.search + '#projets'); } catch (e) {} } });
window.addEventListener('hashchange', route);

/* ---------- interactions ---------- */
$('#filters').addEventListener('click', e => {
  const b = e.target.closest('button'); if (!b) return;
  filter = b.dataset.f; $$('#filters button').forEach(x => x.setAttribute('aria-pressed', x === b));
  const cards = $$('#grid .card'), first = new Map(cards.map(c => [c, c.getBoundingClientRect()]));
  cards.forEach(c => { c.hidden = !match(pById(c.dataset.id), filter); });
  if (reduce) return;
  cards.forEach(c => {
    if (c.hidden) return; const a = first.get(c), b2 = c.getBoundingClientRect();
    c.classList.add('in');
    if (!a.width) c.animate([{ opacity: 0, transform: 'scale(.95)' }, { opacity: 1, transform: 'none' }], { duration: 420, easing: 'cubic-bezier(.2,.7,.2,1)' });
    else if (a.left !== b2.left || a.top !== b2.top) c.animate([{ transform: `translate(${a.left - b2.left}px,${a.top - b2.top}px)` }, { transform: 'none' }], { duration: 520, easing: 'cubic-bezier(.2,.7,.2,1)' });
  });
});
document.addEventListener('click', e => { const b = e.target.closest('[data-open]'); if (b) location.hash = 'projet-' + b.dataset.open; });
$('#copy-mail').addEventListener('click', () => {
  const m = plain(S.profile.email), out = $('#copied');
  const fallback = () => { const r = document.createRange(); r.selectNodeContents($('#mail-link')); const s = getSelection(); s.removeAllRanges(); s.addRange(r); out.textContent = t('copyFail'); };
  try { navigator.clipboard.writeText(m).then(() => { out.textContent = t('copied'); }, fallback); } catch (e) { fallback(); }
  setTimeout(() => { out.textContent = ''; }, 2600);
});
function tilt() {
  if (reduce || !matchMedia('(pointer:fine)').matches) return;
  $$('#grid .card').forEach(c => {
    c.addEventListener('pointermove', e => { const r = c.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5; c.style.transform = `perspective(900px) rotateX(${(-y * 5).toFixed(2)}deg) rotateY(${(x * 6).toFixed(2)}deg) translateY(-4px)`; });
    c.addEventListener('pointerleave', () => { c.style.transform = ''; });
  });
}

/* ---------- reveal on scroll ---------- */
let io = null;
if ('IntersectionObserver' in window && !reduce) {
  document.documentElement.classList.add('anim');
  io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { rootMargin: '0px 0px -8% 0px', threshold: .08 });
}
function observe(els) { els.forEach(el => io ? io.observe(el) : el.classList.add('in')); }
const secIO = 'IntersectionObserver' in window ? new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) $$('.links a').forEach(a => a.classList.toggle('on', a.getAttribute('href') === '#' + e.target.id)); }), { rootMargin: '-45% 0px -50% 0px' }) : null;
if (secIO) $$('main section[id]').forEach(s => secIO.observe(s));

/* ---------- language ---------- */
function applyLang(first) {
  document.documentElement.lang = lang;
  $$('[data-i18n]').forEach(el => { const v = I18N[lang][el.dataset.i18n]; if (typeof v === 'string') el.textContent = v; });
  $$('.lang button').forEach(b => b.setAttribute('aria-pressed', b.dataset.lang === lang));
  renderProfile(); renderFilters(); renderGrid(); renderSkills(); renderDraft();
  observe([...$$('.head'), $('.fact-row'), $('#pipe'), $('.checks'), $('.about'), ...$$('.cols>div')].filter(Boolean).map(el => { el.classList.add('rv'); return el; }));
  if (dlg.open) route();
  frTypo(document.body);
  if (!first) layoutStages();
}
// French typography: a narrow no-break space before : ; ? ! » and after «, so the sign never starts a line
function frTypo(root) {
  if (lang !== 'fr' || !root) return;
  const w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT); let n;
  while ((n = w.nextNode())) {
    const v = n.nodeValue, r = v.replace(/ ([:;?!»])/g, ' $1').replace(/« /g, '« ');
    if (r !== v) n.nodeValue = r;
  }
}
$$('.lang button').forEach(b => b.addEventListener('click', () => {
  if (b.dataset.lang === lang) return; lang = b.dataset.lang;
  try { localStorage.setItem('pf-lang', lang); } catch (e) {}
  if (reduce) { applyLang(); return; }
  document.body.classList.add('swap'); setTimeout(() => { applyLang(); document.body.classList.remove('swap'); }, 200);
}));

/* ---------- hero: signal to decision ---------- */
const cv = $('#signal'), ctx = cv.getContext('2d');
let W = 0, H = 0, gate = 0, barX = 0, t0 = performance.now(), running = true, raf = 0;
const CH = [
  { a: 16, f1: 2.1, f2: 5.3, ph: 0.0, c: '#ff8fa3' },
  { a: 12, f1: 1.6, f2: 4.1, ph: 1.7, c: '#c9a6d8' },
  { a: 18, f1: 2.7, f2: 6.2, ph: 3.1, c: '#8f7aa8' },
  { a: 10, f1: 1.3, f2: 3.7, ph: 4.4, c: '#f7eff6' }
];
const hash = n => { const s = Math.sin(n * 127.1) * 43758.5453; return s - Math.floor(s); };
const smooth = (c, u) => c.a * (Math.sin(u * c.f1 + c.ph) + .45 * Math.sin(u * c.f2 + c.ph * 2));
const noisy = (c, u, k) => { const j = Math.floor(u * 38); return smooth(c, u) + (hash(j + k * 999) - .5) * c.a * 1.5 + (hash(j * 3.1 + k) > .965 ? -c.a * 1.8 : 0); };
function layoutStages() {
  const sp = $$('.stages span'); if (!sp.length) return;
  // desired x for each stage: raw zone, the filter gate, the smoothed zone, the bars
  const want = [gate - (gate - W * (W < 641 ? .05 : .5)) * .5 - 40, gate, gate + (barX - gate) * .6, barX];
  const w = sp.map(s => s.offsetWidth || 80), gap = 12, x = [];
  want.forEach((v, i) => { x[i] = Math.max(i ? x[i - 1] + w[i - 1] + gap : 8, v); }); // no overlap
  for (let i = x.length - 1; i >= 0; i--) x[i] = Math.min(x[i], i === x.length - 1 ? W - 8 - w[i] : x[i + 1] - gap - w[i]); // stay inside
  sp.forEach((s, i) => { s.style.left = Math.max(8, x[i]) + 'px'; });
}
function size() {
  const r = cv.getBoundingClientRect(), d = Math.min(2, devicePixelRatio || 1);
  W = r.width; H = r.height; cv.width = Math.round(W * d); cv.height = Math.round(H * d); ctx.setTransform(d, 0, 0, d, 0, 0);
  const small = W < 641; gate = W * (small ? .48 : .68); barX = W * (small ? .8 : .86);
  layoutStages(); if (reduce || !running) frame(performance.now());
}
function frame(now) {
  const time = (now - t0) / 1000, reveal = reduce ? 1 : Math.min(1, time / 1.6), ease = 1 - Math.pow(1 - reveal, 3);
  ctx.clearRect(0, 0, W, H);
  const small = W < 641, top = small ? 34 : H * .16, span = small ? H - 90 : H * .56, gap = span / (CH.length - 1);
  const limit = W * ease, speed = reduce ? 0 : .55, step = small ? 3 : 2.5;
  ctx.save(); ctx.strokeStyle = 'rgba(247,239,246,.06)'; ctx.lineWidth = 1;
  for (let x = gate % 48; x < W; x += 48) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, H); ctx.stroke(); }
  ctx.restore();
  CH.forEach((c, k) => {
    const cy = top + k * gap, u0 = time * speed;
    ctx.beginPath(); ctx.lineWidth = 1.2; ctx.strokeStyle = c.c; ctx.globalAlpha = .45;
    for (let x = 0; x <= Math.min(gate, limit); x += step) { const y = cy + noisy(c, x / 140 - u0, k); x ? ctx.lineTo(x, y) : ctx.moveTo(x, y); }
    ctx.stroke();
    if (limit > gate) {
      ctx.beginPath(); ctx.lineWidth = 2.2; ctx.globalAlpha = .95;
      for (let x = gate; x <= Math.min(barX - 14, limit); x += step) { const y = cy + smooth(c, x / 140 - u0); x === gate ? ctx.moveTo(x, y) : ctx.lineTo(x, y); }
      ctx.stroke();
      const px = gate + ((time * 90 + k * 70) % Math.max(1, barX - 14 - gate));
      if (px < limit) { ctx.globalAlpha = 1; ctx.fillStyle = c.c; ctx.beginPath(); ctx.arc(px, cy + smooth(c, px / 140 - u0), 3, 0, 6.283); ctx.fill(); }
    }
    ctx.globalAlpha = 1;
  });
  ctx.save(); ctx.setLineDash([4, 6]); ctx.strokeStyle = 'rgba(255,143,163,.7)'; ctx.lineWidth = 1.2;
  ctx.beginPath(); ctx.moveTo(gate, top - 26); ctx.lineTo(gate, top + span + 26); ctx.stroke(); ctx.restore();
  const glow = .35 + .25 * Math.sin(time * 2.4); ctx.fillStyle = `rgba(255,143,163,${glow * ease})`; ctx.beginPath(); ctx.arc(gate, top - 26, 4, 0, 6.283); ctx.fill();
  if (limit >= barX) {
    const bw = Math.min(26, (W - barX - 20) / CH.length - 8), base = top + span + 24, grow = reduce ? 1 : Math.min(1, (time - 1.4) / .8);
    CH.forEach((c, k) => {
      const v = (smooth(c, barX / 140 - time * speed) / (c.a * 1.45) + 1) / 2, h = (span * .35 + v * span * .5) * Math.max(0, grow);
      const x = barX + 4 + k * (bw + 8); ctx.fillStyle = k === 0 ? '#ff8fa3' : 'rgba(143,122,168,.85)';
      ctx.beginPath(); if (ctx.roundRect) ctx.roundRect(x, base - h, bw, h, 4); else ctx.rect(x, base - h, bw, h); ctx.fill();
    });
  }
  if (!reduce && running) raf = requestAnimationFrame(frame);
}
const ro = new ResizeObserver(size); ro.observe(cv);
const heroIO = 'IntersectionObserver' in window ? new IntersectionObserver(([e]) => { const was = running; running = e.isIntersecting && !document.hidden; if (running && !was && !reduce) raf = requestAnimationFrame(frame); }) : null;
if (heroIO) heroIO.observe(cv);
document.addEventListener('visibilitychange', () => { const was = running; running = !document.hidden; if (running && !was && !reduce) raf = requestAnimationFrame(frame); });

/* name: letters rise one by one */
function splitName() {
  const h = $('.name'); if (reduce || h.querySelector('.todo')) return;
  const txt = h.textContent; h.setAttribute('aria-label', txt);
  let i = 0; // letters rise one by one; each word stays on one line
  h.innerHTML = txt.trim().split(/\s+/).map(w => `<span class="w" aria-hidden="true">${[...w].map(ch => `<span class="ch" style="animation-delay:${(.15 + i++ * .035).toFixed(3)}s">${esc(ch)}</span>`).join('')}</span>`).join(' ');
  setTimeout(() => h.classList.add('shown'), 2600); // safety net: the name is always visible, even if animations are throttled
}

/* ---------- boot ---------- */
$('#year').textContent = new Date().getFullYear();
applyLang(true); splitName(); size(); route();
if (!reduce) raf = requestAnimationFrame(frame);
}
