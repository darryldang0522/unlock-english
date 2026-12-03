/* =========================================================
   THEO DÕI QUẢNG CÁO (để trống = đang TẮT, không tải gì cả)
   Khi bạn chạy quảng cáo, dán mã vào 2 dòng dưới đây:
   - GA4_ID:        dạng  G-XXXXXXXXXX   (Google Analytics 4 / Google Ads)
   - META_PIXEL_ID: dạng  1234567890123456 (Pixel của Facebook/Instagram)
   ========================================================= */
const GA4_ID = '';
const META_PIXEL_ID = '';

/* ---- 1. Ghi nhớ nguồn khách (UTM / fbclid / gclid) trong lúc khách xem web ---- */
(function () {
  try {
    var KEYS = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term', 'fbclid', 'gclid'];
    var q = new URLSearchParams(location.search), luu = {}, co = false;
    KEYS.forEach(function (k) { if (q.get(k)) { luu[k] = q.get(k); co = true; } });
    if (co) sessionStorage.setItem('nguon_qc', JSON.stringify(luu));
  } catch (e) {}
})();

/* ---- 2. Google Analytics 4 ---- */
if (GA4_ID) {
  var g = document.createElement('script');
  g.async = true; g.src = 'https://www.googletagmanager.com/gtag/js?id=' + GA4_ID;
  document.head.appendChild(g);
  window.dataLayer = window.dataLayer || [];
  window.gtag = function () { dataLayer.push(arguments); };
  gtag('js', new Date()); gtag('config', GA4_ID);
}

/* ---- 3. Meta Pixel ---- */
if (META_PIXEL_ID) {
  !function (f, b, e, v, n, t, s) { if (f.fbq) return; n = f.fbq = function () { n.callMethod ? n.callMethod.apply(n, arguments) : n.queue.push(arguments); }; if (!f._fbq) f._fbq = n; n.push = n; n.loaded = !0; n.version = '2.0'; n.queue = []; t = b.createElement(e); t.async = !0; t.src = v; s = b.getElementsByTagName(e)[0]; s.parentNode.insertBefore(t, s); }(window, document, 'script', 'https://connect.facebook.net/en_US/fbevents.js');
  fbq('init', META_PIXEL_ID); fbq('track', 'PageView');
}

/* ---- 4. Ghi nhận "chuyển đổi" ---- */
function ghiNhan(ten, ga4, meta) {
  if (window.gtag && GA4_ID) gtag('event', ga4);
  if (window.fbq && META_PIXEL_ID) fbq('track', meta);
}
// Gửi form xong -> trang cảm ơn = 1 khách để lại thông tin (Lead)
if (/cam-on\.html$/.test(location.pathname) && location.search.indexOf('loai=ung-tuyen') < 0) ghiNhan('lead', 'generate_lead', 'Lead');
// Bấm gọi điện / Zalo / Facebook = liên hệ (Contact)
document.addEventListener('click', function (e) {
  var a = e.target.closest && e.target.closest('a[href^="tel:"], a[href*="zalo.me"], a[href*="facebook.com/unlockenglish"]');
  if (a) ghiNhan('contact', 'contact', 'Contact');
});
