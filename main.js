/* shared scripts — hamburger menu + topbar scroll */
(function(){
  var btn=document.getElementById("menuToggle");
  var menu=document.getElementById("topbarMenu");
  if(!btn||!menu) return;
  btn.setAttribute("aria-expanded","false");
  function closeMenu(){menu.classList.remove("open");document.body.style.overflow="";document.documentElement.style.overflow="";document.body.style.position="";document.body.style.width="";btn.textContent="=";btn.setAttribute("aria-expanded","false");}
  function openMenu(){menu.classList.add("open");document.body.style.overflow="hidden";document.documentElement.style.overflow="hidden";document.body.style.position="fixed";document.body.style.width="100%";var tc=document.getElementById("themeColor");if(tc)tc.content="#eeedea";btn.textContent="✕";btn.setAttribute("aria-expanded","true");}
  btn.addEventListener("click",function(e){e.stopPropagation();menu.classList.contains("open")?closeMenu():openMenu();});
  document.addEventListener("click",function(e){if(menu.classList.contains("open")&&!menu.contains(e.target)&&e.target!==btn){closeMenu();}});
})();

(function(){
  var bar=document.querySelector(".topbar");
  if(!bar||window.innerWidth<=600)return;

  var start=20,end=200;
  var range=end-start;

  // collapsed values
  var maxInset=Math.max(0,(window.innerWidth/2)-240);
  var ticking=false;

  function lerp(a,b,t){return a+(b-a)*t;}

  var lastT=-1;

  function update(){
    var y=window.scrollY;
    var t=Math.min(Math.max((y-start)/range,0),1);
    // ease-out curve for smoother feel
    t=1-Math.pow(1-t,2.5);

    // skip repaint if progress hasn't meaningfully changed
    var rounded=Math.round(t*100)/100;
    if(rounded===lastT){ticking=false;return;}
    lastT=rounded;

    // backdrop-filter handled by CSS transition on .scrolled class
    bar.classList.toggle("scrolled",t>0.15);

    if(t<=0){
      bar.style.cssText="";
      ticking=false;
      return;
    }

    var inset=lerp(0,maxInset,t);
    var top=lerp(0,12,t);
    var padV=lerp(20,10,t);
    var padH=lerp(40,28,t);
    var radius=lerp(0,980,t);
    var bgAlpha=lerp(0,0.35,t);
    var shadow=lerp(0,0.04,t);

    bar.style.left=inset+"px";
    bar.style.right=inset+"px";
    bar.style.top=top+"px";
    bar.style.padding=padV+"px "+padH+"px";
    bar.style.borderRadius=radius+"px";
    bar.style.background="rgba(255,255,255,"+bgAlpha+")";
    bar.style.boxShadow="0 1px 12px rgba(0,0,0,"+shadow+"), 0 0 0 "+lerp(0,0.5,t)+"px rgba(255,255,255,"+lerp(0,0.5,t)+") inset";

    ticking=false;
  }

  window.addEventListener("scroll",function(){
    if(!ticking){ticking=true;requestAnimationFrame(update);}
  },{passive:true});

  window.addEventListener("resize",function(){
    maxInset=Math.max(0,(window.innerWidth/2)-240);
  });

  update();
})();

/* section reveal — case study pages */
(function(){
  var sections = [].slice.call(document.querySelectorAll('.doc .section, .doc .case-nav, .doc .meta, .doc .stats, .doc .app-gallery, .doc .gallery-nav, .doc .testimonial-band, .doc > .pill, .doc > .role, .doc > h1, .doc > p.role'));
  if (!sections.length || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    sections.forEach(function(el) { el.classList.add('s-visible'); });
    return;
  }
  sections.forEach(function(el) { el.classList.add('s-reveal'); });
  var obs = new IntersectionObserver(function(entries) {
    entries.forEach(function(e) {
      if (e.isIntersecting) {
        e.target.classList.add('s-visible');
        obs.unobserve(e.target);
      }
    });
  }, { threshold: 0.08, rootMargin: '0px 0px -40px 0px' });
  sections.forEach(function(el) { obs.observe(el); });
})();

/* figure zoom reveal — each figure animates independently on scroll */
(function(){
  var figs = [].slice.call(document.querySelectorAll('.doc figure'));
  if (!figs.length || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    figs.forEach(function(f) { f.classList.add('fig-visible'); });
    return;
  }
  var obs = new IntersectionObserver(function(entries) {
    entries.forEach(function(e) {
      if (e.isIntersecting) {
        e.target.classList.add('fig-visible');
        obs.unobserve(e.target);
      }
    });
  }, { threshold: 0.15, rootMargin: '0px 0px -60px 0px' });
  figs.forEach(function(f) { obs.observe(f); });
})();

/* scroll-reveal showcase projects (homepage below fold) */
(function(){
  var projs = [].slice.call(document.querySelectorAll('.show-proj.scroll-reveal'));
  if (!projs.length || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    projs.forEach(function(el) { el.classList.add('in-view'); });
    return;
  }
  var obs = new IntersectionObserver(function(entries) {
    entries.forEach(function(e) {
      if (e.isIntersecting) {
        e.target.classList.add('in-view');
        obs.unobserve(e.target);
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -80px 0px' });
  projs.forEach(function(el) { obs.observe(el); });
})();

/* deck stack pulse — signals clickability */
(function(){
  var decks = [].slice.call(document.querySelectorAll('.deck-stack'));
  if (!decks.length || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  var obs = new IntersectionObserver(function(entries) {
    entries.forEach(function(e) {
      if (e.isIntersecting) {
        e.target.classList.add('deck-pulse');
        obs.unobserve(e.target);
      }
    });
  }, { threshold: 0.3 });
  decks.forEach(function(d) { obs.observe(d); });
})();

/* cb-gallery reveal — Complex Breaks asset images */
(function(){
  var rows = [].slice.call(document.querySelectorAll('.cb-gallery .cb-row'));
  if (!rows.length || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    return;
  }
  rows.forEach(function(row) { row.classList.add('cb-reveal'); });
  var obs = new IntersectionObserver(function(entries) {
    entries.forEach(function(e) {
      if (e.isIntersecting) {
        e.target.classList.add('cb-visible');
        obs.unobserve(e.target);
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -60px 0px' });
  rows.forEach(function(row) { obs.observe(row); });
})();

/* homepage filter tabs — sliding capsule with crossfade */
(function(){
  var showcase = document.getElementById('showcase');
  var tagsContainer = document.getElementById('heroTags');
  var slider = document.getElementById('tagSlider');
  if (!showcase || !tagsContainer || !slider) return;
  var buttons = [].slice.call(tagsContainer.querySelectorAll('.t'));
  var projs = [].slice.call(showcase.querySelectorAll('.show-proj[data-tags]'));
  var active = null;
  var filterTimer = null;

  function moveSlider(btn) {
    var containerRect = tagsContainer.getBoundingClientRect();
    var btnRect = btn.getBoundingClientRect();
    slider.style.width = btnRect.width + 'px';
    slider.style.transform = 'translateX(' + (btnRect.left - containerRect.left - 3) + 'px)';
  }

  var activeBtn = tagsContainer.querySelector('.t.active');
  if (activeBtn) {
    slider.style.width = activeBtn.offsetWidth + 'px';
    slider.style.transform = 'translateX(' + (activeBtn.offsetLeft - 3) + 'px)';
  }

  window.addEventListener('resize', function() {
    var curr = tagsContainer.querySelector('.t.active');
    if (curr) moveSlider(curr);
  });

  function applyFilter(filter) {
    var isAll = !filter;
    buttons.forEach(function(b) {
      var match = isAll ? b.getAttribute('data-filter') === 'all' : b.getAttribute('data-filter') === filter;
      b.classList.toggle('active', match);
      b.setAttribute('aria-selected', match ? 'true' : 'false');
      if (match) moveSlider(b);
    });
    showcase.style.opacity = '0';
    showcase.style.transform = 'translateY(6px)';
    showcase.style.transition = 'opacity 0.25s ease, transform 0.25s ease';
    if (filterTimer) clearTimeout(filterTimer);
    filterTimer = setTimeout(function() {
      if (isAll) { showcase.classList.remove('filtered'); }
      else { showcase.classList.add('filtered'); }
      projs.forEach(function(p) {
        var container = p.closest('.show-card') || p;
        var tags = p.getAttribute('data-tags') || '';
        var shouldHide = !isAll && tags.indexOf(filter) === -1;
        if (shouldHide) { container.classList.add('filter-hidden'); }
        else { container.classList.remove('filter-hidden'); p.style.opacity=''; p.style.transform=''; p.style.transitionDelay=''; }
      });
      requestAnimationFrame(function() {
        showcase.style.opacity = '1';
        showcase.style.transform = 'translateY(0)';
        showcase.style.transition = 'opacity 0.4s ease, transform 0.4s ease';
      });
    }, 250);
  }

  buttons.forEach(function(btn) {
    btn.addEventListener('click', function() {
      var filter = btn.getAttribute('data-filter');
      if (active === filter || filter === 'all') { active = null; applyFilter(null); }
      else { active = filter; applyFilter(filter); }
    });
  });
})();

/* testimonial carousel — shared across index + inquiry */
(function(){
  var slides = [].slice.call(document.querySelectorAll('.testimonial-slide'));
  var prev = document.getElementById('testimonialPrev');
  var next = document.getElementById('testimonialNext');
  if (slides.length < 2 || !prev || !next) return;
  var current = 0;

  function goTo(i) {
    slides[current].classList.remove('active');
    slides[current].setAttribute('aria-hidden', 'true');
    current = (i + slides.length) % slides.length;
    slides[current].classList.add('active');
    slides[current].setAttribute('aria-hidden', 'false');
  }

  prev.addEventListener('click', function() { goTo(current - 1); });
  next.addEventListener('click', function() { goTo(current + 1); });
})();

/* smooth scroll only for anchor links (not browser restore) */
(function(){
  document.addEventListener('click', function(e) {
    var a = e.target.closest('a[href^="#"]');
    if (!a) return;
    var target = document.querySelector(a.getAttribute('href'));
    if (!target) return;
    e.preventDefault();
    target.scrollIntoView({ behavior: 'smooth' });
    if (!target.hasAttribute('tabindex')) target.setAttribute('tabindex', '-1');
    target.focus({ preventScroll: true });
  });
})();
