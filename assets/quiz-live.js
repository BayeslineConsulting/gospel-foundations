// Gospel Foundations live class quiz. TV: quiz.html?host=N. Phones: quiz.html?l=N (the QR code).
(function(){
var SB="https://vhbncufczlnqunzissby.supabase.co/rest/v1/rpc/",KEY="sb_publishable_YirfKFUucGoRXQaakxEljQ_0VEmo0qP";
var QUIZ=window.QUIZ||{},SH=["▲","◆","●","■"],app=document.getElementById("app"),P=new URLSearchParams(location.search);
// A request that never gets an answer (weak Wi-Fi, or a phone moving between Wi-Fi and cell data) is dropped after a few
// seconds so the next one can go out. Moving the game along gets longer, because sending that twice would skip a step.
function limit(go,ms){return new Promise(function(ok,no){var c=window.AbortController?new AbortController():null,t=setTimeout(function(){no(new Error("no answer"));if(c)c.abort()},ms);
  go(c?c.signal:undefined).then(function(v){clearTimeout(t);ok(v)},function(e){clearTimeout(t);no(e)})})}
function rpc(fn,body){return limit(function(sig){return send(fn,body,sig)},/^quiz_(next|create)$/.test(fn)?15000:6000)}
function send(fn,body,sig){return fetch(SB+fn,{signal:sig,method:"POST",headers:{"apikey":KEY,"Authorization":"Bearer "+KEY,"Content-Type":"application/json"},body:JSON.stringify(body||{})}).then(function(r){return r.json().then(function(j){if(!r.ok)throw new Error(j&&j.message||"error");return j})})}
function esc(s){return String(s==null?"":s).replace(/[&<>"']/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]})}
function ls(k,v){try{if(v===undefined)return localStorage.getItem(k);if(v===null)localStorage.removeItem(k);else localStorage.setItem(k,v)}catch(e){}}
function $(id){return document.getElementById(id)}
function now(){return performance.now()}
var C=2*Math.PI*45;
function ring(id){return '<div class="ring" id="'+id+'"><svg viewBox="0 0 100 100"><circle class="bgc" cx="50" cy="50" r="45"/><circle class="fg" cx="50" cy="50" r="45" stroke-dasharray="'+C+'" stroke-dashoffset="0"/></svg><b></b></div>'}
function setRing(id,frac,label){var r=$(id);if(!r)return;r.querySelector(".fg").setAttribute("stroke-dashoffset",String(C*(1-Math.max(0,Math.min(1,frac)))));var b=r.querySelector("b");if(b.textContent!==String(label))b.textContent=label}
function nameOf(n){return (QUIZ[n]||{}).name||'Class quiz'}
function ord(n){var s=["th","st","nd","rd"],v=n%100;return n+(s[(v-20)%10]||s[v]||s[0])}

// ---------- sound (TV only, quiet, can be muted with M) ----------
var AC=null,muted=ls("gfq-mute")==="1";
function audio(){if(!AC){try{AC=new (window.AudioContext||window.webkitAudioContext)()}catch(e){}}if(AC&&AC.state==="suspended")AC.resume()}
function tone(f,t,d,v,type){if(muted||!AC)return;var o=AC.createOscillator(),g=AC.createGain();o.type=type||"sine";o.frequency.value=f;g.gain.setValueAtTime(0,AC.currentTime+t);g.gain.linearRampToValueAtTime(v||.08,AC.currentTime+t+.02);g.gain.exponentialRampToValueAtTime(.0001,AC.currentTime+t+d);o.connect(g);g.connect(AC.destination);o.start(AC.currentTime+t);o.stop(AC.currentTime+t+d+.05)}
var SND={tick:function(last){tone(last?880:660,0,.12,.06,"triangle")},open:function(){tone(523,0,.18,.07);tone(784,.08,.25,.07)},
  reveal:function(){tone(523,0,.3,.07);tone(659,.1,.3,.07);tone(784,.2,.45,.08)},
  fanfare:function(){[523,659,784,1047].forEach(function(f,i){tone(f,i*.14,.5,.08,"triangle")});tone(1047,.7,1.1,.07,"triangle")}};

// ---------- confetti ----------
function confetti(){var c=document.createElement("canvas");c.className="confetti";document.body.appendChild(c);var x=c.getContext("2d"),W=c.width=innerWidth,H=c.height=innerHeight,cols=["#C9A24A","#B5483A","#2F6FB0","#3D7A4A","#F3EEE1"],ps=[];
  for(var i=0;i<180;i++)ps.push({x:Math.random()*W,y:-Math.random()*H*.6,vx:(Math.random()-.5)*3,vy:2+Math.random()*4,r:Math.random()*6.28,vr:(Math.random()-.5)*.3,w:6+Math.random()*8,h:4+Math.random()*6,c:cols[i%5]});
  var t0=now();(function f(){var t=now()-t0;x.clearRect(0,0,W,H);ps.forEach(function(p){p.x+=p.vx;p.y+=p.vy;p.vy+=.03;p.r+=p.vr;x.save();x.translate(p.x,p.y);x.rotate(p.r);x.fillStyle=p.c;x.fillRect(-p.w/2,-p.h/2,p.w,p.h);x.restore()});if(t<6500)requestAnimationFrame(f);else c.remove()})()}

// ================= HOST (the TV) =================
function host(n){
  var L=QUIZ[n];if(!L){app.innerHTML='<p class="pad">No quiz for that lesson.</p>';return}
  var HK="gfq-host-"+n,code=null,key=null,s=null,view="",viewQ=-2,boardFor=-1,auto=-1,busy=false,openAt=0,endAt=0,lastTick=-1,shownNames=0,timer=null;
  var url=location.origin+location.pathname+"?l="+n,shortUrl=url.replace(/^https?:\/\//,"");
  function shuf(a){a=a.slice();for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1)),t=a[i];a[i]=a[j];a[j]=t}return a}
  function mix(q){var idx=shuf(q.o.map(function(_,i){return i}));return {q:q.q,o:idx.map(function(i){return q.o[i]}),a:idx.indexOf(q.a),n:q.n,r:q.r}}
  function create(){view="";rpc("quiz_create",{p_lesson:+n,p_questions:L.qs.map(mix)}).then(function(g){code=g.code;key=g.host_key;ls(HK,JSON.stringify({code:code,key:key}));poll()}).catch(function(e){app.innerHTML='<p class="pad">Could not start the game: '+esc(e.message)+'</p>'})}
  function start(){var saved=null;try{saved=JSON.parse(ls(HK)||"null")}catch(e){}
    if(saved&&saved.code){rpc("quiz_state",{p_code:saved.code}).then(function(st){if(st.lesson==+n&&/^(lobby|question|reveal)$/.test(st.state)){code=saved.code;key=saved.key;poll()}else create()}).catch(function(){if(!app.innerHTML)app.innerHTML='<p class="pad">Could not connect. Still trying.</p>';setTimeout(start,2000)})}else create()}
  var turn=0;
  function poll(){clearTimeout(timer);var me=++turn;rpc("quiz_state",{p_code:code}).then(function(x){if(me===turn)onState(x)}).catch(function(){}).then(function(){if(me===turn)timer=setTimeout(poll,700)})}
  window.addEventListener("online",function(){if(code)poll()});
  function next(){if(busy)return;busy=true;rpc("quiz_next",{p_code:code,p_key:key}).then(function(){busy=false;poll()}).catch(function(){busy=false;var g=$("go");if(g)g.disabled=false})}
  function top(left){return '<div class="top"><span>'+left+'</span><span class="r"><button class="icon" id="snd" title="Sound (M)">'+(muted?"🔇":"🔊")+'</button><button class="icon" id="fs" title="Full screen (F)">⛶</button></span></div>'}
  function qlabel(){return nameOf(n)+' · Question '+(s.q_index+1)+' of '+s.total}
  function tiles(opts,ans,dist){return '<div class="tiles">'+opts.map(function(t,i){var c="tile o"+i;if(ans!=null)c+=i===ans?" right":" dim";return '<div class="'+c+'"><span class="sh">'+SH[i]+'</span><span>'+esc(t)+'</span>'+(dist?'<span class="n">'+dist[i]+'</span>':'')+'</div>'}).join("")+'</div>'}
  function wantView(){
    if(!s)return "";
    if(s.state==="lobby")return "lobby";
    if(s.state==="question")return now()<openAt?"preview":"answering";
    if(s.state==="reveal")return boardFor===s.q_index?"board":"reveal";
    if(s.state==="done")return "podium";
    return "ended";
  }
  function onState(st){
    s=st;
    if(s.state==="question"){var t=now(),oa=t+s.opens_in*1000,ea=t+(s.opens_in+s.seconds_left)*1000;
      if(viewQ!==s.q_index||Math.abs(oa-openAt)>400)openAt=oa;if(viewQ!==s.q_index||Math.abs(ea-endAt)>400)endAt=ea;
      var done=now()>=endAt+250||(s.players>0&&s.answered>=s.players&&now()>=openAt);
      if(done&&auto!==s.q_index){auto=s.q_index;next()}}
    render();
  }
  function render(){
    var v=wantView();if(!v)return;
    if(v===view&&(s.q_index===viewQ||v==="lobby")){partial();return}
    view=v;viewQ=s.q_index;var h="";
    if(v==="lobby"){shownNames=0;
      h='<div class="tv">'+top(nameOf(n))+'<h1>'+esc(L.title)+'</h1><div class="lobby"><div class="qr" id="qr"></div><div><p class="join">Scan to join</p><p class="url">'+esc(shortUrl)+'</p><div class="names" id="names"></div></div></div><div class="lobbyfoot"><span class="count" id="cnt"></span><span><button class="btn ghost" id="new" style="font-size:2.4vh;margin-right:1vw">New game</button><button class="btn" id="go">Start</button></span></div></div>';
    }else if(v==="preview"){
      h='<div class="tv">'+top(qlabel())+'<div class="preview"><p class="prompt fade">'+esc(s.prompt)+'</p>'+ring("rg")+'</div></div>';
    }else if(v==="answering"){
      h='<div class="tv">'+top(qlabel())+'<div class="qhead"><p class="prompt">'+esc(s.prompt)+'</p>'+ring("rg")+'</div>'+tiles(s.options)+'<div class="qfoot"><span class="answered" id="ans"></span><button class="btn ghost" id="go" style="font-size:2.4vh">Show answer</button></div></div>';
    }else if(v==="reveal"){
      h='<div class="tv reveal">'+top(qlabel())+'<p class="prompt">'+esc(s.prompt)+'</p>'+tiles(s.options,s.answer,s.dist)+(s.note?'<div class="note">'+esc(s.note)+'</div>':'')+'<div class="qfoot"><span class="soft">'+right()+'</span><button class="btn" id="go">'+(s.q_index+1>=s.total?'Final results':'Leaderboard')+'</button></div></div>';
    }else if(v==="board"){
      h='<div class="tv">'+top(qlabel())+'<div class="board" id="bd"><h2>Leaderboard</h2></div><div class="qfoot"><span></span><button class="btn" id="go">Next question</button></div></div>';
    }else if(v==="podium"){
      var b=s.board;h='<div class="tv">'+top(nameOf(n)+' · Final results')+'<div class="podium">'+[[b[1],2],[b[0],1],[b[2],3]].map(function(x){if(!x[0])return '<div class="pd" style="visibility:hidden"></div>';return '<div class="pd p'+x[1]+'" id="p'+x[1]+'"><div class="who">'+esc(x[0].name)+'</div><div class="pts">'+x[0].score.toLocaleString()+' pts</div><div class="blk">'+x[1]+'</div></div>'}).join("")+'</div><div class="rest">'+b.slice(3).map(function(p,i){return '<span>'+ord(i+4)+' '+esc(p.name)+' · '+p.score.toLocaleString()+'</span>'}).join("")+'</div><div class="qfoot"><span></span><button class="btn ghost" id="new" style="font-size:2.4vh">New game</button></div></div>';
    }else{
      h='<div class="tv">'+top(nameOf(n))+'<div class="preview"><p class="prompt">This game has ended.</p><button class="btn" id="new">New game</button></div></div>';
    }
    app.innerHTML=h;wire();
    if(v==="lobby"){var q=$("qr");if(q&&window.qrcode){var qr=qrcode(0,"M");qr.addData(url);qr.make();q.innerHTML=qr.createSvgTag({cellSize:8,margin:0,scalable:true})}}
    if(v==="answering")SND.open();
    if(v==="reveal")SND.reveal();
    if(v==="board")drawBoard();
    if(v==="podium")podium();
    partial();
  }
  function right(){if(!s.dist)return "";var r=s.dist[s.answer]||0,t=s.dist.reduce(function(a,b){return a+b},0);return t?(r+' of '+t+' got it right'):'No answers'}
  function partial(){
    if(view==="lobby"){var nm=$("names");if(nm&&s.names.length>shownNames){for(var i=shownNames;i<s.names.length;i++){var e=document.createElement("span");e.textContent=s.names[i];nm.appendChild(e)}shownNames=s.names.length}
      var c=$("cnt");if(c)c.textContent=s.players+(s.players===1?' player':' players');var g=$("go");if(g)g.disabled=!s.players}
    if(view==="answering"){var a=$("ans");if(a)a.innerHTML='<b>'+s.answered+'</b> of '+s.players+' answered'}
  }
  function drawBoard(){
    var bd=$("bd");if(!bd)return;var all=s.board.slice(),top5=all.slice(0,5);
    var prev=all.map(function(p){return {name:p.name,score:p.score-p.gained}}).sort(function(a,b){return b.score-a.score});
    var oldIdx={};prev.forEach(function(p,i){oldIdx[p.name]=i});
    top5.forEach(function(p,i){var r=document.createElement("div");r.className="row"+(i===0?" first":"");r.innerHTML='<span class="rk">'+(i+1)+'</span><span class="nm">'+esc(p.name)+'</span>'+(p.streak>=2?'<span class="fire">🔥'+p.streak+'</span>':'')+(p.gained?'<span class="g">+'+p.gained+'</span>':'')+'<span class="sc">'+p.score.toLocaleString()+'</span>';bd.appendChild(r)});
    var rows=bd.querySelectorAll(".row");if(!rows.length){bd.insertAdjacentHTML("beforeend",'<p class="soft" style="text-align:center">No scores yet.</p>');return}
    var hgt=rows[0].offsetHeight+parseFloat(getComputedStyle(bd).gap||0);
    rows.forEach(function(r,i){var o=oldIdx[top5[i].name];var d=(Math.min(o,6)-i)*hgt;r.style.transition="none";r.style.transform="translateY("+d+"px)"});
    bd.offsetHeight;
    setTimeout(function(){rows.forEach(function(r){r.style.transition="";r.style.transform="none"})},250);
  }
  function podium(){[["p3",500],["p2",1600],["p1",2900]].forEach(function(x){setTimeout(function(){var e=$(x[0]);if(e)e.classList.add("show");if(x[0]==="p1"){SND.fanfare();confetti()}else tone(x[0]==="p2"?587:523,0,.35,.07,"triangle")},x[1])})}
  function advance(){audio();
    if(view==="lobby"){if(s&&s.players)next()}
    else if(view==="preview"||view==="answering"){auto=s.q_index;next()}
    else if(view==="reveal"){if(s.q_index+1>=s.total)next();else{boardFor=s.q_index;render()}}
    else if(view==="board")next();
  }
  function wire(){var g=$("go");if(g)g.onclick=function(){g.disabled=true;advance()};
    var nw=$("new");if(nw)nw.onclick=function(){if(view==="lobby"||view==="podium"||view==="ended"||confirm("Start a new game?")){ls(HK,null);create()}};
    var sd=$("snd");if(sd)sd.onclick=function(){toggleMute();sd.textContent=muted?"🔇":"🔊"};
    var fs=$("fs");if(fs)fs.onclick=full}
  function toggleMute(){muted=!muted;ls("gfq-mute",muted?"1":"0");audio()}
  function full(){var d=document;if(!d.fullscreenElement){(d.documentElement.requestFullscreen||function(){}).call(d.documentElement)}else d.exitFullscreen()}
  document.addEventListener("keydown",function(e){if(e.target.tagName==="INPUT")return;var k=e.key;
    if(k===" "||k==="Enter"||k==="ArrowRight"||k==="PageDown"||k==="n"||k==="N"){e.preventDefault();advance()}
    else if(k==="m"||k==="M"){toggleMute();var sd=$("snd");if(sd)sd.textContent=muted?"🔇":"🔊"}
    else if(k==="f"||k==="F")full()});
  document.addEventListener("pointerdown",audio,{once:true});
  (function frame(){
    if(s&&s.state==="question"){var t=now();
      if(view==="preview"&&t>=openAt)render();
      if(view==="preview")setRing("rg",(openAt-t)/((s.q_index===0?3:0)+((QUIZ[n].qs[s.q_index]||{}).r||4))/1000,Math.max(1,Math.ceil((openAt-t)/1000)));
      if(view==="answering"){var left=Math.max(0,(endAt-t)/1000),sec=Math.ceil(left);setRing("rg",left/s.time_limit,sec);
        if(sec<=5&&sec>0&&sec!==lastTick){lastTick=sec;SND.tick(sec===1)}
        if(left<=0&&auto!==s.q_index){auto=s.q_index;next()}}}
    requestAnimationFrame(frame)})();
  start();
}

// ================= JOIN BY LESSON (the QR code) =================
function byLesson(n){
  var t=null;
  function wait(){app.innerHTML='<div class="ph"><div class="center"><h1>'+esc(nameOf(n))+'</h1><p class="soft">Waiting for the teacher to start the game</p><span class="dots"><i></i><i></i><i></i></span></div></div>';clearTimeout(t);t=setTimeout(check,2500)}
  function check(){rpc("quiz_current",{p_lesson:+n}).then(function(code){if(!code)return wait();if(ls("gfq-"+code))return player(code,n);form(code)}).catch(wait)}
  function form(code,msg){var saved=ls("gfq-name")||"";
    app.innerHTML='<div class="ph"><div class="center" style="justify-content:flex-start;padding-top:12vh"><h1>'+esc(nameOf(n))+'</h1><label class="nml" for="nm">Your name</label>'+(msg?'<p style="color:#E9A99C">'+esc(msg)+'</p>':'')+'<input id="nm" maxlength="24" autocomplete="given-name" value="'+esc(saved)+'"><button class="btn" id="jn" style="width:100%;font-size:20px;padding:16px">Join</button></div></div>';
    var go=function(){var v=$("nm").value.trim();if(!v)return;$("jn").disabled=true;ls("gfq-name",v);rpc("quiz_join_lesson",{p_lesson:+n,p_name:v}).then(function(r){ls("gfq-"+r.code,r.player);player(r.code,n)}).catch(function(e){/no game/.test(e.message)?wait():form(code,"Could not join. Try again.")})};
    $("jn").onclick=go;$("nm").onkeydown=function(e){if(e.key==="Enter")go()};$("nm").focus()}
  check();
}

// ================= PLAYER (phones) =================
function player(code,lesson){
  var pid=ls("gfq-"+code),s=null,view="",viewQ=-2,openAt=0,endAt=0,locked=-1,myPick=null,timer=null,stop=false;
  var turn=0;
  function poll(){if(stop||!pid)return;clearTimeout(timer);var me=++turn;rpc("quiz_state",{p_code:code,p_player:pid}).then(function(x){if(me===turn&&!stop)onState(x)}).catch(function(){}).then(function(){if(me===turn&&!stop)timer=setTimeout(poll,800)})}
  window.addEventListener("online",poll);document.addEventListener("visibilitychange",function(){if(!document.hidden&&pid)poll()});
  function onState(st){s=st;var n=lesson||s.lesson;
    if(s.state==="missing"||s.state==="closed"){stop=true;ls("gfq-"+code,null);if(n)return byLesson(n);app.innerHTML='<div class="ph"><div class="center"><h1>That game has ended</h1><a class="btn" href="index.html">Go to the lessons</a></div></div>';return}
    if(!s.me){stop=true;ls("gfq-"+code,null);if(n)return byLesson(n);return}
    if(s.state==="question"){var t=now(),oa=t+s.opens_in*1000,ea=t+(s.opens_in+s.seconds_left)*1000;if(viewQ!==s.q_index||Math.abs(oa-openAt)>400)openAt=oa;if(viewQ!==s.q_index||Math.abs(ea-endAt)>400)endAt=ea}
    render()}
  function want(){if(s.state==="lobby")return "lobby";
    if(s.state==="question"){if(s.me.answered!=null||locked===s.q_index)return "locked";return now()<openAt?"preview":"answering"}
    if(s.state==="reveal")return "reveal";if(s.state==="done")return "done";return ""}
  function bar(){return '<div class="bar"><span>Question <b>'+(s.q_index+1)+'</b> of '+s.total+'</span><span>'+esc(s.me.name)+' · <b>'+s.me.score.toLocaleString()+'</b></span></div>'}
  function render(){var v=want();if(!v)return;if(v===view&&s.q_index===viewQ){partial();return}
    view=v;viewQ=s.q_index;var me=s.me,h="";
    if(v==="lobby")h='<div class="ph"><div class="center"><div class="big">You\'re in</div><p style="font-size:22px;margin:0">'+esc(me.name)+'</p><p class="soft" id="pc"></p><span class="dots"><i></i><i></i><i></i></span></div></div>';
    else if(v==="preview")h='<div class="ph">'+bar()+'<div class="center"><p class="soft" style="margin:0">Get ready</p><div class="countbig" id="cd"></div><p class="pq">'+esc(s.prompt)+'</p></div></div>';
    else if(v==="answering")h='<div class="ph">'+bar()+'<div class="tbar"><i id="tb"></i></div><p class="pq">'+esc(s.prompt)+'</p><div class="pbtns">'+s.options.map(function(t,i){return '<button class="pbtn o'+i+'" data-i="'+i+'"><span class="sh">'+SH[i]+'</span><span>'+esc(t)+'</span></button>'}).join("")+'</div></div>';
    else if(v==="locked"){var pk=me.answered!=null?me.answered:myPick;h='<div class="ph">'+bar()+'<div class="center"><div class="lock o'+pk+'">'+SH[pk]+'</div><div class="big" style="font-size:30px">Locked in</div><p class="soft" style="margin:0">'+esc(s.options[pk])+'</p><span class="dots" style="margin-top:12px"><i></i><i></i><i></i></span></div></div>'}
    else if(v==="reveal"){var cls=me.answered==null?"none":(me.correct?"ok":"no");
      var stand=me.rank===1?(s.players>1?'1st of '+s.players+' · you\'re in the lead':'1st'):(ord(me.rank)+' of '+s.players+(me.ahead?' · '+me.ahead.gap.toLocaleString()+' behind '+esc(me.ahead.name):''));
      h='<div class="res '+cls+'"><div class="mark">'+(cls==="ok"?"✓":cls==="no"?"✗":"⏱")+'</div><div class="big">'+(cls==="ok"?"Correct":cls==="no"?"Not this time":"Out of time")+'</div>'+(me.correct?'<div class="pts">+'+me.points.toLocaleString()+'</div>':'')+(me.correct&&me.streak>=2?'<div class="fire">🔥 '+me.streak+' in a row'+(me.bonus?' · includes +'+me.bonus+' streak bonus':'')+'</div>':'')+'<div class="stand">'+stand+'</div><p class="ans">Answer: <b>'+esc(s.options[s.answer])+'</b></p>'+(s.note?'<div class="pnote">'+esc(s.note)+'</div>':'')+'</div>';
      if(navigator.vibrate)navigator.vibrate(me.correct?[40,60,40]:120)}
    else if(v==="done")h='<div class="ph"><div class="center" style="justify-content:flex-start;padding-top:6vh"><p class="soft" style="margin:0">Final</p><div class="big">'+ord(me.rank)+' place</div><p style="font-size:22px;margin:4px 0 10px">'+me.score.toLocaleString()+' points</p><ul class="mini">'+s.board.slice(0,5).map(function(p,i){return '<li'+(p.name===me.name?' class="me"':'')+'><span>'+(i+1)+'. '+esc(p.name)+'</span><b>'+p.score.toLocaleString()+'</b></li>'}).join("")+'</ul></div></div>';
    app.innerHTML=h;
    app.querySelectorAll(".pbtn").forEach(function(b){b.onclick=function(){if(locked===s.q_index)return;var i=+b.getAttribute("data-i"),q=s.q_index;locked=q;myPick=i;if(navigator.vibrate)navigator.vibrate(30);render();
      rpc("quiz_answer",{p_code:code,p_player:pid,p_choice:i}).then(function(r){if(r&&r.ok===false&&r.why==="early"){locked=-1;view="";render()}poll()}).catch(function(){locked=-1;view="";render()})}});
    partial()}
  function partial(){if(view==="lobby"){var pc=$("pc");if(pc)pc.textContent=s.players+(s.players===1?' player':' players')+' in. Watch the screen.'}}
  (function frame(){if(stop)return;if(s&&s.state==="question"){var t=now();
      if(view==="preview"){if(t>=openAt)render();else{var c=$("cd"),v=Math.ceil((openAt-t)/1000);if(c&&c.textContent!==String(v))c.textContent=v}}
      if(view==="answering"){var tb=$("tb");if(tb)tb.style.width=(100*Math.max(0,(endAt-t)/1000)/s.time_limit)+"%"}}
    requestAnimationFrame(frame)})();
  if(pid)poll();else if(lesson)byLesson(lesson);else app.innerHTML='<div class="ph"><div class="center"><h1>Scan the code on the screen to join</h1><a class="btn" href="index.html">Go to the lessons</a></div></div>';
}

if(P.get("host"))host(P.get("host"));
else if(P.get("l"))byLesson(P.get("l"));
else if(P.get("g"))player(P.get("g").trim(),null);
else app.innerHTML='<div class="ph"><div class="center"><h1>Scan the code on the screen to join</h1><a class="btn" href="index.html">Go to the lessons</a></div></div>';
})();
