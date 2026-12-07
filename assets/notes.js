// Per-section notes autosave to localStorage, keyed by page+section id.
(function(){
  function keyFor(id){ return 'ccprep:' + location.pathname + ':' + id; }
  document.querySelectorAll('textarea[data-note-id]').forEach(function(ta){
    var id = ta.getAttribute('data-note-id');
    var k = keyFor(id);
    var saved = localStorage.getItem(k);
    if(saved) ta.value = saved;
    var status = ta.parentElement.querySelector('.saved');
    var t;
    ta.addEventListener('input', function(){
      clearTimeout(t);
      if(status) status.textContent = '儲存中…';
      t = setTimeout(function(){
        localStorage.setItem(k, ta.value);
        if(status) status.textContent = '已儲存在這台裝置（' + new Date().toLocaleTimeString('zh-TW') + '）';
      }, 400);
    });
    if(saved && status) status.textContent = '已讀取先前筆記';
  });
})();
