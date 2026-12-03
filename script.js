/* =========================================================
   HIỆU ỨNG KHI CUỘN TRANG
   ========================================================= */

/* ---------- 1. Hiện dần từng phần khi cuộn tới ---------- */

// Danh sách các phần tử sẽ có hiệu ứng, kèm kiểu hiệu ứng
// Muốn thêm hiệu ứng cho phần khác: thêm một dòng { selector, kieu }
const hieuUng = [
  { selector: '.hero__text > *',     kieu: 'reveal--up' },
  { selector: '.section__head',      kieu: 'reveal--up' },
  { selector: '.card',               kieu: 'reveal--up' },
  { selector: '.feature',            kieu: 'reveal--zoom' },
  { selector: '.step',               kieu: 'reveal--up' },
  { selector: '.quote',              kieu: 'reveal--up' },
  { selector: '.certs',              kieu: 'reveal--up' },
  { selector: '.study__col--det',    kieu: 'reveal--left' },
  { selector: '.study__col--toeic',  kieu: 'reveal--right' },
  { selector: '.flip',               kieu: 'reveal--zoom' },
  { selector: '.page-hero__text > *',kieu: 'reveal--up' },
  { selector: '.out',                kieu: 'reveal--up' },
  { selector: '.curr',               kieu: 'reveal--up' },
  { selector: '.price',              kieu: 'reveal--zoom' },
  { selector: '.mini',               kieu: 'reveal--up' },
  { selector: '.story__text',        kieu: 'reveal--left' },
  { selector: '.story__box',         kieu: 'reveal--right' },
  { selector: '.person',             kieu: 'reveal--up' },
  { selector: '.map',                kieu: 'reveal--up' },
  { selector: '.cta__text',          kieu: 'reveal--left' },
  { selector: '.about__text > *',    kieu: 'reveal--left' },
  { selector: '.about__photo',       kieu: 'reveal--right' },
  { selector: '.stat',               kieu: 'reveal--zoom' },
];

const phanTuCanTheoDoi = [];

hieuUng.forEach(({ selector, kieu }) => {
  document.querySelectorAll(selector).forEach((el) => {
    el.classList.add('reveal', kieu);

    // Các phần tử anh em cùng cha sẽ hiện lần lượt, cách nhau 0.12 giây
    const anhEm = Array.from(el.parentElement.children)
      .filter((c) => c.classList.contains(kieu));
    const viTri = anhEm.indexOf(el);
    el.dataset.delay = (viTri * 0.12) + 's';   // lưu độ trễ để dùng mỗi lần hiện lại

    phanTuCanTheoDoi.push(el);
  });
});

// Lưu bộ đếm giờ của từng phần tử (để hủy khi phần tử rời màn hình)
const boDemGio = new Map();

// Hiện phần tử NGAY LẬP TỨC, không chạy hiệu ứng
function hienNgay(el) {
  clearTimeout(boDemGio.get(el));
  el.style.transition = 'none';
  el.style.transitionDelay = '0s';
  el.classList.add('is-visible', 'reveal-done');
  void el.offsetHeight;            // ép trình duyệt áp dụng ngay
  el.style.transition = '';        // trả lại hiệu ứng bình thường cho hover
}

// IntersectionObserver: báo khi một phần tử đi vào HOẶC rời khỏi màn hình
const quanSat = new IntersectionObserver((danhSach) => {
  danhSach.forEach((muc) => {
    const el = muc.target;
    const phiaTren = muc.boundingClientRect.top < 0;   // phần tử đang nằm phía TRÊN màn hình

    if (muc.isIntersecting) {
      // ---- Đi vào màn hình ----
      if (phiaTren && !el.classList.contains('is-visible')) {
        // Đi vào từ phía trên (đang lướt LÊN) → hiện ngay, không chạy hiệu ứng
        hienNgay(el);
      } else if (!el.classList.contains('is-visible')) {
        // Đi vào từ phía dưới (đang lướt XUỐNG) → chạy hiệu ứng, thẻ hiện lần lượt
        el.style.transitionDelay = el.dataset.delay;
        el.classList.add('is-visible');

        // Sau khi hiện xong, bỏ độ trễ để hiệu ứng rê chuột phản hồi ngay
        const gio = setTimeout(() => {
          el.style.transitionDelay = '0s';
          el.classList.add('reveal-done');
        }, 1500);
        boDemGio.set(el, gio);
      }

    } else {
      // ---- Rời khỏi màn hình ----
      if (phiaTren) {
        // Đã lướt xuống qua phần tử này → giữ nguyên trạng thái hiện
        // (nếu bị bỏ qua do cuộn nhanh thì hiện luôn, để lướt lên không bị trống)
        if (!el.classList.contains('is-visible')) hienNgay(el);
      } else {
        // Phần tử nằm phía DƯỚI (người dùng lướt lên, bỏ lại phía sau) → ẩn đi,
        // để lần lướt xuống tiếp theo sẽ chạy hiệu ứng lại
        clearTimeout(boDemGio.get(el));
        el.style.transitionDelay = '0s';
        el.classList.remove('is-visible', 'reveal-done');
      }
    }
  });
}, {
  threshold: 0.15,                     // hiện khi thấy được 15% phần tử
  rootMargin: '0px 0px -40px 0px'
});

phanTuCanTheoDoi.forEach((el) => quanSat.observe(el));


/* ---------- 2. Thanh tiến trình, đổ bóng menu, nút lên đầu ---------- */

const thanhTienTrinh = document.getElementById('progress');
const menu = document.querySelector('.header');
const nutLenDau = document.getElementById('toTop');

function khiCuon() {
  const daCuon = window.scrollY;
  const tongChieuCao = document.documentElement.scrollHeight - window.innerHeight;
  const phanTram = tongChieuCao > 0 ? (daCuon / tongChieuCao) * 100 : 0;

  thanhTienTrinh.style.width = phanTram + '%';
  menu.classList.toggle('header--scrolled', daCuon > 20);
  nutLenDau.classList.toggle('to-top--show', daCuon > 500);
}

window.addEventListener('scroll', khiCuon, { passive: true });
khiCuon();


/* ---------- 3. Tô sáng mục menu của phần đang xem ---------- */

const cacMucMenu = document.querySelectorAll('.nav a[href^="#"]:not(.btn)');
const cacPhan = Array.from(cacMucMenu)
  .map((a) => document.querySelector(a.getAttribute('href')))
  .filter(Boolean);

const quanSatMenu = new IntersectionObserver((danhSach) => {
  danhSach.forEach((muc) => {
    if (muc.isIntersecting) {
      cacMucMenu.forEach((a) => {
        a.classList.toggle('active', a.getAttribute('href') === '#' + muc.target.id);
      });
    }
  });
}, { rootMargin: '-45% 0px -50% 0px' });

cacPhan.forEach((p) => quanSatMenu.observe(p));


/* ---------- 4. Slide chứng chỉ chạy ngang liền mạch ---------- */

document.querySelectorAll('.marquee__track').forEach((dai) => {
    const cacChungChi = Array.from(dai.children);

    // Nhân đôi để khi chạy hết nửa dải thì quay lại liền mạch
    cacChungChi.forEach((el) => {
        const ban = el.cloneNode(true);
        ban.setAttribute('aria-hidden', 'true');
        dai.appendChild(ban);
    });

    // 5 giây cho mỗi chứng chỉ để tốc độ giữ nguyên
    dai.style.setProperty('--thoi-gian', (cacChungChi.length * 5) + 's');
});


/* ---------- 5. GÓC HỌC TẬP ---------- */

// 5a. Bấm (hoặc nhấn Enter/Space) để lật thẻ từ vựng
document.querySelectorAll('.flip').forEach((the) => {
  const lat = () => the.classList.toggle('is-flipped');
  the.addEventListener('click', lat);
  the.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); lat(); }
  });
});

// 5b. Câu hỏi thử sức: chọn đáp án → báo đúng/sai
document.querySelectorAll('.quiz').forEach((quiz) => {
  const cacNut = quiz.querySelectorAll('.opt');
  const loiBao = quiz.querySelector('.quiz__fb');
  const nutLamLai = quiz.querySelector('.quiz__reset');

  cacNut.forEach((nut) => {
    nut.addEventListener('click', () => {
      const dung = nut.hasAttribute('data-correct');
      cacNut.forEach((n) => { n.disabled = true; });          // khóa các đáp án

      if (dung) {
        nut.classList.add('correct');
        loiBao.textContent = quiz.querySelector('.quiz__ok').textContent;
        loiBao.className = 'quiz__fb is-ok';
      } else {
        nut.classList.add('wrong');
        quiz.querySelector('[data-correct]').classList.add('correct');  // chỉ ra đáp án đúng
        loiBao.textContent = quiz.querySelector('.quiz__no').textContent;
        loiBao.className = 'quiz__fb is-no';
      }
      nutLamLai.hidden = false;
    });
  });

  nutLamLai.addEventListener('click', () => {
    cacNut.forEach((n) => { n.disabled = false; n.classList.remove('correct', 'wrong'); });
    loiBao.textContent = '';
    loiBao.className = 'quiz__fb';
    nutLamLai.hidden = true;
  });
});

// 5c. Số chạy từ 0 lên (đếm khi lướt xuống tới, đặt lại khi lướt lên bỏ lại phía sau)
const cacSo = document.querySelectorAll('.count');
const giamChuyenDong = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

function chaySo(el) {
  const dich = Number(el.dataset.target);
  const thoiGian = 1400;                 // 1,4 giây
  const batDau = performance.now();
  cancelAnimationFrame(el._raf);

  function buoc(bayGio) {
    const t = Math.min((bayGio - batDau) / thoiGian, 1);
    const muotHon = 1 - Math.pow(1 - t, 3);          // chạy nhanh rồi chậm dần
    el.textContent = Math.round(dich * muotHon);
    if (t < 1) el._raf = requestAnimationFrame(buoc);
  }
  el._raf = requestAnimationFrame(buoc);
}

if (!giamChuyenDong) {
  cacSo.forEach((el) => { el.textContent = '0'; });

  const quanSatSo = new IntersectionObserver((ds) => {
    ds.forEach((muc) => {
      const el = muc.target;
      if (muc.isIntersecting) {
        chaySo(el);
      } else if (muc.boundingClientRect.top > 0) {   // nằm phía dưới → đặt lại
        cancelAnimationFrame(el._raf);
        el.textContent = '0';
      } else {                                        // đã lướt qua phía trên → giữ số cuối
        cancelAnimationFrame(el._raf);
        el.textContent = el.dataset.target;
      }
    });
  }, { threshold: 0.6 });

  cacSo.forEach((el) => quanSatSo.observe(el));
}


/* ---------- 6. Menu điện thoại (nút 3 gạch) ---------- */

const nutMenu = document.getElementById('navToggle');
const dsMenu = document.getElementById('nav');

if (nutMenu && dsMenu) {
  function dongMo(mo) {
    dsMenu.classList.toggle('nav--open', mo);
    nutMenu.classList.toggle('is-open', mo);
    nutMenu.setAttribute('aria-expanded', String(mo));
  }
  nutMenu.addEventListener('click', () => dongMo(!dsMenu.classList.contains('nav--open')));
  // Bấm vào một mục thì đóng menu
  dsMenu.querySelectorAll('a').forEach((a) => a.addEventListener('click', () => dongMo(false)));
}

/* ===== MẠNG XÃ HỘI: chỉ cần sửa 3 link dưới đây, tất cả các trang tự cập nhật ===== */
(function () {
    var MXH = [
        {
            ten: 'Facebook', link: 'https://www.facebook.com/unlockenglishDET?locale=vi_VN',
            svg: '<path d="M24 12.07C24 5.44 18.63.07 12 .07S0 5.44 0 12.07c0 5.99 4.39 10.95 10.13 11.85v-8.39H7.08v-3.47h3.05V9.43c0-3.01 1.79-4.67 4.53-4.67 1.31 0 2.69.23 2.69.23v2.95h-1.52c-1.49 0-1.96.93-1.96 1.87v2.25h3.33l-.53 3.47h-2.8v8.39C19.61 23.03 24 18.06 24 12.07z"/>'
        },
        {
            ten: 'Nhóm Facebook', link: 'https://www.facebook.com/groups/417325107818826?locale=vi_VN',
            svg: '<path d="M16 11a3.5 3.5 0 1 0-3.5-3.5A3.5 3.5 0 0 0 16 11zm-8 0a3 3 0 1 0-3-3 3 3 0 0 0 3 3zm0 2c-2.33 0-7 1.17-7 3.5V19h8v-2.5c0-1.2.6-2.2 1.5-3A10 10 0 0 0 8 13zm8 0c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z"/>'
        },
        {
            ten: 'TikTok', link: 'https://www.tiktok.com/@unlockenglish.det?_r=1&_t=ZS-9Bpl5IiYpfh',
            svg: '<path d="M12.53.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z"/>'
        }
    ].filter(function (x) { return x.link.indexOf('DAN_LINK') === -1; });   // link nào chưa dán thì tự ẩn
    if (!MXH.length) return;

    function tao(them) {
        var d = document.createElement('div'); d.className = 'mxh ' + (them || '');
        MXH.forEach(function (x) {
            var a = document.createElement('a'); a.href = x.link; a.target = '_blank'; a.rel = 'noopener noreferrer';
            a.title = x.ten; a.setAttribute('aria-label', x.ten);
            a.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true">' + x.svg + '</svg>';
            d.appendChild(a);
        });
        return d;
    }

    /* 1. Chân trang (mọi trang): icon nằm dưới chữ UNLOCK ENGLISH */
    var thuongHieu = document.querySelector('.footer__inner > div');
    if (thuongHieu) thuongHieu.appendChild(tao('footer__mxh'));

    /* 2. Trang cảm ơn */
    if (/cam-on/.test(location.pathname)) {
        var box = document.querySelector('main .container');
        if (box) {
            var p = document.createElement('p');
            p.style.cssText = 'margin-top:34px;font-weight:600;color:var(--tim);';
            p.textContent = 'Theo dõi Unlock English để nhận tài liệu và mẹo ôn thi miễn phí';
            box.appendChild(p); box.appendChild(tao('mxh--sang'));
        }
    }
})();