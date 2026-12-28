/* LỜI LUẬN – cơ chế nạp (25/12/2026). Lời văn nằm ở loi_luan.js; tệp này và các tệp luận chỉ giữ logic.
 * L_('id', a, b…) lấy câu theo id trong LOI_LUAN rồi điền {1}, {2}… bằng a, b…
 * L_.apDuLieu() đè các câu "dl.…" lên bảng dữ liệu (Tân Biên, tổng hợp nhiều sách, Tarot, nghĩa chữ đặt tên) sau khi mọi tệp dữ liệu đã nạp.
 * Thiếu id: hiện chuỗi rỗng và báo ở console, trang không dừng. */
(function (g) {
  if (!g.LOI_LUAN && typeof require === 'function') { try { require('./loi_luan.js'); } catch (e) { /* báo thiếu ở L_ */ } }
  const co = Object.prototype.hasOwnProperty;
  const L_ = function (id, ...a) {
    const t = g.LOI_LUAN && co.call(g.LOI_LUAN, id) ? g.LOI_LUAN[id] : undefined;
    if (typeof t !== 'string') { if (!L_.thieu.includes(id)) { L_.thieu.push(id); if (typeof console !== 'undefined') console.warn('Thiếu lời luận: ' + id); } return ''; }
    return a.length ? t.replace(/\{(\d+)\}/g, (m, i) => (i >= 1 && i <= a.length ? String(a[i - 1]) : m)) : t;
  };
  L_.thieu = [];
  // Duyệt mọi câu trong bảng dữ liệu: ham(id, đối tượng chứa, khóa). Id theo khóa dữ liệu, ~n là thứ tự trong nhóm.
  L_.duyet = function (o, ham) {
    const D = o.LUAN_DATA; if (D) {
      for (const [s, ds] of Object.entries(D.tuviMenh)) ds.forEach((x, i) => ham(`dl.menh.${s}~${i + 1}`, x, 'loi'));
      for (const [c, b] of Object.entries(D.tuviCung)) for (const [s, ds] of Object.entries(b)) ds.forEach((x, i) => ham(`dl.cung.${c}.${s}~${i + 1}`, x, 'loi'));
      for (const [c, x] of Object.entries(D.thienCan)) ham(`dl.can.${c}`, x, 'giai');
    }
    for (const [k, t] of Object.entries(o.TONGHOP || {})) { ham(`dl.th.${k}.ket`, t, 'ket'); (t.dong || []).forEach((d, i) => ham(`dl.th.${k}.dong~${i + 1}`, d, 0)); if (t.khac) ham(`dl.th.${k}.khac`, t, 'khac'); }
    for (const c of o.TAROT78 || []) { ham(`dl.tarot.${c.en}.xuoi`, c, 'xuoi'); ham(`dl.tarot.${c.en}.nguoc`, c, 'nguoc'); }
    const T = o.TEN_DB; if (T) { for (const x of Object.values(T.BY)) ham(`dl.ten.${x.am}`, x, 'nghia'); for (const [n, ds] of Object.entries(T.NHA)) ds.forEach((x) => ham(`dl.tennha.${n}.${x[0]}`, x, 1)); for (const [n, b] of Object.entries(T.ANH)) for (const [p, ds] of Object.entries(b)) ds.forEach((x) => ham(`dl.tenanh.${n}.${p}.${x[0]}`, x, 1)); }
  };
  L_.apDuLieu = function (o = g) { L_.duyet(o, (id, x, k) => { if (g.LOI_LUAN && co.call(g.LOI_LUAN, id)) { if (k === 'loi' && x.goc === undefined) x.goc = x[k]; x[k] = g.LOI_LUAN[id]; } }); };
  g.L_ = L_;
  if (typeof module === 'object' && module.exports) module.exports = L_;
})(typeof self !== 'undefined' ? self : globalThis);
