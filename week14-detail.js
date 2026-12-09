export function week14Detail(w, { escape:e, navigation }) {
  const c=w.content, p=c.presentation;
  const section=(label,body,id='')=>`<section class="detail-section"${id?` id="${id}"`:''}><h2>${e(label)}</h2><div>${body}</div></section>`;
  const viewer=`<h3>최종 발표 자료</h3><div class="week14-pdf" tabindex="0" role="region" aria-label="최종 발표 슬라이드 뷰어"><div class="week14-pdf-toolbar"><span>FLORE / FINAL PRESENTATION</span><div><button type="button" data-fullscreen aria-label="발표 자료 전체 화면 보기">전체 화면 ↗</button></div></div><div class="week14-pdf-stage" style="aspect-ratio:${p.width}/${p.height}" aria-busy="true"><img class="week14-cover" src="${e(p.cover)}" alt="Flore 최종 발표 첫 페이지" width="1800" height="1013"><canvas role="img" aria-label="발표 슬라이드 1 / 62" hidden></canvas></div><div class="week14-pdf-controls"><button type="button" data-prev aria-label="이전 슬라이드" disabled>← 이전</button><label><input type="number" data-page min="1" max="${p.pages}" value="1" aria-label="현재 슬라이드 페이지" disabled><span> / <span data-total>${p.pages}</span></span></label><button type="button" data-next aria-label="다음 슬라이드" disabled>다음 →</button></div><p class="week14-pdf-status" role="status" aria-live="polite">발표 자료를 불러오는 중…</p><p class="week14-pdf-error" hidden>발표 자료를 불러오지 못했습니다. <button type="button" data-retry>다시 시도</button> 또는 <a href="${e(p.url)}" target="_blank" rel="noopener">PDF 직접 열기 ↗</a></p></div>`;
  const website=(site,i)=>section(`${String(i+2).padStart(2,'0')} / ${site.label}`,`<h3>${e(site.title)}</h3><p>${e(site.description)}</p><div class="week14-browser"><div class="week14-address"><span>${e(site.address)}</span><a href="${e(site.url)}" target="_blank" rel="noopener noreferrer">${e(site.link)}</a></div><iframe src="${e(site.url)}" title="${e(site.title)} 실제 웹사이트 미리보기" loading="lazy" allow="fullscreen" referrerpolicy="strict-origin-when-cross-origin"></iframe></div><details class="week14-fallback"><summary>미리보기가 열리지 않으면 대체 화면 보기</summary><a href="${e(site.url)}" target="_blank" rel="noopener noreferrer"><img src="${e(site.preview)}" alt="${e(site.title)} 실제 화면" loading="lazy"></a></details>`,`week14-section-0${i+2}`);
  return `<article class="page detail week14-detail"><a class="back" href="#archive">Back to archive</a><header class="detail-header"><span>WEEK ${e(w.week)}</span><h1>${e(w.title)}</h1></header>${navigation}${section('OVERVIEW',`<p>${e(c.overview)}</p>`)}${section('01 / FINAL PRESENTATION',viewer,'week14-section-01')}${c.websites.map(website).join('')}</article>`;
}

export function bindWeek14(app,w) {
  const viewer=app.querySelector('.week14-pdf'), stage=viewer.querySelector('.week14-pdf-stage'), canvas=viewer.querySelector('canvas'), cover=viewer.querySelector('.week14-cover');
  const prev=viewer.querySelector('[data-prev]'), next=viewer.querySelector('[data-next]'), input=viewer.querySelector('[data-page]'), total=viewer.querySelector('[data-total]'), status=viewer.querySelector('.week14-pdf-status'), error=viewer.querySelector('.week14-pdf-error'), fullscreen=viewer.querySelector('[data-fullscreen]');
  const events=new AbortController();let disposed=false, task, pdf, activeRender, rendering=false, requested=1, rendered=0, resizeTimer, loading=false;
  const local=path=>new URL(path,document.baseURI).href;
  const update=()=>{input.value=requested;prev.disabled=!pdf||requested<=1;next.disabled=!pdf||requested>=pdf.numPages;input.disabled=!pdf;};
  async function render() {
    if(disposed||!pdf||rendering)return;
    rendering=true;const pageNumber=requested;stage.setAttribute('aria-busy','true');status.textContent=`${pageNumber} / ${pdf.numPages} · 슬라이드 표시 중…`;
    try {
      const page=await pdf.getPage(pageNumber);if(disposed)return;
      const base=page.getViewport({scale:1}), expanded=document.fullscreenElement===viewer||viewer.classList.contains('is-expanded');
      const width=Math.max(1,stage.clientWidth), height=expanded?Math.max(1,stage.clientHeight):Infinity;
      const scale=Math.min(width/base.width,height/base.height), ratio=Math.min(window.devicePixelRatio||1,2), viewport=page.getViewport({scale:scale*ratio});
      // Render offscreen so rapid navigation never exposes a partial slide.
      const buffer=document.createElement('canvas');buffer.width=Math.ceil(viewport.width);buffer.height=Math.ceil(viewport.height);
      activeRender=page.render({canvasContext:buffer.getContext('2d'),viewport});await activeRender.promise;
      if(disposed)return;
      if(requested===pageNumber){canvas.width=buffer.width;canvas.height=buffer.height;canvas.getContext('2d').drawImage(buffer,0,0);canvas.style.width=`${viewport.width/ratio}px`;canvas.style.height=`${viewport.height/ratio}px`;canvas.setAttribute('aria-label',`발표 슬라이드 ${pageNumber} / ${pdf.numPages}`);canvas.hidden=false;cover.hidden=true;stage.style.aspectRatio=`${base.width}/${base.height}`;rendered=pageNumber;viewer.dataset.page=String(pageNumber);status.textContent=`${pageNumber} / ${pdf.numPages} · 좌우 방향키로 이동`;}page.cleanup();
    } catch(err) {if(!disposed&&err.name!=='RenderingCancelledException'){status.textContent='슬라이드를 표시하지 못했습니다.';error.hidden=false;}}
    finally {activeRender=null;rendering=false;if(!disposed){stage.setAttribute('aria-busy','false');update();if(requested!==pageNumber)void render();}}
  }
  const go=n=>{if(!pdf||disposed)return;requested=Math.min(pdf.numPages,Math.max(1,Math.round(Number(n)||1)));update();if(requested!==rendered)void render();};
  async function load() {
    if(loading||disposed)return;loading=true;error.hidden=true;status.textContent='발표 자료를 불러오는 중…';
    try {
      const lib=await import('./assets/vendor/pdfjs/pdf.mjs');if(disposed)return;
      lib.GlobalWorkerOptions.workerSrc=new URL('./assets/vendor/pdfjs/pdf.worker.mjs',import.meta.url).href;
      task=lib.getDocument({url:local(w.content.presentation.url),cMapUrl:local('assets/vendor/pdfjs/cmaps/'),cMapPacked:true,standardFontDataUrl:local('assets/vendor/pdfjs/standard_fonts/'),wasmUrl:local('assets/vendor/pdfjs/wasm/'),isEvalSupported:false});
      task.onProgress=({loaded,total:bytes})=>{if(!disposed&&!pdf)status.textContent=bytes?`발표 자료를 불러오는 중… ${Math.min(100,Math.round(loaded/bytes*100))}%`:'발표 자료를 불러오는 중…';};
      pdf=await task.promise;if(disposed){void pdf.destroy();return;}total.textContent=pdf.numPages;input.max=pdf.numPages;update();await render();
    } catch(err) {if(!disposed){status.textContent='PDF 로딩을 완료하지 못했습니다.';error.hidden=false;stage.setAttribute('aria-busy','false');}}
    finally{loading=false;}
  }
  prev.addEventListener('click',()=>go(requested-1),{signal:events.signal});next.addEventListener('click',()=>go(requested+1),{signal:events.signal});input.addEventListener('change',()=>go(input.value),{signal:events.signal});viewer.querySelector('[data-retry]').addEventListener('click',()=>{if(pdf)void render();else void load();},{signal:events.signal});
  document.addEventListener('keydown',event=>{
    if(disposed||event.altKey||event.ctrlKey||event.metaKey||event.target.closest('input,textarea,select,[contenteditable="true"]'))return;
    if(event.key==='Escape'&&viewer.classList.contains('is-expanded')){viewer.classList.remove('is-expanded');syncFullscreen();return;}
    const rect=viewer.getBoundingClientRect(), visible=rect.top<innerHeight&&rect.bottom>0;
    if(!viewer.contains(event.target)&&!(visible&&(event.target===document.body||event.target===document.documentElement)))return;
    if(event.key==='ArrowLeft'){event.preventDefault();go(requested-1);}else if(event.key==='ArrowRight'){event.preventDefault();go(requested+1);}else if(event.key==='Home'){event.preventDefault();go(1);}else if(event.key==='End'){event.preventDefault();go(pdf?.numPages||62);}
  },{signal:events.signal});
  const syncFullscreen=()=>{const expanded=document.fullscreenElement===viewer||viewer.classList.contains('is-expanded');fullscreen.textContent=expanded?'전체 화면 닫기 ×':'전체 화면 ↗';fullscreen.setAttribute('aria-label',expanded?'발표 자료 전체 화면 닫기':'발표 자료 전체 화면 보기');queueResize();};
  fullscreen.addEventListener('click',async()=>{if(document.fullscreenElement===viewer){await document.exitFullscreen();return;}if(viewer.classList.contains('is-expanded')){viewer.classList.remove('is-expanded');syncFullscreen();return;}try{if(viewer.requestFullscreen)await viewer.requestFullscreen();else throw Error('unsupported');}catch{viewer.classList.add('is-expanded');syncFullscreen();}viewer.focus({preventScroll:true});},{signal:events.signal});
  document.addEventListener('fullscreenchange',syncFullscreen,{signal:events.signal});
  function queueResize(){clearTimeout(resizeTimer);resizeTimer=setTimeout(()=>{if(!disposed&&pdf){rendered=0;void render();}},100);}
  const observer=new ResizeObserver(queueResize);observer.observe(stage);void load();
  return ()=>{disposed=true;events.abort();observer.disconnect();clearTimeout(resizeTimer);activeRender?.cancel();void task?.destroy();viewer.classList.remove('is-expanded');};
}
