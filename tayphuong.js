/* PHƯƠNG TÂY v0.1 (24/12/2026): chiêm tinh (astronomy-engine, MIT – vị trí thiên văn), Tarot 78 lá (kho), thần số học (số chủ đạo – nguồn ngoài). */
if (typeof L_ === 'undefined' && typeof require === 'function') require('./loi.js');
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory(require('astronomy-engine'), require('./tarot78.json'));
  else root.TayPhuong = factory(root.Astronomy, root.TAROT78);
})(typeof self !== 'undefined' ? self : this, function (A, TAROT) {
  const CUNG = ['Bạch Dương', 'Kim Ngưu', 'Song Tử', 'Cự Giải', 'Sư Tử', 'Xử Nữ', 'Thiên Bình', 'Bọ Cạp', 'Nhân Mã', 'Ma Kết', 'Bảo Bình', 'Song Ngư'];
  const NGUYEN_TO = ['Lửa', 'Đất', 'Khí', 'Nước'];
  const HANH_TINH = [['Sun', 'Mặt Trời'], ['Moon', 'Mặt Trăng'], ['Mercury', 'Sao Thủy'], ['Venus', 'Sao Kim'], ['Mars', 'Sao Hỏa'], ['Jupiter', 'Sao Mộc'], ['Saturn', 'Sao Thổ'], ['Uranus', 'Thiên Vương'], ['Neptune', 'Hải Vương'], ['Pluto', 'Diêm Vương']];
  const GOC = [[0, 'Hợp (0°)', 8], [60, 'Lục hợp (60°)', 5], [90, 'Vuông (90°)', 7], [120, 'Tam hợp (120°)', 7], [180, 'Đối (180°)', 8]];
  const rad = Math.PI / 180;
  const viTri = (lon) => { const l = ((lon % 360) + 360) % 360; const i = Math.floor(l / 30); return { kinhDo: Math.round(l * 100) / 100, cung: CUNG[i], do: Math.round((l - i * 30) * 10) / 10, nguyenTo: NGUYEN_TO[i % 4] }; };
  function kinhDoHoangDao(body, t) {
    if (body === 'Sun') return A.SunPosition(t).elon;
    if (body === 'Moon') return A.EclipticGeoMoon(t).lon;
    return A.Ecliptic(A.GeoVector(body, t, true)).elon;
  }
  /** o: {nam,thang,ngay,gio,phut, muiGio (vd 7), viDo, kinhDo} → bản đồ sao nhiệt đới, nhà Whole Sign */
  function banDoSao(o) {
    const t = A.MakeTime(new Date(Date.UTC(o.nam, o.thang - 1, o.ngay, o.gio - (o.muiGio ?? 7), o.phut || 0)));
    const sao = HANH_TINH.map(([b, ten]) => ({ ten, ...viTri(kinhDoHoangDao(b, t)) }));
    let asc = null, nha = null, mc = null;
    if (typeof o.viDo === 'number' && typeof o.kinhDo === 'number') {
      const ramc = ((A.SiderealTime(t) * 15 + o.kinhDo) % 360) * rad, eps = 23.4392911 * rad, phi = o.viDo * rad;
      const l = Math.atan2(Math.cos(ramc), -(Math.sin(ramc) * Math.cos(eps) + Math.tan(phi) * Math.sin(eps))) / rad;
      asc = viTri(l); mc = viTri(Math.atan2(Math.sin(ramc), Math.cos(ramc) * Math.cos(eps)) / rad);
      const c0 = CUNG.indexOf(asc.cung);
      nha = sao.map((s) => ({ ten: s.ten, nha: ((CUNG.indexOf(s.cung) - c0 + 12) % 12) + 1 }));
    }
    const goc = [];
    for (let i = 0; i < sao.length; i++) for (let j = i + 1; j < sao.length; j++) {
      let d = Math.abs(sao[i].kinhDo - sao[j].kinhDo); if (d > 180) d = 360 - d;
      for (const [a, ten, orb] of GOC) if (Math.abs(d - a) <= orb) goc.push(`${sao[i].ten} – ${sao[j].ten}: ${ten}, lệch ${Math.round(Math.abs(d - a) * 10) / 10}°`);
    }
    return { sao, mocMoc: asc, mc, nha, heNha: L_('tay.ban-do-sao.he-nha'), goc, ref: 'TY01 (astronomy-engine – tính thiên văn: A; diễn giải: chưa có nguồn kho, C)', muc: L_('tay.ban-do-sao.muc') };
  }
  /** Rút bài Tarot – ngẫu nhiên (crypto nếu có) */
  function rutBai(so = 3) {
    const rnd = () => (typeof crypto !== 'undefined' && crypto.getRandomValues ? crypto.getRandomValues(new Uint32Array(1))[0] / 4294967296 : Math.random());
    const bo = TAROT.map((c, i) => i); for (let i = bo.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [bo[i], bo[j]] = [bo[j], bo[i]]; }
    return bo.slice(0, so).map((i) => { const c = TAROT[i]; const nguoc = rnd() < 0.5; return { la: `${c.en} (${c.vi})`, chieu: nguoc ? 'Ngược' : 'Xuôi', yNghia: nguoc ? c.nguoc : c.xuoi, ref: `TY02 – "Ý nghĩa từng lá bài tarot (đơn giản)" tr.${c.tr}` }; });
  }
  /** Số chủ đạo (Life Path) – cộng dồn các chữ số ngày sinh, giữ 11, 22, 33 */
  function soChuDao(nam, thang, ngay) {
    const rut = (n) => { while (n > 9 && ![11, 22, 33].includes(n)) n = String(n).split('').reduce((a, b) => a + +b, 0); return n; };
    const so = rut(rut(ngay) + rut(thang) + rut(nam));
    return { so, cachTinh: L_('tay.so-chu-dao.cach-tinh', ngay, rut(ngay), thang, rut(thang), nam, rut(nam), so), ref: 'TY03 – phương pháp phổ thông (nguồn ngoài), muc B; ý nghĩa từng số: chưa có nguồn kho', muc: 'B' };
  }
  return { banDoSao, rutBai, soChuDao, CUNG };
});
