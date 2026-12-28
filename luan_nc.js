/* LUẬN NÂNG CAO v1 (24/12/2026) – theo LN02 "EMI DESTINY MASTER": 10 trụ cột, MODE 1–4.
 * Mỗi nhận định: { nhanDinh, canCu[≥2], nhan A/B/C/D/AI, hanhDong, thoiDiem }.
 * Bảng quy đổi (thập thần → khuynh hướng, sao → phong cách…) là tóm lược AI dựa trên TT01–03, TV02, có ghi sách gốc làm căn cứ.
 * Không luận bệnh tật, tai nạn, tuổi thọ, số con, giới tính con; không khuyên đầu tư cụ thể. */
if (typeof L_ === 'undefined' && typeof require === 'function') require('./loi.js');
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.LuanNC = factory();
})(typeof self !== 'undefined' ? self : this, function () {
  const HANH_CAN = { Giáp: 'Mộc', Ất: 'Mộc', Bính: 'Hỏa', Đinh: 'Hỏa', Mậu: 'Thổ', Kỷ: 'Thổ', Canh: 'Kim', Tân: 'Kim', Nhâm: 'Thủy', Quý: 'Thủy' };
  const DUONG = ['Giáp', 'Bính', 'Mậu', 'Canh', 'Nhâm'];
  const HANH_CHI = { Tý: 'Thủy', Sửu: 'Thổ', Dần: 'Mộc', Mão: 'Mộc', Thìn: 'Thổ', Tị: 'Hỏa', Tỵ: 'Hỏa', Ngọ: 'Hỏa', Mùi: 'Thổ', Thân: 'Kim', Dậu: 'Kim', Tuất: 'Thổ', Hợi: 'Thủy' };
  const SINH = { Mộc: 'Hỏa', Hỏa: 'Thổ', Thổ: 'Kim', Kim: 'Thủy', Thủy: 'Mộc' };
  const KHAC = { Mộc: 'Thổ', Thổ: 'Thủy', Thủy: 'Hỏa', Hỏa: 'Kim', Kim: 'Mộc' };
  function thapThan(nc, can) {
    const a = HANH_CAN[nc], b = HANH_CAN[can]; const cung = DUONG.includes(nc) === DUONG.includes(can);
    if (a === b) return cung ? 'Tỷ Kiên' : 'Kiếp Tài';
    if (SINH[a] === b) return cung ? 'Thực Thần' : 'Thương Quan';
    if (KHAC[a] === b) return cung ? 'Thiên Tài' : 'Chính Tài';
    if (KHAC[b] === a) return cung ? 'Thất Sát' : 'Chính Quan';
    return cung ? 'Thiên Ấn' : 'Chính Ấn';
  }
  const NHOM = { 'Chính Quan': 'QUAN', 'Thất Sát': 'QUAN', 'Chính Ấn': 'AN', 'Thiên Ấn': 'AN', 'Thực Thần': 'THUC', 'Thương Quan': 'THUC', 'Chính Tài': 'TAI', 'Thiên Tài': 'TAI', 'Tỷ Kiên': 'TY', 'Kiếp Tài': 'TY' };
  const TEN_NHOM = { QUAN: 'Quan Sát', AN: 'Ấn', THUC: 'Thực Thương', TAI: 'Tài', TY: 'Tỷ Kiếp' };
  const TRAIT = { QUAN: [L_('nc.trait.quan'), L_('nc.trait.quan~2')], AN: [L_('nc.trait.an'), L_('nc.trait.an~2')], THUC: [L_('nc.trait.thuc'), L_('nc.trait.thuc~2')], TAI: [L_('nc.trait.tai'), L_('nc.trait.tai~2')], TY: [L_('nc.trait.ty.doc-lap-tu-tin-ben-bi'), L_('nc.trait.ty.doc-lap-tu-tin-ben-bi~2')] };
  const NGANH = { Mộc: [L_('nc.nganh.moc.giao-duc-dao-tao'), L_('nc.nganh.moc.giao-duc-dao-tao~2'), L_('nc.nganh.moc.giao-duc-dao-tao~3'), L_('nc.nganh.moc.giao-duc-dao-tao~4')], Hỏa: [L_('nc.nganh.hoa.truyen-thong-quang-cao'), L_('nc.nganh.hoa.truyen-thong-quang-cao~2'), L_('nc.nganh.hoa.truyen-thong-quang-cao~3'), L_('nc.nganh.hoa.truyen-thong-quang-cao~4')], Thổ: [L_('nc.nganh.tho.bat-dong-san-xay-dung'), L_('nc.nganh.tho.bat-dong-san-xay-dung~2'), L_('nc.nganh.tho.bat-dong-san-xay-dung~3'), L_('nc.nganh.tho.bat-dong-san-xay-dung~4')], Kim: [L_('nc.nganh.kim'), L_('nc.nganh.kim~2'), L_('nc.nganh.kim~3'), L_('nc.nganh.kim~4')], Thủy: [L_('nc.nganh.thuy.thuong-mai-xuat-nhap-khau'), L_('nc.nganh.thuy.thuong-mai-xuat-nhap-khau~2'), L_('nc.nganh.thuy.thuong-mai-xuat-nhap-khau~3'), L_('nc.nganh.thuy.thuong-mai-xuat-nhap-khau~4')] };
  const DUONG_SINH = { Mộc: L_('nc.duong-sinh.moc'), Hỏa: L_('nc.duong-sinh.hoa'), Thổ: L_('nc.duong-sinh.tho'), Kim: L_('nc.duong-sinh.kim'), Thủy: L_('nc.duong-sinh.thuy') };
  const THUA = { Mộc: L_('nc.thua.moc'), Hỏa: L_('nc.thua.hoa'), Thổ: L_('nc.thua.tho'), Kim: L_('nc.thua.kim'), Thủy: L_('nc.thua.thuy') };
  const SAO_SN = { quanLy: ['Tử Vi', 'Thiên Phủ', 'Thiên Tướng', 'Thái Dương', 'Liêm Trinh'], chuyenMon: ['Thiên Cơ', 'Thiên Lương', 'Cự Môn', 'Thái Âm', 'Thiên Đồng'], kinhDoanh: ['Vũ Khúc', 'Tham Lang', 'Thất Sát', 'Phá Quân'] };
  const TEN_SN = { quanLy: L_('nc.ten-sn.quan-ly'), chuyenMon: L_('nc.ten-sn.chuyen-mon'), kinhDoanh: L_('nc.ten-sn.kinh-doanh') };
  const NUOI = { 'Tử Vi': L_('nc.nuoi.tu-vi'), 'Thiên Cơ': L_('nc.nuoi.thien-co'), 'Thái Dương': L_('nc.nuoi.thai-duong'), 'Vũ Khúc': L_('nc.nuoi.vu-khuc'), 'Thiên Đồng': L_('nc.nuoi.thien-dong'), 'Liêm Trinh': L_('nc.nuoi.liem-trinh'), 'Thiên Phủ': L_('nc.nuoi.thien-phu'), 'Thái Âm': L_('nc.nuoi.thai-am'), 'Tham Lang': L_('nc.nuoi.tham-lang'), 'Cự Môn': L_('nc.nuoi.cu-mon'), 'Thiên Tướng': L_('nc.nuoi.thien-tuong'), 'Thiên Lương': L_('nc.nuoi.thien-luong'), 'Thất Sát': L_('nc.nuoi.that-sat'), 'Phá Quân': L_('nc.nuoi.pha-quan') };
  const VAI = { 'Tử Vi': L_('nc.vai.tu-vi'), 'Thiên Phủ': L_('nc.vai.thien-phu'), 'Thiên Tướng': L_('nc.vai.thien-tuong'), 'Thiên Lương': L_('nc.vai.thien-luong'), 'Vũ Khúc': L_('nc.vai.vu-khuc'), 'Thái Âm': L_('nc.vai.thai-am'), 'Thiên Cơ': L_('nc.vai.thien-co'), 'Thái Dương': L_('nc.vai.thai-duong'), 'Cự Môn': L_('nc.vai.cu-mon'), 'Tham Lang': L_('nc.vai.tham-lang'), 'Thiên Đồng': L_('nc.vai.thien-dong'), 'Liêm Trinh': L_('nc.vai.liem-trinh'), 'Thất Sát': L_('nc.vai.that-sat'), 'Phá Quân': L_('nc.vai.pha-quan') };
  const NANG_KHIEU = { THUC: L_('nc.nang-khieu.thuc'), AN: L_('nc.nang-khieu.an'), QUAN: L_('nc.nang-khieu.quan'), TAI: L_('nc.nang-khieu.tai'), TY: L_('nc.nang-khieu.ty') };
  const LUC_HOP = [['Tý', 'Sửu'], ['Dần', 'Hợi'], ['Mão', 'Tuất'], ['Thìn', 'Dậu'], ['Tị', 'Thân'], ['Ngọ', 'Mùi']];
  const XUNG = [['Tý', 'Ngọ'], ['Sửu', 'Mùi'], ['Dần', 'Thân'], ['Mão', 'Dậu'], ['Thìn', 'Tuất'], ['Tị', 'Hợi']];
  const TAM_HOP = [['Thân', 'Tý', 'Thìn'], ['Dần', 'Ngọ', 'Tuất'], ['Tị', 'Dậu', 'Sửu'], ['Hợi', 'Mão', 'Mùi']];
  const chuan = (c) => (c === 'Tỵ' ? 'Tị' : c);
  function quanHeChi(a, b) { a = chuan(a); b = chuan(b); if (LUC_HOP.some(([x, y]) => (x === a && y === b) || (x === b && y === a))) return 'lục hợp'; if (TAM_HOP.some((g) => g.includes(a) && g.includes(b) && a !== b)) return 'tam hợp'; if (XUNG.some(([x, y]) => (x === a && y === b) || (x === b && y === a))) return 'xung'; if (a === b) return 'đồng chi'; return ''; }

  const SRC = { TBCT: 'Tử Bình Chân Thuyên – luận thập thần, cách cục (TT01–TT02)', TTT: 'Trích Thiên Tủy – luận lục thân, tính tình', UH: 'Uyên Hải Tử Bình – luận lục thân', CT: 'Cùng Thông Bảo Giám – điều hậu theo tháng sinh', TT03: 'TT03 – đại vận, lưu niên (Tử Bình Chân Thuyên luận hành vận)', TTL: (c) => `Thái Thứ Lang – Tử Vi Đẩu Số Tân Biên, cung ${c}`, TV02: 'TV02 – 14 chính tinh, quy trình luận', LN01: 'LN01 – nguyên tắc hợp tham', KD: 'Chu Dịch – Đại Tượng; Ngô Tất Tố dịch' };
  const luc = (x) => (x < 0.6 ? 'yếu' : x < 1.5 ? 'vừa' : 'mạnh');
  const muc = (nhanDinh, canCu, nhan, hanhDong, thoiDiem) => ({ nhanDinh, canCu: canCu.filter(Boolean), nhan, hanhDong: hanhDong || '', thoiDiem: thoiDiem || '' });

  // ===== Dữ liệu cơ bản của một lá số =====
  function hoSo(o, D) {
    const rTT = D.TuTru.lapLaSo({ ...o, namLuuNien: o.namXet }), rTV = D.TuVi.lapLaSo(o); rTV.gioiTinh = o.gioiTinh;
    const nc = rTT.nhatChu.can; const diem = { QUAN: 0, AN: 0, THUC: 0, TAI: 0, TY: 0 };
    rTT.tru.forEach((t, i) => { if (i !== 2) diem[NHOM[thapThan(nc, t.can)]] += i === 1 ? 1.2 : 1; t.tangCan.forEach((c) => { diem[NHOM[thapThan(nc, c.can)]] += c.tang === 'bản khí' ? 0.6 : c.tang === 'trung khí' ? 0.3 : 0.15; }); });
    const xep = Object.entries(diem).sort((a, b) => b[1] - a[1]);
    const cung = (ten) => rTV.cung.find((c) => c.ten === ten) || { chinhTinh: [], phuTinh: [], ten };
    const saoCung = (ten) => cung(ten).chinhTinh.map((s) => s.ten);
    const hoaCung = (ten) => cung(ten).chinhTinh.filter((s) => s.hoa).map((s) => s.ten + ' ' + s.hoa);
    const vuong = /vượng/i.test(rTT.vuongSuy.ketLuan) && !/nhược/i.test(rTT.vuongSuy.ketLuan);
    const nhuoc = /nhược/i.test(rTT.vuongSuy.ketLuan);
    const tuoi = (nam) => nam - o.nam + 1;
    const daiHanNay = rTV.cung.find((c) => c.daiHan && tuoi(o.namXet) >= c.daiHan[0] && tuoi(o.namXet) <= c.daiHan[1]);
    return { o, rTT, rTV, nc, diem, xep, cung, saoCung, hoaCung, vuong, nhuoc, tuoi, daiHanNay, hy: rTT.hyKy.hyHanh, ky: rTT.hyKy.kyHanh };
  }
  const danhGiaHanh = (h, hs) => (hs.hy.includes(h) ? '+' : hs.ky.includes(h) ? '−' : '0');
  function vanNhan(hs, can, chi) { const a = danhGiaHanh(HANH_CAN[can], hs), b = danhGiaHanh(HANH_CHI[chi], hs); const d = (a === '+') + (b === '+') - (a === '−') - (b === '−'); return d >= 1 ? 'thuận' : d <= -1 ? 'nên củng cố' : 'trung bình'; }
  const PHUONG = { QUAN: L_('nc.phuong.quan'), AN: L_('nc.phuong.an'), THUC: L_('nc.phuong.thuc'), TAI: L_('nc.phuong.tai'), TY: L_('nc.phuong.ty') };

  // ===== 10 TRỤ CỘT =====
  function chanDung(hs, D) {
    const [n1, n2] = hs.xep; const sao = hs.saoCung('Mệnh'); const tq = D.Luan.tongHoa ? null : null;
    return { ten: L_('nc.chan-dung.ten'), tom: L_('nc.chan-dung.tom', hs.nc, HANH_CAN[hs.nc], hs.rTT.vuongSuy.ketLuan.toLowerCase(), hs.rTT.cachCuc.cach, TEN_NHOM[n1[0]], TEN_NHOM[n2[0]], sao.join(', ') || L_('nc.chan-dung.tom~2')),
      muc: [muc(L_('nc.chan-dung.muc', TRAIT[n1[0]][0], TRAIT[n2[0]][0]), [SRC.TBCT, SRC.TTT, SRC.TTL('Mệnh'), SRC.TV02], sao.length ? 'B' : 'AI', L_('nc.chan-dung.muc~2')),
        muc(L_('nc.chan-dung.muc~3', TRAIT[n1[0]][1]), [SRC.TBCT, SRC.TTT], 'AI', L_('nc.chan-dung.muc~4')),
        muc(L_('nc.chan-dung.muc~5', hs.rTT.vuongSuy.giaiThich), [hs.rTT.vuongSuy.ref, SRC.TTT], hs.rTT.vuongSuy.muc, hs.vuong ? L_('nc.chan-dung.muc~6') : hs.nhuoc ? L_('nc.chan-dung.muc~7') : L_('nc.chan-dung.muc~8'))] };
  }
  function suNghiep(hs, D) {
    const d = hs.diem; const ttScore = { quanLy: d.QUAN + d.AN * 0.5, chuyenMon: d.THUC + d.AN * 0.5, kinhDoanh: d.TAI * (hs.nhuoc ? 0.6 : 1) + d.TY * 0.3 };
    const saoQL = [...hs.saoCung('Quan Lộc'), ...hs.saoCung('Mệnh')];
    const tvScore = Object.fromEntries(Object.entries(SAO_SN).map(([k, ds]) => [k, saoQL.filter((s) => ds.includes(s)).length]));
    const tt = Object.entries(ttScore).sort((a, b) => b[1] - a[1])[0][0]; const tvTop = Object.entries(tvScore).sort((a, b) => b[1] - a[1])[0];
    const tv = tvTop[1] ? tvTop[0] : null; const nhan = tv ? (tv === tt ? 'A' : 'C') : 'B';
    const huong = nhan === 'A' ? L_('nc.su-nghiep.huong', TEN_SN[tt]) : nhan === 'C' ? L_('nc.su-nghiep.huong~2', TEN_SN[tt], saoQL.join(', '), TEN_SN[tv], TEN_SN[tt], TEN_SN[tv]) : L_('nc.su-nghiep.huong~3', TEN_SN[tt]);
    const coHoi = hs.vuong && (d.THUC + d.TAI > d.QUAN + d.AN) ? L_('nc.su-nghiep.co-hoi') : hs.nhuoc || d.QUAN + d.AN > d.THUC + d.TAI ? L_('nc.su-nghiep.co-hoi~2') : L_('nc.su-nghiep.co-hoi~3');
    const yeu = hs.xep[hs.xep.length - 1][0];
    const KN = { QUAN: L_('nc.su-nghiep.kn.quan'), AN: L_('nc.su-nghiep.kn.an'), THUC: L_('nc.su-nghiep.kn.thuc'), TAI: L_('nc.su-nghiep.kn.tai'), TY: L_('nc.su-nghiep.kn.ty') };
    const nganh = hs.hy.flatMap((h) => NGANH[h].slice(0, 2)).slice(0, 5);
    const van = hs.rTT.daiVan.filter((v) => v.denNam >= hs.o.namXet).slice(0, 3).map((v) => `${v.tuNam}–${v.denNam} (${v.canChi}): ${vanNhan(hs, v.canChi.split(' ')[0], v.canChi.split(' ')[1])}, trọng tâm ${PHUONG[NHOM[thapThan(hs.nc, v.canChi.split(' ')[0])]]}`);
    const ql = hs.hoaCung('Quan Lộc');
    return { ten: L_('nc.su-nghiep.ten'), tom: huong,
      muc: [muc(L_('nc.su-nghiep.muc', huong), [SRC.TBCT, SRC.TTL('Quan Lộc'), SRC.TV02, SRC.LN01], nhan, L_('nc.su-nghiep.muc~2')),
        muc(L_('nc.su-nghiep.muc~3', coHoi), [SRC.TBCT, SRC.TTT], 'AI', L_('nc.su-nghiep.muc~4')),
        muc(L_('nc.su-nghiep.muc~5', KN[yeu], TEN_NHOM[yeu]), [SRC.TBCT, SRC.UH], 'AI', L_('nc.su-nghiep.muc~6')),
        muc(L_('nc.su-nghiep.muc~7', hs.hy.join(', '), nganh.join('; ')), [SRC.TBCT + ' (hỷ dụng)', SRC.CT], 'AI', L_('nc.su-nghiep.muc~8')),
        muc(L_('nc.su-nghiep.muc~9', van.join(' | ')), [SRC.TT03, SRC.TTL('đại hạn')], 'B', L_('nc.su-nghiep.muc~10'), van[0] || ''),
        ...(ql.length ? [muc(L_('nc.su-nghiep.muc~11', ql.join(', ')), [SRC.TTL('Quan Lộc'), 'Tử Vi Đẩu Số Toàn Thư – luận Tứ Hóa'], 'B', /Kỵ/.test(ql.join()) ? L_('nc.su-nghiep.muc~12') : L_('nc.su-nghiep.muc~13'))] : [])] };
  }
  function taiLoc(hs, D) {
    const d = hs.diem; let nd;
    if (!hs.nhuoc && d.TAI >= 1) nd = L_('nc.tai-loc.nd');
    else if (!hs.nhuoc && d.THUC >= 1) nd = L_('nc.tai-loc.nd~2');
    else if (hs.nhuoc && d.TAI >= 1.5) nd = L_('nc.tai-loc.nd~3');
    else nd = L_('nc.tai-loc.nd~4');
    const chi = d.TY >= 1.5 ? L_('nc.tai-loc.chi') : L_('nc.tai-loc.chi~2');
    const sao = hs.saoCung('Tài Bạch'); const hoa = hs.hoaCung('Tài Bạch'); const loc = ['Mệnh', 'Tài Bạch', 'Điền Trạch'].filter((c) => (hs.cung(c).phuTinh || []).some((x) => /Lộc Tồn/.test(x)));
    const ct = D.CoThu ? D.CoThu.tuViCung(hs.rTV, 'Tài Bạch', 1) : [];
    const van = hs.rTT.daiVan.filter((v) => v.denNam >= hs.o.namXet && NHOM[thapThan(hs.nc, v.canChi.split(' ')[0])] === 'TAI').map((v) => `${v.tuNam}–${v.denNam}`);
    return { ten: L_('nc.tai-loc.ten'), tom: nd,
      muc: [muc(nd, [SRC.TBCT, SRC.TTT], 'B', L_('nc.tai-loc.muc')),
        muc(chi, [SRC.TBCT, SRC.UH], 'AI', L_('nc.tai-loc.muc~2')),
        muc(L_('nc.tai-loc.muc~3', sao.join(', ') || L_('nc.tai-loc.muc~4'), hoa.length ? ' · ' + hoa.join(', ') : '', loc.length ? L_('nc.tai-loc.muc~5') + loc.join(', ') : '', ct[0] ? ' ' + ct[0].y : ''), [SRC.TTL('Tài Bạch'), ct[0] ? ct[0].sach + ' – ' + ct[0].muc : 'Tử Vi Đẩu Số Toàn Thư'], 'B', /Kỵ/.test(hoa.join()) ? L_('nc.tai-loc.muc~6') : L_('nc.tai-loc.muc~7')),
        muc(L_('nc.tai-loc.muc~8', van.join(', ') || L_('nc.tai-loc.muc~9')), [SRC.TT03, SRC.TBCT], 'B', L_('nc.tai-loc.muc~10'))],
      luuY: L_('nc.tai-loc.luu-y') };
  }
  function honNhan(hs, D) {
    const nam = hs.o.gioiTinh !== 'nu'; const sp = nam ? 'TAI' : 'QUAN'; const ten = nam ? L_('nc.hon-nhan.ten') : L_('nc.hon-nhan.ten~2');
    const ngay = hs.rTT.tru[2]; const bk = ngay.tangCan[0]; const tt = thapThan(hs.nc, bk.can);
    const CUNG_NGAY = { TAI: L_('nc.hon-nhan.cung-ngay.tai'), QUAN: L_('nc.hon-nhan.cung-ngay.quan'), AN: L_('nc.hon-nhan.cung-ngay.an'), THUC: L_('nc.hon-nhan.cung-ngay.thuc'), TY: L_('nc.hon-nhan.cung-ngay.ty') };
    const sao = hs.saoCung('Phu Thê'); const hoa = hs.hoaCung('Phu Thê');
    const NET = { 'Tử Vi': L_('nc.hon-nhan.net.tu-vi'), 'Thiên Cơ': L_('nc.hon-nhan.net.thien-co'), 'Thái Dương': L_('nc.hon-nhan.net.thai-duong'), 'Vũ Khúc': L_('nc.hon-nhan.net.vu-khuc'), 'Thiên Đồng': L_('nc.hon-nhan.net.thien-dong'), 'Liêm Trinh': L_('nc.hon-nhan.net.liem-trinh'), 'Thiên Phủ': L_('nc.hon-nhan.net.thien-phu'), 'Thái Âm': L_('nc.hon-nhan.net.thai-am'), 'Tham Lang': L_('nc.hon-nhan.net.tham-lang'), 'Cự Môn': L_('nc.hon-nhan.net.cu-mon'), 'Thiên Tướng': L_('nc.hon-nhan.net.thien-tuong'), 'Thiên Lương': L_('nc.hon-nhan.net.thien-luong'), 'Thất Sát': L_('nc.hon-nhan.net.that-sat'), 'Phá Quân': L_('nc.hon-nhan.net.pha-quan') };
    const nam5 = hs.rTT.luuNien.filter((l) => { const [c, ch] = l.canChi.split(' '); return NHOM[thapThan(hs.nc, c)] === sp || ['lục hợp', 'tam hợp'].includes(quanHeChi(ch, ngay.chi)); }).map((l) => l.nam);
    return { ten: L_('nc.hon-nhan.ten~3'), tom: L_('nc.hon-nhan.tom', ngay.chi, tt, CUNG_NGAY[NHOM[tt]], sao.join(', ') || L_('nc.hon-nhan.tom~2')),
      muc: [muc(L_('nc.hon-nhan.muc', ten, luc(hs.diem[sp]), hs.hy.includes(nam ? KHAC[HANH_CAN[hs.nc]] : Object.keys(KHAC).find((k) => KHAC[k] === HANH_CAN[hs.nc])) ? L_('nc.hon-nhan.muc~2') : '', tt, CUNG_NGAY[NHOM[tt]]), [SRC.TBCT + ' (luận phu thê)', SRC.UH, SRC.TTT], 'B', L_('nc.hon-nhan.muc~3')),
        muc(L_('nc.hon-nhan.muc~4', sao.map((s) => NET[s]).filter(Boolean).join('; ') || L_('nc.hon-nhan.muc~5')), [SRC.TTL('Phu Thê'), SRC.TV02], sao.length ? 'B' : 'D', L_('nc.hon-nhan.muc~6')),
        ...(hoa.length ? [muc(L_('nc.hon-nhan.muc~7', hoa.join(', ')), [SRC.TTL('Phu Thê'), 'Tử Vi Đẩu Số Toàn Thư – Tứ Hóa'], 'B', /Kỵ/.test(hoa.join()) ? L_('nc.hon-nhan.muc~8') : L_('nc.hon-nhan.muc~9'))] : []),
        muc(L_('nc.hon-nhan.muc~10', nam5.join(', ') || L_('nc.hon-nhan.muc~11')), [SRC.TT03, SRC.TBCT], 'AI', L_('nc.hon-nhan.muc~12'), nam5[0] ? String(nam5[0]) : '')],
      luuY: L_('nc.hon-nhan.luu-y') };
  }
  function giaDao(hs, D) {
    const sao = hs.saoCung('Mệnh'); const vai = [...new Set(sao.map((s) => VAI[s]).filter(Boolean))];
    const pm = hs.saoCung('Phụ Mẫu'), hd = hs.saoCung('Huynh Đệ'), dt = hs.saoCung('Điền Trạch');
    const nam = hs.rTT.tru[0]; const an = hs.diem.AN;
    const kd = D.KD && D.KD(37);
    const namNha = hs.rTT.luuNien.filter((l) => { const ch = l.canChi.split(' ')[1]; return quanHeChi(ch, nam.chi) !== 'xung' && danhGiaHanh(HANH_CHI[ch], hs) !== '−'; }).map((l) => l.nam);
    return { ten: L_('nc.gia-dao.ten'), tom: L_('nc.gia-dao.tom', vai.join(', ') || L_('nc.gia-dao.tom~2'), an >= 1.5 ? L_('nc.gia-dao.tom~3') : an >= 0.6 ? 'vừa phải' : L_('nc.gia-dao.tom~4')),
      muc: [muc(L_('nc.gia-dao.muc', vai.join(', ') || L_('nc.gia-dao.muc~2'), sao.join(', ') || L_('nc.gia-dao.muc~3')), [SRC.TTL('Mệnh'), SRC.TV02], 'AI', L_('nc.gia-dao.muc~4')),
        muc(L_('nc.gia-dao.muc~5', pm.join(', ') || L_('nc.gia-dao.muc~6'), hd.join(', ') || L_('nc.gia-dao.muc~7'), nam.canChi, thapThan(hs.nc, nam.can)), [SRC.TTL('Phụ Mẫu, Huynh Đệ'), SRC.TBCT + ' (trụ năm – tổ nghiệp)'], 'B', L_('nc.gia-dao.muc~8')),
        muc(L_('nc.gia-dao.muc~9', dt.join(', ') || L_('nc.gia-dao.muc~10'), namNha.join(', ') || 'chưa rõ'), [SRC.TTL('Điền Trạch'), SRC.TT03, 'CN01 – chọn ngày'], 'AI', L_('nc.gia-dao.muc~11', hs.hy.join(', '))),
        ...(kd ? [muc(L_('nc.gia-dao.muc~12', (kd.dtN || '').replace(/^Lời Tượng nói rằng:\s*/, '')), [SRC.KD, 'Phan Bội Châu – Chu Dịch quốc văn diễn giải'], 'B', L_('nc.gia-dao.muc~13'))] : [])] };
  }
  function conCai(hs, D) {
    const nam = hs.o.gioiTinh !== 'nu'; const nh = nam ? 'QUAN' : 'THUC'; const gio = hs.rTT.tru[3];
    const sao = hs.saoCung('Tử Nữ'); const hoa = hs.hoaCung('Tử Nữ');
    return { ten: L_('nc.con-cai.ten'), tom: L_('nc.con-cai.tom', sao.join(', ') || L_('nc.con-cai.tom~2'), gio.canChi, thapThan(hs.nc, gio.can)),
      muc: [muc(L_('nc.con-cai.muc', sao.map((s) => NUOI[s]).filter(Boolean).join('; ') || L_('nc.con-cai.muc~2')), [SRC.TTL('Tử Nữ'), SRC.TV02], sao.length ? 'B' : 'D', L_('nc.con-cai.muc~3')),
        muc(L_('nc.con-cai.muc~4', TEN_NHOM[nh], luc(hs.diem[nh]), thapThan(hs.nc, gio.can), hs.diem[nh] >= 1 ? L_('nc.con-cai.muc~5') : L_('nc.con-cai.muc~6')), [SRC.TBCT + ' (luận tử tức)', SRC.UH], 'B', L_('nc.con-cai.muc~7')),
        ...(hoa.length ? [muc(L_('nc.con-cai.muc~8', hoa.join(', ')), [SRC.TTL('Tử Nữ'), 'Tử Vi Đẩu Số Toàn Thư – Tứ Hóa'], 'B', /Kỵ/.test(hoa.join()) ? L_('nc.con-cai.muc~9') : L_('nc.con-cai.muc~10'))] : []),
        muc(L_('nc.con-cai.muc~11'), [SRC.LN01, 'LN02 – nguyên tắc lập dữ liệu riêng từng người'], 'D', '')],
      luuY: L_('nc.con-cai.luu-y') };
  }
  function sucKhoe(hs, D) {
    const n = hs.rTT.lucNguHanh; const tong = Object.values(n).reduce((a, b) => a + b, 0);
    const xep = Object.entries(n).sort((a, b) => b[1] - a[1]); const thua = xep[0], thieu = xep[xep.length - 1];
    const ct = D.CoThu ? D.CoThu.tuTru(hs.rTT) : null;
    const giam = hs.rTT.luuNien.filter((l) => vanNhan(hs, ...l.canChi.split(' ')) === 'nên củng cố').map((l) => l.nam);
    return { ten: L_('nc.suc-khoe.ten'), tom: L_('nc.suc-khoe.tom', thua[0], Math.round((thua[1] / tong) * 100), thieu[0], Math.round((thieu[1] / tong) * 100)),
      muc: [muc(L_('nc.suc-khoe.muc', THUA[thua[0]]), [SRC.TTT + ' (ngũ hành thái quá)', SRC.TBCT], 'AI', L_('nc.suc-khoe.muc~2')),
        muc(L_('nc.suc-khoe.muc~3', hs.hy.join(', '), hs.hy.map((h) => DUONG_SINH[h]).join('; ')), [SRC.TBCT + ' (hỷ dụng)', ct && ct.dieuHau ? 'Cùng Thông Bảo Giám – ' + ct.dieuHau.muc : SRC.CT], ct && ct.dieuHau && ct.dieuHau.khop.length ? 'A' : 'B', L_('nc.suc-khoe.muc~4')),
        muc(L_('nc.suc-khoe.muc~5', giam.join(', ') || L_('nc.suc-khoe.muc~6')), [SRC.TT03, SRC.TBCT], 'AI', L_('nc.suc-khoe.muc~7'))],
      luuY: L_('nc.suc-khoe.luu-y') };
  }
  function vanTrinh(hs, D) {
    const ds = hs.rTT.daiVan.map((v) => { const [c, ch] = v.canChi.split(' '); const tt = thapThan(hs.nc, c); const nhan = vanNhan(hs, c, ch);
      const cungDH = hs.rTV.cung.find((x) => x.daiHan && hs.tuoi(v.tuNam) >= x.daiHan[0] && hs.tuoi(v.tuNam) <= x.daiHan[1]);
      return { giaiDoan: `${v.tuNam}–${v.denNam} (tuổi ${v.tuoi})`, canChi: v.canChi, nhan, yeuTo: L_('nc.van-trinh.ds.yeu-to', v.canChi, HANH_CAN[c], tt, HANH_CHI[ch], v.quanHe.length ? ' · ' + v.quanHe.map((q) => q.loai + ' ' + q.mo).join(', ') : ''), phuongDien: PHUONG[NHOM[tt]] + (cungDH ? L_('nc.van-trinh.ds.phuong-dien', cungDH.ten) : ''),
        coSo: L_('nc.van-trinh.ds.co-so', HANH_CAN[c], HANH_CHI[ch], hs.hy.join(', '), hs.ky.join(', ')), thuan: nhan === 'thuận' ? L_('nc.van-trinh.ds.thuan') : L_('nc.van-trinh.ds.thuan~2'),
        thachThuc: nhan === 'nên củng cố' ? L_('nc.van-trinh.ds.thach-thuc') : L_('nc.van-trinh.ds.thach-thuc~2'), uuTien: nhan === 'thuận' ? L_('nc.van-trinh.ds.uu-tien') : L_('nc.van-trinh.ds.uu-tien~2'), thanTrong: nhan === 'nên củng cố' ? L_('nc.van-trinh.ds.than-trong') : L_('nc.van-trinh.ds.than-trong~2'), hienTai: hs.o.namXet >= v.tuNam && hs.o.namXet <= v.denNam }; });
    const ln = hs.rTT.luuNien.slice(0, 3).map((l) => { const [c, ch] = l.canChi.split(' '); return `${l.nam} ${l.canChi}: ${vanNhan(hs, c, ch)} – trọng tâm ${PHUONG[NHOM[thapThan(hs.nc, c)]]}`; });
    return { ten: L_('nc.van-trinh.ten'), tom: `Hiện ở ${(ds.find((x) => x.hienTai) || ds[0]).giaiDoan}: ${(ds.find((x) => x.hienTai) || ds[0]).nhan}.`, daiVan: ds,
      muc: [muc(L_('nc.van-trinh.muc', ln.join(' | ')), [SRC.TT03, SRC.TTL('tiểu hạn')], 'B', L_('nc.van-trinh.muc~2'))] };
  }
  function hauVan(hs, D) {
    const sau = hs.rTT.daiVan.filter((v) => v.tuoi >= 50); const thuan = sau.filter((v) => vanNhan(hs, ...v.canChi.split(' ')) === 'thuận').map((v) => `${v.tuNam}–${v.denNam}`);
    return { ten: L_('nc.hau-van.ten'), tom: thuan.length ? L_('nc.hau-van.tom', thuan.join(', ')) : L_('nc.hau-van.tom~2'),
      muc: [muc(L_('nc.hau-van.muc', TRAIT[hs.xep[0][0]][0]), [SRC.TBCT, SRC.TT03], 'AI', L_('nc.hau-van.muc~2')),
        muc(L_('nc.hau-van.muc~3'), [SRC.LN01, 'LN02 – nguyên tắc cuối cùng'], 'AI', '')] };
  }

  // ===== MODE 4 – tương hợp gia đình =====
  function tuongHop(a, b, vaiTro, D, tenA = 'bạn') {
    const ha = HANH_CAN[a.nc], hb = HANH_CAN[b.nc];
    const qh = ha === hb ? L_('nc.tuong-hop.qh') : SINH[ha] === hb ? L_('nc.tuong-hop.qh~2', tenA, vaiTro, tenA) : SINH[hb] === ha ? L_('nc.tuong-hop.qh~3', vaiTro, tenA, tenA) : KHAC[ha] === hb ? L_('nc.tuong-hop.qh~4', tenA, vaiTro, tenA) : L_('nc.tuong-hop.qh~5', vaiTro, tenA, tenA);
    const qn = quanHeChi(a.rTT.tru[0].chi, b.rTT.tru[0].chi), qd = quanHeChi(a.rTT.tru[2].chi, b.rTT.tru[2].chi);
    const manhB = Object.entries(b.rTT.lucNguHanh).sort((x, y) => y[1] - x[1])[0][0], manhA = Object.entries(a.rTT.lucNguHanh).sort((x, y) => y[1] - x[1])[0][0];
    const boTro = [a.hy.includes(manhB) ? L_('nc.tuong-hop.bo-tro', vaiTro, tenA) : '', b.hy.includes(manhA) ? L_('nc.tuong-hop.bo-tro~2', tenA, vaiTro) : ''].filter(Boolean);
    const NETs = (hs) => hs.saoCung('Mệnh').join(', ') || L_('nc.tuong-hop.nets');
    const vanA = hs_vanNay(a), vanB = hs_vanNay(b);
    const ds = [muc(`Nhật chủ: ${tenA} ${a.nc} ${ha}, ${vaiTro} ${b.nc} ${hb} – ${qh}.`, [SRC.TTT + ' (lục thân sinh khắc)', SRC.TBCT], 'B', L_('nc.tuong-hop.ds')),
      muc(L_('nc.tuong-hop.ds~2', a.rTT.tru[0].chi, b.rTT.tru[0].chi, qn ? ' (' + qn + ')' : L_('nc.tuong-hop.ds~3'), a.rTT.tru[2].chi, b.rTT.tru[2].chi, qd ? ' (' + qd + ')' : ''), [SRC.UH + ' (hợp xung)', 'Tam Mệnh Thông Hội – luận hợp xung'], qn === 'xung' || qd === 'xung' ? 'C' : 'B', qn === 'xung' || qd === 'xung' ? L_('nc.tuong-hop.ds~4') : L_('nc.tuong-hop.ds~5')),
      muc(L_('nc.tuong-hop.ds~6', boTro.join('; ') || L_('nc.tuong-hop.ds~7')), [SRC.TBCT + ' (hỷ dụng)', SRC.CT], 'AI', ''),
      muc(L_('nc.tuong-hop.ds~8', tenA, NETs(a), vaiTro, NETs(b)), [SRC.TTL('Mệnh'), SRC.TV02], 'B', L_('nc.tuong-hop.ds~9')),
      muc(L_('nc.tuong-hop.ds~10', tenA, vanA, vaiTro, vanB), [SRC.TT03, SRC.LN01], 'AI', vanA !== vanB ? L_('nc.tuong-hop.ds~11') : L_('nc.tuong-hop.ds~12'))];
    return ds;
  }
  function hs_vanNay(hs) { const v = hs.rTT.daiVan.find((x) => hs.o.namXet >= x.tuNam && hs.o.namXet <= x.denNam); return v ? `${v.canChi} (${vanNhan(hs, ...v.canChi.split(' '))})` : L_('nc.hs-van-nay'); }
  function veCon(cha, con, D, tenA = 'bạn') {
    const ds = tuongHop(cha, con, 'con', D, tenA);
    const top = con.xep[0][0]; const sao = con.saoCung('Mệnh');
    ds.push(muc(L_('nc.ve-con', NANG_KHIEU[top], TEN_NHOM[top], sao.join(', ') || L_('nc.ve-con~2'), sao.length ? ' – ' + sao.map((s) => NUOI[s]).filter(Boolean).join('; ') : ''), [SRC.TBCT, SRC.TTL('Mệnh'), SRC.TV02], 'AI', L_('nc.ve-con~3', con.hy.length ? L_('nc.ve-con~4', con.hy.join(', '), con.hy.map((h) => DUONG_SINH[h]).join('; ')) : L_('nc.ve-con~5'))));
    return ds;
  }

  // ===== LẬP BÁO CÁO =====
  const TRU_COT = { chanDung, suNghiep, taiLoc, honNhan, giaDao, conCai, sucKhoe, vanTrinh, hauVan };
  const TEN_CD = { suNghiep: L_('nc.ten-cd.su-nghiep'), taiLoc: 'Tài lộc', honNhan: L_('nc.ten-cd.hon-nhan'), giaDao: 'Gia đạo', conCai: 'Con cái', sucKhoe: L_('nc.ten-cd.suc-khoe'), vanTrinh: 'Vận trình', chanDung: 'Bản mệnh' };
  function lap(yc, D) {
    const hs = hoSo(yc.o, D); const thieu = [];
    if (!yc.o.gio && yc.o.gio !== 0) thieu.push('giờ sinh');
    const cd = yc.chuyenDe || 'suNghiep';
    const g = D.Luan.tongQuan(hs.rTT, hs.rTV, yc.o.gioiTinh, null);
    const queBM = D.Dich.theoThoiGian({ nam: yc.o.nam, thang: yc.o.thang, ngay: yc.o.ngay, gio: yc.o.gio, phut: yc.o.phut || 0 }).queChu;
    const th = D.Luan.tongHoa(hs.rTT, hs.rTV, g, queBM, D.CoThu ? D.CoThu.tuTru(hs.rTT) : null, null, null, yc.o.namXet);
    const kiemTra = [`Giờ sinh ${yc.o.gio}:${String(yc.o.phut || 0).padStart(2, '0')}${[23, 1, 3, 5, 7, 9, 11, 13, 15, 17, 19, 21].includes(yc.o.gio) && (yc.o.phut || 0) < 15 ? L_('nc.lap.kiem-tra') : ''}`, `Tiết khí: ${hs.rTT.dauVao.tietKhi}`, L_('nc.lap.kiem-tra~2', hs.rTV.phaiTuHoa), L_('nc.lap.kiem-tra~3')];
    const out = { mode: yc.mode, kiemTra, thieu, tongHoa: th, bang: g.linhVuc.map((x) => ({ linhVuc: x.ten, tuTru: x.tuTru.dau, tuVi: x.tuVi.dau, ketLuan: x.nghia, nhan: x.muc })), phan: [], luuY: L_('nc.lap.out.luu-y') };
    if (yc.mode === 1) { const p = TRU_COT[cd](hs, D); out.phan = [{ ...p, muc: p.muc.slice(0, 3) }]; }
    else if (yc.mode === 2) { out.phan = [TRU_COT[cd](hs, D), ...Object.keys(TEN_CD).filter((k) => k !== cd).map((k) => { const p = TRU_COT[k](hs, D); return { ten: p.ten, tom: p.tom, muc: [], gon: true }; })]; }
    else if (yc.mode === 3) out.phan = ['chanDung', 'suNghiep', 'taiLoc', 'honNhan', 'giaDao', 'conCai', 'sucKhoe', 'vanTrinh', 'hauVan'].map((k) => TRU_COT[k](hs, D));
    else {
      const ng = (yc.nguoiKhac || []).filter((x) => x.o && x.o.nam);
      if (!ng.length) thieu.push(L_('nc.lap'));
      out.phan = [honNhan(hs, D), giaDao(hs, D), conCai(hs, D)];
      ng.forEach((x) => { const hk = hoSo({ ...x.o, namXet: yc.o.namXet, phai: yc.o.phai }, D); out.phan.push({ ten: L_('nc.lap.ten', x.vaiTro), tom: L_('nc.lap.tom', x.vaiTro, hk.nc, HANH_CAN[hk.nc], hk.rTT.vuongSuy.ketLuan.toLowerCase(), hk.saoCung('Mệnh').join(', ') || L_('nc.lap.tom~2')), muc: x.vaiTro.startsWith('con') ? veCon(hs, hk, D) : tuongHop(hs, hk, x.vaiTro, D) }); });
    }
    return out;
  }
  return { lap, thapThan, quanHeChi, TEN_CD, _: { hoSo, chanDung, suNghiep, taiLoc, honNhan, giaDao, conCai, sucKhoe, vanTrinh, tuongHop, veCon, vanNhan, danhGiaHanh, HANH_CAN, HANH_CHI, SINH, KHAC, TRAIT, TEN_NHOM, NHOM, NANG_KHIEU, NUOI, DUONG_SINH, SRC, muc } };
});
