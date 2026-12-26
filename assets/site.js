(function(){
  var SEG=window.GF_SEGMENTS||[];
  // scripture sheet
  var S=window.GF_SCRIPTURES||{};
  var sheet=document.getElementById('sheet'),back=document.getElementById('sheetBack'),opener=null;
  // on wide screens the scripture panel grows out of the button that opened it
  function setOrigin(el){if(!el)return;var b=el.getBoundingClientRect(),w=sheet.offsetWidth,h=sheet.offsetHeight;
    sheet.style.setProperty('--ox',(b.left+b.width/2-(document.documentElement.clientWidth-w)/2)+'px');
    sheet.style.setProperty('--oy',(b.top+b.height/2-(window.innerHeight-h)/2)+'px');}
  function openSheet(k,el){var d=S[k];if(!d||!sheet)return;
    document.getElementById('sheetTitle').textContent=d.t;
    document.getElementById('sheetBody').innerHTML='<p class="v">'+d.v+'</p>'+(d.c?'<p class="cm">'+d.c+'</p>':'');
    document.getElementById('sheetLink').href=d.u;
    sheet.scrollTop=0;opener=el||null;setOrigin(el);sheet.classList.add('open');back.classList.add('open');document.getElementById('sheetClose').focus({preventScroll:true});}
  function closeSheet(){if(!sheet||!sheet.classList.contains('open'))return;setOrigin(opener);sheet.classList.remove('open');back.classList.remove('open');if(opener){opener.focus({preventScroll:true});opener=null}}
  document.querySelectorAll('[data-sheet]').forEach(function(el){el.addEventListener('click',function(e){e.preventDefault();openSheet(el.getAttribute('data-sheet'),el)})});
  if(sheet){document.getElementById('sheetClose').addEventListener('click',closeSheet);back.addEventListener('click',closeSheet);
    document.addEventListener('keydown',function(e){if(e.key==='Escape'&&sheet.classList.contains('open')){e.stopImmediatePropagation();closeSheet()}});}
  // clock accordion (home page)
  var segs=document.querySelectorAll('.seg');
  segs.forEach(function(b){b.addEventListener('click',function(){
    var open=b.getAttribute('aria-expanded')==='true';
    segs.forEach(function(o){o.setAttribute('aria-expanded','false')});
    b.setAttribute('aria-expanded',open?'false':'true');});});
  // timer
  var clockMark=null;
  var total=25*60,left=total,tick=null,startedAt=null,leftAtStart=total;
  var tD=document.getElementById('tDisplay'),tS=document.getElementById('tSeg'),tStart=document.getElementById('tStart'),tReset=document.getElementById('tReset');
  function fmt(s){s=Math.max(0,Math.round(s));return Math.floor(s/60)+':'+('0'+s%60).slice(-2)}
  function current(){var el=(total-left)/60;for(var i=0;i<SEG.length;i++){if(el>=SEG[i][0]&&el<SEG[i][0]+SEG[i][1])return i}return -1}
  function paint(){if(!tD)return;tD.textContent=fmt(left);var i=current(),gone=(total-left)/total;
    document.getElementById('timer').style.setProperty('--p',gone);if(clockMark)clockMark.style.left=(gone*100)+'%';
    segs.forEach(function(b,j){b.classList.toggle('now',j===i)});
    document.querySelectorAll('section.lesson-seg').forEach(function(s,j){s.classList.toggle('now',j===i)});
    var m=Math.ceil(left/60);tS.textContent=left<=0?'Time is up':left<=120?m+(m===1?' minute left':' minutes left'):(i>=0&&(tick||left<total)?SEG[i][2]:'Class timer');
    if(typeof timerHint==='function')timerHint();
    if(left<=0)stop();}
  function run(){left=leftAtStart-(Date.now()-startedAt)/1000;paint()}
  function start(){startedAt=Date.now();leftAtStart=left;tick=setInterval(run,500);tStart.textContent='Pause';paint()}
  function stop(){clearInterval(tick);tick=null;if(tStart)tStart.textContent=left<=0?'Done':'Start'}
  if(tStart){tStart.addEventListener('click',function(){if(tick){stop()}else if(left>0){start()}});
    // Reset takes a short hold once class has started, so a stray tap cannot wipe the clock
    var HOLD=800,holdT=null,wordT=null,keyed=false;
    var doReset=function(){stop();left=total;tStart.textContent='Start';paint()};
    var holdStart=function(){if(holdT||left>=total)return;clearTimeout(wordT);tReset.textContent='Reset';tReset.classList.add('holding');
      holdT=setTimeout(function(){holdT=null;tReset.classList.remove('holding');doReset()},HOLD)};
    var holdEnd=function(){if(!holdT)return;clearTimeout(holdT);holdT=null;tReset.classList.remove('holding');
      tReset.textContent='Hold';wordT=setTimeout(function(){tReset.textContent='Reset'},1200)};
    tReset.addEventListener('pointerdown',function(e){if(e.button===0)holdStart()});
    ['pointerup','pointerleave','pointercancel','blur'].forEach(function(n){tReset.addEventListener(n,holdEnd)});
    tReset.addEventListener('contextmenu',function(e){e.preventDefault()});
    tReset.addEventListener('keydown',function(e){if(e.key==='Enter'||e.key===' '){e.preventDefault();keyed=true;if(!e.repeat)holdStart()}});
    tReset.addEventListener('keyup',function(e){if(e.key==='Enter'||e.key===' '){e.preventDefault();holdEnd();setTimeout(function(){keyed=false},0)}});
    // screen readers send a bare click with no press, so let that through
    tReset.addEventListener('click',function(e){if(e.detail===0&&!keyed)doReset()});
    paint();}
  // bigger text
  var big=document.getElementById('tBig');
  function setBig(on){document.body.classList.toggle('big',on);if(big){big.setAttribute('aria-pressed',on?'true':'false');big.textContent=on?'Normal text':'Bigger text'}try{localStorage.setItem('gf-big',on?'1':'0')}catch(e){}}
  if(big){big.addEventListener('click',function(){setBig(!document.body.classList.contains('big'))});}
  try{if(localStorage.getItem('gf-big')==='1')setBig(true)}catch(e){}
  // reveal answer
  document.querySelectorAll('.reveal').forEach(function(b){b.addEventListener('click',function(){
    var t=document.getElementById(b.getAttribute('aria-controls')),open=t.classList.toggle('open');
    b.setAttribute('aria-expanded',open?'true':'false');b.textContent=open?'Hide the answer':'Show the answer';});});
  // poll (show-of-hands tally, session-only)
  document.querySelectorAll('.poll').forEach(function(p){
    var opts=Array.prototype.slice.call(p.querySelectorAll('.popt')),res=p.querySelector('.pres'),counts=opts.map(function(){return 0});
    // build once, then update in place so the bars grow and the counts roll
    res.innerHTML=opts.map(function(o){return '<div class="pbar"><span class="plabel">'+o.innerHTML+'</span><span class="ptrack"><span class="pfill"></span></span><span class="pnum"><span>0</span></span></div>'}).join('')+'<p class="ptotal" aria-live="polite"></p>';
    var fills=res.querySelectorAll('.pfill'),nums=res.querySelectorAll('.pnum'),tot=res.querySelector('.ptotal');
    function render(){var total=counts.reduce(function(a,b){return a+b},0);
      counts.forEach(function(c,j){fills[j].style.width=(total?Math.round(c/total*100):0)+'%';
        if(nums[j].lastChild.textContent!==String(c)){var was=nums[j].lastChild.textContent;nums[j].innerHTML='<i aria-hidden="true">'+was+'</i><span>'+c+'</span>'}});
      tot.textContent=total?total+' response'+(total===1?'':'s'):'';}
    opts.forEach(function(o,i){o.addEventListener('click',function(){counts[i]++;render()})});
    render();
  });
  // presenter mode: one segment at a time
  var pBtn=document.getElementById('tPresent'),pnav=document.getElementById('pnav'),lsegs=document.querySelectorAll('section.lesson-seg'),cur=0;
  // the 25 minutes as one strip: each segment as wide as its share of the class
  var pill=null,stops=[];
  if(pnav&&lsegs.length===SEG.length){var strip=document.createElement('div');strip.className='pstrip';strip.setAttribute('role','group');strip.setAttribute('aria-label','Lesson segments');
    SEG.forEach(function(g,i){var b=document.createElement('button');b.type='button';b.setAttribute('aria-label',g[2]);b.title=g[2];b.style.flexGrow=g[1];b.addEventListener('click',function(e){showSeg(i);if(e.detail)b.blur()});strip.appendChild(b);stops.push(b)});
    pill=document.createElement('i');pill.className='ppill';clockMark=document.createElement('i');clockMark.className='pclock';clockMark.style.left='0%';
    strip.appendChild(pill);strip.appendChild(clockMark);pnav.insertBefore(strip,pnav.firstChild)}
  function showSeg(i){closeSheet();cur=Math.max(0,Math.min(lsegs.length-1,i));
    lsegs.forEach(function(s,j){s.classList.toggle('active',j===cur)});
    if(pill){pill.style.left=(SEG[cur][0]/25*100)+'%';pill.style.width=(SEG[cur][1]/25*100)+'%';stops.forEach(function(b,j){if(j===cur)b.setAttribute('aria-current','step');else b.removeAttribute('aria-current')})}
    var nm=document.getElementById('pName'),st=document.getElementById('pStep');
    if(nm)nm.textContent=SEG[cur]?SEG[cur][2]:'';if(st)st.textContent=(cur+1)+' of '+lsegs.length;
    document.getElementById('pPrev').disabled=cur===0;document.getElementById('pNext').disabled=cur===lsegs.length-1;
    window.scrollTo({top:0});try{sessionStorage.setItem('gf-cur-'+location.pathname,cur)}catch(e){}timerHint();}
  function timerHint(){var el=document.getElementById('pTimer');if(!el)return;var t=current();el.textContent=(document.body.classList.contains('present')&&t>=0&&t!==cur&&(tick||left<total))?'Timer is in: '+SEG[t][2]:''}
  function setPresent(on){document.body.classList.toggle('present',on);
    if(pBtn){pBtn.setAttribute('aria-pressed',on?'true':'false');pBtn.textContent=on?'Exit':'Present'}
    try{sessionStorage.setItem('gf-present-'+location.pathname,on?'1':'0')}catch(e){}
    if(on){var saved=null;try{saved=sessionStorage.getItem('gf-cur-'+location.pathname)}catch(e){}var i=saved!==null?+saved:current();showSeg(i>=0?i:0)}}
  if(pBtn&&pnav&&lsegs.length){pBtn.addEventListener('click',function(){setPresent(!document.body.classList.contains('present'))});
    document.getElementById('pPrev').addEventListener('click',function(){showSeg(cur-1)});
    document.getElementById('pNext').addEventListener('click',function(){showSeg(cur+1)});
    document.addEventListener('keydown',function(e){if(!document.body.classList.contains('present'))return;
      var onCtl=/^(BUTTON|INPUT|SUMMARY|A|SELECT|TEXTAREA)$/.test((e.target&&e.target.tagName)||'');
      if(e.key==='ArrowRight'||e.key==='PageDown'||(e.key===' '&&!onCtl)){e.preventDefault();showSeg(cur+1)}
      else if(e.key==='ArrowLeft'||e.key==='PageUp'){e.preventDefault();showSeg(cur-1)}
      else if(e.key==='Escape'){setPresent(false)}});
    try{if(sessionStorage.getItem('gf-present-'+location.pathname)==='1')setPresent(true)}catch(e){}}
  var jump=document.getElementById('jumpLesson');
  if(jump){jump.addEventListener('change',function(){if(jump.value)location.href=jump.value});}
  // quiz
  var qs=document.querySelectorAll('.qq'),done=0,right=0,score=document.getElementById('score');
  qs.forEach(function(q){var ans=+q.dataset.answer,opts=q.querySelectorAll('.opt'),fb=q.querySelector('.fb'),note=q.dataset.note;
    opts.forEach(function(o,i){o.addEventListener('click',function(){if(q.dataset.done)return;q.dataset.done='1';done++;
      var ck='<svg class="tick" viewBox="0 0 20 20" aria-hidden="true"><path pathLength="1" d="M4 10.5l4 4 8-9"/></svg>';opts[ans].insertAdjacentHTML('beforeend',ck);
      if(i===ans){o.classList.add('right');right++;fb.textContent='Right. '+note}else{o.classList.add('wrong');opts[ans].classList.add('right');fb.textContent='Not quite. '+note}
      opts.forEach(function(x){x.disabled=true});
      if(done===qs.length&&score){score.textContent=right+' of '+qs.length+'. '+(right===qs.length?'You have it.':'Worth a second look.')}
    })})});
})();
(function(){var b=document.getElementById('timer');if(!b)return;function s(){try{document.documentElement.style.setProperty('--tbh',b.offsetHeight+'px')}catch(e){}}s();window.addEventListener('resize',s);window.addEventListener('load',s);if(window.ResizeObserver)new ResizeObserver(s).observe(b);})();
(function(){var box=document.querySelector('.listen');if(!box)return;var fr=document.getElementById('bednarPlayer');var player=null,ready=false,stopAt=null,timer=null;
function load(){if(window.YT&&window.YT.Player){make();return}var prev=window.onYouTubeIframeAPIReady;window.onYouTubeIframeAPIReady=function(){if(prev)try{prev()}catch(e){}make()};var s=document.createElement('script');s.src='https://www.youtube.com/iframe_api';document.head.appendChild(s)}
function make(){try{player=new YT.Player(fr,{events:{onReady:function(){ready=true}}})}catch(e){}}
function watch(){clearInterval(timer);if(stopAt==null)return;timer=setInterval(function(){try{if(player.getCurrentTime()>=stopAt){player.pauseVideo();clearInterval(timer)}}catch(e){}},300)}
var parts=box.querySelectorAll('.lpart');
box.querySelectorAll('.lplay').forEach(function(b){b.addEventListener('click',function(){var p=b.closest('.lpart');parts.forEach(function(x){x.classList.toggle('on',x===p)});
var st=parseFloat(p.dataset.start),en=parseFloat(p.dataset.end);stopAt=isNaN(en)?null:en;
try{fr.scrollIntoView({behavior:'smooth',block:'center'})}catch(e){}
if(player&&ready){try{if(!isNaN(st))player.seekTo(st,true);player.playVideo();watch()}catch(e){}}else if(fr){fr.src='https://www.youtube-nocookie.com/embed/'+box.dataset.vid+'?rel=0&autoplay=1'+(isNaN(st)?'':'&start='+Math.floor(st))+(isNaN(en)?'':'&end='+Math.floor(en));}});});
if(fr){if(fr.getAttribute('loading')==='lazy')fr.removeAttribute('loading');load()}})();

(function(){document.querySelectorAll('.story').forEach(function(box){var sc=box.querySelectorAll('.scene'),dots=box.querySelectorAll('.story-dots i'),cnt=box.querySelector('.story-count'),bk=box.querySelector('.story-back'),nx=box.querySelector('.story-next'),i=0;
function go(k){if(k<0||k>=sc.length)return;sc[i].hidden=true;sc[i].classList.remove('on');dots[i].classList.remove('on');i=k;sc[i].hidden=false;sc[i].classList.add('on');dots[i].classList.add('on');cnt.textContent=(i+1)+' of '+sc.length;bk.disabled=i===0;nx.textContent=i===sc.length-1?'Start over':'Next';var r=box.getBoundingClientRect();if(r.top<0)box.scrollIntoView({behavior:'smooth',block:'start'})}
bk.addEventListener('click',function(){go(i-1)});nx.addEventListener('click',function(){go(i===sc.length-1?0:i+1)});});})();

(function(){document.querySelectorAll('.playclip').forEach(function(b){b.addEventListener('click',function(){var f=document.createElement('iframe');f.src=b.getAttribute('data-src');f.title=b.getAttribute('data-title')||'';f.allow='autoplay; encrypted-media; picture-in-picture';f.allowFullscreen=true;var slot=b.parentNode;slot.innerHTML='';slot.appendChild(f);var r=document.createElement('button');r.type='button';r.className='btn quiet';r.textContent='Play again';r.style.marginTop='8px';r.onclick=function(){f.src=b.getAttribute('data-src')};slot.parentNode.insertBefore(r,slot.nextSibling)})})})();

// photos hold their place while they load, then fade in
(function(){document.querySelectorAll('.photo img,.hero img,.story-img img').forEach(function(im){if(im.complete&&im.naturalWidth)return;im.classList.add('waiting');
  im.addEventListener('load',function(){im.classList.remove('waiting');im.classList.add('arrived')});im.addEventListener('error',function(){im.classList.remove('waiting')})})})();

// phones: pull the scripture panel down by its top edge to close it
(function(){var sh=document.getElementById('sheet');if(!sh)return;var y0=null,dy=0,t0=0;
  function zone(e){return e.target.closest&&e.target.closest('.grip,#sheetTitle')}
  sh.addEventListener('pointerdown',function(e){if(window.innerWidth>560||!zone(e))return;y0=e.clientY;dy=0;t0=Date.now();sh.classList.add('dragging');try{sh.setPointerCapture(e.pointerId)}catch(x){}});
  sh.addEventListener('pointermove',function(e){if(y0===null)return;dy=Math.max(0,e.clientY-y0);sh.style.transform='translateY('+dy+'px)'});
  function end(){if(y0===null)return;y0=null;sh.classList.remove('dragging');sh.getBoundingClientRect();sh.style.transform='';if(dy>110||(dy>30&&dy/(Date.now()-t0)>.5))document.getElementById('sheetClose').click()}
  sh.addEventListener('pointerup',end);sh.addEventListener('pointercancel',end)})();

// home page: the big button follows the calendar, then offers the final once the class is over
(function(){var b=document.getElementById('nowBtn');if(!b)return;var days=JSON.parse(b.getAttribute('data-days')),t=new Date();t.setHours(0,0,0,0);
  var next=null;days.forEach(function(d){if(!next&&new Date(d[1]+', 2026')>=t)next=d});
  if(next){b.href='lesson-'+('0'+next[0]).slice(-2)+'.html';b.textContent='Open Lesson '+next[0]}else{b.href='lesson-01.html';b.textContent='Start with Lesson 1'}})();

// share page: send a sentence, or copy a practice conversation
(function(){var toast=document.getElementById('toast');if(!toast)return;var tt=null;
  function say(m){toast.textContent=m;toast.classList.add('on');clearTimeout(tt);tt=setTimeout(function(){toast.classList.remove('on')},2600)}
  function copy(text,ok){function old(){var a=document.createElement('textarea');a.value=text;a.style.position='fixed';a.style.opacity='0';document.body.appendChild(a);a.select();var y=false;try{y=document.execCommand('copy')}catch(e){}a.remove();say(y?ok:'Could not copy on this phone')}
    if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(text).then(function(){say(ok)},old);else old()}
  document.querySelectorAll('.send').forEach(function(b){b.addEventListener('click',function(){var t=b.getAttribute('data-text'),u=b.getAttribute('data-url');
    if(navigator.share)navigator.share({text:t,url:u}).catch(function(e){if(e&&e.name!=='AbortError')copy(t+' '+u,'Copied. Paste it in a text.')});
    else copy(t+' '+u,'Copied. Paste it in a text.')})});
  var P=window.GF_PRACTICE||{},l=document.getElementById('pLesson'),w=document.getElementById('pWho'),q=document.getElementById('pSays');
  function show(){q.textContent=P[l.value][w.value][0]}
  l.addEventListener('change',show);w.addEventListener('change',show);
  document.getElementById('pCopy').addEventListener('click',function(){copy(P[l.value][w.value][1],'Copied. Paste it into your AI app.')})})();
