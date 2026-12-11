(function(){
  var APP_URL='https://jczhy11.github.io/jaringulbee/';
  var modal=document.getElementById('appModal'),
      frame=document.getElementById('appFrame'),
      ld=document.getElementById('ld'),
      hint=document.getElementById('ldHint'),
      last=null,hintT=null;

  /* 화면 높이에 맞춰 폰 크기(스케일) 조정 */
  function fit(){
    var s=Math.min(1,(innerHeight-136)/844,(innerWidth-40)/(390+30));
    modal.style.setProperty('--s',Math.max(.45,s).toFixed(3));
  }
  addEventListener('resize',fit);fit();

  function load(){
    ld.classList.remove('done');hint.classList.remove('show');
    clearTimeout(hintT);hintT=setTimeout(function(){hint.classList.add('show')},7000);
    frame.src=APP_URL;
  }
  frame.addEventListener('load',function(){
    if(!frame.getAttribute('src'))return;
    clearTimeout(hintT);ld.classList.add('done');
  });

  function open(){
    /* 작은 화면(모바일)에서는 팝업 대신 앱을 바로 열어요 */
    if(matchMedia('(max-width:700px)').matches){window.open(APP_URL,'_blank','noopener');return}
    last=document.activeElement;fit();
    modal.removeAttribute('inert');modal.classList.add('open');
    document.body.classList.add('lock');
    if(!frame.getAttribute('src'))load();
    setTimeout(function(){modal.querySelector('.mx').focus({preventScroll:true})},50);
  }
  function close(){
    modal.classList.remove('open');modal.setAttribute('inert','');
    document.body.classList.remove('lock');
    if(last&&last.focus)last.focus({preventScroll:true});
  }
  document.addEventListener('click',function(e){
    if(e.target.closest('[data-open-app]')){e.preventDefault();open()}
    else if(e.target.closest('[data-close]')){close()}
  });
  document.getElementById('reload').addEventListener('click',function(){frame.removeAttribute('src');load()});
  document.addEventListener('keydown',function(e){
    if(!modal.classList.contains('open'))return;
    if(e.key==='Escape'){close();return}
    if(e.key==='Tab'){
      var f=[].slice.call(modal.querySelectorAll('button,a[href]')).filter(function(x){return x.offsetParent!==null});
      if(!f.length)return;
      var a=f[0],z=f[f.length-1];
      if(e.shiftKey&&document.activeElement===a){z.focus();e.preventDefault()}
      else if(!e.shiftKey&&document.activeElement===z){a.focus();e.preventDefault()}
    }
  });

  /* 스크롤 등장 효과 */
  var rv=[].slice.call(document.querySelectorAll('.rv'));
  if('IntersectionObserver' in window){
    var io=new IntersectionObserver(function(en){en.forEach(function(x){if(x.isIntersecting){x.target.classList.add('in');io.unobserve(x.target)}})},{threshold:.15});
    rv.forEach(function(el){io.observe(el)});
  }else rv.forEach(function(el){el.classList.add('in')});

  /* 현재 섹션 표시 (오른쪽 점) */
  var dotLinks=[].slice.call(document.querySelectorAll('.dots a'));
  if('IntersectionObserver' in window){
    var so=new IntersectionObserver(function(en){en.forEach(function(x){
      if(x.isIntersecting){dotLinks.forEach(function(a){a.classList.toggle('on',a.getAttribute('href')==='#'+x.target.id)})}
    })},{threshold:.55});
    ['hero','features','start'].forEach(function(id){var el=document.getElementById(id);if(el)so.observe(el)});
  }

  /* 풀페이지 스냅: 섹션 내용이 화면 높이보다 크면 비율을 줄여 한 화면에 맞춰요 */
  var snapMQ=matchMedia('(min-width:1021px) and (min-height:600px)');
  function fitSections(){
    [].slice.call(document.querySelectorAll('.sec .wrap')).forEach(function(w){
      if(!snapMQ.matches){w.style.removeProperty('--z');return}
      w.style.setProperty('--z',1);
      var cs=getComputedStyle(w.parentNode),
          avail=innerHeight-parseFloat(cs.paddingTop)-parseFloat(cs.paddingBottom),
          z=Math.max(.55,Math.min(1,avail/w.offsetHeight));
      w.style.setProperty('--z',z.toFixed(3));
    });
  }
  addEventListener('resize',fitSections);addEventListener('load',fitSections);fitSections();
  if(document.fonts&&document.fonts.ready)document.fonts.ready.then(fitSections);
})();
