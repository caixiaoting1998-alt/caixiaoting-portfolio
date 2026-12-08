(() => {
  const cases = [
    ['deepseek','deepseek.html','DeepSeek'],
    ['triptych','triptych.html','出框三宫格'],
    ['matting','matting.html','AI 视频抠图'],
    ['film','film.html','AI 有素材成片']
  ];
  const sections = [
    ['projects','deepseek.html','项目实践'],
    ['lab','ai-lab.html','AI 创作探索'],
    ['foundation','foundation.html','品牌与平面'],
    ['about','about.html','关于我']
  ];
  const chapterLinks = {
    lab: [
      ['lab-leopard','01 雪豹信使'],
      ['lab-noox','02 NOOX'],
      ['lab-warmth','03 绒绒暖意'],
      ['lab-huaqing','04 华清宫'],
      ['lab-lays','05 乐事 AI']
    ],
    foundation: [
      ['foundation-adch','01 ADCH'],
      ['foundation-ecoglo','02 ECOGLO'],
      ['foundation-neighbor','03 厝边咖'],
      ['foundation-yaoyao','04 姚姚酸菜鱼'],
      ['foundation-type','05 字体设计']
    ]
  };
  const active=document.querySelector('script[data-case]')?.dataset.case;
  const category=cases.some(c=>c[0]===active)?'projects':active;
  const header=document.createElement('header');
  header.className='portfolio-header';
  header.innerHTML=`<nav class="portfolio-nav" aria-label="作品集导航"><a class="portfolio-brand" href="./index.html" aria-label="蔡晓婷作品集首页"><strong>CAI XIAOTING</strong> PORTFOLIO</a><button class="portfolio-toggle" aria-expanded="false" aria-controls="portfolio-links">目录 ☰</button><div class="portfolio-links" id="portfolio-links">${sections.map(([id,url,label],i)=>`<a href="./${url}" ${id===category?'aria-current="page"':''}><span class="portfolio-order">0${i+1}</span> ${label}</a>`).join('')}</div><span class="portfolio-location">SHENZHEN · 2026</span></nav>`;
  if(category==='projects'){
    const nav=document.createElement('nav');
    nav.className='portfolio-subnav';
    nav.setAttribute('aria-label','项目实践案例选择');
    nav.innerHTML=cases.map(([id,url,label],i)=>`<a href="./${url}" ${id===active?'aria-current="page"':''}>0${i+1} ${label}</a>`).join('');
    header.append(nav);
  }else if(chapterLinks[category]){
    const nav=document.createElement('nav');
    nav.className='portfolio-subnav';
    nav.setAttribute('aria-label','本页项目目录');
    nav.innerHTML=chapterLinks[category].filter(([id])=>document.getElementById(id)).map(([id,label])=>`<a href="#${id}" data-chapter="${id}">${label}</a>`).join('');
    header.append(nav);
  }
  document.body.prepend(header);
  const button=header.querySelector('button'),links=header.querySelector('.portfolio-links');
  const closeMenu=()=>{button.setAttribute('aria-expanded','false');links.classList.remove('is-open');updateOffset()};
  button.addEventListener('click',()=>{const open=button.getAttribute('aria-expanded')!=='true';button.setAttribute('aria-expanded',open);links.classList.toggle('is-open',open);updateOffset()});
  header.addEventListener('keydown',event=>{
    if(event.key==='Escape'&&button.getAttribute('aria-expanded')==='true'){
      closeMenu();button.focus();
    }
  });
  document.addEventListener('click',event=>{if(!header.contains(event.target))closeMenu()});
  header.querySelectorAll('a').forEach(link=>link.addEventListener('click',closeMenu));
  const subnav=header.querySelector('.portfolio-subnav');
  const chapterAnchors=[...header.querySelectorAll('[data-chapter]')];
  const targets=chapterAnchors.map(link=>document.getElementById(link.dataset.chapter));
  let lastChapter=-1,queued=false;
  const reveal=link=>{
    if(!subnav||!link)return;
    subnav.scrollTo({left:link.offsetLeft-(subnav.clientWidth-link.offsetWidth)/2,behavior:'auto'});
  };
  const updateChapter=()=>{
    queued=false;
    if(!targets.length)return;
    const boundary=header.getBoundingClientRect().bottom+24;
    let index=0;
    targets.forEach((target,i)=>{if(target.getBoundingClientRect().top<=boundary)index=i});
    if(window.scrollY>0&&window.innerHeight+window.scrollY>=document.documentElement.scrollHeight-2)index=targets.length-1;
    if(index===lastChapter)return;
    chapterAnchors.forEach((link,i)=>{
      if(i===index)link.setAttribute('aria-current','location');
      else link.removeAttribute('aria-current');
    });
    lastChapter=index;reveal(chapterAnchors[index]);
  };
  const scheduleChapter=()=>{if(!queued){queued=true;requestAnimationFrame(updateChapter)}};
  const updateOffset=()=>{
    const height=Math.ceil(header.getBoundingClientRect().height);
    document.documentElement.style.setProperty('--portfolio-header-height',`${height}px`);
    targets.forEach(target=>target.style.scrollMarginTop='calc(var(--portfolio-header-height) + 16px)');
    scheduleChapter();
  };
  new ResizeObserver(updateOffset).observe(header);
  window.addEventListener('scroll',scheduleChapter,{passive:true});
  window.addEventListener('hashchange',scheduleChapter);
  window.addEventListener('load',updateOffset);
  chapterAnchors.forEach(link=>link.addEventListener('click',event=>{
    if(event.detail===0){
      const target=document.getElementById(link.dataset.chapter);
      target.setAttribute('tabindex','-1');target.focus({preventScroll:true});
    }
  }));
  updateOffset();
  reveal(subnav?.querySelector('[aria-current="page"]'));
  const sequence=[['profile','index.html','首页'],...cases,...sections.slice(1)];
  const next=sequence[(sequence.findIndex(c=>c[0]===active)+1)%sequence.length];
  const footer=document.createElement('footer');footer.className='portfolio-next';
  const parent=['index.html','作品集首页'];
  footer.innerHTML=`<a href="./${parent[0]}">← ${parent[1]}</a><a href="./${next[1]}">下一页 / ${next[2]} ↗</a>`;
  document.body.append(footer);
})();
