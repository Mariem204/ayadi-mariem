(function(){
  var reduce=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  // scroll reveal (elements stay visible at rest; they animate as they enter)
  if(!reduce && 'IntersectionObserver' in window){
    var els=[].slice.call(document.querySelectorAll('section.wrap > *, .sechead, .cap, .exp, .role, .ent'));
    var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target);}})},{rootMargin:'0px 0px -8% 0px'});
    els.forEach(function(el){var r=el.getBoundingClientRect();if(r.top>window.innerHeight)io.observe(el);});
  }
  // folders → windows
  document.querySelectorAll('[data-open]').forEach(function(f){
    f.addEventListener('click',function(){
      var id=f.getAttribute('data-open');
      document.querySelectorAll('[data-open]').forEach(function(x){x.classList.toggle('on',x===f)});
      document.querySelectorAll('.win').forEach(function(w){w.classList.toggle('on',w.id==='win-'+id)});
    });
  });
  // dock bounce before navigating
  document.querySelectorAll('a.app').forEach(function(a){
    a.addEventListener('click',function(e){
      if(reduce||a.classList.contains('active'))return;
      e.preventDefault();a.classList.add('bounce');setTimeout(function(){location.href=a.getAttribute('href')},420);
    });
  });
})();
(function(){var f=document.getElementById('pfilters');if(!f)return;
f.addEventListener('click',function(e){var b=e.target.closest('button');if(!b)return;
f.querySelectorAll('button').forEach(function(x){x.classList.toggle('on',x===b)});
var v=b.getAttribute('data-f');document.querySelectorAll('#pgrid .pcard').forEach(function(c){c.hidden=!(v==='all'||c.getAttribute('data-cat')===v);});});})();
(function(){document.querySelectorAll('.vbox').forEach(function(b){var v=b.querySelector('video'),p=b.querySelector('.vplay');if(!v||!p)return;
p.addEventListener('click',function(){document.querySelectorAll('.vbox video').forEach(function(o){if(o!==v)o.pause();});b.classList.add('playing');v.play();});
v.addEventListener('pause',function(){if(v.currentTime===0||v.ended)b.classList.remove('playing');});});})();
