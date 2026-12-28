/* ÂM LỊCH VIỆT NAM v1.0 (25/12/2026) – tự viết, tính sóc và trung khí bằng thư viện astronomy-engine theo múi giờ +7.
 * Quy tắc: tháng chứa Đông chí là tháng 11; giữa hai tháng 11 có 13 kỳ trăng thì tháng đầu tiên không chứa trung khí là tháng nhuận.
 * Chỉ dùng cho ngày từ 01/01/1968 (Việt Nam dùng múi giờ +7); trước đó trả null, chỗ gọi dùng lịch của thư viện. */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory(require('astronomy-engine'));
  else root.AmLich = factory(root.Astronomy);
})(typeof self !== 'undefined' ? self : this, function (A) {
  if (!A) return { doi: () => null };
  const GIO7 = 7 * 3600e3, NGAY = 86400e3;
  const soNgay = (ms) => Math.floor((ms + GIO7) / NGAY);           // số ngày tính theo giờ Việt Nam
  const dauNgay = (n) => new Date(n * NGAY - GIO7);                // 0 giờ Việt Nam của ngày n
  const kinhDoTroi = (n) => A.SunPosition(dauNgay(n)).elon;
  const cung = (n) => Math.floor(kinhDoTroi(n) / 30);
  const nho = {}, nhoSoc = {}, nho11 = {};
  function socSau(n) {                                             // ngày sóc đầu tiên từ ngày n trở đi
    return nhoSoc[n] ?? (nhoSoc[n] = soNgay(A.SearchMoonPhase(0, dauNgay(n), 40).date.getTime()));
  }
  function thang11(y) {                                            // ngày mồng 1 tháng 11 âm của năm y
    if (nho11[y]) return nho11[y];
    const dc = soNgay(A.Seasons(y).dec_solstice.date.getTime());
    let s = socSau(dc - 32), k; while ((k = socSau(s + 1)) <= dc) s = k; return (nho11[y] = s);
  }
  function namAm(y) {                                              // các tháng từ tháng 11 năm y-1 đến trước tháng 11 năm y
    if (nho[y]) return nho[y];
    const a = thang11(y - 1), b = thang11(y), dau = [a]; while (dau[dau.length - 1] < b) dau.push(socSau(dau[dau.length - 1] + 1));
    const nhuan = dau.length - 1 === 13; let so = 10, da = !nhuan; const ds = [];
    for (let i = 0; i < dau.length - 1; i++) {
      const lap = !da && i > 0 && cung(dau[i]) === cung(dau[i + 1]);
      if (lap) da = true; else so++;
      ds.push({ dau: dau[i], thang: ((so - 1) % 12) + 1, nhuan: lap, nam: so <= 12 ? y - 1 : y });
    }
    return (nho[y] = ds);
  }
  /** Dương lịch → {ngay, thang, nam, nhuan} theo lịch Việt Nam; null nếu trước 1968 */
  function doi(nam, thang, ngay) {
    if (nam < 1968) return null;
    const n = Math.round(Date.UTC(nam, thang - 1, ngay) / NGAY);
    for (const y of [nam, nam + 1]) { const m = namAm(y).filter((x) => x.dau <= n).pop(); if (m && (y > nam || n < thang11(nam))) return { ngay: n - m.dau + 1, thang: m.thang, nam: m.nam, nhuan: m.nhuan }; }
    return null;
  }
  return { doi };
});
