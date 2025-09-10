(() => {
  const KEY = 'entries_v1';
  const params = new URLSearchParams(location.search);
  const todayISO = new Date().toISOString().slice(0,10);
  const date = params.get('date') || todayISO;
  document.getElementById('day-title').textContent = date;

  const entriesEl = document.querySelector('#entries');
  const textEl = document.querySelector('#text');
  const addBtn = document.querySelector('#add');

  function load(){ try {return JSON.parse(localStorage.getItem(KEY)||'[]')}catch{return[]} }
  function save(arr){ localStorage.setItem(KEY, JSON.stringify(arr)); }

  function render(){
    entriesEl.innerHTML = '';
    const list = load().filter(e => e.iso.startsWith(date));
    list.sort((a,b)=>a.iso<b.iso?-1:1);
    list.forEach(e=>{
      const div=document.createElement('div');
      div.className='entry';
      div.textContent = new Date(e.iso).toLocaleTimeString([], {hour:'2-digit',minute:'2-digit'}) + ' — ' + e.text;
      entriesEl.appendChild(div);
    });
  }

  function upsert(entry){
    const arr=load();
    arr.push(entry);
    save(arr);
  }

  addBtn.onclick=()=>{
    const trimmed=textEl.value.trim();
    if(!trimmed) return;
    upsert({id:crypto.randomUUID(), iso:new Date().toISOString(), text:trimmed});
    textEl.value='';
    render();
  };

  document.querySelectorAll('.ghost').forEach(btn=>btn.onclick=()=>{
    textEl.value=btn.dataset.quick+(textEl.value?' — '+textEl.value:'');
    textEl.focus();
  });

  render();
})();