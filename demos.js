(function(){
var box=document.getElementById('demo');
if(!box)return;
var input=box.querySelector('textarea'),output=box.querySelector('pre'),run=box.querySelector('.run'),reset=box.querySelector('.reset'),
    status=box.querySelector('.demo-status'),tabs=[].slice.call(box.querySelectorAll('.tabs button')),note=box.querySelector('.demo-note');
var tools={
  logs:{note:'Replaces passwords, tokens, emails and card numbers. The sample uses made-up secrets.',busy:false},
  sql:{note:'Reads a SQL Server execution plan (.sqlplan XML) and lists what slows it down.'},
  ssis:{note:'Checks an SSIS package (.dtsx XML) for broken references and risky settings.'}
};
var LIMIT=100000,current='logs',samples=null,loaded=null,python=null,typed={};
box.hidden=false;

function get(url){return fetch(url).then(function(r){if(!r.ok)throw new Error(url+' '+r.status);return r.json()})}
function loadSamples(){return samples||(samples=get('py/samples.json').then(function(s){return loaded=s}).catch(function(e){samples=null;throw e}))}
function show(name,fresh){
  if(input.value)typed[current]=input.value;
  if(fresh)delete typed[name];
  current=name;
  tabs.forEach(function(t){t.setAttribute('aria-pressed',String(t.dataset.tool===name))});
  note.textContent=tools[name].note;
  output.textContent='';status.textContent='';
  input.value=typed[name]||(loaded?loaded[name]:'');
  // the sample may still be on its way, so never write over anything typed meanwhile
  loadSamples().then(function(s){if(current===name&&!input.value)input.value=s[name]},function(){status.textContent='The sample could not load. You can still paste your own text.'});
}
function startPython(){
  return python||(python=new Promise(function(ok,fail){
    var s=document.createElement('script');s.src='py/pyodide.js';s.onload=ok;s.onerror=fail;document.head.appendChild(s);
  }).then(function(){
    // loadPyodide never settles if the wasm file is missing, so check it and put a time limit on the start
    return fetch('py/pyodide.asm.wasm').then(function(r){
      if(!r.ok)throw new Error('python runtime '+r.status);
      return Promise.race([
        Promise.all([loadPyodide({indexURL:new URL('py/',location.href).href,stdLibURL:new URL('py/stdlib.bin',location.href).href}),get('py/tools.json')]),
        new Promise(function(_,no){setTimeout(function(){no(new Error('timeout'))},90000)})
      ]);
    });
  }).then(function(done){
    var py=done[0];
    py.globals.set('SOURCES',JSON.stringify(done[1]));
    py.runPython([
      'import contextlib, io, json, os, sys',
      'for path, text in json.loads(SOURCES).items():',
      '    full = "/app/" + path',
      '    os.makedirs(os.path.dirname(full), exist_ok=True)',
      '    open(full, "w", encoding="utf-8").write(text)',
      'sys.path.insert(0, "/app")',
      'def run_tool(name, text):',
      '    path = "/tmp/input." + {"logs": "log", "sql": "sqlplan", "ssis": "dtsx"}[name]',
      '    open(path, "w", encoding="utf-8").write(text)',
      '    if name == "logs":',
      '        from support_engineer_toolkit.logs.cli import main',
      '        args = ["ingest", path, "--assume-year", "2024", "--sort"]',
      '    elif name == "sql":',
      '        from sql_optimizer_toolkit.cli import main',
      '        args = ["analyze", path]',
      '    else:',
      '        from ssis_validator.cli import main',
      '        args = [path]',
      '    raw = io.BytesIO()',
      '    out = io.TextIOWrapper(raw, encoding="utf-8", write_through=True)',
      '    with contextlib.redirect_stdout(out), contextlib.redirect_stderr(out):',
      '        try:',
      '            main(args)',
      '        except SystemExit:',
      '            pass',
      '    out.flush()',
      '    return raw.getvalue().decode("utf-8")'
    ].join('\n'));
    return py;
  }).catch(function(e){python=null;throw e}));
}
function print(text){
  output.textContent='';
  text.split(/(\[REDACTED:[a-z_]+\])/).forEach(function(part,i){
    if(i%2){var m=document.createElement('mark');m.textContent=part;output.appendChild(m)}
    else output.appendChild(document.createTextNode(part));
  });
  output.scrollTop=0;
}
run.addEventListener('click',function start(){
  var name=current,text=input.value;
  if(!text&&!loaded){
    // pressed before the sample arrived: wait for it, then run
    run.disabled=true;
    status.textContent='Loading the sample…';
    loadSamples().then(function(s){
      run.disabled=false;
      if(current!==name)return;
      if(!input.value)input.value=s[name];
      start();
    },function(){
      run.disabled=false;
      if(current===name)status.textContent='The sample could not load. You can still paste your own text.';
    });
    return;
  }
  if(!text.trim()){status.textContent='Paste some text first, or reset the sample.';return}
  if(text.length>LIMIT){status.textContent='That is more than this demo takes (100,000 characters).';return}
  run.disabled=true;
  status.textContent=python?'Running…':'Starting Python in your browser. The first run takes a few seconds.';
  startPython().then(function(py){
    var fn=py.globals.get('run_tool');
    try{if(current===name){print(fn(name,text));status.textContent='Done. This ran on your device.'}}
    finally{fn.destroy()}
  }).catch(function(){status.textContent='The demo could not run in this browser. The code is on GitHub.'})
    .then(function(){run.disabled=false});
});
reset.addEventListener('click',function(){input.value='';show(current,true)});
tabs.forEach(function(t){t.addEventListener('click',function(){show(t.dataset.tool)})});
var near=new IntersectionObserver(function(e){if(e[0].isIntersecting){near.disconnect();show(current)}},{rootMargin:'600px'});
near.observe(box);
})();
