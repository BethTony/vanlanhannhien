/* EMI run51 - BAN THU. Nap chong tep sua loi len KD384 va QUE64 khi trang chay; kd384.js, que64.js giu nguyen.
   Phai dat ngay sau que64.js, kd384.js va sua_loi_que_overlay.js, truoc cac tep dung toi loi que. */
(function (g) {
  if (!g.KD384 || !g.QUE64 || !g.EMI_SUA_LOI) { if (typeof document !== 'undefined') console.error('Overlay loi que: chua nap du lieu que, bo qua'); return; }
  var r = g.EMI_SUA_LOI.chong(g.KD384, g.QUE64);
  if (r.loi.length) console.error('Overlay loi que: ' + r.loi.length + ' muc khong khop: ' + r.loi.join(', '));
  g.KD384 = r.kd; g.QUE64 = r.que; g.EMI_CHU_THICH = r.chuThich; g.EMI_OVERLAY = { muc: g.EMI_SUA_LOI.MUC.length, loi: r.loi };
  if (typeof document === 'undefined') return;
  var esc = function (s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
  // chu thich nho dat ngay duoi doan dich co chu do (chi loi dich Ngo Tat To)
  function them(goc, so, hao) {
    r.chuThich.forEach(function (c) {
      if (c.so !== so || (c.hao && hao.indexOf(c.hao) < 0) || goc.querySelector('[data-ct="' + c.id + '"]')) return;
      var k = r.kd[so - 1], d = c.hao ? k.hao.find(function (h) { return h.vi === c.hao; }) : k, t = g.Luan.memNTT(so, d[c.truong]).trim();
      var p = [].slice.call(goc.querySelectorAll('p')).find(function (x) { return x.textContent.trim() === t; });
      if (p) p.insertAdjacentHTML('afterend', '<p class="ref" data-ct="' + c.id + '">Chú thích: ' + esc(c.chu_thich) + '</p>');
    });
  }
  g.EMI_THEM_CHU_THICH = them;
  document.addEventListener('DOMContentLoaded', function () {
    var cu = g.loiKinh;
    if (cu) g.loiKinh = function (ten, dong) {
      var o = cu(ten, dong), q = g.QUE64.find(function (x) { return x.ten === ten; });
      if (q && o.html) { var b = document.createElement('div'); b.innerHTML = o.html; them(b, q.so, dong); o.html = b.innerHTML; }
      return o;
    };
    var lv = document.getElementById('lv-kq'); // que theo ngay o the Lich van nien
    if (lv) new MutationObserver(function () { var a = /quẻ số (\d+)/.exec(lv.textContent), b = /động hào (\d)/.exec(lv.textContent); if (a) them(lv, +a[1], b ? [+b[1]] : []); }).observe(lv, { childList: true });
  });
})(self);
