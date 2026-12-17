
(function(){
  "use strict";
  document.getElementById('year').textContent = new Date().getFullYear();
  var reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* scroll progress */
  var bar = document.getElementById('progress');
  function onScroll(){
    var h = document.documentElement;
    var max = h.scrollHeight - h.clientHeight;
    bar.style.width = (max > 0 ? (h.scrollTop / max) * 100 : 0) + '%';
  }
  window.addEventListener('scroll', onScroll, {passive:true}); onScroll();

  /* marquee */
  var items = ['Python','Django','PostgreSQL','REST APIs','JavaScript','HTML · CSS','Git · GitHub','AI Integration','Factory DX','Yokohama, Japan'];
  var half = items.map(function(t){ return '<span>' + t + ' <i>✦</i></span>'; }).join('');
  document.getElementById('track').innerHTML = half + half;

  /* typing rotator */
  var roles = ['Full Stack Developer','Python & Django Engineer','Manufacturing × IT','AI-Powered App Builder'];
  var typed = document.getElementById('typed');
  if (!reduced) {
    var ri = 0, ci = roles[0].length, deleting = true;
    (function tick(){
      var word = roles[ri];
      if (deleting) {
        ci--;
        if (ci <= 0) { ci = 0; deleting = false; ri = (ri + 1) % roles.length; word = roles[ri]; }
      } else {
        ci++;
        if (ci >= word.length) { ci = word.length; deleting = true; typed.textContent = word; setTimeout(tick, 2100); return; }
      }
      typed.textContent = word.slice(0, ci) || '\u00a0';
      setTimeout(tick, deleting ? 34 : 68);
    })();
  }

  /* reveal + counters */
  function countUp(el){
    var target = parseInt(el.getAttribute('data-count'), 10), start = null;
    if (reduced) { el.textContent = target; return; }
    function step(ts){
      if (!start) start = ts;
      var p = Math.min((ts - start) / 1100, 1);
      el.textContent = Math.round(target * (1 - Math.pow(1 - p, 3)));
      if (p < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }
  var io = new IntersectionObserver(function(entries){
    entries.forEach(function(e){
      if (!e.isIntersecting) return;
      e.target.classList.remove('pre');
      e.target.classList.add('in');
      e.target.querySelectorAll('[data-count]').forEach(countUp);
      io.unobserve(e.target);
    });
  }, {threshold: .05, rootMargin: '0px 0px 60px 0px'});
  document.querySelectorAll('.reveal').forEach(function(el){
    if (!reduced && el.getBoundingClientRect().top > window.innerHeight * .94) {
      el.classList.add('pre');
    } else {
      el.querySelectorAll('[data-count]').forEach(countUp);
    }
    io.observe(el);
  });
  /* fail-safe: never leave content hidden */
  setTimeout(function(){
    document.querySelectorAll('.reveal.pre').forEach(function(el){
      if (el.getBoundingClientRect().top < window.innerHeight * 1.6) el.classList.remove('pre');
    });
  }, 4000);

  /* portrait tilt */
  var portrait = document.getElementById('portrait');
  if (!reduced && window.matchMedia('(hover:hover)').matches) {
    portrait.parentElement.addEventListener('mousemove', function(ev){
      var r = portrait.getBoundingClientRect();
      var x = (ev.clientX - r.left) / r.width - .5;
      var y = (ev.clientY - r.top) / r.height - .5;
      portrait.style.transform = 'rotateY(' + (x * 9) + 'deg) rotateX(' + (-y * 9) + 'deg)';
    });
    portrait.parentElement.addEventListener('mouseleave', function(){ portrait.style.transform = ''; });
  }

  /* carousel */
  var slides = document.getElementById('slides');
  var total = slides.children.length, idx = 0;
  var dotsBox = document.getElementById('dots');
  var count = document.getElementById('carCount');
  for (var i = 0; i < total; i++) {
    var b = document.createElement('button');
    b.type = 'button';
    b.setAttribute('aria-label', 'Go to project ' + (i + 1));
    b.innerHTML = '<i></i>';
    (function(n){ b.addEventListener('click', function(){ go(n); }); })(i);
    dotsBox.appendChild(b);
  }
  function go(n){
    idx = (n + total) % total;
    slides.style.transform = 'translateX(-' + (idx * 100) + '%)';
    Array.prototype.forEach.call(dotsBox.children, function(d, j){
      d.classList.toggle('on', j === idx);
    });
    count.textContent = '0' + (idx + 1) + ' / 0' + total;
  }
  document.getElementById('prevBtn').addEventListener('click', function(){ go(idx - 1); });
  document.getElementById('nextBtn').addEventListener('click', function(){ go(idx + 1); });
  var touchX = null;
  slides.addEventListener('touchstart', function(e){ touchX = e.touches[0].clientX; }, {passive:true});
  slides.addEventListener('touchend', function(e){
    if (touchX === null) return;
    var dx = e.changedTouches[0].clientX - touchX;
    if (Math.abs(dx) > 48) go(idx + (dx < 0 ? 1 : -1));
    touchX = null;
  }, {passive:true});
  go(0);

  /* Machida Tour video: load the YouTube player only on tap.
     Error 153 ("Video player configuration error") is triggered when the
     embed sends no Referer, so the player must NOT use
     referrerpolicy="no-referrer" or a sandbox attribute. */
  var machidaPlay = document.getElementById('machidaPlay');
  if (machidaPlay) {
    machidaPlay.addEventListener('click', function(){
      var frame = document.getElementById('machidaVideo');
      var player = document.createElement('iframe');
      player.src = 'https://www.youtube-nocookie.com/embed/6NAeIicCLUA?autoplay=1&rel=0';
      player.title = 'Experience the Heart of Japanese Culture in Tokyo: The Machida Tour';
      player.allow = 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share';
      player.referrerPolicy = 'strict-origin-when-cross-origin';
      player.allowFullscreen = true;
      frame.textContent = '';
      frame.appendChild(player);
    });
  }

  /* copy demo login */
  var copyBtn = document.getElementById('copyDemo');
  copyBtn.addEventListener('click', function(){
    var text = 'demo / demo1234';
    function done(){ copyBtn.textContent = 'Copied ✓'; setTimeout(function(){ copyBtn.textContent = 'Copy login'; }, 1800); }
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(done, done);
    } else { done(); }
  });

  /* stack filter */
  var filterBtns = document.querySelectorAll('#filters button');
  var bubbles = document.querySelectorAll('#bubbles .bubble');
  filterBtns.forEach(function(btn){
    btn.addEventListener('click', function(){
      filterBtns.forEach(function(x){ x.classList.remove('on'); });
      btn.classList.add('on');
      var f = btn.getAttribute('data-f');
      bubbles.forEach(function(bub){
        bub.classList.toggle('dim', f !== 'all' && bub.getAttribute('data-cat') !== f);
      });
    });
  });
})();
