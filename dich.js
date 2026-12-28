/* ĐỘNG CƠ KINH DỊCH v0.1 – Mai Hoa Dịch Số lập quẻ theo thời gian (24/12/2026)
 * Quy tắc: "Quẻ Mai Hoa" (kho: 01 Dich Hoc/Mai Hoa Dich So/Quẻ Mai Hoa.md) – Tiên Thiên số Càn1 Đoài2 Ly3 Chấn4 Tốn5 Khảm6 Cấn7 Khôn8;
 * thượng = ngày+tháng+năm(chi), hạ = thượng+giờ(chi), hào động = tổng mod 6. Lời Thoán, Đại Tượng: nguyên văn 周易 (nguồn ngoài, KD01).
 */
if (typeof L_ === 'undefined' && typeof require === 'function') require('./loi.js');
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory(require('lunar-javascript'), require('./que64.json'));
  else root.Dich = factory(root, root.QUE64);
})(typeof self !== 'undefined' ? self : this, function (L, Q) {
  const QUAI = { 1: ['Càn', 'Kim', [1, 1, 1]], 2: ['Đoài', 'Kim', [1, 1, 0]], 3: ['Ly', 'Hỏa', [1, 0, 1]], 4: ['Chấn', 'Mộc', [1, 0, 0]], 5: ['Tốn', 'Mộc', [0, 1, 1]], 6: ['Khảm', 'Thủy', [0, 1, 0]], 7: ['Cấn', 'Thổ', [0, 0, 1]], 8: ['Khôn', 'Thổ', [0, 0, 0]] }; // hào từ dưới lên
  const CHI_SO = { 子: 1, 丑: 2, 寅: 3, 卯: 4, 辰: 5, 巳: 6, 午: 7, 未: 8, 申: 9, 酉: 10, 戌: 11, 亥: 12 };
  const SINH = { Mộc: 'Hỏa', Hỏa: 'Thổ', Thổ: 'Kim', Kim: 'Thủy', Thủy: 'Mộc' }, KHAC = { Mộc: 'Thổ', Thổ: 'Thủy', Thủy: 'Hỏa', Hỏa: 'Kim', Kim: 'Mộc' };
  const mod = (n, m) => ((n - 1) % m) + 1;
  const tuHao = (h) => Object.keys(QUAI).find((k) => QUAI[k][2].join('') === h.join('')) * 1;
  const que = (tr, ha) => Q.find((q) => q.thuongSo === tr && q.haSo === ha);
  function tuSo(thuong, ha, dong, nguon) {
    const hao = [...QUAI[ha][2], ...QUAI[thuong][2]]; // 6 hào, 1 = dương
    const bien = hao.slice(); bien[dong - 1] = 1 - bien[dong - 1];
    const ho = [hao[1], hao[2], hao[3], hao[2], hao[3], hao[4]]; // hỗ: hạ = hào 2-4, thượng = hào 3-5
    const qChu = que(thuong, ha), qBien = que(tuHao(bien.slice(3)), tuHao(bien.slice(0, 3))), qHo = que(tuHao(ho.slice(3)), tuHao(ho.slice(0, 3)));
    const dungO = dong <= 3 ? 'ha' : 'thuong';
    const the = dungO === 'ha' ? thuong : ha, dung = dungO === 'ha' ? ha : thuong;
    const hT = QUAI[the][1], hD = QUAI[dung][1];
    // 5 quan hệ theo "Quẻ Mai Hoa" (kho) dòng 69–73
    const rel = (a, b) => (a === b ? 'Thể và Dụng cùng hành: TỐT' : SINH[b] === a ? 'Dụng sinh Thể (Sinh nhập): TỐT' : KHAC[b] === a ? 'Dụng khắc Thể (Khắc nhập): XẤU' : SINH[a] === b ? 'Thể sinh Dụng (Sinh xuất – hao lực): XẤU' : 'Thể khắc Dụng (Khắc xuất): TỐT');
    const qh = rel(hT, hD);
    const bienQuai = dungO === 'ha' ? tuHao(bien.slice(0, 3)) : tuHao(bien.slice(3));
    const ketCuc = 'Quẻ biến ' + QUAI[bienQuai][0] + ' (' + QUAI[bienQuai][1] + ') so với Thể: ' + rel(hT, QUAI[bienQuai][1]).replace(/Dụng/g, 'Biến');
    return {
      nguon, queChu: pick(qChu), queHo: pick(qHo), queBien: pick(qBien), haoDong: dong,
      the: { quai: QUAI[the][0], hanh: hT }, dung: { quai: QUAI[dung][0], hanh: hD }, theDung: qh, ketCuc,
      ref: 'KD02.01–03 (Quẻ Mai Hoa, kho 01 Dich Hoc) – đã kiểm bằng ví dụ trong sách', muc: 'B',
      luuY: L_('que.tu-so.luu-y'),
    };
  }
  const pick = (q) => ({ so: q.so, ten: q.ten, han: q.han, thoan: q.thoan, daiTuong: q.daiTuong });
  /** Lập quẻ theo thời gian: o = {nam,thang,ngay,gio,phut} dương lịch */
  function theoThoiGian(o) {
    const lu = L.Solar.fromYmdHms(o.nam, o.thang, o.ngay, o.gio, o.phut || 0, 0).getLunar();
    const v = L.AmLich ? L.AmLich.doi(o.nam, o.thang, o.ngay) : null;   // ưu tiên âm lịch Việt Nam
    const nam = v ? ((v.nam - 4) % 12) + 1 : CHI_SO[lu.getYearZhi()], thang = v ? v.thang : Math.abs(lu.getMonth()), ngay = v ? v.ngay : lu.getDay(), gio = CHI_SO[lu.getTimeZhi()];
    return theoSo(nam, thang, ngay, gio, L_('que.theo-thoi-gian', v ? L.LunarUtil.GAN[((v.nam - 4) % 10) + 1] + L.LunarUtil.ZHI[nam] : lu.getYearInGanZhi(), nam, thang, ngay, lu.getTimeZhi(), gio));
  }
  function theoSo(nam, thang, ngay, gio, nguon) {
    const t = nam + thang + ngay, h = t + gio;
    return tuSo(mod(t, 8), mod(h, 8), mod(h, 6), nguon || L_('que.theo-so', nam, thang, ngay, gio));
  }
  return { theoThoiGian, theoSo, QUAI };
});
