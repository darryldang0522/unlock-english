/* =========================================================
   LỘ TRÌNH THEO NHU CẦU – dùng chung cho các trang khóa học.
   Mỗi trang khai báo window.LT_CFG (nội dung) rồi nạp file này.
   Chọn trình độ -> chọn mục tiêu -> hiện lộ trình + khóa học,
   đồng bộ với phần "Chương trình học chi tiết" và form tư vấn.
   ========================================================= */
(function () {
  var C = window.LT_CFG, goc = document.getElementById('ltGoc');
  if (!C || !goc) return;
  var L = [null].concat(C.levels), N = C.levels.length, M = C.mac || {};
  var S = { vao: 0, ra: 0, buoc: 1, xem: 0, prog: -1 };
  var $ = function (id) { return document.getElementById(id); };
  var IC = {
    vao: 'M12 12m-9 0a9 9 0 1 0 18 0a9 9 0 1 0-18 0M12 12m-4 0a4 4 0 1 0 8 0a4 4 0 1 0-8 0',
    ra: 'M4 12h12M12 6l6 6-6 6',
    gio: 'M12 12m-9 0a9 9 0 1 0 18 0a9 9 0 1 0-18 0M12 7v5l3 2',
    tuan: 'M4 6h16v14H4zM4 10h16M8 3v4M16 3v4',
    siso: 'M9 11a3 3 0 1 0 0-6 3 3 0 0 0 0 6M3 20c0-3.3 2.7-6 6-6s6 2.7 6 6M17 11a2.5 2.5 0 1 0 0-5M21 19c0-2.4-1.6-4.4-4-5'
  };

  /* ---------- tiện ích ---------- */
  function lab(k) { return L[k].ten + (L[k].nhan ? ' (' + L[k].nhan + ')' : ''); }
  function thang(n) { var t = String(n).replace('.', ','); return C.dauNgoac ? '[' + t + ' tháng]' : t + ' tháng'; }
  function get(k, f) { return L[k][f] || M[f] || ''; }
  function ds() { var a = []; if (S.vao && S.ra > S.vao) for (var k = S.vao + 1; k <= S.ra; k++) a.push(k); return a; }
  function tongThang(a) { var t = 0; a.forEach(function (k) { t += L[k].thang || 0; }); return t; }
  function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;'); }
  function svg(d) { return '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="' + d + '"/></svg>'; }
  function boxes(k) {
    var b = [['vao', 'Trình độ đầu vào', lab(k - 1)], ['ra', 'Trình độ đầu ra', lab(k)], ['gio', 'Thời gian', get(k, 'gio')], ['tuan', 'Thời lượng', get(k, 'tuan')], ['siso', 'Số lượng', get(k, 'siso')]];
    return '<div class="o5">' + b.map(function (x) { return '<div class="o5__o">' + svg(IC[x[0]]) + '<small>' + x[1] + '</small><strong>' + x[2] + '</strong></div>'; }).join('') + '</div>';
  }
  function tick(a) { return '<ul class="tick">' + a.map(function (x) { return '<li>' + x + '</li>'; }).join('') + '</ul>'; }
  function cuon(id) {
    var el = $(id); if (!el) return;
    setTimeout(function () { window.scrollTo({ top: el.getBoundingClientRect().top + window.pageYOffset - 100, behavior: 'smooth' }); }, 60);
  }

  /* ---------- 1) LỘ TRÌNH ---------- */
  function veLt() {
    var a = ds(), x = Math.min(S.xem, Math.max(a.length - 1, 0)), b = S.buoc;
    var step = function (n, tieude, tomtat, body, last) {
      var cls = 'lt-step' + (b === n ? ' is-open' : (b > n ? ' is-done' : ' is-cho'));
      return '<div class="' + cls + '"><div class="lt-step__so">' + n + '</div><div class="lt-step__main">' +
        '<h3 class="lt-step__tieude" data-step="' + n + '"><span>' + tieude + '</span><em>' + (b > n ? tomtat : '') + '</em></h3>' +
        '<div class="lt-step__body">' + body + '</div></div></div>';
    };
    var cards1 = '', cards2 = '';
    for (var k = 1; k < N; k++) cards1 += '<button type="button" data-act="vao" data-k="' + k + '"' + (k === S.vao ? ' class="is-active"' : '') + '><strong>' + L[k].ten + '</strong><span>' + L[k].vao + '</span></button>';
    for (k = 2; k <= N; k++) cards2 += '<button type="button" data-act="ra" data-k="' + k + '"' + (k === S.ra ? ' class="is-active"' : '') + (k <= S.vao ? ' disabled' : '') + '><strong>' + L[k].ten + '</strong><span>' + (L[k].dat || ('Đạt mức ' + (L[k].nhan || L[k].ten))) + '</span></button>';
    var kq = '';
    if (b === 3 && a.length) {
      var k0 = a[x];
      kq = '<div class="lt-thongke"><span>Thời gian hoàn thành lộ trình: <strong>' + thang(tongThang(a)) + '</strong></span><span>Số lượng khóa học: <strong>' + a.length + ' khóa học</strong></span></div>' +
        '<div class="lt-kq"><div class="lt-kq__ds">' + a.map(function (kk, i) { return '<button type="button" data-act="xem" data-i="' + i + '"' + (i === x ? ' class="is-active"' : '') + '><b>0' + (i + 1) + '</b><span>' + lab(kk) + '</span><i>›</i></button>'; }).join('') + '</div>' +
        '<div class="lt-ct"><div class="lt-ct__dau"><h4>' + lab(k0) + '</h4><span class="lt-tag">' + thang(L[k0].thang) + '</span></div>' + boxes(k0) +
        '<h5>Mục tiêu khóa học</h5>' + tick(L[k0].goals) +
        '<a href="#chuong-trinh" class="lt-xem" data-act="chitiet">Xem nội dung học chi tiết của khóa này ↓</a></div></div>' +
        '<div class="lt-chan"><button type="button" class="lt-lai" data-act="mo2">‹ Chọn lại đầu ra</button><a href="#dang-ky" class="btn btn--small">Nhận tư vấn lộ trình này</a></div>';
    }
    goc.innerHTML = '<div class="lt-wizard">' +
      step(1, 'Chọn trình độ hiện tại của bạn', ' – ' + (S.vao ? L[S.vao].ten : ''), '<p class="lt-step__mota">' + C.moTa1 + '</p><div class="lt-the">' + cards1 + '</div>') +
      step(2, 'Chọn mục tiêu đầu ra của bạn', ' – ' + (S.ra ? L[S.ra].ten : ''), '<p class="lt-step__mota">' + C.moTa2 + '</p><div class="lt-the">' + cards2 + '</div><button type="button" class="lt-lai" data-act="mo1">‹ Chọn lại đầu vào</button>') +
      step(3, 'Lộ trình học của bạn', '', kq) + '</div>' + bangHtml();
  }
  function bangHtml() {
    var B = C.bang; if (!B) return '';
    return '<details class="lt-bang"><summary>' + B.tieude + '</summary><div class="lt-bang__cuon"><table><thead><tr>' + B.cot.map(function (c) { return '<th>' + c + '</th>'; }).join('') + '</tr></thead><tbody>' +
      B.hang.map(function (r) { return '<tr><th>' + r[0] + '</th>' + r.slice(1).map(function (c) { return '<td>' + c + '</td>'; }).join('') + '</tr>'; }).join('') +
      '</tbody></table></div><p class="lt-bang__ghichu">' + B.ghichu + '</p></details>';
  }

  /* ---------- 2) CHƯƠNG TRÌNH HỌC CHI TIẾT ---------- */
  function veCt() {
    var g = $('ctGoc'), sec = $('chuong-trinh'); if (!g) return;
    var a = ds();
    if (sec) sec.hidden = !a.length;            // chưa chọn xong lộ trình thì ẩn cả phần này
    if (!a.length) { g.innerHTML = ''; return; }
    var p = S.prog < 0 ? a.length - 1 : Math.min(S.prog, a.length - 1), k = a[p];   // mặc định hiện đúng khóa đạt mục tiêu
    g.innerHTML = '<div class="ct-tabs">' + a.map(function (kk, i) { return '<button type="button" data-act="ctab" data-i="' + i + '"' + (i === p ? ' class="is-active"' : '') + '>' + L[kk].ten + '</button>'; }).join('') + '</div>' +
      '<div class="ct-panel"><div class="ct-panel__dau"><h3>' + lab(k) + '</h3><span class="lt-tag">' + get(k, 'tuan') + '</span></div>' + boxes(k) +
      '<div class="ct-muctieu"><h4>Mục tiêu khóa học</h4>' + tick(L[k].goals) + '</div>' +
      '<h4 class="ct-h">Bạn sẽ học gì mỗi tuần</h4><div class="ct-tuan">' +
      (C.tuan || []).map(function (w, i) { return '<div class="ct-tuan__o"><span>Tuần ' + (i + 1) + '</span><div><strong>' + w.ten + '</strong><p>' + w.mota + '</p></div></div>'; }).join('') + '</div>' +
      '<div class="ct-chan"><div class="ct-gia"><span>Học phí khóa này</span><strong>' + get(k, 'hocPhi') + '</strong>' +
      ((C.quyenloi && C.quyenloi.length) ? '<ul>' + C.quyenloi.map(function (q) { return '<li>' + q + '</li>'; }).join('') + '</ul>' : '') + '</div>' +
      '<a href="#dang-ky" class="btn">Đăng ký tư vấn</a></div></div>';
  }

  /* ---------- 3) FORM TƯ VẤN (đồng bộ lựa chọn) ---------- */
  function veTv() {
    var t = $('tvTomTat'); if (!t) return;
    var a = ds(), ok = a.length > 0;
    t.innerHTML = '<div class="tv__nhan">LỘ TRÌNH BẠN ĐÃ CHỌN</div>' + (ok ?
      '<div class="tv__dong"><small>Trình độ hiện tại</small><strong>' + lab(S.vao) + '</strong></div><div class="tv__dong"><small>Mục tiêu</small><strong>' + lab(S.ra) + '</strong></div>' +
      '<div class="tv__hai"><div class="tv__dong"><small>Số khóa</small><strong>' + a.length + ' khóa</strong></div><div class="tv__dong"><small>Thời gian</small><strong>' + thang(tongThang(a)) + '</strong></div></div>' :
      '<p class="tv__trong">Bạn chưa chọn lộ trình. Chọn trình độ và mục tiêu ở bên phải (hoặc ở phần <a href="#lo-trinh">Xây dựng lộ trình</a>) để chúng tôi tư vấn sát hơn.</p>') +
      '<p class="tv__ghichu">Thông tin này được gửi kèm đăng ký để tư vấn viên chuẩn bị sẵn lộ trình, bạn không cần giải thích lại từ đầu.</p>';
    var v = '', r = '', k;
    for (k = 1; k < N; k++) v += '<button type="button" data-act="fvao" data-k="' + k + '"' + (k === S.vao ? ' class="is-active"' : '') + '>' + L[k].ten + '</button>';
    for (k = 2; k <= N; k++) r += '<button type="button" data-act="fra" data-k="' + k + '"' + (k === S.ra ? ' class="is-active"' : '') + (k <= S.vao ? ' disabled' : '') + '>' + L[k].ten + '</button>';
    $('tvVao').innerHTML = v; $('tvRa').innerHTML = r;
    var set = function (id, val) { var e = $(id); if (e) e.value = val; };
    set('tvKhoa', C.khoaForm);
    set('tvTrinhDo', S.vao ? lab(S.vao) : '');
    set('tvMucTieu', S.ra ? lab(S.ra) : '');
    set('tvLoTrinh', ok ? a.map(lab).join(' → ') + ' (' + String(tongThang(a)).replace('.', ',') + ' tháng)' : '');
    set('tvGhiChu', ok ? 'Từ ' + lab(S.vao) + ' lên ' + lab(S.ra) + ' – ' + a.length + ' khóa, khoảng ' + String(tongThang(a)).replace('.', ',') + ' tháng' : '');
  }

  function ve() { veLt(); veCt(); veTv(); }

  /* ---------- sự kiện (dùng chung) ---------- */
  document.addEventListener('click', function (e) {
    var el = e.target.closest ? e.target.closest('[data-act]') : null; if (!el) return;
    var inside = goc.contains(el) || ($('ctGoc') && $('ctGoc').contains(el)) || ($('dang-ky') && $('dang-ky').contains(el));
    if (!inside || el.disabled) return;
    var act = el.getAttribute('data-act'), k = +el.getAttribute('data-k'), i = +el.getAttribute('data-i');
    if (act === 'vao') { S.vao = k; if (S.ra <= S.vao) S.ra = 0; S.buoc = 2; S.xem = 0; S.prog = -1; ve(); cuon('lo-trinh'); }
    else if (act === 'ra') { S.ra = k; S.buoc = 3; S.xem = 0; S.prog = -1; ve(); cuon('lo-trinh'); }
    else if (act === 'mo1') { S.buoc = 1; ve(); }
    else if (act === 'mo2') { if (S.vao) { S.buoc = 2; ve(); } }
    else if (act === 'xem') { S.xem = i; ve(); }
    else if (act === 'chitiet') { S.prog = S.xem; veCt(); }
    else if (act === 'ctab') { S.prog = i; veCt(); }
    else if (act === 'fvao') { S.vao = k; if (S.ra <= k) S.ra = Math.min(k + 1, N); S.buoc = 3; S.xem = 0; S.prog = -1; ve(); }
    else if (act === 'fra') { S.ra = k; S.buoc = 3; S.xem = 0; S.prog = -1; ve(); }
  });
  /* bấm vào tiêu đề của bước đã xong để mở lại bước đó */
  goc.addEventListener('click', function (e) {
    var h = e.target.closest ? e.target.closest('.lt-step__tieude') : null; if (!h) return;
    var n = +h.getAttribute('data-step'); var st = h.parentNode.parentNode;
    if (st.classList.contains('is-done')) { S.buoc = n; ve(); }
  });
  ve();
})();
