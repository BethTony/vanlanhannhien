/* HỢP THAM 3 HỆ v0.1 (24/12/2026) – thực thi LN01: Tứ Trụ (nền) + Tử Vi (lĩnh vực) + Kinh Dịch (việc lúc này).
 * Cách chấm điểm từng hệ là THIẾT KẾ AI, minh bạch, có ref; kết luận A/B/C theo LN01 §3. */
if (typeof L_ === 'undefined' && typeof require === 'function') require('./loi.js');
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory(require('./tutru.js'), require('./tuvi.js'), require('./dich.js'));
  else root.HopTham = factory(root.TuTru, root.TuVi, root.Dich);
})(typeof self !== 'undefined' ? self : this, function (TuTru, TuVi, Dich) {
  // Lĩnh vực → cung Tử Vi (TV02.04) và nhóm thần Tứ Trụ (LN01 §4)
  const LINH_VUC = {
    'su-nghiep': { ten: L_('hoptham.linh-vuc.su-nghiep.ten'), cung: ['Quan Lộc', 'Mệnh'], than: ['Quan Sát', 'Ấn'] },
    'tai-loc': { ten: 'Tài lộc', cung: ['Tài Bạch', 'Điền Trạch'], than: ['Tài', 'Thực Thương'] },
    'hon-nhan': { ten: 'Hôn nhân', cung: ['Phu Thê'], than: null },
    'gia-dao': { ten: L_('hoptham.linh-vuc.gia-dao.ten'), cung: ['Tử Nữ', 'Phụ Mẫu', 'Huynh Đệ'], than: null },
    'hoc-hanh': { ten: L_('hoptham.linh-vuc.hoc-hanh.ten'), cung: ['Quan Lộc', 'Phụ Mẫu'], than: ['Ấn', 'Thực Thương'] },
    'nha-cua': { ten: 'Nhà cửa', cung: ['Điền Trạch'], than: null },
  };
  const SAT = ['Kình Dương', 'Đà La', 'Hỏa Tinh', 'Linh Tinh', 'Địa Không', 'Địa Kiếp'];
  const dau = (x) => (x > 0.4 ? '+' : x < -0.4 ? '−' : '0');

  function diemCung(c) {
    if (!c) return { diem: 0, chiTiet: [] };
    let d = 0; const ct = [];
    for (const s of c.chinhTinh) {
      if (/Miếu|Vượng|Đắc/.test(s.sang)) { d += 0.5; ct.push(`${s.ten} ${s.sang} +0.5`); }
      if (/Hãm/.test(s.sang)) { d -= 0.5; ct.push(`${s.ten} hãm −0.5`); }
      if (s.hoa && s.hoa !== 'Kỵ') { d += 1; ct.push(`${s.ten} hóa ${s.hoa} +1`); }
      if (s.hoa === 'Kỵ') { d -= 1; ct.push(`${s.ten} hóa Kỵ −1`); }
    }
    for (const p of c.phuTinh) {
      if (/\((Lộc|Quyền|Khoa)\)/.test(p)) { d += 1; ct.push(p + ' +1'); }
      if (/\(Kỵ\)/.test(p)) { d -= 1; ct.push(p + ' −1'); }
      if (SAT.some((s) => p.startsWith(s))) { d -= 0.5; ct.push(p + ' (sát tinh) −0.5'); }
    }
    return { diem: d, chiTiet: ct };
  }

  /** o: {nam,thang,ngay,gio,gioiTinh, linhVuc, namXet, hoi:{nam,thang,ngay,gio} (thời điểm hỏi, cho quẻ Mai Hoa), phaiTuVi} */
  function luan(o) {
    const lv = LINH_VUC[o.linhVuc]; const namXet = o.namXet || new Date().getFullYear();
    const tinHieu = [];
    // 1. Tứ Trụ – đại vận + lưu niên (TT03)
    const tt = TuTru.lapLaSo({ ...o, namLuuNien: namXet });
    const dv = tt.daiVan.find((v) => namXet >= v.tuNam && namXet <= v.denNam);
    const ln = tt.luuNien[0];
    let dTT = 0; const ctTT = [];
    if (dv) { const m = { 'Thuận (hỷ)': 1, 'Nghịch (kỵ)': -1 }[dv.danhGia.replace(' ★', '')] || 0; dTT += m; ctTT.push(`Đại vận ${dv.canChi} (${dv.tuNam}–${dv.denNam}): ${dv.danhGia}`); if (dv.bienCach) ctTT.push(dv.bienCach); }
    const mLN = ({ '+': 0.5, '−': -0.5, '0': 0 }[ln.can] || 0) + ({ '+': 0.5, '−': -0.5, '0': 0 }[ln.chi] || 0); dTT += mLN * 0.5;
    ctTT.push(L_('hoptham.luan', ln.canChi, ln.can, ln.chi, ln.quanHe ? '; ' + ln.quanHe : ''));
    if (!tt.hyKy.hyHanh.length) ctTT.push(L_('hoptham.luan~2'));
    tinHieu.push({ he: 'Tứ Trụ', dau: dau(dTT), diem: dTT, giaiThich: ctTT, ref: 'TT01.09; TT03.04–09' + (tt.hyKy.muc === 'C' ? ' (hỷ kỵ mức C: ' + tt.hyKy.xungDot + ')' : '') });
    // 2. Tử Vi – cung lĩnh vực + cung đại hạn (TV01–02)
    const tv = TuVi.lapLaSo({ ...o, phai: o.phaiTuVi || 'viet' });
    const tuoi = namXet - o.nam + 1; // tuổi âm (mụ)
    const cDH = tv.cung.find((c) => tuoi >= c.daiHan[0] && tuoi <= c.daiHan[1]);
    let dTV = 0; const ctTV = [];
    for (const ten of lv.cung) { const c = tv.cung.find((x) => x.ten === ten); const r = diemCung(c); dTV += r.diem / lv.cung.length; ctTV.push(`Cung ${ten} (${c.canChi}): ${r.chiTiet.join(', ') || L_('hoptham.luan~3')}${c.vcd ? L_('hoptham.luan~4') : ''}`); }
    if (cDH) { const r = diemCung(cDH); dTV += r.diem * 0.5; ctTV.push(L_('hoptham.luan~5', cDH.daiHan.join('–'), cDH.ten, r.chiTiet.join(', ') || 'trung tính')); }
    tinHieu.push({ he: 'Tử Vi', dau: dau(dTV), diem: dTV, giaiThich: ctTV, ref: `TV01–02; phái Tứ Hóa: ${tv.phaiTuHoa}` });
    // 3. Kinh Dịch – quẻ Mai Hoa tại thời điểm hỏi (KD02)
    if (o.hoi) {
      const q = Dich.theoThoiGian(o.hoi);
      const d = /TỐT/.test(q.theDung) ? 1 : -1, k = /TỐT/.test(q.ketCuc) ? 0.5 : -0.5;
      tinHieu.push({ he: 'Kinh Dịch', dau: dau(d + k), diem: d + k, giaiThich: [L_('hoptham.luan.giai-thich', q.queChu.ten, q.queChu.thoan, q.haoDong, q.queBien.ten), q.theDung, q.ketCuc, 'Đại Tượng: ' + q.queChu.daiTuong], ref: 'KD01–02' });
    }
    // Kết luận theo LN01 §3
    const dauList = tinHieu.map((t) => t.dau); const cong = dauList.filter((x) => x === '+').length, tru = dauList.filter((x) => x === '−').length, khong = dauList.filter((x) => x === '0').length;
    let muc, ketLuan;
    if (cong && tru) { muc = 'C'; ketLuan = L_('hoptham.luan.ket-luan'); }
    else if (cong === tinHieu.length || tru === tinHieu.length) { muc = 'A'; ketLuan = cong ? L_('hoptham.luan.ket-luan~2') : L_('hoptham.luan.ket-luan~3'); }
    else if (cong + khong === tinHieu.length && cong) { muc = 'B'; ketLuan = L_('hoptham.luan.ket-luan~4'); }
    else if (tru + khong === tinHieu.length && tru) { muc = 'B'; ketLuan = L_('hoptham.luan.ket-luan~5'); }
    else { muc = 'B1'; ketLuan = L_('hoptham.luan.ket-luan~6'); }
    if (o.hoi) ketLuan += L_('hoptham.luan.ket-luan~7', namXet);
    return { cauHoi: `${lv.ten} – năm ${namXet}`, tinHieu, ketLuan, muc, quyTac: L_('hoptham.luan.quy-tac'), thongBao: L_('hoptham.luan.thong-bao') };
  }
  function baoCao(r) {
    const L = [`CÂU HỎI: ${r.cauHoi}`];
    for (const t of r.tinHieu) { L.push(`• ${t.he} (${t.dau}) [${t.ref}]`); t.giaiThich.forEach((g) => L.push('    – ' + g)); }
    L.push(`KẾT LUẬN [${r.muc}]: ${r.ketLuan}`, `Quy tắc: ${r.quyTac}`, `Lưu ý: ${r.thongBao}`);
    return L.join('\n');
  }
  return { luan, baoCao, LINH_VUC };
});
