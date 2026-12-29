/* VẬN NIÊN ĐINH MÙI 2027 v1.1 (phiên 39; phiên 41 chuyển thành tab Vận niên 2027, trang chủ mới ở trang_moi.js). Phép tính + phần hiển thị. Dữ kiện: nam_2027_data.js. Lời luận: loi_luan.js, khóa tc27.… (còn trống thì trang tự ẩn).
 * Tuổi mụ = 2027 − năm sinh + 1. Nguồn từng phép tính ghi ở SACH và dưới mỗi mục. */
(function (root, factory) {
  const T = factory(root); if (typeof module === 'object' && module.exports) module.exports = T; root.TrangChu = T;
})(typeof self !== 'undefined' ? self : globalThis, function (g) {
  const V5 = g.EMI_V355 || { tenMenh: (x) => x, cuoi: () => '' }; // v3.5.5
  const tenM = (nap) => (nap === 'Thiên Hà Thủy' ? nap : V5.tenMenh(nap)); // tên này đã có chú thích riêng ngay trong thẻ
  const NAM = 2027, CHI_NAM = 7; // Mùi
  const CAN = ['Giáp', 'Ất', 'Bính', 'Đinh', 'Mậu', 'Kỷ', 'Canh', 'Tân', 'Nhâm', 'Quý'], CHI = ['Tý', 'Sửu', 'Dần', 'Mão', 'Thìn', 'Tỵ', 'Ngọ', 'Mùi', 'Thân', 'Dậu', 'Tuất', 'Hợi'];
  const KHONG_DAU = ['ty', 'suu', 'dan', 'mao', 'thin', 'ti', 'ngo', 'mui', 'than', 'dau', 'tuat', 'hoi'];
  const HANH_CAN = ['Mộc', 'Mộc', 'Hỏa', 'Hỏa', 'Thổ', 'Thổ', 'Kim', 'Kim', 'Thủy', 'Thủy'];
  const NAP = ['Hải Trung Kim', 'Lô Trung Hỏa', 'Đại Lâm Mộc', 'Lộ Bàng Thổ', 'Kiếm Phong Kim', 'Sơn Đầu Hỏa', 'Giản Hạ Thủy', 'Thành Đầu Thổ', 'Bạch Lạp Kim', 'Dương Liễu Mộc', 'Tuyền Trung Thủy', 'Ốc Thượng Thổ', 'Tích Lịch Hỏa', 'Tùng Bách Mộc', 'Trường Lưu Thủy', 'Sa Trung Kim', 'Sơn Hạ Hỏa', 'Bình Địa Mộc', 'Bích Thượng Thổ', 'Kim Bạch Kim', 'Phú Đăng Hỏa', 'Thiên Hà Thủy', 'Đại Dịch Thổ', 'Thoa Xuyến Kim', 'Tang Đố Mộc', 'Đại Khê Thủy', 'Sa Trung Thổ', 'Thiên Thượng Hỏa', 'Thạch Lựu Mộc', 'Đại Hải Thủy'];
  const SINH = { Mộc: 'Hỏa', Hỏa: 'Thổ', Thổ: 'Kim', Kim: 'Thủy', Thủy: 'Mộc' }, KHAC = { Mộc: 'Thổ', Thổ: 'Thủy', Thủy: 'Hỏa', Hỏa: 'Kim', Kim: 'Mộc' };
  const mod = (a, b) => ((a % b) + b) % b;
  const namSinh = (y) => { const k = mod(y - 4, 60), nap = NAP[k >> 1]; return { nam: y, can: k % 10, chi: k % 12, cc: CAN[k % 10] + ' ' + CHI[k % 12], nap, hanh: nap.split(' ').pop() }; };
  const quanHeHanh = (a, b) => (a === b ? `cùng hành ${a}` : SINH[a] === b ? `${a} sinh ${b}` : SINH[b] === a ? `${b} sinh ${a}` : KHAC[a] === b ? `${a} khắc ${b}` : `${b} khắc ${a}`);

  // ---- Sao Cửu Diệu và Bát Hạn
  const SAO = { 'la-hau': 'La Hầu', 'tho-tu': 'Thổ Tú', 'thuy-dieu': 'Thủy Diệu', 'thai-bach': 'Thái Bạch', 'thai-duong': 'Thái Dương', 'van-hon': 'Vân Hớn', 'ke-do': 'Kế Đô', 'thai-am': 'Thái Âm', 'moc-duc': 'Mộc Đức' };
  const SAO_NAM = ['la-hau', 'tho-tu', 'thuy-dieu', 'thai-bach', 'thai-duong', 'van-hon', 'ke-do', 'thai-am', 'moc-duc'], SAO_NU = ['ke-do', 'van-hon', 'moc-duc', 'thai-am', 'tho-tu', 'la-hau', 'thai-duong', 'thai-bach', 'thuy-dieu'];
  const THANG_SAO = { 'la-hau': [[], [1, 7]], 'tho-tu': [[], [4, 8]], 'thuy-dieu': [[], [4, 8]], 'thai-bach': [[], [5]], 'thai-duong': [[6, 10], []], 'van-hon': [[], [2, 8]], 'ke-do': [[], [3, 9]], 'thai-am': [[9], [11]], 'moc-duc': [[10, 12], []] };
  const HAN = [['huynh-tuyen', 'Huỳnh Tuyền'], ['tam-kheo', 'Tam Kheo'], ['ngu-mo', 'Ngũ Mộ'], ['thien-tinh', 'Thiên Tinh'], ['toan-tan', 'Toán Tận'], ['thien-la', 'Thiên La'], ['dia-vong', 'Địa Võng'], ['diem-vuong', 'Diêm Vương']];
  const saoCua = (mu, gt) => (gt === 'nu' ? SAO_NU : SAO_NAM)[mod(mu - 1, 9)];
  const buoc = (mu) => Math.floor(mu / 10) - 1 + (mu % 10); // khởi 10 ở cung đầu, hàng chục đi trước, tuổi lẻ đếm tiếp
  const hanCua = (mu, gt) => HAN[gt === 'nu' ? mod(4 - buoc(mu), 8) : mod(buoc(mu), 8)];

  // ---- Tuổi làm nhà
  const CUNG_KL = ['Khôn', 'Đoài', 'Càn', 'Khảm', 'trung cung', 'Cấn', 'Chấn', 'Tốn', 'Ly'], CUNG_HO = ['Nhất Cát', 'Nhì Nghi', 'Tam Địa Sát', 'Tứ Tấn Tài', 'Ngũ Thọ Tử', 'Lục Hoang Ốc'];
  const kimLau = (mu) => { const c = mod(buoc(mu), 9); return { cuoi: [1, 3, 6, 8].includes(mu % 10), cung: CUNG_KL[c], theoCung: [0, 2, 5, 7].includes(c), nam50: mu === 50 }; };
  const hoangOc = (mu) => { const c = mod(buoc(mu), 6); return { cung: CUNG_HO[c], pham: [2, 4, 5].includes(c) }; };
  const KHONG_KY = ['Tân Mùi', 'Nhâm Thân', 'Kỷ Sửu', 'Canh Dần', 'Tân Sửu', 'Nhâm Dần', 'Kỷ Mùi', 'Canh Thân'];

  // ---- Quan hệ địa chi
  const xung = (a, b) => mod(a - b, 12) === 6, lucHop = (a, b) => mod(a + b, 12) === 1, tamHop = (a, b) => a !== b && mod(a - b, 4) === 0, hai = (a, b) => mod(a + b, 12) === 7;
  const PHA = [[0, 9], [1, 4], [2, 11], [3, 6], [5, 8], [7, 10]], pha = (a, b) => PHA.some(([x, y]) => (x === a && y === b) || (x === b && y === a));
  const hinh = (a, b) => { for (const n of [[2, 5, 8], [1, 10, 7], [0, 3]]) if (a !== b && n.includes(a) && n.includes(b)) return true; return a === b && [4, 6, 9, 11].includes(a); };
  // khóa nhóm và tên quan hệ của tuổi với năm Mùi
  const thaiTue = (chi) => { const ten = [];
    if (chi === CHI_NAM) ten.push('trực Thái Tuế (năm tuổi)'); if (xung(chi, CHI_NAM)) ten.push('xung Thái Tuế'); if (hinh(chi, CHI_NAM)) ten.push('hình Thái Tuế'); if (hai(chi, CHI_NAM)) ten.push('hại Thái Tuế'); if (pha(chi, CHI_NAM)) ten.push('phá Thái Tuế');
    if (tamHop(chi, CHI_NAM)) ten.push('tam hợp với năm'); if (lucHop(chi, CHI_NAM)) ten.push('lục hợp với năm');
    const khoa = chi === CHI_NAM ? 'truc' : xung(chi, CHI_NAM) ? 'xung' : hai(chi, CHI_NAM) ? 'hai' : pha(chi, CHI_NAM) ? 'hinh-pha' : tamHop(chi, CHI_NAM) ? 'tam-hop' : lucHop(chi, CHI_NAM) ? 'luc-hop' : 'binh-hoa';
    return { khoa, ten: ten.length ? ten.join(', ') : 'không hợp, không xung với năm' }; };

  // ---- Tháng âm lịch: tháng Giêng là tháng Dần
  const chiThang = (t) => mod(t + 1, 12);
  // không truyền sao thì chỉ xét quan hệ chi (vận tháng ở trang chủ mới)
  const thangTheoTuoi = (chi, sao) => { const [saoTot, saoCan] = THANG_SAO[sao] || [[], []], ra = { thuan: [], giu: [], hai: [] };
    for (let t = 1; t <= 12; t++) { const c = chiThang(t), tot = [], can = [];
      if (saoTot.includes(t)) tot.push('sao ' + SAO[sao]); if (saoCan.includes(t)) can.push('sao ' + SAO[sao]);
      if (tamHop(chi, c)) tot.push('tam hợp tuổi'); if (lucHop(chi, c)) tot.push('lục hợp tuổi'); if (xung(chi, c)) can.push('xung tuổi'); if (hai(chi, c)) can.push('hại tuổi');
      if (tot.length && can.length) ra.hai.push([t, [...tot, ...can]]); else if (tot.length) ra.thuan.push([t, tot]); else if (can.length) ra.giu.push([t, can]); }
    return ra; };

  // ---- Năm cá nhân (thần số): ngày + tháng sinh + năm 2027, rút về một chữ số
  const rut = (n) => { while (n > 9) n = [...String(n)].reduce((a, b) => a + +b, 0); return n; };
  const namCaNhan = (ngay, thang) => (ngay && thang ? rut(rut(ngay) + rut(thang) + rut(NAM)) : 0);

  // ---- Mốc Tết của năm sinh: sinh trước Tết thì thuộc con giáp năm trước
  const nhoTet = { 1967: [9, 2] };
  const tet = (y) => { if (nhoTet[y]) return nhoTet[y]; for (let k = 20; k < 54; k++) { const d = new Date(Date.UTC(y, 0, k)), a = g.AmLich && g.AmLich.doi(y, d.getUTCMonth() + 1, d.getUTCDate()); if (a && a.ngay === 1 && a.thang === 1) return (nhoTet[y] = [d.getUTCDate(), d.getUTCMonth() + 1]); } return null; };
  const doan = (tuoi) => (tuoi <= 30 ? '18-30' : tuoi <= 45 ? '31-45' : '46-60');
  const tuoi = (y, gt) => { const s = namSinh(y), mu = NAM - y + 1, sao = saoCua(mu, gt), han = hanCua(mu, gt);
    return { ...s, gt, mu, tuoi: NAM - y, doan: doan(NAM - y), sao, tenSao: SAO[sao], han: han[0], tenHan: han[1], thaiTue: thaiTue(s.chi), tamTai: [11, 3, 7].includes(s.chi), kimLau: kimLau(mu), hoangOc: hoangOc(mu), khongKy: KHONG_KY.includes(s.cc), thang: thangTheoTuoi(s.chi, sao), hanhNam: quanHeHanh(s.hanh, 'Thủy') }; };

  // ---- Tuổi xông đất
  const LOC = [2, 3, 5, 6, 5, 6, 8, 9, 11, 0], QUY = [[1, 7], [0, 8], [11, 9], [9, 11], [7, 1], [8, 0], [6, 2], [2, 6], [5, 3], [3, 5]];
  const canHop = (chu, kh) => { const a = HANH_CAN[chu], b = HANH_CAN[kh], khacAD = (chu + kh) % 2 === 1; if (KHAC[b] === a) return khacAD ? 'quan' : ''; if (KHAC[a] === b) return 'tai'; if (SINH[b] === a) return khacAD ? 'an' : ''; if (SINH[a] === b) return khacAD ? '' : 'thuc'; return ''; };
  const TEN_CAN = { quan: 'can hợp thành Quan, thuận cho công việc', tai: 'can hợp thành Tài, thuận cho tiền bạc', an: 'can hợp thành Ấn, thuận cho học hành', thuc: 'can hợp thành Thực, thuận cho gia đạo ấm êm và đời sống đủ đầy' };
  const xetKhach = (chu, y) => { const k = namSinh(y), ly = [], tranh = []; let d = 0;
    if (lucHop(k.chi, CHI_NAM)) { d += 30; ly.push(`chi ${CHI[k.chi]} lục hợp với năm Mùi`); } else if (tamHop(k.chi, CHI_NAM)) { d += 25; ly.push(`chi ${CHI[k.chi]} tam hợp với năm Mùi`); } else if (k.chi === CHI_NAM) { d += 15; ly.push('cùng chi Mùi với năm'); }
    const theoNam = d > 0;
    if (lucHop(k.chi, chu.chi)) { d += 20; ly.push(`lục hợp với tuổi ${CHI[chu.chi]} của gia chủ`); } else if (tamHop(k.chi, chu.chi)) { d += 18; ly.push(`tam hợp với tuổi ${CHI[chu.chi]} của gia chủ`); }
    const c = canHop(chu.can, k.can); if (c) { d += 15; ly.push(TEN_CAN[c]); }
    if (SINH[k.hanh] === chu.hanh) { d += 12; ly.push(`mệnh ${k.hanh} sinh cho mệnh ${chu.hanh} của gia chủ`); } else if (k.hanh === chu.hanh) { d += 6; ly.push(`cùng mệnh ${k.hanh} với gia chủ`); } else if (KHAC[k.hanh] === chu.hanh) d -= 8;
    if (LOC[chu.can] === k.chi) { d += 6; ly.push('hợp Lộc của gia chủ'); } if (QUY[chu.can].includes(k.chi)) { d += 6; ly.push('hợp Quý nhân của gia chủ'); }
    if (xung(k.chi, CHI_NAM)) tranh.push('xung năm Mùi'); if (xung(k.chi, chu.chi)) tranh.push('xung tuổi gia chủ'); if (hinh(k.chi, chu.chi)) tranh.push('hình tuổi gia chủ');
    if (hai(k.chi, chu.chi)) d -= 10; if (hai(k.chi, CHI_NAM)) d -= 10;
    return { ...k, diem: d, ly, tranh, theoNam, can2: c }; };
  const xongDat = (yChu, tu = 1957, den = 2009) => { const chu = namSinh(yChu), ds = []; for (let y = den; y >= tu; y--) if (y !== yChu) ds.push(xetKhach(chu, y));
    const hop = ds.filter((x) => !x.tranh.length && x.theoNam).sort((a, b) => b.diem - a.diem || b.nam - a.nam).slice(0, 5);
    const tranh = CHI.map((ten, c) => { const l = []; if (xung(c, CHI_NAM)) l.push('xung năm Mùi'); if (xung(c, chu.chi)) l.push('xung tuổi gia chủ'); if (hinh(c, chu.chi)) l.push('hình tuổi gia chủ'); return [ten, l]; }).filter((x) => x[1].length);
    return { chu, hop, tranh, baNguoi: [8, 0, 4].includes(chu.chi) ? 'tam sát' : [11, 3, 7].includes(chu.chi) ? 'tam tai' : '' }; };

  // ---- Quẻ năm. Hoàng Cực: hội Ngọ có 5 quẻ, mỗi hào một vận 360 năm; mỗi vận 6 hào, mỗi hào 60 năm; 60 quẻ vòng tròn (bỏ Càn, Khôn, Khảm, Ly) đi lần lượt từng năm
  const SO_QUAI = { 7: 'Càn', 6: 'Đoài', 5: 'Ly', 4: 'Chấn', 3: 'Tốn', 2: 'Khảm', 1: 'Cấn', 0: 'Khôn' }; // vạch dưới là chữ số cao
  const VONG = (() => { const r = []; for (let i = 32; i < 64; i++) r.push(i); for (let i = 31; i >= 0; i--) r.push(i); return r.filter((x) => ![63, 0, 45, 18].includes(x)); })();
  const bien = (q, hao) => q ^ (1 << (6 - hao));
  const DAI_QUA = 30, CAU = 31, KHOI_VAN7 = -56; // vận 1–6 thuộc Cấu, vận 7–12 thuộc Đại Quá; vận 7 khởi Giáp Tý năm 57 trước Công nguyên
  const theQuai = (y) => { const v = Math.floor((y - KHOI_VAN7) / 360) + 7, van = v <= 6 ? bien(CAU, v) : bien(DAI_QUA, v - 6), dau = KHOI_VAN7 + 360 * (v - 7), h = Math.floor((y - dau) / 60) + 1; return { van: v, queVan: van, hao: h, que: bien(van, h), khoi: dau + 60 * (h - 1) }; };
  const hoangCuc = (y) => { const t = theQuai(y); return { ...t, queNam: VONG[mod(VONG.indexOf(t.que) + (y - t.khoi), 60)] }; };
  const queTT = (q) => { const ha = SO_QUAI[q >> 3], thuong = SO_QUAI[q & 7], x = (g.QUE64 || []).find((z) => z.thuong === thuong && z.ha === ha); return { ha, thuong, ten: x ? x.ten : `${thuong} trên ${ha}`, so: x && x.so, vach: [5, 4, 3, 2, 1, 0].map((i) => (q >> i) & 1) }; };
  const maiHoa = (chi, thang, ngay, gio) => { const TT = [0, 7, 6, 5, 4, 3, 2, 1, 0], a = chi + thang + ngay, t = mod(a, 8) || 8, h = mod(a + gio, 8) || 8, d = mod(a + gio, 6) || 6, q = TT[h] * 8 + TT[t]; return { q, dong: d, bien: bien(q, d) }; };

  // ---- Xuất hành, ngày tháng Giêng
  const HUONG = [
    { ngay: 6, am: 1, thu: 'Thứ Bảy', cc: 'Bính Thìn', hy: 'Tây Nam', tai: ['Tây', 'Đông', 'Tây Nam'], hac: ['Đông', 'Nam'], gioSach: 'Tý, Dần, Thân, Dậu' },
    { ngay: 7, am: 2, thu: 'Chủ nhật', cc: 'Đinh Tỵ', hy: 'Nam', tai: ['Tây', 'Đông', 'Tây Nam'], hac: ['Đông', 'Nam'], gioSach: 'Thìn, Tỵ, Ngọ, Mùi' },
    { ngay: 8, am: 3, thu: 'Thứ Hai', cc: 'Mậu Ngọ', hy: 'Đông Nam', tai: ['Bắc'], hac: ['Đông', 'Nam'], gioSach: 'Mão, Ngọ, Mùi, Thân' },
  ];
  const VIEC = [['khai-truong', 'Khai trương', ['khai trương']], ['mo-hang', 'Mở hàng', ['khai trương', 'giao dịch', 'thu tiền']], ['le-chua', 'Lễ chùa', ['cúng tế', 'cầu phúc']], ['dong-tho', 'Động thổ', ['động thổ']]];
  const KY = (am) => ([3, 7, 13, 18, 22, 27].includes(am) ? 'Tam Nương' : [5, 14, 23].includes(am) ? 'Nguyệt Kỵ' : '');
  const chiLich = (c) => (c === 'Tỵ' ? 'Tị' : c);
  const ngayDep = (viec, chi) => { const v = VIEC.find((x) => x[0] === viec), m = new Map(); for (const t of v[2]) for (const x of g.ChonNgay.xepHang(t, '2027-02-06', 30, chi ? chiLich(chi) : undefined).xep) if (!m.has(x.ngay)) m.set(x.ngay, x);
    return [...m.values()].map((x) => ({ ...x, ky: KY(+x.am.split('/')[0]) })).sort((a, b) => b.diem - a.diem || +a.am.split('/')[0] - +b.am.split('/')[0]).slice(0, 5); };

  // ---- Màu và số theo mệnh
  const MAU = { Kim: 'trắng, xám, ánh kim', Mộc: 'xanh lá', Thủy: 'đen, xanh biển sẫm', Hỏa: 'đỏ, hồng, tím', Thổ: 'vàng đất, nâu' }, SO = { Kim: '4, 9', Mộc: '3, 8', Thủy: '1, 6', Hỏa: '2, 7', Thổ: '5, 10' };
  const meDe = (h) => Object.keys(SINH).find((k) => SINH[k] === h), khacDe = (h) => Object.keys(KHAC).find((k) => KHAC[k] === h);
  const mauSo = (h) => ({ hanh: h, chinh: MAU[h], sinh: MAU[meDe(h)], hanhSinh: meDe(h), tranh: MAU[khacDe(h)], hanhKhac: khacDe(h), so: SO[h], soSinh: SO[meDe(h)], voiNam: quanHeHanh(h, 'Thủy') });

  // ---- Danh sách khóa lời
  const LV = [['cong-viec', 'Công việc'], ['tien-bac', 'Tiền bạc'], ['tinh-cam', 'Tình cảm'], ['suc-khoe', 'Sức khỏe']];
  const QH = { truc: 'tuổi Mùi: trực Thái Tuế', xung: 'tuổi Sửu: xung và hình Thái Tuế', hai: 'tuổi Tý: hại Thái Tuế', 'hinh-pha': 'tuổi Tuất: hình và phá Thái Tuế', 'tam-hop': 'tuổi Hợi, Mão: tam hợp với năm', 'luc-hop': 'tuổi Ngọ: lục hợp với năm', 'binh-hoa': 'tuổi Dần, Thìn, Tỵ, Thân, Dậu: không hợp, không xung' };
  const khoa = () => { const r = [], t = (nhom, id, khi) => r.push([nhom, 'tc27.' + id, khi]); const D = g.NAM_2027;
    const A = '0. Tổng quan năm'; t(A, 'nam.mo-dau', 'đoạn mở đầu bài Tổng quan'); D.nhinLai.forEach((x) => t(A, 'nam.nhin-lai.' + x.nam, `lời bình năm ${x.cc} ${x.nam}, đứng dưới bảng đối chiếu; nói thẳng chỗ không khớp`));
    [['can-chi', 'Đinh Hỏa sinh Mùi Thổ'], ['nap-am', 'nạp âm Thiên Hà Thủy'], ['ngu-hanh', 'Hỏa – Thổ – Thủy với đời sống chung'], ['que-hoang-cuc', 'quẻ Địa Trạch Lâm'], ['que-mai-hoa', 'quẻ Trạch Hỏa Cách, động hào 5, biến Lôi Hỏa Phong'], ['nien-tinh', 'sao Cửu Tử nhập trung cung'], ['van-9', 'vận 9'], ['tu-vi', 'tứ hóa năm Đinh, lưu niên ở cung Mùi']].forEach(([k, m]) => t(A, 'nam.dong.' + k, 'phương Đông: ' + m));
    D.sao.forEach((x) => t(A, 'nam.tay.' + x[0], 'phương Tây: ' + x[1])); D.duKien.forEach((x) => t(A, 'nam.du-kien.' + x[0], 'góc nhìn thời cuộc: ' + x[1] + (x[0] === 'viet-nam' ? '; không bàn chính trị' : ''))); t(A, 'nam.loi-khuyen', 'lời khuyên chung');
    const B = '1a. Mở đầu riêng từng năm sinh', C = '1b. Biến thể nam, nữ (sao và hạn luôn khác nhau)';
    for (let y = 1967; y <= 2009; y++) { const s = namSinh(y); t(B, 'sinh.' + y, `${s.cc}, ${s.nap}, gặp Đinh Mùi Thiên Hà Thủy (${quanHeHanh(s.hanh, 'Thủy')}); ${thaiTue(s.chi).ten}`); }
    for (let y = 1967; y <= 2009; y++) for (const gt of ['nam', 'nu']) { const x = tuoi(y, gt); t(C, `sinh.${y}.${gt}`, `${x.cc}, ${gt === 'nu' ? 'nữ' : 'nam'}: sao ${x.tenSao}, hạn ${x.tenHan}`); }
    const E = '1c. Theo sao'; for (const s in SAO) { t(E, `sao.${s}.nghia`, `sao ${SAO[s]}: nghĩa bằng lời thường`); LV.forEach(([k, n]) => t(E, `sao.${s}.${k}`, `sao ${SAO[s]}: ${n.toLowerCase()}${k === 'suc-khoe' ? ' (chỉ dưỡng sinh, không nêu bệnh hay bộ phận cơ thể)' : ''}`)); t(E, `sao.${s}.viec`, `sao ${SAO[s]}: việc nên làm, không bán lễ hay vật phẩm`); }
    const F = '1d. Theo hạn'; HAN.forEach(([k, n]) => { t(F, `han.${k}.nghia`, `hạn ${n}: nghĩa bằng lời thường, không dọa`); t(F, `han.${k}.viec`, `hạn ${n}: việc nên làm`); });
    const G = '1e. Quan hệ tuổi với năm Mùi'; for (const k in QH) { t(G, `quan-he.${k}.nghia`, QH[k] + ': nghĩa'); t(G, `quan-he.${k}.viec`, QH[k] + ': việc nên làm'); }
    const H = '1f. Theo giai đoạn đời'; ['18-30', '31-45', '46-60'].forEach((k) => { t(H, `doan.${k}.doi-song`, `tuổi ${k}: biểu hiện trong đời sống`); t(H, `doan.${k}.viec`, `tuổi ${k}: việc nên làm`); });
    const I = '1g. Phần dùng chung của thẻ tuổi'; t(I, 'tuoi.mo-dau', 'lời mở đầu mục Vận hạn theo tuổi'); t(I, 'tam-tai', 'tuổi Hợi, Mão, Mùi: năm cuối Tam Tai'); t(I, 'kim-lau', 'khi phạm Kim Lâu theo ít nhất một cách tính'); t(I, 'hoang-oc', 'khi phạm Hoang Ốc'); for (let i = 1; i <= 9; i++) t(I, 'nam-ca-nhan.' + i, `năm cá nhân số ${i} (thần số, chỉ tham khảo)`);
    const J = '2. Tuổi xông đất'; t(J, 'xong-dat.mo-dau', 'lời mở đầu'); [['quan', 'khách hợp can thành Quan'], ['tai', 'thành Tài'], ['an', 'thành Ấn'], ['thuc', 'thành Thực (không nói chuyện sinh con)']].forEach(([k, m]) => t(J, 'xong-dat.' + k, m)); t(J, 'xong-dat.tranh', 'cách nói nhẹ nhàng về tuổi nên tránh'); t(J, 'xong-dat.ket', 'lời kết');
    const K = '3. Xuất hành'; [['mo-dau', 'lời mở đầu'], ['mung-1', 'mùng 1, ngày Bính Thìn'], ['mung-2', 'mùng 2, ngày Đinh Tỵ'], ['mung-3', 'mùng 3, ngày Mậu Ngọ'], ['hy-than', 'Hỷ Thần là gì, vì sao chọn'], ['tai-than', 'Tài Thần, vì sao các bảng ghi khác nhau'], ['hac-than', 'Hạc Thần, vì sao tránh'], ['gio', 'giờ hoàng đạo là gì, vì sao tốt']].forEach(([k, m]) => t(K, 'xuat-hanh.' + k, m));
    const M = '4. Ngày đẹp tháng Giêng'; t(M, 'ngay.mo-dau', 'lời mở đầu'); VIEC.forEach(([k, n]) => t(M, 'ngay.' + k, n + ': ý nghĩa và cách chọn'));
    CHI.forEach((c, i) => t('5. Mười hai con giáp', 'con-giap.' + KHONG_DAU[i], `tuổi ${c} năm 2027, một đoạn tổng quan; ${thaiTue(i).ten}`));
    const N = '6. Màu và số theo mệnh'; t(N, 'mau.mo-dau', 'lời mở đầu cũ; từ phiên 44b trang hiện tc44.gioi-thieu.mau, khóa này giữ để đối chiếu'); [['kim', 'Kim'], ['moc', 'Mộc'], ['thuy', 'Thủy'], ['hoa', 'Hỏa'], ['tho', 'Thổ']].forEach(([k, n]) => t(N, 'mau.' + k, `mệnh ${n} trong năm Thiên Hà Thủy (${quanHeHanh(n, 'Thủy')})`)); return r; };

  // ===================== HIỂN THỊ =====================
  const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
  const doanVan = (khoa, n) => { const t = g.L_(khoa); return t ? t.split(/\n+/).slice(0, n).map((x) => `<p>${esc(x)}</p>`).join('') : ''; };
  // Phiên 44b: có lời sửa tc44.sua.X thì hiện thay cho tc27.X; khóa cũ giữ nguyên trong loi_luan.js
  const L = (id) => doanVan((g.LOI_LUAN['tc44.sua.' + id] ? 'tc44.sua.' : 'tc27.') + id);
  const nam44 = (id) => doanVan('tc44.nam.' + id), gioiThieu = (k) => `<p class="tc-gt">${esc(g.L_('tc44.gioi-thieu.' + k))}</p>`;
  const THOI_CUOC = [['xa-hoi', 'Xã hội và nhịp sống chung'], ['gia-dinh', 'Gia đình'], ['quan-he', 'Quan hệ giữa người với người'], ['suc-khoe', 'Sức khỏe'], ['giao-duc', 'Giáo dục và học tập'], ['cong-nghe', 'Công nghệ trong đời sống'], ['thien-nhien', 'Thiên nhiên và môi trường'], ['noi-tam', 'Bình an nội tâm'], ['cong-dong', 'Cộng đồng và lòng trắc ẩn'], ['kinh-te', 'Kinh tế: một nét nền']];
  const DANG_SOAN = '<p class="ref tc-cho">Phần lời luận của mục này đang được biên soạn.</p>';
  const loi = (...ids) => ids.map(L).join('') || DANG_SOAN;
  const mo = (nhan, html, them = '') => `<details${them}><summary>${nhan}</summary><div class="trong">${html}</div></details>`;
  const SACH = { cuuDieu: 'Phong Thủy Cải Vận, tr. 51–54; Kim Oanh Ký, tr. 32–33; Tử Vi Tướng Pháp Trọn Đời (Bửu Sơn), tr. 64–66', batHan: 'Phong Thủy Cải Vận, tr. 47–50; Kim Oanh Ký, tr. 34; Tử Vi Tướng Pháp Trọn Đời, tr. 65–66', tamTai: 'Phong Thủy Thực Hành, tr. 107; Xông đất xuất hành (Trần Mạnh Linh), tr. 3', kimLau: 'Thông Thư, tr. 37; Xem Ngày Tốt Xấu, tr. 288', hoangOc: 'Xem Ngày Tốt Xấu, tr. 288; Phong Thủy Thực Hành, tr. 107', thang: 'Xem Ngày Tốt Xấu, tr. 283–284' };
  const nguonSach = (...ds) => `<p class="dan-cuoi">Nguồn: ${ds.map(esc).join('; ')}.</p>`;
  const nguonMang = (ks) => { const D = g.NAM_2027.nguon, d = [...new Set(ks.flat())]; return `<p class="dan-cuoi">Nguồn: ${d.map((k) => `<a href="${esc(D[k].link)}" target="_blank" rel="noopener noreferrer">${esc(D[k].ten)}</a>${D[k].doc === 'trich' ? ' (đọc qua trích lục)' : ''}`).join('; ')}.</p>`; };
  const bang = (dau, ds) => `<div class="scroll"><table><tr>${dau.map((x) => `<th>${x}</th>`).join('')}</tr>${ds.map((h) => `<tr>${h.map((x) => `<td>${x}</td>`).join('')}</tr>`).join('')}</table></div>`;
  const veQue = (nhan, q, dong, phu) => { const x = queTT(q); return `<div><b>${nhan}</b><div class="vach" aria-hidden="true">${[...x.vach].map((v, i) => `<i class="${v ? '' : 'am'}${dong === i + 1 ? ' dg' : ''}"></i>`).reverse().join('')}</div><strong>${esc(x.ten)}</strong><span class="ref">${phu}</span></div>`; };
  const PHU_DE = 'Kênh thông tin Tết: vận năm, tuổi xông đất, giờ xuất hành và ngày đẹp đầu xuân.';
  const LUU_Y = '<p class="tc-luu">Đây là góc nhìn huyền học dựa trên sách xưa, để tham khảo, hiểu mình và sống thuận theo lẽ thiện; không phải dự báo kinh tế và không phải lời khuyên đầu tư. Mọi lựa chọn quan trọng về sức khỏe, pháp lý hay tiền bạc, anh chị nên bàn thêm với người có chuyên môn.</p>';

  function veTongQuan() { const D = g.NAM_2027, hc = hoangCuc(NAM), mh = maiHoa(8, 1, 1, 1);
    const a = D.nhinLai.map((n) => `<h4>${n.cc} ${n.nam}</h4>${bang(['Lĩnh vực', 'Việc đã diễn ra'], n.viec.map((v) => [v[0], esc(v[1])]))}<h5>Lời dự đoán đặt cạnh việc thật</h5>${n.doi.map((d) => `<div class="tc-doi"><p><b>Đã nói:</b> ${esc(d[0])}</p><p><b>Việc thật:</b> ${esc(d[2])}</p><p class="tc-kq">${esc(d[3])}</p></div>`).join('')}${nam44('nhin-lai.' + n.nam)}${nguonMang([...n.viec.map((v) => v[2]), ...n.doi.map((d) => [d[1], ...d[4]])])}`).join('');
    // Phiên 44: ba năm đã qua rồi tới hai năm sắp đến; lời tc44 do Boss Tổng viết
    const nhinToi = (ten, dk, nam) => `<h4>Nhìn tới năm ${ten}</h4><p class="tc-cu">${dk}</p>${doanVan('tc44.nam.nhin-toi.' + nam)}`;
    const nhin = doanVan('tc44.nam.nhin-lai-toi.mo-dau') + a
      + nhinToi('Mậu Thân 2028', 'Mậu Thân: can Mậu thuộc Thổ, chi Thân thuộc Kim, Thổ sinh Kim. Nạp âm Đại Dịch Thổ, nghĩa là khu đất rộng lớn. Niên tinh: sao số 8 (Bát Bạch, hành Thổ) nhập trung cung.', 2028)
      + nhinToi('Kỷ Dậu 2029', 'Kỷ Dậu: can Kỷ thuộc Thổ, chi Dậu thuộc Kim, Thổ sinh Kim. Nạp âm Đại Dịch Thổ, nghĩa là khu đất rộng lớn. Niên tinh: sao số 7 (Thất Xích, hành Kim) nhập trung cung.', 2029)
      + doanVan('tc44.nam.nhin-lai-toi.ket')
      + nguonSach('Hà Đồ Trong Văn Minh Đại Việt, tr. 221; Kinh Dịch Lục Hào Hóa Giải Bí Pháp, tr. 13; Trạch Vận Tân Án, tr. 35, 49; lịch pháp (thư viện lunar-javascript); vị trí thiên văn tính bằng astronomy-engine, giờ Việt Nam');
    const muc = (ten, dk, id, ng) => `<h4>${ten}</h4><p class="tc-cu">${dk}</p>${nam44(id)}${ng}`;
    const b = muc('Can chi', 'Năm Đinh Mùi: can Đinh thuộc Hỏa, chi Mùi thuộc Thổ, Hỏa sinh Thổ.', 'dong.can-chi', nguonSach('Trạch Vận Tân Án, tr. 23'))
      + muc('Nạp âm', 'Bính Ngọ và Đinh Mùi cùng nạp âm Thiên Hà Thủy, nghĩa là nước trên trời.', 'dong.nap-am', nguonSach('Bốc Phệ Chính Tông, tr. 36; Lục Hào Xu Cát Tị Hung, tr. 35'))
      + muc('Ngũ hành và thời cuộc', 'Can Hỏa, chi Thổ, nạp âm Thủy cùng có mặt trong một năm: Hỏa sinh Thổ, Thổ khắc Thủy, Thủy khắc Hỏa.', 'dong.ngu-hanh', nguonSach('Trạch Vận Tân Án, tr. 23; Phong Thủy Để Thành Công, tr. 120'))
      + `<h4>Quẻ của năm</h4><p class="tc-cu">Hai quẻ dưới đây là cách vận dụng, do hai phép tính khác nhau nên ra hai quẻ khác nhau.</p><div class="que">${veQue('Theo Hoàng Cực Kinh Thế', hc.queNam, 0, 'quẻ của riêng năm 2027')}${veQue('Theo Mai Hoa, giờ Tý mùng 1 Tết', mh.q, mh.dong, `động hào ${mh.dong}, biến ${esc(queTT(mh.bien).ten)}`)}</div>`
      + mo('Cách tính hai quẻ', `<p><b>Hoàng Cực:</b> 360 năm từ 1744 đến 2103 thuộc quẻ ${esc(queTT(hc.queVan).ten)}. Mỗi hào giữ 60 năm; đoạn ${hc.khoi}–${hc.khoi + 59} ở hào ${hc.hao}, biến thành ${esc(queTT(hc.que).ten)}. Từ quẻ đó đếm lần lượt 60 quẻ theo vòng Tiên Thiên, mỗi năm một quẻ, tới 2027 là ${esc(queTT(hc.queNam).ten)}. Sách dừng ở các đời xưa; phần kéo dài tới nay là trang tính tiếp theo đúng phép ấy.</p><p><b>Mai Hoa:</b> chi năm Mùi là 8, tháng 1, ngày 1, giờ Tý là 1. Lấy 8 + 1 + 1 = 10, chia 8 dư 2 ra Đoài ở trên; thêm giờ thành 11, chia 8 dư 3 ra Ly ở dưới; 11 chia 6 dư 5 nên động hào 5.</p>`)
      + `<h5>${esc(queTT(hc.queNam).ten)}</h5>${nam44('dong.que-hoang-cuc')}<h5>${esc(queTT(mh.q).ten)}</h5>${nam44('dong.que-mai-hoa')}${nguonSach('Hoàng Cực Kinh Thế, tr. 15–20; Hoàng Cực Tự Ngôn, tr. 25; Chu Dịch với dự đoán học, tr. 116–117; Kinh Dịch (Ngô Tất Tố), tr. 359, 753')}`
      + muc('Niên tinh Huyền Không', 'Sao số 9 (Cửu Tử, hành Hỏa) nhập trung cung trong năm 2027.', 'dong.nien-tinh', nguonSach('Lịch pháp (thư viện lunar-javascript); đối chiếu bảng phi tinh 2027 của Marites Allen, Daily Tribune 6/11/2026'))
      + muc('Vận 9', 'Phái Phi Tinh: vận 9 từ 2024 đến 2043. Phái Huyền Không Lục Pháp chia khác: vận 9 thuộc quẻ Càn, từ năm Đinh Dậu 2017 đến Quý Hợi 2043.', 'dong.van-9', nguonSach('Bát Trạch, tr. 7; Phong Thủy Thần Bí, tr. 11; Huyền Không Lục Pháp 1, tr. 3; Huyền Không Lục Pháp 2, tr. 3'))
      + muc('Góc nhìn Tử Vi', 'Can Đinh: Thái Âm hóa Lộc, Thiên Đồng hóa Quyền, Thiên Cơ hóa Khoa, Cự Môn hóa Kỵ. Lưu Thái Tuế ở cung Mùi.', 'dong.tu-vi', nguonSach('Tử Vi Đẩu Số Tân Biên, tr. 11; Tử Vi Đẩu Số Toàn Tập (Quách Ngọc Bội), tr. 17'));
    const c = nam44('tay.mo-dau') + D.sao.map((x) => `<h4>${x[1]}</h4><p class="tc-cu">${esc(x[2])}</p>${x[3] ? `<p><b>Giới chiêm tinh:</b> ${esc(x[3])}</p>` : ''}${nam44('tay.' + x[0])}`).join('') + nguonMang(['jpl', ...D.sao.map((x) => x[4])]) + '<p class="ref">Giờ Việt Nam. Hệ phương Tây đứng riêng, không cộng vào phần phương Đông.</p>' + (g.V35 ? g.V35.htmlNam12Cung() : '');
    // Phiên 44b: phần thời cuộc dùng lời tc44; dữ liệu duKien vẫn giữ trong nam_2027_data.js nhưng không hiện ở đây
    const d = nam44('thoi-cuoc.mo-dau') + THOI_CUOC.map(([k, ten]) => `<h4>${ten}</h4>${nam44('thoi-cuoc.' + k)}`).join('') + nguonMang(['imf26', 'wb26', 'wbvn', 'adbvn']);
    // tên mặt đời sống đứng trước dấu chấm đầu tiên thì in đậm
    const khuyen = nam44('loi-khuyen.mo-dau') + ['tam', 'suc-khoe', 'gia-dinh', 'quan-he', 'cong-viec', 'tien-bac'].map((k) => nam44('loi-khuyen.' + k).replace(/^<p>([^.<]+\.)/, '<p><b>$1</b>')).join('');
    return LUU_Y + nam44('mo-dau') + mo('Phương Đông nói gì về năm Đinh Mùi', b) + mo('Phương Tây: lịch sao năm 2027', c) + mo('Nhìn lại và nhìn tới: 2024 – 2029', nhin) + mo('Góc nhìn thời cuộc 2027', d) + mo('Lời khuyên chung cho năm 2027', khuyen) + nam44('ket-cham-ngon') + LUU_Y + `<p class="ref">Cập nhật ngày ${D.capNhat}. Bài này được xem lại mỗi năm một lần.</p>`; }

  const dsThang = (ds) => ds.map(([t, l]) => `tháng ${t} (${l.join(', ')})`).join('; ');
  function veThe(y, gt, ngay, thang) { const x = tuoi(y, gt), t = tet(y), so = namCaNhan(ngay, thang), kl = x.kimLau, truoc = namSinh(y - 1);
    const dong = [['Năm sinh', `${x.cc}, mệnh ${tenM(x.nap)}. Gặp năm Thiên Hà Thủy: ${x.hanhNam}.`], ['Tuổi năm 2027', `${x.tuoi} tuổi dương, ${x.mu} tuổi mụ`], ['Sao chiếu', `${x.tenSao}`], ['Hạn', `${x.tenHan}`], ['Với Thái Tuế', x.thaiTue.ten.replace(/^./, (z) => z.toUpperCase())], ['Tam Tai', x.tamTai ? 'Có, đây là năm cuối trong ba năm Tỵ, Ngọ, Mùi' : 'Không'],
      ['Kim Lâu', kl.cuoi === kl.theoCung ? (kl.cuoi ? 'Phạm theo cả hai cách tính' : kl.nam50 ? 'Không phạm bốn cung kỵ, nhưng sách khuyên tuổi 50 cân nhắc kỹ khi làm nhà' : 'Không phạm') : `Hai cách tính khác nhau: theo số cuối của tuổi thì ${kl.cuoi ? 'phạm' : 'không phạm'}; đếm cung thì vào ${kl.cung}, ${kl.theoCung ? 'phạm' : 'không phạm'}`], ['Hoang Ốc', `${x.hoangOc.pham ? 'Phạm' : 'Không phạm'} (cung ${x.hoangOc.cung})`], ...(so ? [['Năm cá nhân', `Số ${so} (thần số học, chỉ tham khảo)`]] : [])];
    return `${t ? `<p class="ref">Người sinh trước Tết năm ${y} (trước ngày ${t[0]}/${t[1]}/${y}) thuộc tuổi ${truoc.cc}${y > 1967 ? `, hãy xem thẻ ${y - 1}` : ''}.${y === 1968 || y === 1969 ? ` Lịch miền Nam khi đó tính theo múi giờ khác nên ăn Tết muộn hơn một ngày, ${t[0] + 1}/${t[1]}.` : ''}</p>` : ''}
      <h4>Căn cứ</h4><dl class="tc-dl">${dong.map(([a, b]) => `<dt>${a}</dt><dd>${esc(b)}</dd>`).join('')}</dl>${x.kimLau.cuoi || x.kimLau.theoCung || x.hoangOc.pham ? `<p class="ref">Kim Lâu và Hoang Ốc chỉ xét khi làm nhà.${x.khongKy ? ` Sách ghi tuổi ${x.cc} thuộc nhóm tám tuổi không kỵ xây dựng.` : ''}</p>` : ''}
      <h4>Nghĩa là gì</h4>${loi('sinh.' + y, `sinh.${y}.${gt}`, `sao.${x.sao}.nghia`, `han.${x.han}.nghia`, `quan-he.${x.thaiTue.khoa}.nghia`, ...(so ? ['nam-ca-nhan.' + so] : []))}
      <h4>Trong đời sống</h4>${loi(`doan.${x.doan}.doi-song`)}<dl class="tc-dl tc-lv">${LV.map(([k, n]) => { const v = L(`sao.${x.sao}.${k}`); return v ? `<dt>${n}</dt><dd>${v}</dd>` : ''; }).join('')}</dl>
      <dl class="tc-dl"><dt>Tháng thuận</dt><dd>${dsThang(x.thang.thuan) || 'Không có tháng nổi bật'}</dd><dt>Tháng nên giữ nhịp</dt><dd>${dsThang(x.thang.giu) || 'Không có tháng nổi bật'}</dd>${x.thang.hai.length ? `<dt>Hai cách xem khác nhau</dt><dd>${dsThang(x.thang.hai)}</dd>` : ''}</dl><p class="ref">Tháng tính theo âm lịch.</p>
      <h4>Việc nên làm</h4>${loi(`sao.${x.sao}.viec`, `han.${x.han}.viec`, `quan-he.${x.thaiTue.khoa}.viec`, `doan.${x.doan}.viec`, ...(x.tamTai ? ['tam-tai'] : []), ...(kl.cuoi || kl.theoCung ? ['kim-lau'] : []), ...(x.hoangOc.pham ? ['hoang-oc'] : []))}
      ${nguonSach('sao và hạn: Phong Thủy Cải Vận, tr. 47–54; Kim Oanh Ký, tr. 32–34; Tử Vi Tướng Pháp Trọn Đời (Bửu Sơn), tr. 64–66', 'Thái Tuế: Bát Trạch, tr. 57', 'Tam Tai: ' + SACH.tamTai, 'Kim Lâu, Hoang Ốc, tháng: Xem Ngày Tốt Xấu, tr. 283–288; Thông Thư, tr. 37')}${so ? nguonMang(['ncn1', 'ncn2']) : ''}<p class="dan-cuoi">Đã lược các câu kiêng kỵ nặng nề về tuổi thọ, sức khỏe và sinh nở trong sách cổ.</p>`; }
  const locTuoi = (o) => { const r = []; for (let y = 2009; y >= 1967; y--) { const s = namSinh(y); if (o.nam && +o.nam !== y) continue; if (o.giap !== '' && o.giap !== undefined && +o.giap !== s.chi) continue; if (o.nhom && doan(NAM - y) !== o.nhom) continue; for (const gt of o.gt ? [o.gt] : ['nam', 'nu']) r.push([y, gt]); } return r; };

  function veXong(y) { const r = xongDat(y); return `<p>Gia chủ ${r.chu.cc} (${y}), mệnh ${tenM(r.chu.nap)}.</p>${r.hop.map((x, i) => `<div class="tc-hang"><b>${i + 1}. ${x.cc} – sinh ${x.nam}</b><p>${esc(x.ly.join('; '))}.</p></div>`).join('')}${loi('xong-dat.mo-dau', ...[...new Set(r.hop.map((x) => x.can2).filter(Boolean))].map((k) => 'xong-dat.' + k))}
    <h4>Tuổi nên tránh</h4><ul>${r.tranh.map(([c, l]) => `<li>Tuổi ${c}: ${l.join(', ')}</li>`).join('')}</ul>${r.baNguoi ? `<p class="ref">Nếu mời ba người cùng lúc, gia chủ tuổi ${CHI[r.chu.chi]} tránh bộ ba Tỵ, Ngọ, Mùi vì sách xếp vào ${r.baNguoi}.</p>` : ''}${L('xong-dat.tranh')}${L('xong-dat.ket')}
    ${nguonSach('Xông đất xuất hành (Trần Mạnh Linh), tr. 1–3', 'Dịch Học Tạp Dụng (Trần Mạnh Linh), tr. 36–38')}<p class="ref">Thứ tự xếp do trang cộng điểm từ các lý do trên; sách chỉ nêu điều kiện, không chấm điểm.</p>`; }

  function veXuatHanh() { return gioiThieu('xuat-hanh') + L('xuat-hanh.mo-dau') + HUONG.map((d) => { const gio = g.ChonNgay.gioTrongNgay(NAM, 2, d.ngay).filter((x) => x.hoangDao), ten = (c) => (c === 'Tị' ? 'Tỵ' : c);
      return `<div class="tc-ngay"><h4>Mùng ${d.am} – ${d.thu}, ${d.ngay}/2/2027 (${d.cc})</h4><dl class="tc-dl"><dt>Hỷ Thần</dt><dd><b>${d.hy}</b></dd><dt>Tài Thần</dt><dd>${d.tai.length === 1 ? `<b>${d.tai[0]}</b>` : `Ba bảng ghi khác nhau: <b>${d.tai[0]}</b>, <b>${d.tai[1]}</b>, <b>${d.tai[2]}</b>`}</dd><dt>Hướng tránh</dt><dd>Hạc Thần ở <b>${d.hac[0]}</b>; bảng theo can ghi <b>${d.hac[1]}</b></dd><dt>Giờ hoàng đạo</dt><dd>${gio.map((x) => `<span class="tc-gio">${x.khung} <small>giờ ${ten(x.chi)}, sao ${esc(x.than)}</small></span>`).join('')}</dd></dl>${L('xuat-hanh.mung-' + d.am)}<p class="ref">Bảng trong Xem Ngày Tốt Xấu, tr. 223 chỉ ghi bốn giờ: ${d.gioSach}.</p></div>`; }).join('')
      + `<p class="tc-cu">Giờ hoàng đạo là giờ có một trong sáu sao Thanh Long, Minh Đường, Kim Quỹ, Thiên Đức, Ngọc Đường, Tư Mệnh cai quản, nên lịch xếp là giờ tốt để khởi hành.</p>${loi('xuat-hanh.hy-than', 'xuat-hanh.tai-than', 'xuat-hanh.hac-than', 'xuat-hanh.gio')}${nguonSach('Xem Ngày Tốt Xấu, tr. 222–226 (đã đối chiếu ảnh trang gốc tr. 223, 224)', 'Tài Thần, ba bảng theo thứ tự: tr. 223, tr. 224, thư viện lịch', 'Hạc Thần: tr. 223, 225–226, bảng theo can ở tr. 224', 'Hiệp Kỷ Biện Phương Thư (qua thư viện lunar-javascript)')}`; }

  function veNgay(viec, chi) { const ds = ngayDep(viec, chi), tenGio = (x) => x.gio.filter((q) => q.tot && !['Tý', 'Sửu', 'Dần', 'Tuất', 'Hợi'].includes(q.chi)).map((q) => q.khung).join(', ');
    return (ds.map((x, i) => `<div class="tc-hang"><b>${i + 1}. Ngày ${x.ngay} (${x.am.split('/')[0]} tháng Giêng), ${esc(x.canChi).replace('Tị', 'Tỵ')}</b><p>${esc(x.lyDo.charAt(0).toUpperCase() + x.lyDo.slice(1))}.</p>${tenGio(x) ? `<p>Giờ tốt ban ngày: ${tenGio(x)}.</p>` : ''}${x.ky ? `<p class="tc-kq">Có sách kiêng ngày này vì là ngày ${x.ky}.</p>` : ''}</div>`).join('') || '<p>Lịch không ghi ngày nào hợp việc này trong tháng Giêng.</p>') + loi('ngay.' + viec); }

  const TEN_GIAP = ['Chuột', 'Trâu', 'Hổ', 'Mèo', 'Rồng', 'Rắn', 'Ngựa', 'Dê', 'Khỉ', 'Gà', 'Chó', 'Lợn'];
  const thanGiap = (i) => { const nam = []; for (let y = 1967; y <= 2009; y++) if (mod(y - 4, 12) === i) nam.push(y); return `<p class="tc-cu">Năm sinh ${nam.join(', ')}. ${thaiTue(i).ten.replace(/^./, (z) => z.toUpperCase())}${[11, 3, 7].includes(i) ? '; năm cuối Tam Tai' : ''}.</p>${loi('con-giap.' + KHONG_DAU[i])}${V5.cuoi('giap', 'van-nien-2027/giap-' + KHONG_DAU[i])}`; };
  const veGiap = () => CHI.map((c, i) => mo(`Tuổi ${c} <small>(${TEN_GIAP[i]})</small>`, thanGiap(i), ` id="tc-giap-${KHONG_DAU[i]}"`)).join('');
  const veMau = () => { const K = { Kim: 'kim', Mộc: 'moc', Thủy: 'thuy', Hỏa: 'hoa', Thổ: 'tho' }; return ['Kim', 'Mộc', 'Thủy', 'Hỏa', 'Thổ'].map((h) => { const m = mauSo(h); return `<div class="tc-hang" id="tc-mau-${K[h]}"><b class="h-${h}">Mệnh ${h}</b><dl class="tc-dl"><dt>Màu hợp mệnh</dt><dd>${m.chinh}</dd><dt>Màu nâng đỡ</dt><dd>${m.sinh} (${m.hanhSinh} sinh ${h})</dd><dt>Màu nên dùng ít</dt><dd>${m.tranh} (${m.hanhKhac} khắc ${h})</dd><dt>Với năm 2027</dt><dd>${m.voiNam}</dd></dl>${L('mau.' + K[h])}</div>`; }).join(''); };

  const MUC = [['nam', 'Tổng quan năm Đinh Mùi 2027'], ['tuoi', 'Vận hạn 2027 theo tuổi'], ['xong', 'Tuổi xông đất'], ['huong', 'Hướng và giờ xuất hành'], ['ngay', 'Ngày đẹp tháng Giêng'], ['giap', 'Tử vi 12 con giáp'], ['mau', g.L_('tc42.mau.tieu-de')]];
  const NHAN_CHU = {
    'Tuổi dương, tuổi mụ': ['Tuổi năm 2027'],
    'Sao chiếu (Cửu Diệu)': ['Sao chiếu'],
    'Hạn (Bát Hạn)': ['Hạn'],
    'Hạc Thần (Hướng tránh)': ['Hướng tránh'],
    'Tháng thuận, Tháng nên giữ nhịp': ['Tháng thuận'],
    'Màu và số theo mệnh': ['Màu hợp mệnh'],
    'Màu hợp mệnh, Màu nâng đỡ, Màu nên dùng ít': ['Màu hợp mệnh'],
    'Theo Hoàng Cực Kinh Thế': ['Theo Hoàng Cực Kinh Thế'],
    'Theo Mai Hoa, giờ Tý mùng 1 Tết': ['Theo Mai Hoa, giờ Tý mùng 1 Tết']
  };
  const THUAT_CHU = {
    'Thiên Can, Địa Chi': ['can Đinh', 'Can Đinh'],
    'Thiên Hà Thủy': ['Thiên Hà Thủy'],
    'Âm Hỏa, Âm Thổ (Âm, Dương)': ['Âm Hỏa', 'Âm Thổ'],
    'Sinh, khắc (Hỏa sinh Thổ…)': ['Hỏa sinh Thổ'],
    'Hào, động hào, quẻ biến': ['động hào'],
    'Vòng Tiên Thiên': ['Tiên Thiên'],
    'Trung cung, nhập trung cung': ['trung cung'],
    'Cửu Tử (Tử khí)': ['Cửu Tử'],
    'Phi Tinh, Huyền Không Lục Pháp': ['Huyền Không Lục Pháp', 'Phi Tinh'],
    'Tứ Hóa (hóa Lộc, Quyền, Khoa, Kỵ)': ['hóa Lộc', 'Tứ Hóa'],
    'Lưu Thái Tuế, cung Mùi': ['Lưu Thái Tuế'],
    'Cung hoàng đạo': ['cung hoàng đạo', 'Cung hoàng đạo'],
    'Đi lùi, đi thuận': ['đi lùi', 'đi thuận'],
    'Góc thuận, tam hợp, vuông góc': ['góc thuận', 'Góc thuận'],
    'Đại Dịch Thổ': ['Đại Dịch Thổ'],
    'Bát Bạch, Thất Xích': ['Bát Bạch', 'Thất Xích'],
    'Khí vận': ['khí vận'],
    'Vận niên': ['Vận niên'],
    'Can hợp thành Quan, Tài, Ấn, Thực': ['can hợp thành'],
    'Tam sát, tam tai (bộ ba tuổi)': ['bộ ba Tỵ, Ngọ, Mùi', 'Tỵ, Ngọ, Mùi'],
    'Tam Nương, Nguyệt Kỵ': ['Tam Nương', 'Nguyệt Kỵ'],
    'Giờ hoàng đạo': ['Giờ hoàng đạo']
  };
  function ganChuThich(goc) {
    const ds = g.CHU_THICH_2027 || [];
    if (!goc || !ds.length) return;
    const chuGoc = (el) => [...el.childNodes].filter((n) => !(n.nodeType === 1 && n.classList && n.classList.contains('chu-thich-ngoac'))).map((n) => n.textContent).join('').replace(/\s+/g, ' ').trim();
    const chenNho = (el, m) => {
      const p = document.createElement('p');
      p.className = 'ref chu-thich';
      p.dataset.k = m.tieu_de;
      p.textContent = m.chu_nho;
      let moc = el;
      if (el.tagName === 'SUMMARY') moc = el.parentElement;
      else if (el.tagName === 'DT' && el.nextElementSibling) moc = el.nextElementSibling;
      while (moc.nextElementSibling && moc.nextElementSibling.classList.contains('chu-thich')) moc = moc.nextElementSibling;
      moc.insertAdjacentElement('afterend', p);
    };
    const ghi = (el, m, ngoac) => {
      if (!el) return false;
      if (!el._ct) el._ct = new Set();
      if (el._ct.has(m.tieu_de)) return false;
      el._ct.add(m.tieu_de);
      if (ngoac && m.mo_ngoac && !el.querySelector(':scope > .chu-thich-ngoac')) {
        const sm = document.createElement('small');
        sm.className = 'chu-thich-ngoac';
        sm.textContent = ' ' + m.mo_ngoac;
        el.appendChild(sm);
      }
      chenNho(el, m);
      return true;
    };
    const dauMuc = [...goc.querySelectorAll('h2, h3, h4, h5, summary, dt, b')];
    for (const m of ds) {
      const ten = NHAN_CHU[m.tieu_de] || [m.tieu_de];
      const chiThe = m.tieu_de === 'Màu và số theo mệnh' ? 'H2' : m.tieu_de.startsWith('Màu hợp mệnh') ? 'DT' : (m.tieu_de.startsWith('Theo ') ? 'B' : '');
      const hits = dauMuc.filter((el) => (!chiThe || el.tagName === chiThe) && ten.some((k) => { const t = chuGoc(el); return t === k || t.startsWith(k + ' ') || t.startsWith(k + '('); }));
      if (hits.length) { hits.forEach((el) => ghi(el, m, true)); continue; }
      const kim = THUAT_CHU[m.tieu_de];
      if (!kim) continue;
      const walker = document.createTreeWalker(goc, NodeFilter.SHOW_TEXT);
      let n, found = null;
      while ((n = walker.nextNode())) {
        if (n.parentElement && n.parentElement.closest('button, .chu-thich, .chu-thich-ngoac, script, style')) continue;
        if (kim.some((k) => n.nodeValue && n.nodeValue.includes(k))) { found = n; break; }
      }
      if (!found) continue;
      const neo = found.parentElement.closest('p, li, dd, h4, h5, summary, dt') || found.parentElement;
      if (m.mo_ngoac && found.nodeValue && !found.nodeValue.includes(m.mo_ngoac)) {
        const k = kim.find((x) => found.nodeValue.includes(x));
        found.nodeValue = found.nodeValue.replace(k, k + ' ' + m.mo_ngoac);
      }
      if (![...goc.querySelectorAll('.chu-thich')].some((p) => p.dataset.k === m.tieu_de)) chenNho(neo, m);
    }
  }
  const chonGiap = (dau) => `<option value="">${dau}</option>` + CHI.map((c, i) => `<option value="${i}">${c}</option>`).join('');
  function ve(el, o = {}) { const $ = (id) => document.getElementById(id), nam = []; for (let y = 2009; y >= 1967; y--) nam.push(`<option value="${y}"${y === 1990 ? ' selected' : ''}>${y} – ${namSinh(y).cc}</option>`);
    const chu = []; for (let y = 2009; y >= 1940; y--) chu.push(`<option value="${y}"${y === 1985 ? ' selected' : ''}>${y} – ${namSinh(y).cc}</option>`);
    const khung = (i, than) => `<div class="the tc-muc" id="tc-${MUC[i][0]}"><h2>${MUC[i][1]}</h2>${than}${MUC[i][0] === 'giap' ? '' : V5.cuoi(MUC[i][0], 'van-nien-2027/' + MUC[i][0])}</div>`;
    el.innerHTML = `<div class="tc-dau"><p class="tc-nho">Mùng 1 Tết: thứ Bảy, 6/2/2027</p><h2>Năm mới Đinh Mùi 2027</h2><p>${PHU_DE}</p><div class="tc-luoi">${MUC.map(([k, n]) => `<button type="button" class="ghost" data-tc="${k}">${n}</button>`).join('')}</div><button type="button" id="tc-la-so">Nhập ngày sinh để xem lá số riêng</button></div>${gioiThieu('van-nien')}
      ${khung(0, veTongQuan())}
      ${khung(1, `${gioiThieu('tuoi')}<div class="form" id="tc-sao"><label class="nua">Năm sinh<select id="tc-ns"><option value="">Tất cả</option>${nam.join('')}</select></label><label class="nua">Giới tính<select id="tc-gt"><option value="">Nam và nữ</option><option value="nam">Nam</option><option value="nu">Nữ</option></select></label><label class="nua">Con giáp<select id="tc-cg">${chonGiap('Tất cả')}</select></label><label class="nua">Nhóm tuổi<select id="tc-nt"><option value="">Tất cả</option><option value="18-30">18–30</option><option value="31-45">31–45</option><option value="46-60">46–60</option></select></label><label class="nua">Ngày sinh<select id="tc-nd"><option value="">Không chọn</option>${Array.from({ length: 31 }, (_, i) => `<option>${i + 1}</option>`).join('')}</select></label><label class="nua">Tháng sinh<select id="tc-nm"><option value="">Không chọn</option>${Array.from({ length: 12 }, (_, i) => `<option>${i + 1}</option>`).join('')}</select></label></div><p class="ref">Ngày và tháng sinh dương lịch chỉ dùng để tính năm cá nhân theo thần số học. Nhóm tuổi tính theo tuổi dương.</p><p class="ref" id="tc-dem" aria-live="polite"></p><div id="tc-the"></div>`)}
      ${khung(2, `${gioiThieu('xong-dat')}<div class="form"><label>Năm sinh gia chủ (theo âm lịch)<select id="tc-chu">${chu.join('')}</select></label></div><div id="tc-xd"></div>`)}
      ${khung(3, veXuatHanh())}
      ${khung(4, `${gioiThieu('ngay')}<div class="form"><label class="nua">Việc cần làm<select id="tc-viec">${VIEC.map(([k, n]) => `<option value="${k}">${n}</option>`).join('')}</select></label><label class="nua">Tuổi người làm<select id="tc-vt">${chonGiap('Không chọn')}</select></label></div><div id="tc-nd-kq"></div>${nguonSach('Hiệp Kỷ Biện Phương Thư (qua thư viện lunar-javascript)', 'Xem Ngày Tốt Xấu, tr. 14–16')}<p class="ref">Tháng Giêng năm nay từ 6/2 đến 7/3/2027. Chọn tuổi để loại ngày xung.</p>`)}
      ${khung(5, gioiThieu('giap') + veGiap() + nguonSach(SACH.tamTai, 'Bát Trạch, tr. 55–57'))}
      ${khung(6, gioiThieu('mau') + veMau() + nguonSach('Phong Thủy Để Thành Công, tr. 120–121; Thuật Phong Thủy Xưa Và Nay, tr. 9; Trạch Vận Tân Án, tr. 23'))}
      <div class="the tc-muc" id="tc-lien-ket"><h2>Tra cứu thêm</h2><div class="tc-luoi">${(o.tabs || []).map(([id, n]) => `<a class="tc-nut" href="#${id}">${n}</a>`).join('')}</div></div>`;
    const the = () => { const ds = locTuoi({ nam: $('tc-ns').value, gt: $('tc-gt').value, giap: $('tc-cg').value, nhom: $('tc-nt').value }); $('tc-dem').textContent = ds.length ? `${ds.length} thẻ. Bấm vào thẻ để đọc.` : 'Không có tuổi nào hợp cả ba điều kiện. Hãy bỏ bớt một điều kiện.';
      $('tc-the').innerHTML = ds.map(([y, gt]) => { const x = tuoi(y, gt); return mo(`<span>${y} ${x.cc} – ${gt === 'nu' ? 'Nữ' : 'Nam'} <small>${x.tuoi} tuổi, sao ${x.tenSao}</small></span>`, '', ` class="tc-tuoi" data-y="${y}" data-g="${gt}"`); }).join('');
      if (ds.length <= 2) { const d = $('tc-the').querySelector('details'); if (d) { moThe(d); d.open = true; } } };
    const moThe = (d) => { const t = d.querySelector('.trong'); if (!t.innerHTML) { t.innerHTML = veThe(+d.dataset.y, d.dataset.g, +$('tc-nd').value, +$('tc-nm').value); ganChuThich(t); } };
    $('tc-the').addEventListener('toggle', (e) => { if (e.target.open && e.target.classList.contains('tc-tuoi')) moThe(e.target); }, true);
    $('tc-ns').addEventListener('change', () => { if ($('tc-ns').value) { $('tc-cg').value = ''; $('tc-nt').value = ''; } the(); });
    for (const i of ['tc-cg', 'tc-nt']) $(i).addEventListener('change', () => { if ($(i).value) $('tc-ns').value = ''; the(); }); for (const i of ['tc-gt', 'tc-nd', 'tc-nm']) $(i).addEventListener('change', the);
    const xd = () => { $('tc-xd').innerHTML = veXong(+$('tc-chu').value); ganChuThich($('tc-xd')); }, nd = () => { $('tc-nd-kq').innerHTML = veNgay($('tc-viec').value, $('tc-vt').value === '' ? '' : CHI[+$('tc-vt').value]); ganChuThich($('tc-nd-kq')); };
    $('tc-chu').addEventListener('change', xd); $('tc-viec').addEventListener('change', nd); $('tc-vt').addEventListener('change', nd); the(); xd(); nd();
    ganChuThich(el);
    el.addEventListener('click', (e) => {
      const b = e.target.closest('[data-tc]'); if (b) $('tc-' + b.dataset.tc).scrollIntoView({ block: 'start' });
      const c = e.target.closest('[data-cung]');
      if (c && g.NAM_2027_CUNG) { const ds = g.NAM_2027_CUNG.cung; const bai = $('pt-12-bai'); if (bai && ds[+c.dataset.cung]) bai.innerHTML = '<p>' + esc(ds[+c.dataset.cung].noi_dung) + '</p>'; }
    });
    $('tc-la-so').onclick = () => o.laSo && o.laSo(); }
  // Phiên 41: điền sẵn năm sinh (và giới tính) vào các ô chọn; mở đúng mục theo địa chỉ #van-nien-2027/<mục>
  const chonO = (id, v) => { const o = document.getElementById(id); if (![...o.options].some((x) => x.value === String(v))) return; o.value = v; o.dispatchEvent(new Event('change')); };
  const dat = (y, gt = '') => { document.getElementById('tc-gt').value = gt; chonO('tc-ns', y); chonO('tc-chu', y); };
  const moMuc = (k) => { const o = /^[a-z-]+$/.test(k || '') && document.getElementById('tc-' + k); if (!o) return; if (o.tagName === 'DETAILS') o.open = true; o.scrollIntoView({ block: 'start' }); };
  return { KY, dat, moMuc, thanGiap, L, doanVan, gioiThieu, esc, nguonSach, SACH, LUU_Y, PHU_DE, TEN_GIAP, KHONG_DAU, xung, lucHop, tamHop, hai, chiThang, ve, khoa, tuoi, saoCua, hanCua, kimLau, hoangOc, thaiTue, thangTheoTuoi, namCaNhan, tet, namSinh, xongDat, theQuai, hoangCuc, queTT, maiHoa, VONG, ngayDep, mauSo, locTuoi, HUONG, SAO, HAN, CHI, CAN, MUC };
});
