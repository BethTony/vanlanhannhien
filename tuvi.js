/* ĐỘNG CƠ TỬ VI v0.1 (24/12/2026) – an sao bằng iztro (MIT), cho chọn phái Tứ Hóa theo sổ mâu thuẫn M08.
 * Node: require('./tuvi.js'); trình duyệt: window.TuVi (cần nạp iztro trước). */
if (typeof L_ === 'undefined' && typeof require === 'function') require('./loi.js');
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory(require('iztro'));
  else root.TuVi = factory(root.iztro);
})(typeof self !== 'undefined' ? self : this, function (iztro) {
  const { astro } = iztro;
  // Bảng Tứ Hóa (Lộc, Quyền, Khoa, Kỵ) – chỉ ghi các can có bất đồng; can khác dùng chung
  const PHAI = {
    viet: { ten: L_('tuvi.phai.viet.ten'), khoiVietCanh: { khoi: 'Ngọ', viet: 'Dần' }, // M18: Tân Biên (ML-0219, tr. 9)
      ref: 'M08; Hà Thúc Hồng tr.71; Huyền Vi tr.130; Tử Vi Chân Thuyên tr.161; Thiên Lương – Nghiệm Lý tr.210',
      mutagens: { 庚: ['太阳', '武曲', '天同', '太阴'], 戊: ['贪狼', '太阴', '右弼', '天机'], 壬: ['天梁', '紫微', '左辅', '武曲'] },
      // Bảng miếu/vượng/đắc/bình/hãm 14 chính tinh theo Thái Thứ Lang – Tử Vi Đẩu Số Tân Biên tr.26–30 (M09); thứ tự Dần→Sửu
      brightness: {"紫微": ["庙", "平", "旺", "庙", "庙", "得", "庙", "平", "旺", "平", "平", "得"], "廉贞": ["旺", "陷", "庙", "陷", "旺", "得", "旺", "陷", "庙", "陷", "旺", "得"], "天同": ["庙", "得", "陷", "得", "陷", "陷", "庙", "陷", "陷", "得", "旺", "陷"], "武曲": ["旺", "得", "庙", "陷", "旺", "庙", "旺", "得", "庙", "陷", "旺", "庙"], "太阳": ["旺", "旺", "旺", "庙", "庙", "得", "陷", "陷", "陷", "陷", "陷", "得"], "天机": ["陷", "庙", "庙", "旺", "得", "得", "旺", "庙", "庙", "陷", "得", "得"], "天府": ["庙", "平", "旺", "得", "庙", "得", "庙", "平", "旺", "得", "庙", "平"], "太阴": ["陷", "陷", "陷", "陷", "陷", "得", "旺", "庙", "庙", "庙", "旺", "得"], "贪狼": ["得", "陷", "旺", "陷", "陷", "庙", "得", "陷", "旺", "陷", "陷", "庙"], "巨门": ["旺", "庙", "陷", "陷", "旺", "陷", "得", "庙", "陷", "得", "旺", "陷"], "天相": ["庙", "陷", "旺", "得", "旺", "得", "庙", "陷", "旺", "得", "旺", "得"], "天梁": ["旺", "旺", "庙", "陷", "庙", "得", "旺", "陷", "庙", "陷", "旺", "得"], "七杀": ["庙", "陷", "陷", "旺", "庙", "得", "庙", "陷", "陷", "旺", "庙", "得"], "破军": ["陷", "陷", "得", "陷", "庙", "旺", "陷", "陷", "得", "陷", "庙", "旺"]}, brightnessRef: 'M09; Thái Thứ Lang – Tân Biên tr.26–30' },
    trungchau: { ten: L_('tuvi.phai.trungchau.ten'), ref: 'M08; Vương Đình Chi – Trung Châu Vận Đoán tr.39',
      mutagens: { 庚: ['太阳', '武曲', '天府', '天同'], 戊: ['贪狼', '太阴', '太阳', '天机'], 壬: ['天梁', '紫微', '天府', '武曲'] } },
    iztro: { ten: L_('tuvi.phai.iztro.ten'), ref: 'M08', mutagens: {} },
  };
  const GIO = ['Tý', 'Sửu', 'Dần', 'Mão', 'Thìn', 'Tị', 'Ngọ', 'Mùi', 'Thân', 'Dậu', 'Tuất', 'Hợi'];
  // M18 – Khôi, Việt tuổi Canh: hai thuyết. Chủ dự án chốt 25/12/2026: phái Việt theo Tân Biên (Ngọ – Dần), luôn ghi chú cả hai.
  const M18 = {
    thuyet1: L_('tuvi.m18.thuyet1'),
    thuyet2: L_('tuvi.m18.thuyet2'),
  };
  function chiGio(h) { return h === 23 ? 12 : Math.floor((h + 1) / 2); } // iztro: 0 = Tý sớm, 12 = Tý muộn
  /** o: {nam,thang,ngay,gio, gioiTinh:'nam'|'nu', phai:'viet'|'trungchau'|'iztro'} */
  // Âm lịch Việt Nam (amlich.js) khác lịch Trung Quốc ở một số tháng; phái Việt an sao theo lịch Việt.
  const congNgay = (o, n) => { const d = new Date(Date.UTC(o.nam, o.thang - 1, o.ngay + n)); return [d.getUTCFullYear(), d.getUTCMonth() + 1, d.getUTCDate()]; };
  const chuAm = (v) => L_('tuvi.chu-am', v.ngay, v.nhuan ? 'nhuận ' : '', v.thang, v.nam);
  function theoLichViet(o, cfg, g) {   // g: âm lịch của thư viện; trùng nhau thì khỏi an lại
    const AL = typeof self !== 'undefined' ? self.AmLich : null; if (!AL) return null;
    const v = AL.doi(...congNgay(o, o.gio === 23 ? 1 : 0)); if (!v) return null;          // từ 23 giờ tính sang ngày sau (M19)
    if (g && v.ngay === g.lunarDay && v.thang === g.lunarMonth && v.nam === g.lunarYear && v.nhuan === g.isLeap) return null;
    let { nam, thang } = v; if (v.nhuan && v.ngay > 15) { thang++; if (thang > 12) { thang = 1; nam++; } }   // tháng nhuận: M20
    const chay = (y) => astro.withOptions({ type: 'lunar', dateStr: `${y}-${thang}-${v.ngay}`, timeIndex: o.gio === 23 ? 0 : chiGio(o.gio), gender: o.gioiTinh === 'nu' ? '女' : '男', isLeapMonth: false, fixLeap: false, language: 'vi-VN', config: cfg });
    // Tháng của thư viện có thể thiếu ngày 30: mượn năm cùng can chi (±60, ±120) có đủ ngày; an sao chỉ dùng can chi năm nên kết quả không đổi.
    let a = null;
    for (const y of [nam, nam - 60, nam + 60, nam - 120]) {
      try { const x = chay(y), l = x.rawDates.lunarDate; if (l.lunarDay === v.ngay && l.lunarMonth === thang && l.lunarYear === y && !l.isLeap) { a = x; break; } } catch (e) { /* ngày không có trong tháng: thử năm sau */ }
    }
    if (!a) return { loi: true, v };
    return { a, v, namAn: nam };
  }
  function lapLaSo(o) {
    const phai = PHAI[o.phai || 'viet'];
    const cfg = { mutagens: phai.mutagens, brightness: phai.brightness || {} };
    const run = () => astro.bySolar(`${o.nam}-${o.thang}-${o.ngay}`, chiGio(o.gio), o.gioiTinh === 'nu' ? '女' : '男', true, 'vi-VN');
    let a;
    if (astro.withOptions) a = astro.withOptions({ type: 'solar', dateStr: `${o.nam}-${o.thang}-${o.ngay}`, timeIndex: chiGio(o.gio), gender: o.gioiTinh === 'nu' ? '女' : '男', fixLeap: true, language: 'vi-VN', config: cfg });
    else { if (astro.resetConfig) astro.resetConfig(); astro.config(cfg); a = run(); }
    const goc = a; let ghiChuLich = '', namAm = a.rawDates.lunarDate.lunarYear, amLichHien = a.lunarDate;
    if ((o.phai || 'viet') === 'viet' && astro.withOptions) {
      const g = goc.rawDates.lunarDate, lv = theoLichViet(o, cfg, g);
      if (lv && lv.a) { a = lv.a; namAm = lv.namAn; amLichHien = chuAm(lv.v) + L_('tuvi.lap-la-so.am-lich-hien'); ghiChuLich = L_('tuvi.lap-la-so.ghi-chu-lich', chuAm(lv.v), chuAm({ ngay: g.lunarDay, thang: g.lunarMonth, nam: g.lunarYear, nhuan: g.isLeap })); }
      else if (lv) ghiChuLich = L_('tuvi.lap-la-so.ghi-chu-lich~2', chuAm(lv.v));
    }
    { const g = goc.rawDates.lunarDate, vn = (o.phai || 'viet') === 'viet' && typeof AmLich !== 'undefined' ? AmLich.doi(o.nam, o.thang, o.ngay) : null; const nh = vn ? vn.nhuan : g.isLeap;
      if (nh) ghiChuLich += (ghiChuLich ? ' ' : '') + L_('tuvi.lap-la-so.ghi-chu-lich~3'); }
    const cung = a.palaces.map((p) => ({
      ten: p.name, canChi: p.heavenlyStem + ' ' + p.earthlyBranch, laThan: p.isBodyPalace,
      chinhTinh: p.majorStars.map((s) => ({ ten: s.name, sang: s.brightness || '', hoa: s.mutagen || '' })),
      phuTinh: p.minorStars.map((s) => s.name + (s.mutagen ? '(' + s.mutagen + ')' : '')),
      tapDieu: p.adjectiveStars.map((s) => s.name),
      daiHan: p.decadal.range, vcd: p.majorStars.length === 0,
    }));
    // iztro lấy can năm theo năm âm lịch (đổi ở mùng 1 Tết); Canh = năm âm chia 10 dư 0
    const tuoiCanh = namAm % 10 === 0;
    if (tuoiCanh && phai.khoiVietCanh) {
      const chuyen = (sao, chi) => {
        const tu = cung.find((c) => c.phuTinh.includes(sao)), den = cung.find((c) => c.canChi.split(' ').pop() === chi);
        if (!tu || !den) throw new Error(L_('tuvi.lap-la-so.chuyen') + sao + ' hoặc cung ' + chi);
        tu.phuTinh.splice(tu.phuTinh.indexOf(sao), 1); den.phuTinh.push(sao);
      };
      chuyen('Thiên Khôi', phai.khoiVietCanh.khoi); chuyen('Thiên Việt', phai.khoiVietCanh.viet);
    }
    const ghiChuKhoiViet = !tuoiCanh ? '' : L_('tuvi.lap-la-so.ghi-chu-khoi-viet', phai.ten) +
      (phai.khoiVietCanh ? `${M18.thuyet2}. Thuyết khác: ${M18.thuyet1}.` : `${M18.thuyet1}. Thuyết khác: ${M18.thuyet2}.`);
    return {
      ghiChuKhoiViet,
      ghiChuLich,
      dauVao: { duongLich: goc.solarDate, amLich: amLichHien, batTu: goc.chineseDate, gio: goc.time, gioiTinh: o.gioiTinh },
      cuc: a.fiveElementsClass, menhChu: a.soul, thanChu: a.body, cungMenh: cung.find((c) => c.ten === 'Mệnh'), cung,
      phaiTuHoa: phai.ten, phaiRef: phai.ref,
      canhBao: phai.brightness ? L_('tuvi.lap-la-so.canh-bao') : L_('tuvi.lap-la-so.canh-bao~2'),
      thongBao: L_('tuvi.lap-la-so.thong-bao'),
    };
  }
  // chỉ dùng cho kiểm thử: an sao qua nhánh lịch Việt, không kèm bước dời Khôi – Việt
  return { lapLaSo, PHAI, _theoLichViet: (o) => theoLichViet(o, { mutagens: PHAI.viet.mutagens, brightness: PHAI.viet.brightness }) };
});
