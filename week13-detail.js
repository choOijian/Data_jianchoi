export function week13Detail(w, { escape:e, navigation }) {
  const c=w.content, num=i=>String(i+1).padStart(2,'0'), id=i=>`week13-section-${num(i)}`;
  const p=t=>`<p>${e(t)}</p>`;
  const section=(label,body,target='')=>`<section class="detail-section"${target?` id="${target}" tabindex="-1"`:''}><h2>${e(label)}</h2><div>${body}</div></section>`;
  const img=(file,alt,cls='')=>`<figure class="week13-image ${cls}"><a href="assets/week13/${e(file)}" data-week13-image target="_blank" rel="noopener" aria-label="${e(alt)} 원본 확대"><img src="assets/week13/${e(file)}" alt="${e(alt)}" width="${c.imageSizes[file][0]}" height="${c.imageSizes[file][1]}" loading="lazy" decoding="async"></a><figcaption>클릭하여 원본 확대</figcaption></figure>`;
  const external=(url,text)=>`<a class="week13-link" href="${e(url)}" target="_blank" rel="noopener noreferrer">${e(text)}</a>`;
  const bodies=[
    `<ol class="week13-flow">${c.flow.map(([label,text],i)=>`<li><span>${num(i)} / ${e(label)}</span><p>${e(text)}</p></li>`).join('')}</ol>`,
    `<div class="week13-pages">${c.pages.map(([name,text,url,file])=>`<section><h4>${e(name)}</h4>${p(text)}${img(file,`${name} 실제 웹사이트 화면`,'week13-screen')}${external(`https://flore-kr.github.io/flore/${url}`,'VIEW PAGE ↗')}</section>`).join('')}</div>`,
    `<div class="week13-visualizations">${c.visualizations.map((v,i)=>`<section><h4><span>${num(i)} / </span>${e(v.title)}</h4>${img(v.image,v.title,'week13-viz')}<dl class="week13-definitions"><div><dt>전달하는 정보</dt><dd>${e(v.info)}</dd></div><div><dt>시각화 방식</dt><dd>${e(v.method)}</dd></div><div><dt>시각화 목적</dt><dd>${e(v.purpose)}</dd></div></dl></section>`).join('')}</div>`,
    p(c.guideText)+`<ol class="week13-improvements">${c.improvements.map((t,i)=>`<li><span>${num(i)}</span>${e(t)}</li>`).join('')}</ol>${img('flore-guide.jpg','구현된 FLOWER GUIDE 화면','week13-screen')}${external('https://flore-kr.github.io/flore/guide.html','EXPLORE FLOWER GUIDE ↗')}`,
    `<div class="week13-browser"><div class="week13-address"><span>flore-kr.github.io/flore</span>${external(c.url,'새 탭으로 열기 ↗')}</div><iframe src="${e(c.url)}" title="Flore 실제 웹사이트 미리보기" loading="lazy" allow="fullscreen" referrerpolicy="strict-origin-when-cross-origin"></iframe></div><details class="week13-fallback"><summary>미리보기가 열리지 않으면 실제 화면 보기</summary>${img('flore-home.jpg','Flore 웹사이트 미리보기 대체 화면','week13-screen')}</details>${external(c.url,'VIEW LIVE WEBSITE ↗')}`,
    `<figure class="week13-film"><video width="1920" height="1080" controls playsinline preload="metadata" poster="assets/week13/film-poster.jpg"><source src="assets/week13/flore.mp4" type="video/mp4">이 브라우저에서는 영상 재생을 지원하지 않습니다. <a href="assets/week13/flore.mp4">영상 열기</a></video><figcaption><span>FLORE — PROJECT FILM</span><span>2026</span></figcaption></figure>`,
    p('보라색 로고타입을 중심으로 실제 웹사이트 화면과 꽃 이미지를 함께 배치하여 브랜드의 정체성과 서비스의 가치를 전달하고자 했다.')+`<p class="week13-poster-copy">우리의 특별한 순간에 함께한 꽃이<br>누군가의 새로운 순간이 되도록</p>${img('poster.png','FLORE 프로젝트 포스터','week13-poster')}${external('assets/week13/poster.pdf','VIEW POSTER ↗')}`
  ];
  return `<article class="page detail week13-detail"><a class="back" href="#archive">Back to archive</a><header class="detail-header"><span>WEEK ${e(w.week)}</span><h1>${e(w.title)}</h1></header>${navigation}${section('OVERVIEW',p(c.overview))}${section('CONTENTS',`<nav class="week13-contents" aria-label="WEEK 13 목차">${c.sections.map((s,i)=>`<a href="#${id(i)}"><span>${num(i)}</span>${e(s.title)}</a>`).join('')}</nav>`)}${c.sections.map((s,i)=>section(`${num(i)} / ${s.label}`,`${i<7?`<h3>${e(s.title)}</h3>`:''}${s.description?p(s.description):''}${bodies[i]}`,id(i))).join('')}<div class="detail-next"><a href="#week/12">Week 12 / 브랜드 및 웹사이트 구체화</a><a href="#archive">Back to archive</a></div><dialog class="week13-image-dialog" aria-labelledby="week13-image-title"><div class="week13-dialog-header"><h2 id="week13-image-title">원본 이미지</h2><button type="button" data-week13-close aria-label="확대 이미지 닫기">닫기 ×</button></div><div class="week13-dialog-scroll"><img alt=""><p hidden>이미지를 불러올 수 없습니다.</p></div></dialog></article>`;
}

export function bindWeek13(app) {
  const dialog=app.querySelector('.week13-image-dialog'), image=dialog.querySelector('img'), failure=dialog.querySelector('p');
  app.querySelector('.week13-contents').addEventListener('click',event=>{
    const link=event.target.closest('a');if(!link||event.metaKey||event.ctrlKey||event.shiftKey||event.altKey)return;
    const target=app.querySelector(link.hash);if(!target)return;event.preventDefault();target.focus({preventScroll:true});target.scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});
  });
  app.querySelectorAll('[data-week13-image]').forEach(link=>link.addEventListener('click',event=>{
    if(event.metaKey||event.ctrlKey||event.shiftKey||event.altKey)return;event.preventDefault();image.hidden=false;failure.hidden=true;image.alt=link.querySelector('img').alt;dialog.querySelector('h2').textContent=image.alt;image.src=link.href;dialog.showModal();dialog.querySelector('.week13-dialog-scroll').scrollTop=0;
  }));
  dialog.querySelector('button').addEventListener('click',()=>dialog.close());
  dialog.addEventListener('click',event=>{if(event.target===dialog)dialog.close();});
  dialog.addEventListener('close',()=>image.removeAttribute('src'));
  image.addEventListener('error',()=>{image.hidden=true;failure.hidden=false;});
  const video=app.querySelector('video');
  video.addEventListener('error',()=>{video.insertAdjacentHTML('afterend','<p>영상을 불러올 수 없습니다. <a href="assets/week13/flore.mp4" target="_blank" rel="noopener">영상 원본 열기 ↗</a></p>');},{once:true});
}
