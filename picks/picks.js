/* 조이맘 추천템 모음 · picks.js
   data.js 의 window.PICKS_DATA 를 읽어 카드 목록·필터·검색을 그린다. */
(function(){
  'use strict';

  var DATA = (window.PICKS_DATA && Array.isArray(window.PICKS_DATA.items)) ? window.PICKS_DATA : {updated:'', items:[]};
  var ITEMS = DATA.items.slice();

  var CAT_ORDER = ['살림·청소', '겨울·방한', '생활·문구', '육아·아이', '교양·취미', '연예·굿즈', '먹거리'];
  var SRC = {
    shorts1: {label:'쇼츠 1', cls:'shorts'},
    shorts2: {label:'쇼츠 2', cls:'shorts'},
    reels:   {label:'릴스',   cls:'reels'},
    blog:    {label:'블로그', cls:'blog'}
  };
  var WD = ['일','월','화','수','목','금','토'];

  var state = { cat: '전체', q: '' };

  var els = {
    list: document.getElementById('list'),
    chips: document.getElementById('chips'),
    q: document.getElementById('q'),
    qClear: document.getElementById('qClear'),
    count: document.getElementById('count'),
    countHint: document.getElementById('countHint'),
    empty: document.getElementById('empty'),
    emptyReset: document.getElementById('emptyReset'),
    totalCount: document.getElementById('totalCount'),
    updatedLine: document.getElementById('updatedLine'),
    toTop: document.getElementById('toTop')
  };

  function esc(s){
    return String(s == null ? '' : s)
      .replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;')
      .replace(/"/g,'&quot;').replace(/'/g,'&#39;');
  }

  function fmtDate(iso){
    var p = String(iso).split('-');
    if (p.length !== 3) return iso;
    var d = new Date(+p[0], +p[1]-1, +p[2]);
    return (+p[1]) + '.' + (+p[2]) + ' (' + WD[d.getDay()] + ')';
  }

  function norm(s){
    return String(s || '').toLowerCase().replace(/[\s·.,()\-_/]+/g,'');
  }

  function categories(){
    var counts = {};
    ITEMS.forEach(function(it){ counts[it.cat] = (counts[it.cat] || 0) + 1; });
    var list = CAT_ORDER.filter(function(c){ return counts[c]; });
    Object.keys(counts).forEach(function(c){ if (list.indexOf(c) < 0) list.push(c); });
    return list.map(function(c){ return {name:c, n:counts[c]}; });
  }

  function renderChips(){
    var cats = categories();
    var html = '<button class="chip" role="tab" data-cat="전체" aria-selected="' + (state.cat === '전체') + '">전체<span class="n">' + ITEMS.length + '</span></button>';
    cats.forEach(function(c){
      html += '<button class="chip" role="tab" data-cat="' + esc(c.name) + '" aria-selected="' + (state.cat === c.name) + '">' + esc(c.name) + '<span class="n">' + c.n + '</span></button>';
    });
    els.chips.innerHTML = html;
  }

  function filtered(){
    var tokens = state.q.trim().toLowerCase().split(/\s+/).filter(Boolean);
    return ITEMS.filter(function(it){
      if (state.cat !== '전체' && it.cat !== state.cat) return false;
      if (!tokens.length) return true;
      var hay = norm([it.product, it.title, it.cat, it.date, (SRC[it.src] || {}).label].join(' '));
      return tokens.every(function(t){ return hay.indexOf(norm(t)) >= 0; });
    });
  }

  function cardHtml(it, isNew){
    var src = SRC[it.src] || {label:it.src, cls:'blog'};
    var url = 'https://link.coupang.com/a/' + encodeURIComponent(it.code);
    var priceHtml = it.price
      ? '<span class="price">' + Number(it.price).toLocaleString('ko-KR') + '원</span><span class="price-note">게시 당시</span>'
      : '<span class="search-tag">쿠팡 인기 상품 보기</span>';

    return '' +
      '<a class="card' + (isNew ? ' new' : '') + '" href="' + esc(url) + '" target="_blank" rel="noopener sponsored" data-cat="' + esc(it.cat) + '">' +
        '<div class="card-top">' +
          '<span class="badge ' + src.cls + '">' + esc(src.label) + '</span>' +
          '<time datetime="' + esc(it.date) + '">' + esc(fmtDate(it.date)) + '</time>' +
          '<span class="cat">' + esc(it.cat) + '</span>' +
        '</div>' +
        '<h3 class="product">' + esc(it.product) + priceHtml + '</h3>' +
        '<p class="card-ctitle">' + esc(it.title) + '</p>' +
        '<span class="cta">쿠팡에서 보기' +
          '<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M5 12h13M13 6l6 6-6 6" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>' +
        '</span>' +
      '</a>';
  }

  function render(){
    var list = filtered();
    var html = list.map(function(it){ return cardHtml(it, it.date === DATA.updated); }).join('');
    els.list.innerHTML = html;
    els.empty.hidden = list.length > 0;

    var label = state.cat === '전체' ? '전체' : state.cat;
    if (state.q.trim()) {
      els.count.textContent = '검색 결과 ' + list.length + '개';
      els.countHint.textContent = ' · ' + label;
    } else {
      els.count.textContent = label + ' ' + list.length + '개';
      els.countHint.textContent = ' · 최신순';
    }

    // chips selected state refresh
    Array.prototype.forEach.call(els.chips.querySelectorAll('.chip'), function(b){
      b.setAttribute('aria-selected', String(b.getAttribute('data-cat') === state.cat));
    });

    els.qClear.hidden = !state.q;
  }

  function setCat(cat, push){
    state.cat = cat;
    if (push && history.replaceState) {
      var url = location.pathname + location.search + (cat === '전체' ? '' : '#cat=' + encodeURIComponent(cat));
      history.replaceState(null, '', url);
    }
    render();
  }

  function catFromHash(){
    var m = /#cat=([^&]+)/.exec(location.hash || '');
    if (!m) return null;
    try { return decodeURIComponent(m[1]); } catch(e){ return null; }
  }

  els.chips.addEventListener('click', function(e){
    var b = e.target.closest ? e.target.closest('.chip') : null;
    if (!b) return;
    setCat(b.getAttribute('data-cat'), true);
    var controls = document.querySelector('.controls');
    if (controls && window.scrollY > controls.offsetTop + 120) {
      window.scrollTo({ top: controls.offsetTop - 60, behavior: 'smooth' });
    }
  });

  els.q.addEventListener('input', function(){
    state.q = els.q.value;
    render();
  });

  els.qClear.addEventListener('click', function(){
    els.q.value = ''; state.q = '';
    render(); els.q.focus();
  });

  els.emptyReset.addEventListener('click', function(){
    els.q.value = ''; state.q = '';
    setCat('전체', true);
  });

  window.addEventListener('hashchange', function(){
    var c = catFromHash();
    if (c && (c === '전체' || categories().some(function(x){ return x.name === c; }))) {
      state.cat = c; render();
    }
  });

  // 맨 위로 버튼
  var ticking = false;
  window.addEventListener('scroll', function(){
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(function(){
      els.toTop.hidden = window.scrollY < 600;
      ticking = false;
    });
  }, {passive:true});
  els.toTop.addEventListener('click', function(){
    window.scrollTo({ top:0, behavior:'smooth' });
  });

  // 초기 정보
  els.totalCount.textContent = String(ITEMS.length);
  if (DATA.updated) {
    var u = String(DATA.updated).split('-');
    els.updatedLine.textContent = '최종 업데이트 ' + u[0] + '.' + u[1] + '.' + u[2];
  }
  var hcat = catFromHash();
  if (hcat) {
    var found = categories().some(function(x){ return x.name === hcat; });
    state.cat = found ? hcat : '전체';
  }
  renderChips();
  render();
})();
