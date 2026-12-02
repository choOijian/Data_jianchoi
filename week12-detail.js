export function week12Detail(w, { escape: e, navigation }) {
  const c = w.content;
  const number = i => String(i + 1).padStart(2, '0');
  const id = i => `week12-section-${number(i)}`;
  const p = text => `<p>${e(text)}</p>`;
  const section = (label,body,target='') => `<section class="detail-section"${target ? ` id="${target}" tabindex="-1"` : ''}><h2>${e(label)}</h2><div>${body}</div></section>`;
  const image = (key,alt,cls='') => {
    const asset = c.images[key];
    return `<figure class="week12-image ${cls}"><a href="${e(asset.image)}" target="_blank" rel="noopener" data-week12-image aria-label="${e(alt)} 원본 확대"><img src="${e(asset.image)}" alt="${e(alt)}" width="${asset.width}" height="${asset.height}" loading="lazy" decoding="async"></a><figcaption>클릭하여 원본 확대</figcaption></figure>`;
  };
  const block = (i,title,body) => `<section class="week12-block"><h4><span>${number(i)} / </span>${e(title)}</h4>${body}</section>`;
  const bodies = [
    `<div class="week12-naming"><div><strong>PIUM</strong><span>기존 브랜드명</span></div><span class="week12-naming-arrow" aria-hidden="true">→</span><div><strong>Flore</strong><span>변경된 브랜드명</span></div></div>`+image('logo','Flore 로고타입','week12-logo'),
    `<div class="week12-strategies">${c.strategies.map(strategy=>`<section><span>${e(strategy.label)}</span><h4>${e(strategy.title)}</h4><ol>${strategy.steps.map((step,i)=>`<li>${i ? '<span class="week12-down-arrow" aria-hidden="true">↓</span>' : ''}${e(step)}</li>`).join('')}</ol></section>`).join('')}</div>${p(c.strategyNote)}`,
    `<ol class="week12-content-flow">${c.flow.map(([label,title,items],i)=>`<li><span>${number(i)} / ${e(label)}</span><h4>${e(title)}</h4><ul>${items.map(text=>`<li>${e(text)}</li>`).join('')}</ul></li>`).join('')}</ol><div class="week12-table" tabindex="0" role="region" aria-label="웹사이트 상세 콘텐츠 설계"><table><thead><tr><th scope="col">섹션</th><th scope="col">주요 정보 및 시각화 방식</th></tr></thead><tbody>${c.contentTable.map(([name,text])=>`<tr><th scope="row">${e(name)}</th><td>${e(text)}</td></tr>`).join('')}</tbody></table></div>${image('content-plan','웹사이트 상세 콘텐츠 기획안','week12-plan')}`,
    block(0,'주요 콘텐츠 구성',`<ol class="week12-guide-contents">${c.guideContents.map(([name,text],i)=>`<li><span>${number(i)}</span><h5>${e(name)}</h5>${p(text)}</li>`).join('')}</ol>`)+
    block(1,'핵심 인터랙션',`<h5>시간에 따른 꽃의 변화</h5>${p(c.guideInteraction)}<ol class="week12-guide-stages">${c.guideStages.map(([time,title])=>`<li><span>${e(time)}</span><strong>${e(title)}</strong></li>`).join('')}</ol>${image('flower-guide','카네이션의 개화 단계별 플라워 가이드 스케치 3개 화면','week12-guide-screens')}`)+
    block(2,'추가 활용 경험',c.guideExperience.map(p).join('')),
    `<div class="week12-prototype"><h4>${e(c.prototype.title)}</h4>${p(c.prototype.subtitle)}<a href="${e(c.prototype.url)}" target="_blank" rel="noopener noreferrer">VIEW PROTOTYPE ↗</a></div>`,
    `<h3 class="week12-observation">${e(c.observation.statement)}</h3>${p(c.observation.description)}`
  ];
  return `<article class="page detail week12-detail"><a class="back" href="#archive">Back to archive</a><header class="detail-header"><span>WEEK ${e(w.week)}</span><h1>${e(w.title)}</h1></header>${navigation}
    ${section('OVERVIEW',p(c.overview))}
    ${section('CONTENTS',`<nav class="week12-contents" aria-label="WEEK 12 목차">${c.sections.map((s,i)=>`<a href="#${id(i)}"><span>${number(i)}</span>${e(s.title)}</a>`).join('')}</nav>`)}
    ${c.sections.map((s,i)=>section(`${number(i)} / ${s.label}`,`${i<5 ? `<h3>${e(s.title)}</h3>` : ''}${s.description ? p(s.description) : ''}${bodies[i]}`,id(i))).join('')}
    <div class="detail-next"><a href="#week/11">Week 11 / 시각 시스템 확장</a><a href="#week/13">Week 13 / 프로토타입 수정보완</a></div>
    <dialog class="week12-image-dialog" aria-labelledby="week12-image-title"><div class="week12-dialog-header"><h2 id="week12-image-title">원본 이미지</h2><button type="button" data-week12-close aria-label="확대 이미지 닫기">닫기 ×</button></div><div class="week12-dialog-scroll"><img alt=""><p hidden>이미지를 불러올 수 없습니다.</p></div></dialog>
  </article>`;
}

export function bindWeek12(app) {
  const dialog = app.querySelector('.week12-image-dialog');
  const largeImage = dialog.querySelector('img');
  const failure = dialog.querySelector('.week12-dialog-scroll p');
  app.querySelector('.week12-contents').addEventListener('click', event => {
    const link=event.target.closest('a');
    if(!link || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    const target=app.querySelector(link.hash);
    if(!target) return;
    event.preventDefault();target.focus({preventScroll:true});
    target.scrollIntoView({behavior:window.matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});
  });
  app.querySelectorAll('a[data-week12-image]').forEach(link=>link.addEventListener('click',event=>{
    if(event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    largeImage.hidden=false;failure.hidden=true;
    largeImage.alt=link.querySelector('img').alt;
    dialog.querySelector('h2').textContent=largeImage.alt;
    largeImage.src=link.href;dialog.showModal();
    dialog.querySelector('.week12-dialog-scroll').scrollTop=0;
  }));
  dialog.querySelector('[data-week12-close]').addEventListener('click',()=>dialog.close());
  dialog.addEventListener('click',event=>{if(event.target===dialog)dialog.close();});
  dialog.addEventListener('close',()=>largeImage.removeAttribute('src'));
  largeImage.addEventListener('error',()=>{largeImage.hidden=true;failure.hidden=false;});
  app.querySelectorAll('.week12-image img').forEach(img=>img.addEventListener('error',()=>{img.closest('figure').hidden=true;}));
}
