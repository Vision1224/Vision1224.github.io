(function(){
var sec=document.getElementById('ask');if(!sec)return;
// Set data-endpoint on the section to the Worker address (ending in /ask) to switch the chat on.
var url=sec.getAttribute('data-endpoint');if(!url)return;
var form=sec.querySelector('form'),input=form.querySelector('input'),btn=form.querySelector('button'),
log=sec.querySelector('.ask-log'),status=sec.querySelector('.demo-status'),busy=false;
var FAIL='The chat is not available right now. Email damianv2420@gmail.com or use the LinkedIn link below.';
input.disabled=btn.disabled=false;status.textContent='';
function add(cls,text){var p=document.createElement('p');p.className=cls;p.textContent=text;log.appendChild(p);while(log.children.length>12)log.removeChild(log.firstChild);log.scrollTop=log.scrollHeight}
form.addEventListener('submit',function(e){
  e.preventDefault();var q=input.value.trim();if(!q||busy)return;
  busy=true;btn.disabled=true;status.textContent='Thinking…';add('q',q);
  var stop=new AbortController(),timer=setTimeout(function(){stop.abort()},30000);
  fetch(url,{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({question:q}),signal:stop.signal})
    .then(function(r){return r.json().then(function(d){return {ok:r.ok&&!d.unavailable,d:d}})})
    .then(function(x){add('a',typeof x.d.answer==='string'&&x.d.answer?x.d.answer:FAIL);if(x.ok)input.value=''})
    .catch(function(){add('a',FAIL)})
    .then(function(){clearTimeout(timer);busy=false;btn.disabled=false;status.textContent=''});
});
})();
