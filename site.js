(function(){
var b=document.getElementById('copy'),s=document.getElementById('status');
if(!b||!navigator.clipboard)return;
b.hidden=false;
b.addEventListener('click',function(){
  navigator.clipboard.writeText(b.dataset.copy).then(
    function(){s.textContent='Email address copied.'},
    function(){s.textContent='Copy failed. Select the address above and copy it.'});
});
})();
