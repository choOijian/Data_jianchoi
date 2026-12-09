import { week14Detail, bindWeek14 } from './week14-detail.js?v=20261209-final14';
import { week13Detail, bindWeek13 } from './week13-detail.js?v=20261202-results';
import { week12Detail, bindWeek12 } from './week12-detail.js?v=20261202-refinement';
import { week11Detail } from './week11-detail.js?v=20261119-comparison-table';
import { week10Detail } from './week10-detail.js?v=20261111-single-benchmark';
import { weeks } from './weeks.js?v=20261209-final14';
import { profile } from './profile.js';
import { projects, projectIntroduction } from './projects.js?v=20261015-intro';
import { weekNavigation } from './week-navigation.js?v=20261209-weeks14';
const app = document.querySelector('#app');
let disposeDetail = () => {};
const escape = value => String(value ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const tags = values => `<span class="tags">${values.map(escape).join(' / ')}</span>`;
const year = item => escape(item.year || '2026');
const title = text => `<h1 class="page-title"><a href="#" aria-label="${text} — Home">${text}</a></h1>`;
function contact(value, placeholder, email = false) {
  if (!value) return `<span class="placeholder">${placeholder}</span>`;
  let href;
  if (email && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) href = `mailto:${value}`;
  else if (!email) { try { const url = new URL(value); if (['https:', 'http:'].includes(url.protocol)) href = url.href; } catch {} }
  return href ? `<a href="${escape(href)}"${email ? '' : ' target="_blank" rel="noopener noreferrer"'}>${escape(!email && value === profile.instagram ? new URL(value).pathname.split('/').filter(Boolean)[0] : value)}</a>` : `<span>${escape(value)}</span>`;
}
const identity = () => `<p>${escape(profile.name)}<br>${escape(profile.field)}<br>${escape(profile.university)}<br>${escape(profile.studentId || '[학번 입력]')}</p>`;
function home() {
  app.innerHTML = `<section class="home"><h1 class="home-title">JIAN<br>ARCHIVE</h1><div class="home-information"><section><h2>ABOUT</h2>${identity()}</section><section><h2>CONTACT</h2><p>Email<br>${contact(profile.email, '[이메일 입력]', true)}</p><p>Instagram<br>${contact(profile.instagram, '[선택 입력]')}</p></section></div></section>`;
}
function archive() {
  const navigation = weekNavigation(weeks).replace(/aria-label="Week (10|11|12|13|14)"/g, (_, number) => {
    const label = escape(weeks.find(w => w.week === number).title);
    return `aria-label="Week ${number}: ${label}" title="${label}"`;
  });
  app.innerHTML = `<section class="page archive-page"><div class="archive-container">${title('ARCHIVE')}${navigation}<figure class="archive-week14"><a href="#week/14" aria-label="WEEK 14 최종 발표 및 과제전"><img src="assets/week14/presentation-cover.jpg" alt="" width="1800" height="1013"><figcaption><span>WEEK 14</span>최종 발표 및 과제전</figcaption></a></figure></div><footer class="archive-footer"><span>DATA VISUALIZATION &amp; INFORMATION DESIGN II</span><span>2026</span></footer></section>`;
}

function work() {
  const p = projectIntroduction;
  app.innerHTML = `<article class="page detail project-introduction"><header class="detail-header"><h1>${escape(p.title)}</h1><p class="project-subtitle">${escape(p.subtitle)}</p></header><section class="detail-section"><h2>OVERVIEW</h2><p>${escape(p.overview)}</p></section></article>`;
}
function about() {
  app.innerHTML = `<section class="page about-page">${title('ABOUT')}<div class="about-information"><div>${identity()}<p>${escape(profile.location)}</p></div><div><p>Email<br>${contact(profile.email, '[이메일 입력]', true)}</p><p>Instagram<br>${contact(profile.instagram, '[선택 입력]')}</p><p>Portfolio<br>${contact(profile.portfolio, '[포트폴리오 주소 입력]')}</p></div></div></section>`;
}
function detail(w) {
  if (w.content.layout === 'final-outcomes') {
    app.innerHTML = week14Detail(w, { escape, navigation: weekNavigation(weeks, w.week) });
    disposeDetail = bindWeek14(app, w);
    return;
  }
  if (w.content.layout === 'implemented-website') {
    app.innerHTML = week13Detail(w, { escape, navigation: weekNavigation(weeks, w.week) });
    bindWeek13(app);
    return;
  }
  if (w.content.layout === 'brand-website-refinement') {
    app.innerHTML = week12Detail(w, { escape, navigation: weekNavigation(weeks, w.week) });
    bindWeek12(app);
    return;
  }
  if (w.content.layout === 'visual-system') {
    app.innerHTML = week11Detail(w, { escape, navigation: weekNavigation(weeks, w.week) });
    app.querySelector('.week11-contents').addEventListener('click', event => {
      const link = event.target.closest('a');
      if (!link || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      const target = app.querySelector(link.hash);
      if (!target) return;
      event.preventDefault();
      target.focus({ preventScroll: true });
      target.scrollIntoView({ behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' });
    });
    app.querySelectorAll('.week11-image img').forEach(img => img.addEventListener('error', () => { img.closest('figure').hidden = true; }));
    return;
  }
  if (w.content.layout === 'title-only') {
    app.innerHTML = `<article class="page detail"><a class="back" href="#archive">Back to archive</a><header class="detail-header"><span>WEEK ${escape(w.week)}</span><h1>${escape(w.title)}</h1></header>${weekNavigation(weeks, w.week)}</article>`;
    return;
  }
  if (w.content.layout === 'information-direction') {
    app.innerHTML = week10Detail(w, { escape, navigation: weekNavigation(weeks, w.week) });
    app.querySelector('.week10-contents').addEventListener('click', event => {
      const link = event.target.closest('a');
      if (!link || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      const target = app.querySelector(link.hash);
      if (!target) return;
      event.preventDefault();
      target.focus({ preventScroll: true });
      target.scrollIntoView({ behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' });
    });
    return;
  }
  if (w.content.layout === 'service-direction') { serviceDirectionDetail(w); return; }
  if (w.content.layout === 'editorial-sections') { editorialSectionsDetail(w); return; }
  if (w.content.layout === 'visual-direction') { visualDirectionDetail(w); return; }
  if (w.content.layout === 'data-analysis') { dataAnalysisDetail(w); return; }
  if (w.content.layout === 'data-collection') { dataCollectionDetail(w); return; }
  if (w.content.layout === 'research-benchmark') { researchDetail(w); return; }
  if (w.content.layout === 'topic-exploration') { topicDetail(w); return; }
  const c = w.content; const next = weeks[(weeks.indexOf(w)+1)%weeks.length];
  app.innerHTML = `<article class="page detail"><a class="back" href="#archive">Back to archive</a><header class="detail-header"><span>WEEK ${escape(w.week)}</span><h1>${escape(w.title)}</h1></header>${weekNavigation(weeks, w.week)}<img class="detail-lead" src="${escape(w.thumbnail)}" alt="${escape(w.title)} 대표 이미지"><section class="detail-section"><h2>Overview</h2><p>${escape(c.overview)}</p></section><section class="detail-section"><h2>Process</h2><div class="process-images">${c.process.map(p => `<figure><img src="${escape(p.image)}" alt="${escape(p.caption)}" loading="lazy"><figcaption>${escape(p.caption)}</figcaption></figure>`).join('')}</div></section><section class="detail-section"><h2>Topics</h2>${tags(c.topics)}</section><section class="detail-section"><h2>Insight</h2><p>${escape(c.insight)}</p></section><section class="detail-section"><h2>Reflection</h2><p>${escape(c.reflection)}</p></section><div class="detail-next"><a href="#archive">All weeks</a><a href="#week/${encodeURIComponent(next.week)}">Week ${escape(next.week)} / ${escape(next.title)}</a></div></article>`;
}
// Add future sections through content.sections without changing the layout.
function editorialSectionsDetail(w) {
  const previous = weeks[weeks.indexOf(w) - 1];
  app.innerHTML = `<article class="page detail"><a class="back" href="#archive">Back to archive</a><header class="detail-header"><span>WEEK ${escape(w.week)}</span><h1>${escape(w.title)}</h1></header>${weekNavigation(weeks, w.week)}${w.content.sections.map(section => `<section class="detail-section"><h2>${escape(section.label)}</h2><div>${section.title ? `<h3>${escape(section.title)}</h3>` : ''}<p>${escape(section.description)}</p></div></section>`).join('')}${w.content.strategy ? `<section class="detail-section week07-strategy"><h2>${escape(w.content.strategy.label)}</h2><div><h3>${escape(w.content.strategy.title)}</h3><p>${escape(w.content.strategy.description)}</p><ol class="week07-strategy-index">${w.content.strategy.items.map(([number, title, description]) => `<li><span>${escape(number)} /</span><span>${escape(title)}</span><span>${escape(description)}</span></li>`).join('')}</ol></div></section>` : ''}${w.content.slides?.length ? `<div class="week07-slides${w.week === '08' ? ' week08-slides' : ''}">${w.content.slides.map((src, index) => `<figure><img src="${escape(new URL(src, import.meta.url).href)}" alt="WEEK ${escape(w.week)} 발표 슬라이드 ${String(index + 1).padStart(2, '0')}" width="3200" height="1800" loading="${index === 0 ? 'eager' : 'lazy'}" fetchpriority="${index === 0 ? 'high' : 'auto'}" decoding="async"></figure>`).join('')}</div>` : ''}<div class="detail-next">${previous ? `<a href="#week/${encodeURIComponent(previous.week)}">Week ${escape(previous.week)} / ${escape(previous.title)}</a>` : ''}<a href="#archive">All weeks</a></div></article>`;
}
function researchMaterial(data) {
  if (!data) return '';
  return `<div class="week09-research-material"><h4>DATA RESEARCH / 심층 조사 자료</h4><button class="week09-research-preview" type="button" data-research-open aria-label="심층 조사 자료 전체 확대" aria-haspopup="dialog"><img src="${escape(data.image)}" alt="꽃 소유권과 처리 구조 심층 조사 자료" width="3165" height="29891" loading="lazy"><span class="research-image-error" hidden>자료 이미지를 불러오지 못했습니다.</span></button><button type="button" class="week09-research-link" data-research-open aria-haspopup="dialog">전체 자료 보기 ↗</button><p class="week09-research-caption">${escape(data.caption)}</p><dialog class="week09-research-dialog" aria-labelledby="research-dialog-title"><header><h2 id="research-dialog-title">심층 조사 자료</h2><button type="button" data-research-close aria-label="심층 조사 자료 닫기">닫기 ×</button></header><div class="week09-research-scroll" tabindex="0" aria-label="전체 조사 자료 스크롤"><img data-full-research data-src="${escape(data.image)}" alt="꽃의 소유권, 처리 방식, 재사용 조건 및 운영 사례 전체 조사 자료"><p class="research-image-error" hidden>자료 이미지를 불러오지 못했습니다. 잠시 후 다시 시도해 주세요.</p></div></dialog></div>`;
}
function bindResearchMaterial() {
  const material = app.querySelector('.week09-research-material');
  if (!material) return;
  const dialog = material.querySelector('dialog');
  const full = material.querySelector('[data-full-research]');
  let trigger;
  material.querySelectorAll('img').forEach(img => {
    const failed = () => { img.hidden = true; img.parentElement.querySelector('.research-image-error').hidden = false; };
    img.addEventListener('error', failed);
    if (img.complete && img.hasAttribute('src') && !img.naturalWidth) failed();
  });
  material.querySelectorAll('[data-research-open]').forEach(button => button.addEventListener('click', () => {
    trigger = button;
    if (!full.hasAttribute('src')) full.src = full.dataset.src;
    dialog.showModal();
    material.querySelector('.week09-research-scroll').scrollTop = 0;
  }));
  material.querySelector('[data-research-close]').addEventListener('click', () => dialog.close());
  dialog.addEventListener('close', () => trigger?.focus());
}
function serviceDirectionDetail(w) {
  const c = w.content;
  const section = (label, html, cls = '') => `<section class="detail-section ${cls}"><h2>${escape(label)}</h2><div>${html}</div></section>`;
  const heading = data => `<h3>${escape(data.title)}</h3><p>${escape(data.description)}</p>`;
  const numbered = items => `<ol class="week09-list">${items.map((item, i) => `<li><span>${String(i + 1).padStart(2, '0')}</span><div>${Array.isArray(item) ? `<h4>${escape(item[0])}</h4><p>${escape(item[1])}</p>` : escape(item)}</div></li>`).join('')}</ol>`;
  const previous = weeks[weeks.indexOf(w) - 1];
  const personas = a => {
    const labels = [
      ['01 / PRIMARY PERSONA', '신부', '김서연, 29세'],
      ['02 / SECONDARY PERSONA', '하객', '박현우, 32세'],
      ['03 / PARTNER PERSONA', '플로리스트', '정유진, 42세']
    ];
    return `<section class="detail-section week09-persona-section"><h2>${escape(a.label)}</h2><div>${heading(a)}</div><div class="week09-personas">${a.images.map((image, i) => `<div class="week09-persona-row"><div class="week09-persona-label"><span>${escape(labels[i][0])}</span><h4>${escape(labels[i][1])}</h4><p>${escape(labels[i][2])}</p></div><figure class="week09-artifact"><a href="${escape(image.original)}" target="_blank" rel="noopener" aria-label="${escape(image.alt)} 원본 크게 보기"><img src="${escape(image.image)}" alt="${escape(image.alt)}" width="${image.width}" height="${image.height}" loading="lazy" decoding="async"></a></figure></div>`).join('')}</div><div class="week09-persona-end"><p class="week09-persona-caption">클릭하여 원본 크게 보기</p>${a.caption ? `<p>${escape(a.caption)}</p>` : ''}</div></section>`;
  };

  app.innerHTML = `<article class="page detail week09-detail"><a class="back" href="#archive">Back to archive</a><header class="detail-header"><span>WEEK ${escape(w.week)}</span><h1>${escape(w.title)}</h1></header>${weekNavigation(weeks, w.week)}${section('OVERVIEW', `<p>${escape(c.overview)}</p>`, 'week09-overview')}${section('01 / FEEDBACK', heading(c.feedback) + numbered(c.feedback.items))}${section('02 / RESEARCH', heading(c.research) + numbered(c.research.items) + researchMaterial(c.research.material) + `<div class="week09-key-findings"><h4>KEY FINDINGS</h4><h3>조사에서 확인한 핵심 조건</h3><p>문헌·사례·데이터 조사 결과를 해석한 설계 고려사항이며, 실제 계약과 현장 조건에 따라 확인이 필요하다.</p>${numbered(c.research.keyFindings)}</div>` + `<h4 class="week09-insight-label">INSIGHT</h4><p class="week09-insight">${escape(c.research.insight)}</p>`)}${c.artifacts.map(a => a.images ? personas(a) : section(a.label, heading(a) + (a.before ? numbered(a.before) : '') + (a.images ? personas(a) : `<figure class="week09-artifact${a.readable ? ' week09-readable' : ''}"><div class="week09-image-scroll" tabindex="0" aria-label="${escape(a.alt)} 가로 스크롤"><a href="${escape(a.original)}" target="_blank" rel="noopener" aria-label="${escape(a.alt)} 원본 크게 보기"><img src="${escape(a.image)}" alt="${escape(a.alt)}" width="${a.width}" height="${a.height}" loading="lazy" decoding="async"></a></div><figcaption>클릭하여 원본 크게 보기${a.readable ? ' · 작은 화면에서는 좌우로 스크롤할 수 있습니다.' : ''}${a.caption ? `<p>${escape(a.caption)}</p>` : ''}</figcaption></figure>`) + (a.roles ? numbered(a.roles) : '') + (a.note ? `<p class="week09-note">${escape(a.note)}</p>` : ''))).join('')}${section('09 / OBSERVATION', `<h3 class="week09-observation">${escape(c.observation.statement)}</h3><p>${escape(c.observation.description)}</p>`)}<div class="detail-next"><a href="#week/${escape(previous.week)}">Week ${escape(previous.week)} / ${escape(previous.title)}</a><a href="#archive">All weeks</a></div></article>`;
  bindResearchMaterial();
}
function topicDetail(w) {
  const c = w.content;
  const next = weeks[(weeks.indexOf(w) + 1) % weeks.length];
  app.innerHTML = `<article class="page detail week02-detail"><a class="back" href="#archive">Back to archive</a><header class="detail-header"><span>WEEK ${escape(w.week)}</span><h1>${escape(w.title)}</h1></header>${weekNavigation(weeks, w.week)}<section class="detail-section"><h2>OVERVIEW</h2><p>${escape(c.overview)}</p></section><section class="detail-section week02-topic"><h2>TOPIC</h2><div><h3>${escape(c.topic.title)}</h3><p>${escape(c.topic.description)}</p></div></section><div class="week02-photos">${c.process.map(p => `<figure><img src="${escape(p.image)}" width="${p.width}" height="${p.height}" alt="${escape(p.caption)}"><figcaption>${escape(p.caption)}</figcaption></figure>`).join('')}</div><section class="detail-section"><h2>ISSUE CATEGORIES</h2><div class="week02-categories">${c.issueCategories.map(category => `<div><h3>${escape(category.title)}</h3><p>${category.issues.map(escape).join(' · ')}</p></div>`).join('')}</div></section><section class="detail-section week02-observation"><h2>OBSERVATION</h2><p>${escape(c.observation)}</p></section><div class="detail-next"><a href="#archive">All weeks</a><a href="#week/${encodeURIComponent(next.week)}">Week ${escape(next.week)} / ${escape(next.title)}</a></div></article>`;
}
const researchFigure = data => data.image ? `<figure class="week03-research-image"><img src="${escape(data.image)}" alt="${escape(data.caption)}"><figcaption>${escape(data.caption)}</figcaption></figure>` : '';
function researchDetail(w) {
  const c = w.content;
  const next = weeks[(weeks.indexOf(w) + 1) % weeks.length];
  app.innerHTML = `<article class="page detail week03-detail"><a class="back" href="#archive">Back to archive</a><header class="detail-header"><span>WEEK ${escape(w.week)}</span><h1>${escape(w.title)}</h1></header>${weekNavigation(weeks, w.week)}<section class="detail-section"><h2>OVERVIEW</h2><p>${escape(c.overview)}</p></section><section class="detail-section"><h2>TOPIC</h2><div><h3>${escape(c.topic.title)}</h3><p>${escape(c.topic.description)}</p></div></section><section class="detail-section"><h2>RESEARCH</h2><div><h3>${escape(c.research.title)}</h3><p>${escape(c.research.description)}</p><h4>KEY FINDINGS</h4><div class="week03-findings">${c.research.items.map(item => `<p><span>${escape(item.title)}</span> ${escape(item.description)}</p>`).join('')}</div></div></section>${researchFigure(c.research)}<section class="detail-section"><h2>BENCHMARKING</h2><div><h3>${escape(c.benchmarking.title)}</h3><p>${escape(c.benchmarking.description)}</p><h4>KEY FEATURES</h4><p>${escape(c.benchmarking.features)}</p></div></section>${researchFigure(c.benchmarking)}<section class="detail-section week03-observation"><h2>OBSERVATION</h2><div><h3>${escape(c.observation.question)}</h3>${c.observation.paragraphs.map(p => `<p>${escape(p)}</p>`).join('')}</div></section><div class="detail-next"><a href="#archive">All weeks</a><a href="#week/${encodeURIComponent(next.week)}">Week ${escape(next.week)} / ${escape(next.title)}</a></div></article>`;
}
function focusResearchSection(focus) {
  if (!focus) return '';
  return `<section class="detail-section week04-focus"><h2>FOCUS RESEARCH</h2><div><h3>${escape(focus.title)}</h3><p>${escape(focus.description)}</p><div class="focus-groups">${focus.groups.map(group => `<section class="focus-group"><h4>${escape(group.title)}</h4><p class="focus-subtitle">${escape(group.subtitle)}</p><p>${escape(group.description)}</p><h5>KEY DATA</h5><dl class="focus-data">${group.data.map(item => `<div><dt>${escape(item.label)}</dt><dd>${escape(item.value)}${item.change ? `<span>${escape(item.change)}</span>` : ''}</dd></div>`).join('')}</dl><div class="focus-insight"><h5>INSIGHT</h5><p>${escape(group.insight)}</p></div></section>`).join('')}</div></div></section>`;
}
function dataCollectionDetail(w) {
  const c = w.content;
  const next = weeks[(weeks.indexOf(w) + 1) % weeks.length];
  const figure = (data, wide = false) => data.image ? `<figure class="week04-image${wide ? ' week04-image-wide' : ''}"><img src="${escape(data.image)}" alt="${escape(data.caption)}"><figcaption>${escape(data.caption)}</figcaption></figure>` : '';
  app.innerHTML = `<article class="page detail week04-detail"><a class="back" href="#archive">Back to archive</a><header class="detail-header"><span>WEEK ${escape(w.week)}</span><h1>${escape(w.title)}</h1></header>${weekNavigation(weeks, w.week)}<section class="detail-section"><h2>OVERVIEW</h2><p>${escape(c.overview)}</p></section><section class="detail-section"><h2>5 WHY</h2><div><h3>${escape(c.fiveWhy.title)}</h3><div class="week04-steps"><div><h4>Problem</h4><p>${escape(c.fiveWhy.problem)}</p></div>${c.fiveWhy.questions.map(q=>`<div><h4>${escape(q.label)}</h4><p>${escape(q.question)}<br>→ ${escape(q.answer)}</p></div>`).join('')}<div><h4>ROOT CAUSE</h4><p>${escape(c.fiveWhy.rootCause)}</p></div></div></div></section>${figure(c.fiveWhy)}<section class="detail-section"><h2>DATA COLLECTION</h2><div><h3>${escape(c.collection.title)}</h3><p>${escape(c.collection.description)}</p><div class="week04-data">${c.collection.items.map(item=>`<div><h4>${escape(item.title)}</h4><p>${escape(item.description)}</p></div>`).join('')}</div></div></section>${figure(c.collection, true)}${focusResearchSection(c.focusResearch)}<section class="detail-section week04-observation"><h2>OBSERVATION</h2><div><h3>${escape(c.observation.question)}</h3><p>${escape(c.observation.description)}</p></div></section><div class="detail-next"><a href="#archive">All weeks</a><a href="#week/${encodeURIComponent(next.week)}">Week ${escape(next.week)} / ${escape(next.title)}</a></div></article>`;
}
function dataAnalysisDetail(w) {
  const c = w.content;
  const next = weeks[(weeks.indexOf(w) + 1) % weeks.length];
  const textSection = (label, data, extra = '') => `<section class="detail-section"><h2>${label}</h2><div><h3>${escape(data.title)}</h3><p>${escape(data.description)}</p>${extra}</div></section>`;
  const figure = data => `<figure class="week05-image"><img src="${escape(data.image)}" alt="${escape(data.caption)}"><figcaption>${escape(data.caption)}</figcaption></figure>`;
  app.innerHTML = `<article class="page detail week05-detail"><a class="back" href="#archive">Back to archive</a><header class="detail-header"><span>WEEK ${escape(w.week)}</span><h1>${escape(w.title)}</h1></header>${weekNavigation(weeks, w.week)}<section class="detail-section"><h2>OVERVIEW</h2><p>${escape(c.overview)}</p></section>${textSection('DATA CLASSIFICATION', c.classification)}${figure(c.classification)}${textSection('SCOPE REFINEMENT', c.scope, `<p class="week05-transition">${escape(c.scope.transition)}</p>`)}${textSection('FURTHER RESEARCH', c.furtherResearch, `<ul class="week05-directions">${c.furtherResearch.directions.map(item=>`<li>${escape(item)}</li>`).join('')}</ul>`)}${textSection('RECLASSIFICATION', c.reclassification)}${figure(c.reclassification)}<section class="detail-section week05-observation"><h2>OBSERVATION</h2><div><h3>${escape(c.observation.question)}</h3><p>${escape(c.observation.description)}</p></div></section><div class="detail-next"><a href="#archive">All weeks</a><a href="#week/${encodeURIComponent(next.week)}">Week ${escape(next.week)} / ${escape(next.title)}</a></div></article>`;
}
function visualDirectionDetail(w) {
  const c = w.content;
  const index = weeks.indexOf(w);
  const previous = weeks[index - 1];
  const next = weeks[(index + 1) % weeks.length];
  const flow = items => `<p class="week06-flow">${items.map(escape).join(' → ')}</p>`;
  const vertical = items => `<div class="week06-vertical">${items.map(item=>`<div>${escape(item)}</div>`).join('<span aria-hidden="true">↓</span>')}</div>`;
  const section = (label, body, extra = '') => `<section class="detail-section ${extra}"><h2>${label}</h2><div>${body}</div></section>`;
  const heading = data => `<h3>${escape(data.title)}</h3><p>${escape(data.description)}</p>`;
  app.innerHTML = `<article class="page detail week06-detail"><a class="back" href="#archive">Back to archive</a><header class="detail-header"><span>WEEK ${escape(w.week)}</span><h1>${escape(w.title)}</h1></header>${weekNavigation(weeks, w.week)}${section('OVERVIEW', `<p>${escape(c.overview)}</p>${flow(c.process)}`)}${section('DATA STRUCTURE', `${heading(c.structure)}<ul class="week06-criteria">${c.structure.criteria.map(t=>`<li>${escape(t)}</li>`).join('')}</ul>`)}${section('DATA CLASSIFICATION', `${heading(c.classification)}<ul class="week06-criteria">${c.classification.criteria.map(t=>`<li>${escape(t)}</li>`).join('')}</ul>`)}${c.structure.image ? `<figure class="week06-image week06-classification-image"><img src="${escape(c.structure.image)}" alt="${escape(c.classification.caption)}"><figcaption>${escape(c.classification.caption)}</figcaption></figure>` : ''}${section('FROM CLASSIFICATION TO CONNECTION', `<p>${escape(c.classification.transition)}</p>`)}${section('RELATION MAPPING', heading(c.mapping))}${section('01', `<h3 class="week06-question">${escape(c.together.title)}</h3><div class="week06-relations">${c.together.relations.map((r,i)=>`<section><h4>RELATION ${String(i+1).padStart(2,'0')}</h4><h3>${escape(r.title)}</h3><p>${escape(r.description)}</p>${flow(r.flow)}</section>`).join('')}</div>`)}${section('02', `<h3 class="week06-question">${escape(c.repeating.title)}</h3><p>${escape(c.repeating.description)}</p><div class="week06-stages">${c.repeating.stages.map(stage=>`<div><h4>${escape(stage.title)}</h4><p>${escape(stage.end)}</p><span class="week06-down" aria-hidden="true">↓</span><p>${escape(stage.result)}</p></div>`).join('')}</div><p class="week06-statement">${escape(c.repeating.statement)}</p>`)}${section('03', `<h3 class="week06-question">${escape(c.standout.title)}</h3><p>${escape(c.standout.description)}</p><dl class="week06-lifetimes">${c.standout.lifetimes.map(l=>`<div><dt>${escape(l.title)}</dt><dd>${escape(l.description)}</dd></div>`).join('')}</dl><p class="week06-statement">${escape(c.standout.statement)}</p>`)}${section('FINDINGS', `${heading(c.findings)}${flow(c.findings.process)}<ol class="week06-findings">${c.findings.items.map((f,i)=>`<li><span>${String(i+1).padStart(2,'0')}</span><p>${escape(f)}</p></li>`).join('')}</ol>`)}${section('SO WHAT?', `<h4>${escape(c.soWhat.question)}</h4><h3 class="week06-key">${escape(c.soWhat.statement)}</h3><p>${escape(c.soWhat.description)}</p>`, 'week06-turn')}${section('KEY STRUCTURE', vertical(c.keyStructure))}${section('KEY FINDING', `<h3 class="week06-key">${escape(c.keyFinding.statement)}</h3><p>${escape(c.keyFinding.description)}</p>`, 'week06-turn')}<div class="detail-next">${previous ? `<a href="#week/${encodeURIComponent(previous.week)}">Week ${escape(previous.week)} / ${escape(previous.title)}</a>` : '<a href="#archive">All weeks</a>'}<a href="#week/${encodeURIComponent(next.week)}">Week ${escape(next.week)} / ${escape(next.title)}</a></div></article>`;
}
function projectDetail(p) {
  app.innerHTML = `<article class="page detail"><a class="back" href="#work">Back to projects</a><header class="detail-header"><span>${escape(p.category)}</span><h1>${escape(p.title)}</h1><span>${year(p)}</span></header><img class="detail-lead" src="${escape(p.thumbnail)}" alt="${escape(p.title)}"><div class="project-content">${p.description ? `<p>${escape(p.description)}</p>` : ''}${(p.images || []).map(i=>`<figure><img src="${escape(i.image)}" alt="${escape(i.caption || p.title)}" loading="lazy">${i.caption ? `<figcaption>${escape(i.caption)}</figcaption>`:''}</figure>`).join('')}</div></article>`;
}
function route() {
  disposeDetail();
  disposeDetail = () => {};
  const sectionLink = /^(?:#week10-section-0[1-8]|#week11-section-0[1-5]|#week12-section-0[1-6]|#week13-section-0[1-8]|#week14-section-0[1-3])$/.test(location.hash) ? location.hash : '';
  const hash = sectionLink ? sectionLink.split('-')[0].replace('#week', '#week/') : location.hash;
  let page = 'home'; let pageTitle = 'JIAN ARCHIVE';
  if(hash === '#archive'){archive();page='archive';pageTitle='ARCHIVE';}
  else if(hash === '#work'){work();page='work';pageTitle='PROJECT';}
  else if(hash === '#about'){about();page='about';pageTitle='ABOUT';}
  else if(hash.startsWith('#week/')){const w=weeks.find(w=>hash===`#week/${encodeURIComponent(w.week)}`);if(w){detail(w);page='archive';pageTitle=`Week ${w.week} — ${w.title}`;}else home();}
  else if(hash.startsWith('#project/')){const p=projects.find(p=>hash===`#project/${encodeURIComponent(p.id)}`);if(p){projectDetail(p);page='work';pageTitle=p.title;}else home();}
  else home();
  document.title = pageTitle === 'JIAN ARCHIVE' ? pageTitle : `${pageTitle} | JIAN ARCHIVE`;
  document.body.dataset.page=page;
  document.querySelectorAll('.navigation nav a').forEach(a=>{if(a.hash===`#${page}`)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current');});
  if (sectionLink) app.querySelector(sectionLink)?.scrollIntoView();
  else window.scrollTo({top:0,behavior:'instant'});
}
window.addEventListener('hashchange',route);route();
