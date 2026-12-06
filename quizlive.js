// Live class quiz page (host on the TV, players on phones). Built by build.js into public/quiz.html.
module.exports=function(LESSONS,DEEP){
const data={};LESSONS.forEach(L=>{const dp=DEEP[L.n]||{};data[L.n]={title:L.title,qs:L.quiz.concat(dp.quiz||[]).map(q=>({q:q[0],o:q[1],a:q[2],n:q[3]}))}});
return `<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover"><title>Gospel Foundations live quiz</title>
<style>
:root{--bg:#1E2430;--card:#283041;--ink:#F3EEE1;--soft:#B8B1A3;--gold:#C9A24A;--c0:#B5483A;--c1:#2F6FB0;--c2:#C9A24A;--c3:#3D7A4A}
*{box-sizing:border-box}body{margin:0;background:var(--bg);color:var(--ink);font-family:-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,sans-serif;min-height:100vh}
main{max-width:1100px;margin:0 auto;padding:20px}h1{font-size:28px;margin:0 0 6px}.soft{color:var(--soft)}
.btn{font:inherit;font-weight:700;font-size:18px;padding:14px 22px;border-radius:12px;border:0;background:var(--gold);color:#1E2430;cursor:pointer}.btn:disabled{opacity:.4}
input{font:inherit;font-size:20px;padding:14px;border-radius:12px;border:2px solid #5A5446;background:#11151d;color:var(--ink);width:100%}
.opts{display:grid;grid-template-columns:1fr 1fr;gap:12px;margin-top:16px}.opt{font:inherit;font-size:19px;font-weight:600;color:#fff;border:0;border-radius:14px;padding:18px;min-height:90px;text-align:left;cursor:pointer}
.o0{background:var(--c0)}.o1{background:var(--c1)}.o2{background:var(--c2);color:#1E2430}.o3{background:var(--c3)}.opt.dim{opacity:.3}.opt.right{outline:5px solid #fff}
.shape{display:inline-block;width:28px;font-size:22px}
.lobby{display:grid;grid-template-columns:auto 1fr;gap:28px;align-items:center}.qr{background:#fff;padding:14px;border-radius:14px;width:300px;height:300px}.qr img,.qr canvas{width:100%;height:100%}
.code{font-size:64px;font-weight:800;letter-spacing:.08em;color:var(--gold)}.names{display:flex;flex-wrap:wrap;gap:8px;margin-top:14px}.names span{background:var(--card);padding:8px 12px;border-radius:999px;font-size:18px}
.prompt{font-size:34px;line-height:1.25;margin:10px 0}.bar{height:10px;background:#11151d;border-radius:6px;overflow:hidden}.bar i{display:block;height:100%;background:var(--gold);transition:width .25s linear}
.row{display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap}.big{font-size:44px;font-weight:800}
.board{list-style:none;padding:0;margin:14px 0}.board li{display:flex;justify-content:space-between;background:var(--card);margin:6px 0;padding:12px 16px;border-radius:10px;font-size:22px}.board li:first-child{background:#5B4A2A}
.dist{display:flex;gap:10px;align-items:flex-end;height:150px;margin:14px 0}.dist div{flex:1;border-radius:8px 8px 0 0;position:relative;min-height:6px}.dist b{position:absolute;top:-28px;left:0;right:0;text-align:center;font-size:20px}
.note{background:var(--card);padding:14px 16px;border-radius:12px;font-size:20px;margin-top:12px}
.phone .opt{min-height:110px;font-size:18px}.phone .prompt{font-size:22px}.center{text-align:center}.res{font-size:30px;font-weight:800;margin:30px 0 8px}
@media(max-width:700px){.lobby{grid-template-columns:1fr}.qr{width:240px;height:240px;margin:0 auto}.opts{grid-template-columns:1fr}.prompt{font-size:24px}}
</style></head><body><main id="app"><p class="soft">Loading…</p></main>
<script src="https://cdn.jsdelivr.net/npm/qrcode-generator@1.4.4/qrcode.min.js"></script>
<script>
var SB="https://vhbncufczlnqunzissby.supabase.co/rest/v1/rpc/",KEY="sb_publishable_YirfKFUucGoRXQaakxEljQ_0VEmo0qP";
var QUIZ=${JSON.stringify(data)};
var SH=["▲","◆","●","■"];
function rpc(fn,body){return fetch(SB+fn,{method:"POST",headers:{"apikey":KEY,"Authorization":"Bearer "+KEY,"Content-Type":"application/json"},body:JSON.stringify(body||{})}).then(function(r){return r.json().then(function(j){if(!r.ok)throw new Error(j&&j.message||"error");return j})})}
function esc(s){return String(s==null?"":s).replace(/[&<>"']/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]})}
function ls(k,v){try{if(v===undefined)return localStorage.getItem(k);localStorage.setItem(k,v)}catch(e){}}
var app=document.getElementById("app"),P=new URLSearchParams(location.search),timer=null,last="";
function opts(o,cls,ans,dist){return '<div class="opts">'+o.map(function(t,i){var c="opt o"+i;if(ans!=null)c+=(i===ans?" right":" dim");return '<button class="'+c+(cls||"")+'" data-i="'+i+'"><span class="shape">'+SH[i]+'</span>'+esc(t)+'</button>'}).join("")+'</div>'}
function board(b){return '<ol class="board">'+b.map(function(p,i){return '<li><span>'+(i+1)+'. '+esc(p.name)+'</span><b>'+p.score+'</b></li>'}).join("")+'</ol>'}
// ---------- HOST (the TV) ----------
function host(n){
  var L=QUIZ[n];if(!L){app.innerHTML="<p>No quiz for that lesson.</p>";return}
  var code=null,key=null;
  function shuf(a){a=a.slice();for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1)),t=a[i];a[i]=a[j];a[j]=t}return a}
  function mix(q){var idx=shuf(q.o.map(function(_,i){return i}));return {q:q.q,o:idx.map(function(i){return q.o[i]}),a:idx.indexOf(q.a),n:q.n}}
  function start(){rpc("quiz_create",{p_lesson:+n,p_questions:L.qs.map(mix)}).then(function(g){code=g.code;key=g.host_key;poll()}).catch(function(e){app.innerHTML='<p>Could not start the game: '+esc(e.message)+'</p>'})}
  function next(){rpc("quiz_next",{p_code:code,p_key:key}).then(poll)}
  function poll(){clearTimeout(timer);rpc("quiz_state",{p_code:code}).then(draw).catch(function(){}).then(function(){timer=setTimeout(poll,1000)})}
  var autoRevealed=-1;
  function draw(s){
    var url=location.origin+location.pathname+"?l="+n,h="";
    if(s.state==="lobby"){
      h='<h1>Lesson '+n+' live quiz</h1><p class="soft">'+esc(L.title)+'</p><div class="lobby"><div class="qr" id="qr"></div><div><p class="code" style="font-size:44px;letter-spacing:0">Scan to join</p><p class="soft" style="font-size:20px">Point your phone camera at the code, then type your name.</p><p class="soft" style="font-size:16px;word-break:break-all">'+esc(url.split('//').pop())+'</p></div></div><div class="row" style="margin-top:20px"><span class="big">'+s.players+' joined</span><button class="btn" id="go"'+(s.players?'':' disabled')+'>Start the quiz</button></div><div class="names">'+s.names.map(function(x){return '<span>'+esc(x)+'</span>'}).join("")+'</div>';
    }else if(s.state==="question"){
      var left=Math.ceil(s.seconds_left);
      if((left<=0||s.answered>=s.players)&&autoRevealed!==s.q_index){autoRevealed=s.q_index;next();}
      h='<div class="row"><span class="soft" style="font-size:20px">Question '+(s.q_index+1)+' of '+s.total+'</span><span class="big">'+left+'</span></div><div class="bar"><i style="width:'+(100*s.seconds_left/s.time_limit)+'%"></i></div><p class="prompt">'+esc(s.prompt)+'</p>'+opts(s.options)+'<div class="row" style="margin-top:16px"><span style="font-size:22px">'+s.answered+' of '+s.players+' answered</span><button class="btn" id="go">Show answer</button></div>';
    }else if(s.state==="reveal"){
      var mx=Math.max.apply(null,s.dist.concat([1]));
      h='<div class="row"><span class="soft" style="font-size:20px">Question '+(s.q_index+1)+' of '+s.total+'</span></div><p class="prompt">'+esc(s.prompt)+'</p>'+opts(s.options,"",s.answer)+'<div class="dist">'+s.dist.map(function(c,i){return '<div class="o'+i+'" style="height:'+(100*c/mx)+'%"><b>'+c+'</b></div>'}).join("")+'</div>'+(s.note?'<div class="note">'+esc(s.note)+'</div>':'')+'<h2 style="margin-top:20px">Leaderboard</h2>'+board(s.board.slice(0,5))+'<div class="row"><span></span><button class="btn" id="go">'+(s.q_index+1>=s.total?'Final results':'Next question')+'</button></div>';
    }else if(s.state==="done"){
      h='<h1>Final results</h1>'+(s.board[0]?'<p class="big" style="color:var(--gold)">🏆 '+esc(s.board[0].name)+'</p>':'')+board(s.board)+'<button class="btn" onclick="location.reload()">New game</button>';
    }
    if(h!==last){last=h;app.innerHTML=h;var b=document.getElementById("go");if(b)b.onclick=function(){b.disabled=true;next()};
      var q=document.getElementById("qr");if(q&&window.qrcode){var qr=qrcode(0,"M");qr.addData(url);qr.make();q.innerHTML=qr.createSvgTag({cellSize:8,margin:0,scalable:true})}}
  }
  start();
}
// ---------- JOIN BY LESSON (the QR code) ----------
function byLesson(n){
  function wait(){app.innerHTML='<div class="phone center"><h1>Lesson '+esc(n)+' quiz</h1><p class="soft">Waiting for the teacher to start the game…</p></div>';setTimeout(check,3000)}
  function check(){rpc("quiz_current",{p_lesson:+n}).then(function(code){if(!code)return wait();if(ls("gfq-"+code))return player(code);form(code)}).catch(wait)}
  function form(code,msg){app.innerHTML='<div class="phone"><h1>Lesson '+esc(n)+' quiz</h1>'+(msg?'<p style="color:#E9A99C">'+esc(msg)+'</p>':'')+'<input id="nm" maxlength="24" placeholder="Your name" autocomplete="given-name"><p><button class="btn" id="jn" style="width:100%">Join</button></p></div>';
    var go=function(){var v=document.getElementById("nm").value.trim();if(!v)return;document.getElementById("jn").disabled=true;rpc("quiz_join_lesson",{p_lesson:+n,p_name:v}).then(function(r){ls("gfq-"+r.code,r.player);player(r.code)}).catch(function(){form(code,"Could not join. Try again.")})};
    document.getElementById("jn").onclick=go;document.getElementById("nm").onkeydown=function(e){if(e.key==="Enter")go()};document.getElementById("nm").focus()}
  check();
}
// ---------- PLAYER (phones) ----------
function player(code){
  var pid=ls("gfq-"+code);
  function joinForm(msg){app.innerHTML='<div class="phone"><h1>Join the class quiz</h1><p class="soft">Game '+esc(code)+'</p>'+(msg?'<p style="color:#E9A99C">'+esc(msg)+'</p>':'')+'<input id="nm" maxlength="24" placeholder="Your name" autocomplete="given-name"><p><button class="btn" id="jn" style="width:100%">Join</button></p></div>';
    var go=function(){var v=document.getElementById("nm").value.trim();if(!v)return;document.getElementById("jn").disabled=true;rpc("quiz_join",{p_code:code,p_name:v}).then(function(id){pid=id;ls("gfq-"+code,id);poll()}).catch(function(e){joinForm(/not found/.test(e.message)?"That game has ended or the code is wrong.":"Could not join. Try again.")})};
    document.getElementById("jn").onclick=go;document.getElementById("nm").onkeydown=function(e){if(e.key==="Enter")go()}}
  function poll(){clearTimeout(timer);rpc("quiz_state",{p_code:code,p_player:pid}).then(draw).catch(function(){}).then(function(){timer=setTimeout(poll,1000)})}
  function draw(s){
    var h="",me=s.me||{};
    if(s.state==="missing"){app.innerHTML="<p>That game was not found.</p>";clearTimeout(timer);return}
    if(!s.me){joinForm();clearTimeout(timer);return}
    if(s.state==="lobby")h='<div class="phone center"><p class="res">You\\'re in, '+esc(me.name)+'</p><p class="soft">Watch the screen. The quiz starts soon.</p></div>';
    else if(s.state==="question"){
      if(me.answered!=null)h='<div class="phone center"><p class="res">Answer locked in</p><p class="soft">Waiting for everyone…</p></div>';
      else h='<div class="phone"><p class="soft">Question '+(s.q_index+1)+' of '+s.total+'</p><p class="prompt">'+esc(s.prompt)+'</p>'+opts(s.options)+'</div>';
    }else if(s.state==="reveal"){
      var r=me.answered==null?'No answer':(me.correct?'Correct! +'+me.points:'Not this time');
      h='<div class="phone"><p class="res center" style="color:'+(me.correct?'#8FD19E':'#E9A99C')+'">'+r+'</p><p class="center" style="font-size:22px;margin:0">'+me.score+' points · #'+me.rank+' of '+s.players+'</p><p class="soft" style="margin:16px 0 4px">Answer: <b style="color:var(--ink)">'+esc(s.options[s.answer])+'</b></p>'+(s.note?'<div class="note" style="font-size:17px;line-height:1.5">'+esc(s.note)+'</div>':'')+'</div>';
    }else if(s.state==="done")h='<div class="phone center"><p class="res">Final: #'+me.rank+'</p><p style="font-size:22px">'+me.score+' points</p>'+board(s.board.slice(0,5))+'</div>';
    if(h!==last){last=h;app.innerHTML=h;app.querySelectorAll(".opt").forEach(function(b){b.onclick=function(){var i=+b.getAttribute("data-i");app.querySelectorAll(".opt").forEach(function(x){x.disabled=true;if(x!==b)x.classList.add("dim")});rpc("quiz_answer",{p_code:code,p_player:pid,p_choice:i}).then(poll)}})}
  }
  if(pid)poll();else joinForm();
}
if(P.get("host"))host(P.get("host"));else if(P.get("g"))player(P.get("g").trim());else if(P.get("l"))byLesson(P.get("l"));
else{app.innerHTML='<div class="phone"><h1>Join the class quiz</h1><input id="cd" inputmode="numeric" maxlength="4" placeholder="Game code"><p><button class="btn" id="gc" style="width:100%">Next</button></p></div>';document.getElementById("gc").onclick=function(){var v=document.getElementById("cd").value.trim();if(v)location.search="?g="+encodeURIComponent(v)}}
</script></body></html>`};
