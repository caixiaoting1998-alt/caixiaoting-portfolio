(() => {
  const canvas=document.querySelector('.original-canvas');
  if(!canvas)return;
  const active=document.body.dataset.case;
  const items=window.portfolioMedia?.[active]||[];
  const height=Number(canvas.querySelector('.original-image').getAttribute('height'));
  const trimTop=Number(canvas.dataset.trimTop||0);
  if(trimTop){
    const sourceHeight=height+trimTop;
    canvas.querySelectorAll('.original-hotspot,.original-anchor').forEach(target=>{
      const top=parseFloat(target.style.top)/100*sourceHeight;
      if(top<trimTop){target.remove();return}
      target.style.top=(top-trimTop)/height*100+'%';
      if(target.style.height)target.style.height=parseFloat(target.style.height)*sourceHeight/height+'%';
    });
  }
  // Navigation stays above media hotspots; artwork itself is never rewritten.
  canvas.querySelectorAll('a[href="./projects.html"]').forEach(link=>{
    link.href='./deepseek.html';
    link.setAttribute('aria-label',link.getAttribute('aria-label').replace('近期项目','项目实践'));
  });
  document.querySelectorAll('.original-tools,.original-dialog').forEach(el=>el.remove());
  if(!items.length)return;
  const dialog=document.createElement('dialog');
  dialog.className='media-dialog';
  dialog.setAttribute('aria-label','作品预览');
  dialog.innerHTML='<div class="media-bar"><p id="media-caption"></p><div class="media-actions"><div class="media-zoom" aria-label="图片缩放"><button type="button" data-image-zoom-out aria-label="缩小图片">−</button><button type="button" data-image-fit>适应窗口</button><button type="button" data-image-zoom-in aria-label="放大图片">＋</button></div><div class="media-navigation"><button type="button" data-media-prev aria-label="上一个作品">←</button><button type="button" data-media-next aria-label="下一个作品">→</button><button type="button" data-media-close aria-label="关闭预览">关闭 ×</button></div></div></div><div class="media-stage"><p class="media-status" role="status" hidden>视频暂时无法播放，请关闭后重试。</p><img alt=""><video controls playsinline preload="metadata" hidden></video></div>';
  dialog.setAttribute('aria-labelledby','media-caption');
  document.body.append(dialog);
  const image=dialog.querySelector('img'),video=dialog.querySelector('video');
  const caption=dialog.querySelector('p'),stage=dialog.querySelector('.media-stage');
  const status=dialog.querySelector('.media-status');
  const zoomTools=dialog.querySelector('.media-zoom');
  const zoomOut=dialog.querySelector('[data-image-zoom-out]');
  const zoomIn=dialog.querySelector('[data-image-zoom-in]');
  let zoom=1;
  const fitImage=()=>{
    if(!dialog.open||image.hidden||!image.naturalWidth||!image.naturalHeight)return;
    const style=getComputedStyle(stage);
    const width=stage.clientWidth-parseFloat(style.paddingLeft)-parseFloat(style.paddingRight);
    const height=stage.clientHeight-parseFloat(style.paddingTop)-parseFloat(style.paddingBottom);
    if(width<=0||height<=0)return;
    const fitted=Math.min(width,height*image.naturalWidth/image.naturalHeight);
    const displayWidth=fitted*zoom;
    image.style.width=displayWidth+'px';
    image.style.marginLeft=displayWidth>width?'0':'auto';
    image.style.cursor=zoom>1?'zoom-out':'zoom-in';
    zoomOut.disabled=zoom<=.5;zoomIn.disabled=zoom>=4;
  };
  const changeZoom=value=>{
    zoom=Math.max(.5,Math.min(4,value));
    fitImage();stage.scrollTo(0,0);
  };
  zoomOut.addEventListener('click',()=>changeZoom(zoom/1.5));
  zoomIn.addEventListener('click',()=>changeZoom(zoom*1.5));
  dialog.querySelector('[data-image-fit]').addEventListener('click',()=>changeZoom(1));
  image.addEventListener('load',fitImage);
  image.addEventListener('click',()=>changeZoom(zoom>1?1:2));
  new ResizeObserver(fitImage).observe(stage);
  const previous=dialog.querySelector('[data-media-prev]'),next=dialog.querySelector('[data-media-next]');
  let current=0,opener,overflow;
  const stop=()=>{
    video.pause();video.removeAttribute('src');video.removeAttribute('poster');video.load();video.hidden=true;
    status.hidden=true;
  };
  const play=()=>{if(!video.hidden)video.play().catch(()=>{})};
  const show=index=>{
    current=(index+items.length)%items.length;
    const item=items[current];stop();
    zoom=1;
    caption.textContent=item.label;
    if(item.video){
      zoomTools.hidden=true;
      image.hidden=true;image.removeAttribute('src');
      video.poster=item.src;video.src=window.resolvePortfolioVideo?.(item.video)||item.video;
      video.muted=false;video.hidden=false;
      video.load();
      if(dialog.open)play();
    }else{
      zoomTools.hidden=false;
      image.hidden=false;image.src=item.src;image.alt=item.label;
      fitImage();
    }
    previous.disabled=items.length<2;next.disabled=items.length<2;
    stage.scrollTo(0,0);
  };
  const open=(index,button)=>{
    opener=button;overflow=document.body.style.overflow;
    document.body.style.overflow='hidden';show(index);dialog.showModal();
    fitImage();
    play();
    dialog.querySelector('[data-media-close]').focus();
  };
  items.forEach((item,index)=>{
    const button=document.createElement('button');
    button.type='button';button.className='media-hotspot';
    const [x,y,w,h]=item.rect;
    Object.assign(button.style,{left:x/1080*100+'%',top:(y-trimTop)/height*100+'%',width:w/1080*100+'%',height:h/height*100+'%'});
    button.setAttribute('aria-label',(item.video?'播放':'查看大图：')+item.label);
    if(item.video)button.dataset.mediaVideo='true';
    button.dataset.mediaIndex=index;
    button.addEventListener('click',()=>open(index,button));
    canvas.append(button);
  });
  previous.addEventListener('click',()=>show(current-1));
  next.addEventListener('click',()=>show(current+1));
  dialog.querySelector('[data-media-close]').addEventListener('click',()=>dialog.close());
  dialog.addEventListener('click',event=>{if(event.target===stage)dialog.close()});
  dialog.addEventListener('keydown',event=>{
    if(event.target===video)return;
    if(!image.hidden){
      if(event.key==='+'||event.key==='='){event.preventDefault();changeZoom(zoom*1.5)}
      if(event.key==='-'){event.preventDefault();changeZoom(zoom/1.5)}
      if(event.key==='0'){event.preventDefault();changeZoom(1)}
    }
    if(event.key==='ArrowLeft'){event.preventDefault();show(current-1)}
    if(event.key==='ArrowRight'){event.preventDefault();show(current+1)}
  });
  dialog.addEventListener('close',()=>{
    stop();image.removeAttribute('src');document.body.style.overflow=overflow;
    opener?.focus({preventScroll:true});
  });
  video.addEventListener('error',()=>{if(dialog.open&&!video.hidden)status.hidden=false});
  video.addEventListener('loadeddata',()=>{status.hidden=true});
  window.addEventListener('pagehide',()=>video.pause());
})();
