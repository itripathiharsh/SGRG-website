/* SGRG Group — interactions (vanilla JS, no dependencies) */
(function () {
  'use strict';
  document.documentElement.classList.remove('no-js');

  /* ---------- Sticky header ---------- */
  var header = document.querySelector('.header');
  var hero = document.querySelector('.hero, .page-hero');
  if (header) {
    var onScroll = function () {
      var trigger = hero ? hero.offsetHeight - 110 : 90;
      header.classList.toggle('is-stuck', window.scrollY > Math.max(trigger, 40));
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  /* ---------- Mobile menu ---------- */
  var burger = document.querySelector('.burger');
  if (burger) {
    burger.addEventListener('click', function () {
      var open = document.body.classList.toggle('menu-open');
      burger.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    document.querySelectorAll('.mmenu a').forEach(function (a) {
      a.addEventListener('click', function () {
        document.body.classList.remove('menu-open');
        burger.setAttribute('aria-expanded', 'false');
      });
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && document.body.classList.contains('menu-open')) {
        document.body.classList.remove('menu-open');
        burger.setAttribute('aria-expanded', 'false');
        burger.focus();
      }
    });
  }

  /* ---------- Scroll reveal ---------- */
  var reveals = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && reveals.length) {
    var ro = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add('is-in'); ro.unobserve(en.target); }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });
    reveals.forEach(function (el) { ro.observe(el); });
  } else {
    reveals.forEach(function (el) { el.classList.add('is-in'); });
  }

  /* ---------- Count-up stats ---------- */
  function animateCount(el) {
    var target = parseFloat(el.getAttribute('data-count'));
    var decimals = (el.getAttribute('data-count').split('.')[1] || '').length;
    var dur = 1500, start = null;
    function step(ts) {
      if (!start) start = ts;
      var p = Math.min((ts - start) / dur, 1);
      var eased = 1 - Math.pow(1 - p, 3);
      el.textContent = (target * eased).toFixed(decimals);
      if (p < 1) requestAnimationFrame(step);
      else el.textContent = target.toFixed(decimals);
    }
    requestAnimationFrame(step);
  }
  var counters = document.querySelectorAll('[data-count]');
  if (counters.length) {
    if ('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      var co = new IntersectionObserver(function (entries) {
        entries.forEach(function (en) {
          if (en.isIntersecting) { animateCount(en.target); co.unobserve(en.target); }
        });
      }, { threshold: 0.5 });
      counters.forEach(function (el) { co.observe(el); });
    } else {
      counters.forEach(function (el) { el.textContent = el.getAttribute('data-count'); });
    }
  }

  /* ---------- Testimonial slider ---------- */
  var slider = document.querySelector('.tslider');
  if (slider) {
    var slides = slider.querySelectorAll('.tslide');
    var dots = slider.querySelectorAll('.tnav button');
    var idx = 0, timer = null;
    var reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    function show(i) {
      slides.forEach(function (s, n) { s.classList.toggle('is-active', n === i); });
      dots.forEach(function (d, n) {
        d.classList.toggle('is-active', n === i);
        d.setAttribute('aria-selected', n === i ? 'true' : 'false');
      });
      idx = i;
    }
    function play() {
      if (reduced || slides.length < 2) return;
      stop();
      timer = setInterval(function () { show((idx + 1) % slides.length); }, 7000);
    }
    function stop() { if (timer) clearInterval(timer); }
    dots.forEach(function (d, n) {
      d.addEventListener('click', function () { show(n); play(); });
    });
    slider.addEventListener('mouseenter', stop);
    slider.addEventListener('mouseleave', play);
    show(0); play();
  }

  /* ---------- Forms (front-end validation + mailto fallback) ---------- */
  document.querySelectorAll('form[data-sgrg-form]').forEach(function (form) {
    form.setAttribute('novalidate', '');
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var status = form.querySelector('.form-status') || form.parentElement.querySelector('.form-status');
      var invalid = [];
      form.querySelectorAll('[required]').forEach(function (f) {
        var ok = f.type === 'checkbox' ? f.checked : f.value.trim() !== '';
        if (ok && f.type === 'email') ok = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.value.trim());
        f.style.borderColor = ok ? '' : '#E0520F';
        if (!ok) invalid.push(f);
      });
      if (invalid.length) {
        if (status) { status.className = 'form-status is-err'; status.textContent = 'Please complete the highlighted fields.'; }
        invalid[0].focus();
        return;
      }
      var to = form.getAttribute('data-mailto') || 'enquiry@sgrg.in';
      var subject = encodeURIComponent(form.getAttribute('data-subject') || 'Website enquiry — sgrg.in');
      var body = [];
      form.querySelectorAll('input[name],textarea[name],select[name]').forEach(function (f) {
        if (f.type === 'file' || !f.name) return;
        body.push(f.name + ': ' + (f.value || '—'));
      });
      var mailto = 'mailto:' + to + '?subject=' + subject + '&body=' + encodeURIComponent(body.join('\n'));
      if (status) { status.className = 'form-status is-ok'; status.textContent = 'Thank you — your details are ready to send. Opening your email client now.'; }
      window.location.href = mailto;
      form.reset();
    });
  });

  /* ---------- Footer year ---------- */
  document.querySelectorAll('[data-year]').forEach(function (el) {
    el.textContent = new Date().getFullYear();
  });
})();
