/* =========================================================
   Shared script for every page (nav, doodles, marquee, slider)
   ========================================================= */
   (function () {
    /* 1. Floating doodle background (injected so every page gets the same one) */
    var sprite =
      '<svg width="0" height="0" style="position:absolute" aria-hidden="true">' +
      '<symbol id="d-star" viewBox="0 0 40 40"><path d="M20 2Q22 18 38 20Q22 22 20 38Q18 22 2 20Q18 18 20 2Z" fill="currentColor"/></symbol>' +
      '<symbol id="d-flower" viewBox="0 0 40 40"><g fill="currentColor"><circle cx="20" cy="10" r="8"/><circle cx="30" cy="17" r="8"/><circle cx="26" cy="29" r="8"/><circle cx="14" cy="29" r="8"/><circle cx="10" cy="17" r="8"/></g><circle cx="20" cy="20" r="5" fill="#FFF6E6"/></symbol>' +
      '<symbol id="d-squiggle" viewBox="0 0 40 40"><path d="M2 20Q8 8 14 20T26 20T38 20" fill="none" stroke="currentColor" stroke-width="3.5" stroke-linecap="round"/></symbol>' +
      '<symbol id="d-ring" viewBox="0 0 40 40"><circle cx="20" cy="20" r="13" fill="none" stroke="currentColor" stroke-width="4"/></symbol>' +
      '<symbol id="d-dots" viewBox="0 0 40 40"><g fill="currentColor"><circle cx="8" cy="10" r="3.5"/><circle cx="24" cy="8" r="3.5"/><circle cx="16" cy="24" r="3.5"/><circle cx="32" cy="26" r="3.5"/></g></symbol>' +
      '<symbol id="d-sun" viewBox="0 0 40 40"><circle cx="20" cy="20" r="7" fill="currentColor"/><path d="M20 4v5M20 31v5M4 20h5M31 20h5M8.7 8.7l3.5 3.5M27.8 27.8l3.5 3.5M31.3 8.7l-3.5 3.5M12.2 27.8l-3.5 3.5" stroke="currentColor" stroke-width="3" stroke-linecap="round"/></symbol>' +
      '<symbol id="d-cloud" viewBox="0 0 40 40"><path d="M10 30a7 7 0 0 1 0-14a9 9 0 0 1 17-2a7.5 7.5 0 0 1 3 16z" fill="currentColor"/></symbol>' +
      '<symbol id="d-plus" viewBox="0 0 40 40"><path d="M20 6v28M6 20h28" stroke="currentColor" stroke-width="5" stroke-linecap="round"/></symbol>' +
      '<symbol id="d-bunny" viewBox="0 0 40 40"><g fill="currentColor"><ellipse cx="14" cy="10" rx="4.5" ry="10"/><ellipse cx="26" cy="10" rx="4.5" ry="10"/><circle cx="20" cy="27" r="11"/></g><circle cx="16" cy="26" r="1.9" fill="#FFF6E6"/><circle cx="24" cy="26" r="1.9" fill="#FFF6E6"/></symbol>' +
      '<symbol id="d-bear" viewBox="0 0 40 40"><g fill="currentColor"><circle cx="11" cy="11" r="5.5"/><circle cx="29" cy="11" r="5.5"/><circle cx="20" cy="23" r="12"/></g><ellipse cx="20" cy="28" rx="5" ry="3.6" fill="#FFF6E6"/><circle cx="15" cy="21" r="1.9" fill="#FFF6E6"/><circle cx="25" cy="21" r="1.9" fill="#FFF6E6"/></symbol>' +
      '<symbol id="d-bird" viewBox="0 0 40 40"><g fill="currentColor"><ellipse cx="18" cy="24" rx="12" ry="9"/><circle cx="29" cy="15" r="6.5"/><path d="M34 13l6 3-6 3z"/><path d="M8 22L1 17l2 9z"/></g><circle cx="30" cy="14" r="1.6" fill="#FFF6E6"/><path d="M12 25Q18 31 24 25" fill="none" stroke="#FFF6E6" stroke-width="2" stroke-linecap="round"/></symbol>' +
      '<symbol id="d-fish" viewBox="0 0 40 40"><path d="M3 20Q14 5 28 20Q14 35 3 20Z M26 20L38 10V30Z" fill="currentColor"/><circle cx="11" cy="19" r="1.9" fill="#FFF6E6"/></symbol>' +
      '<symbol id="d-butterfly" viewBox="0 0 40 40"><g fill="currentColor"><ellipse cx="11" cy="14" rx="8" ry="10" transform="rotate(-25 11 14)"/><ellipse cx="29" cy="14" rx="8" ry="10" transform="rotate(25 29 14)"/><ellipse cx="13" cy="28" rx="6" ry="7" transform="rotate(20 13 28)"/><ellipse cx="27" cy="28" rx="6" ry="7" transform="rotate(-20 27 28)"/></g><rect x="18.3" y="9" width="3.4" height="26" rx="1.7" fill="#4B3428" opacity=".7"/></symbol>' +
      '</svg>';
  
    /* [shape, x%, y%, colour, size px, delay s, rotation deg] */
    var doodles = [
      ["star",4,3,"#F29BBA",34,0,15],
      ["bird",90,5,"#7FC2E8",42,-2,-8],
      ["flower",8,17,"#7FC2E8",44,-4,0],
      ["squiggle",86,19,"#7FB070",50,-1,0],
      ["bear",94,31,"#D9A877",40,-3,0],
      ["star",5,36,"#7FC2E8",30,-5,-12],
      ["flower",91,47,"#F29BBA",42,-2,0],
      ["squiggle",6,66,"#F29BBA",50,-1,0],
      ["star",93,62,"#7FB070",36,-3,0],
      ["ring",10,78,"#7FC2E8",32,-4,0],
      ["flower",90,76,"#7FC2E8",40,-2,0],
      ["bird",48,87,"#F6CE5C",36,-5,8],
      ["star",84,90,"#F29BBA",30,-1,0],
      ["dots",3,89,"#7FB070",40,-3,0],
      ["sun",12,6,"#F6CE5C",46,-2.5,0],
      ["cloud",78,10,"#7FC2E8",56,-4.5,0],
      ["plus",95,12,"#F29BBA",28,-5.5,0],
      ["fish",20,22,"#7FB070",38,-3.5,-14],
      ["star",70,25,"#F6CE5C",30,-6.5,10],
      ["dots",96,40,"#7FC2E8",36,-2.2,0],
      ["sun",3,46,"#F6CE5C",40,-4.2,0],
      ["cloud",8,58,"#F29BBA",52,-1.2,0],
      ["plus",4,72,"#7FC2E8",28,-3.2,0],
      ["bunny",96,68,"#F29BBA",40,-6.2,0],
      ["butterfly",92,84,"#7FC2E8",40,-2.8,14],
      ["star",14,92,"#7FC2E8",28,-4.8,0],
      ["squiggle",70,94,"#F29BBA",46,-1.8,0],
      ["ring",30,95,"#7FB070",28,-5.8,0],
      ["plus",60,3,"#7FB070",24,-3.8,0]
    ];
    var layer = '<div class="doodles" aria-hidden="true">' + doodles.map(function (d) {
      return '<svg class="dd" viewBox="0 0 40 40" style="--x:' + d[1] + '%;--y:' + d[2] + '%;--c:' + d[3] +
             ';--s:' + d[4] + 'px;--d:' + d[5] + 's;--r:' + d[6] + 'deg"><use href="#d-' + d[0] + '"/></svg>';
    }).join('') + '</div>';
    document.body.insertAdjacentHTML('afterbegin', sprite + layer);
  
    /* 2. Hamburger menu */
    var nav = document.getElementById('nav');
    if (nav) {
      var toggle = nav.querySelector('.menu-toggle');
      toggle.addEventListener('click', function () {
        var open = nav.classList.toggle('open');
        toggle.setAttribute('aria-expanded', open);
      });
      nav.querySelectorAll('#menu a').forEach(function (a) {
        a.addEventListener('click', function () {
          nav.classList.remove('open');
          toggle.setAttribute('aria-expanded', 'false');
        });
      });
    }
  
    /* 3. Marquee: fill the track from data-text (identical halves = seamless loop) */
    var track = document.querySelector('.marquee-track');
    if (track && !track.children.length) {
      for (var i = 0; i < 20; i++) {
        var s = document.createElement('span');
        s.textContent = track.dataset.text;
        track.appendChild(s);
      }
    }
  
    /* 4. Photo slider (home page): one image per page, auto-swipes, also swipeable by hand */
    var gallery = document.querySelector('header');
    if (gallery) {
      var slides = gallery.querySelectorAll('img');
      var cur = 0, timer;
      var go = function (i) { cur = i; gallery.scrollTo({ left: i * gallery.clientWidth, behavior: 'smooth' }); };
      var stop = function () { clearInterval(timer); };
      var start = function () {
        stop();
        if (slides.length < 2 || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
        timer = setInterval(function () { go((cur + 1) % slides.length); }, 3500);
      };
      gallery.addEventListener('scroll', function () { cur = Math.round(gallery.scrollLeft / gallery.clientWidth); }, { passive: true });
      ['pointerdown', 'touchstart'].forEach(function (e) { gallery.addEventListener(e, stop, { passive: true }); });
      ['pointerup', 'touchend'].forEach(function (e) { gallery.addEventListener(e, start, { passive: true }); });
      start();
    }
  
    var reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  
    /* 5. Service page: each polaroid swipes to its next photo automatically */
    document.querySelectorAll('.swipe').forEach(function (sw, k) {
      var tr = sw.querySelector('.swipe-track');
      var n = tr.children.length;
      if (n < 2 || reduce) return;
      var clone = tr.children[0].cloneNode(true);       /* copy of the 1st photo at the end = endless swipe */
      clone.alt = ''; clone.setAttribute('aria-hidden', 'true');
      tr.appendChild(clone);
      var i = 0;
      setTimeout(function () {
        setInterval(function () {
          i++;
          tr.style.transform = 'translateX(-' + (i * 100) + '%)';
          if (i === n) {
            tr.addEventListener('transitionend', function reset() {
              tr.removeEventListener('transitionend', reset);
              tr.style.transition = 'none';
              tr.style.transform = 'translateX(0)';
              i = 0;
              void tr.offsetWidth;
              tr.style.transition = '';
            });
          }
        }, 3600);
      }, k * 700);                                       /* stagger so they do not all move together */
    });
  
    /* 6. Scroll reveal + letters popping in */
    var revealSel = '.intro,.description-info .polaroid,.description .button1,.method-way,.donation>p,.donation .button1,' +
      '.step,.end,.row .polaroid,.row .detail,.contact-card,.map-frame,.closing,.support,footer .contact,footer iframe';
    var headSel = '.concept>h2,.services>h2,.contact-section>h2,.support-section>h2,.description>h2';
    if ('IntersectionObserver' in window) {
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (e) {
          if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
        });
      }, { threshold: 0.18, rootMargin: '0px 0px -6% 0px' });
  
      document.querySelectorAll(revealSel).forEach(function (el) {
        el.classList.add('reveal');
        var sibs = Array.prototype.filter.call(el.parentNode.children, function (s) { return s.matches(revealSel); });
        el.style.setProperty('--rd', (sibs.indexOf(el) % 4) * 0.12 + 's');
        var row = el.closest('.row');
        if (row) {
          var idx = Array.prototype.indexOf.call(row.parentNode.children, row);
          var isPol = el.classList.contains('polaroid');
          el.classList.add((idx % 2 === 0) === isPol ? 'rv-l' : 'rv-r');
        } else if (el.classList.contains('step') || el.classList.contains('end')) {
          el.classList.add(el.classList.contains('left') ? 'rv-l' : 'rv-r');
        }
        io.observe(el);
      });
  
      document.querySelectorAll(headSel).forEach(function (h) {
        var text = h.textContent.trim();
        h.setAttribute('aria-label', text);
        h.textContent = '';
        Array.from(text).forEach(function (ch, n) {
          var s = document.createElement('span');
          s.className = 'ch'; s.setAttribute('aria-hidden', 'true');
          s.style.setProperty('--i', n);
          s.textContent = ch === ' ' ? '\u00A0' : ch;
          h.appendChild(s);
        });
        h.classList.add('h-pop');
        io.observe(h);
      });
    }
  
    /* 7. Scroll progress bar + back-to-top bunny + doodle parallax */
    var bar = document.createElement('div');
    bar.className = 'progress'; bar.setAttribute('aria-hidden', 'true');
    document.body.appendChild(bar);
    var top = document.createElement('button');
    top.className = 'to-top'; top.setAttribute('aria-label', '回到頂部');
    top.innerHTML = '<svg viewBox="0 0 40 40" aria-hidden="true"><use href="#d-bunny"/></svg>';
    top.addEventListener('click', function () { window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' }); });
    document.body.appendChild(top);
    var dds = document.querySelectorAll('.dd');
    var speeds = [-0.05, 0.03, -0.02, 0.06, -0.035];
    var ticking = false;
    function onScroll() {
      var y = window.scrollY, max = document.documentElement.scrollHeight - window.innerHeight;
      bar.style.setProperty('--p', max > 0 ? Math.min(1, y / max) : 0);
      top.classList.toggle('show', y > 500);
      if (!reduce) dds.forEach(function (d, n) { d.style.translate = '0 ' + (y * speeds[n % 5]) + 'px'; });
      ticking = false;
    }
    window.addEventListener('scroll', function () {
      if (!ticking) { ticking = true; requestAnimationFrame(onScroll); }
    }, { passive: true });
    onScroll();
  
    /* 8. Click / tap sparkles */
    if (!reduce) {
      var cols = ['#F29BBA', '#7FC2E8', '#7FB070', '#F6CE5C'];
      document.addEventListener('pointerdown', function (e) {
        for (var k = 0; k < 7; k++) {
          var sp = document.createElement('span');
          sp.className = 'spark';
          var a = (Math.PI * 2 * k) / 7 + Math.random() * 0.6, r = 36 + Math.random() * 34;
          sp.style.left = e.clientX + 'px'; sp.style.top = e.clientY + 'px';
          sp.style.setProperty('--dx', Math.cos(a) * r + 'px');
          sp.style.setProperty('--dy', Math.sin(a) * r + 'px');
          sp.style.color = cols[k % 4];
          sp.innerHTML = '<svg viewBox="0 0 40 40"><path d="M20 2Q22 18 38 20Q22 22 20 38Q18 22 2 20Q18 18 20 2Z" fill="currentColor"/></svg>';
          sp.addEventListener('animationend', function () { this.remove(); });
          document.body.appendChild(sp);
        }
      });
    }
  })();