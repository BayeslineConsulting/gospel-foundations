// the class quiz service (same one the fall class used); this key is the public one meant for web pages
// A request that never gets an answer (weak Wi-Fi, or a phone moving between Wi-Fi and cell data) is dropped after a few
// seconds so the next one can go out. Moving the game along gets longer, because sending that twice would skip a step.
var QZ=function(fn,body){return new Promise(function(ok,no){var c=window.AbortController?new AbortController():null,t=setTimeout(function(){no(new Error('no answer'));if(c)c.abort()},/^quiz_(next|create)$/.test(fn)?15000:6000);
QZsend(fn,body,c?c.signal:undefined).then(function(v){clearTimeout(t);ok(v)},function(e){clearTimeout(t);no(e)})})};
function QZsend(fn,body,sig){return fetch('https://vhbncufczlnqunzissby.supabase.co/rest/v1/rpc/'+fn,{signal:sig,method:'POST',headers:{apikey:'sb_publishable_YirfKFUucGoRXQaakxEljQ_0VEmo0qP',Authorization:'Bearer sb_publishable_YirfKFUucGoRXQaakxEljQ_0VEmo0qP','Content-Type':'application/json'},body:JSON.stringify(body||{})}).then(function(r){return r.text().then(function(t){var j=t?JSON.parse(t):null;if(!r.ok)throw new Error(j&&j.message||'error');return j})})}
