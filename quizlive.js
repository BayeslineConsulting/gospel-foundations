// Live class quiz page (host on the TV, players on phones). Built by build.js into public/quiz.html.
// Screens and logic live in assets/quiz-live.js and assets/quiz-live.css.
module.exports=function(LESSONS,quizFor,FINAL,curl){
const data={};
const pack=(title,name,qs)=>({title,name,qs:qs.map(q=>{
  const words=String(q[0]).split(/\s+/).length;
  return {q:curl(q[0]),o:q[1].map(curl),a:q[2],n:curl(q[3]),r:Math.max(4,Math.min(8,Math.round(2+words/5)))};
})});
LESSONS.forEach(L=>{data[L.n]=pack(L.title,'Lesson '+L.n+' quiz',quizFor(L.n))});
data[13]=pack('All twelve Sundays','The whole-class final',FINAL);
return `<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover, user-scalable=no"><meta name="theme-color" content="#1E2430"><title>Gospel Foundations live quiz</title><link rel="stylesheet" href="assets/quiz-live.css"></head><body><main id="app"><p class="soft pad">Loading…</p></main>
<script src="https://cdn.jsdelivr.net/npm/qrcode-generator@1.4.4/qrcode.min.js"></script>
<script>window.QUIZ=${JSON.stringify(data).replace(/</g,'\\u003c')};</script>
<script src="assets/quiz-live.js"></script></body></html>`};
