/* Luận sâu toàn diện v3.5 – ghép 10 chương từ lá số do bộ máy trang tính. Chạy trên trình duyệt. */
(function (root) {
const SAO_MANH = new Set(['Thất Sát', 'Phá Quân', 'Tham Lang', 'Tử Vi', 'Vũ Khúc', 'Liêm Trinh', 'Thái Dương']);
const CAN_10 = ['Giáp', 'Ất', 'Bính', 'Đinh', 'Mậu', 'Kỷ', 'Canh', 'Tân', 'Nhâm', 'Quý'];
const CHI_12 = ['Tý', 'Sửu', 'Dần', 'Mão', 'Thìn', 'Tỵ', 'Ngọ', 'Mùi', 'Thân', 'Dậu', 'Tuất', 'Hợi'];
const HANH_CAN = { Giáp: 'Mộc', Ất: 'Mộc', Bính: 'Hỏa', Đinh: 'Hỏa', Mậu: 'Thổ', Kỷ: 'Thổ', Canh: 'Kim', Tân: 'Kim', Nhâm: 'Thủy', Quý: 'Thủy' };
const HANH_CHI = { Tý: 'Thủy', Sửu: 'Thổ', Dần: 'Mộc', Mão: 'Mộc', Thìn: 'Thổ', Tỵ: 'Hỏa', Tị: 'Hỏa', Ngọ: 'Hỏa', Mùi: 'Thổ', Thân: 'Kim', Dậu: 'Kim', Tuất: 'Thổ', Hợi: 'Thủy' };
const LUC_XUNG = { Tý: 'Ngọ', Ngọ: 'Tý', Sửu: 'Mùi', Mùi: 'Sửu', Dần: 'Thân', Thân: 'Dần', Mão: 'Dậu', Dậu: 'Mão', Thìn: 'Tuất', Tuất: 'Thìn', Tỵ: 'Hợi', Tị: 'Hợi', Hợi: 'Tỵ' };
const LUC_HOP = { Tý: 'Sửu', Sửu: 'Tý', Dần: 'Hợi', Hợi: 'Dần', Mão: 'Tuất', Tuất: 'Mão', Thìn: 'Dậu', Dậu: 'Thìn', Tỵ: 'Thân', Tị: 'Thân', Thân: 'Tỵ', Ngọ: 'Mùi', Mùi: 'Ngọ' };
const QUAI_MAP = { 1: 'Khảm', 2: 'Khôn', 3: 'Chấn', 4: 'Tốn', 6: 'Càn', 7: 'Đoài', 8: 'Cấn', 9: 'Ly' };

function reduce19(n) {
  let x = Math.abs(Math.floor(n));
  while (x > 9) x = String(x).split('').reduce((a, b) => a + Number(b), 0);
  return x || 9;
}

function tinhQuaiMenh(namAm, gioiTinh) {
  const s = reduce19(namAm);
  let k;
  if (gioiTinh === 'nu') {
    k = namAm < 2000 ? reduce19(s + 4) : reduce19(s + 5);
    if (k === 5) k = 8;
  } else {
    const base = namAm < 2000 ? 11 : 10;
    k = (base - s) % 9;
    if (k <= 0) k += 9;
    if (k === 5) k = 2;
  }
  return QUAI_MAP[k] || 'Khảm';
}

function canChiNam(nam) {
  const can = CAN_10[(nam - 4) % 10];
  const chi = CHI_12[(nam - 4) % 12];
  return { nam, can, chi, canChi: can + ' ' + chi, hanhCan: HANH_CAN[can], hanhChi: HANH_CHI[chi] };
}

function personalYear(ngay, thang, namXet) {
  return reduce19(reduce19(ngay) + reduce19(thang) + reduce19(namXet));
}

function nhomSao(saoList) {
  const s = new Set(saoList || []);
  if (['Thất Sát', 'Phá Quân', 'Tham Lang'].some(x => s.has(x))) return 'SatPhaTham';
  if (['Tử Vi', 'Thiên Phủ', 'Vũ Khúc', 'Thiên Tướng', 'Liêm Trinh'].some(x => s.has(x))) return 'TuPhuVuTuong';
  if (['Thiên Cơ', 'Thái Âm', 'Thiên Đồng', 'Thiên Lương'].some(x => s.has(x))) return 'CoNguyetDongLuong';
  if (['Cự Môn', 'Thái Dương'].some(x => s.has(x))) return 'CuNhat';
  return 'VCD_Khac';
}

function nhomCungKey(saoList) {
  const g = nhomSao(saoList);
  return g === 'VCD_Khac' ? 'VCD' : g;
}

function nhomThapThan(ten) {
  const t = String(ten || '');
  if (/Ấn/.test(t)) return 'An';
  if (/Tỷ|Kiếp/.test(t)) return 'TyKiep';
  if (/Thực|Thương/.test(t)) return 'ThucThuong';
  if (/Tài/.test(t)) return 'Tai';
  return 'QuanSat';
}

function danhGiaKey(str) {
  const s = String(str || '').toLowerCase();
  if (s.includes('thuận')) return 'thuan';
  if (s.includes('trái chiều')) return 'traichieu';
  return 'nghich';
}

function changTuoiKey(tuoi) {
  if (tuoi < 26) return 'khoiLap';
  if (tuoi < 36) return 'gayDung';
  if (tuoi < 46) return 'butPha';
  if (tuoi < 56) return 'chinMuoi';
  return 'hauVan';
}

function scoreHanh(hCan, hChi, hySet, kySet) {
  let s = 0;
  if (hySet.has(hCan)) s += 1; else if (kySet.has(hCan)) s -= 1;
  if (hySet.has(hChi)) s += 1; else if (kySet.has(hChi)) s -= 1;
  return s;
}

function napAmToHanh(napAm) {
  const s = String(napAm || '');
  for (const h of ['Kim', 'Mộc', 'Thủy', 'Hỏa', 'Thổ']) {
    if (s.includes(h)) return h;
  }
  return 'Thổ';
}

function composeReport(person, F) {
  const ctx = self;
  const o = {
    nam: person.nam, thang: person.thang, ngay: person.ngay,
    gio: person.gio, phut: person.phut || 0,
    gioiTinh: person.gioiTinh || 'nam',
    phai: person.phai || 'viet', phaiTuVi: person.phai || 'viet',
    namLuuNien: person.namXet || 2027, namXet: person.namXet || 2027
  };
  const D = { TuTru: ctx.TuTru, TuVi: ctx.TuVi, Luan: ctx.Luan, CoThu: ctx.CoThu, Dich: ctx.Dich };
  const hs = ctx.LuanNC._.hoSo(o, D);
  const rTT = hs.rTT;
  const rTV = hs.rTV;
  const rTP = ctx.TayPhuong.banDoSao({ ...o, muiGio: 7, viDo: 21.03, kinhDo: (person.kinhDo ?? 105.85) });
  const rTS = ctx.LuanNN.thanSo(person.hoTen || '', o);

  const nc = hs.nc;
  const isVuong = /vượng/i.test(rTT.vuongSuy.ketLuan);
  const vnKey = isVuong ? 'vuong' : 'nhuoc';
  const hyHanh = (rTT.hyKy && rTT.hyKy.hyHanh && rTT.hyKy.hyHanh.length) ? rTT.hyKy.hyHanh : ['Thủy', 'Mộc'];
  const kyHanh = (rTT.hyKy && rTT.hyKy.kyHanh) ? rTT.hyKy.kyHanh : [];
  const hySet = new Set(hyHanh);
  const kySet = new Set(kyHanh);
  const dungThanChinh = hyHanh[0] || 'Thủy';

  const cungs = rTV.cung || rTV.cacCung || [];
  const getCung = (ten) => cungs.find(c => (c.ten || c.chuc) === ten) || {};
  const saoNames = (c) => (c.chinhTinh || []).map(s => typeof s === 'string' ? s : s.ten);
  const phuNames = (c) => (c.phuTinh || []).slice(0, 6).map(s => typeof s === 'string' ? s : s.ten);

  const menhSao = saoNames(getCung('Mệnh'));
  const quanSao = saoNames(getCung('Quan Lộc'));
  const taiSao = saoNames(getCung('Tài Bạch'));
  const phuTheSao = saoNames(getCung('Phu Thê'));

  const chinhTinhKey = menhSao[0] && F.banMenh.chinhTinhMenh[menhSao[0]] ? menhSao[0] : 'VCD';
  const isSaoManh = menhSao.some(s => SAO_MANH.has(s));
  const giaoThoaKey = (isVuong ? 'vuong' : 'nhuoc') + '_' + (isSaoManh ? 'manh' : 'mem');

  const tpList = (rTP.sao || []).slice(0, 5);
  const mt = tpList[0] || { ten: 'Mặt Trời', cung: 'Sư Tử', nguyenTo: 'Lửa' };
  const mtr = tpList[1] || { ten: 'Mặt Trăng', cung: 'Thiên Bình', nguyenTo: 'Khí' };
  const lpKey = String(rTS.lifePath || 1);
  const lpText = F.banMenh.thanSoDuongDoi[lpKey] || F.banMenh.thanSoDuongDoi['1'];

  const mtqNhom = nhomSao([...menhSao, ...quanSao, ...taiSao]);
  const ptNhom = nhomCungKey(phuTheSao);
  const chiNgayBanKhi = (rTT.tru[2].tangCan && rTT.tru[2].tangCan[0]) ? rTT.tru[2].tangCan[0].thapThan : 'Chính Tài';
  const chiNgayKey = nhomThapThan(chiNgayBanKhi);

  const lucEntries = Object.entries(rTT.lucNguHanh || { Kim: 1, Mộc: 1, Thủy: 1, Hỏa: 1, Thổ: 1 });
  const tongLuc = lucEntries.reduce((a, [, v]) => a + v, 0) || 1;
  const sortedLuc = [...lucEntries].sort((a, b) => b[1] - a[1]);
  const hanhDu = sortedLuc[0][0];
  const hanhThieu = sortedLuc[sortedLuc.length - 1][0];
  const pct = (v) => Math.round((v / tongLuc) * 100);

  const al = ctx.AmLich && ctx.AmLich.doi ? ctx.AmLich.doi(o.nam, o.thang, o.ngay) : { nam: o.nam };
  const quaiName = tinhQuaiMenh(al.nam || o.nam, o.gioiTinh);
  const fQuai = F.batTrachPhongThuy.quaiMenh[quaiName] || Object.values(F.batTrachPhongThuy.quaiMenh)[0];

  const daiVans = rTT.daiVan || [];
  const dvHienTaiIdx = daiVans.findIndex(d => o.namXet >= d.tuNam && o.namXet <= d.denNam);
  const sc2027 = scoreHanh('Hỏa', 'Thổ', hySet, kySet);
  const key2027 = sc2027 > 0 ? 'thuan' : (sc2027 < 0 ? 'cuCo' : 'danXen');

  const truStr = rTT.tru.map(t => t.ten + ': ' + t.canChi).join(' · ');
  const fNC = F.banMenh.nhatChu[nc];
  const fCT = F.banMenh.chinhTinhMenh[chinhTinhKey];
  const fSN = F.suNghiepTaiChinh.nhomCachCuc[mtqNhom];
  const fPT = F.tinhCamGiaDao.phuTheNhom[ptNhom];

  const chapters = [];
  const addChapter = (id, title, bodyLines) => { chapters.push({ id, title, text: bodyLines.join('\n') }); };

  // MỞ ĐẦU
  addChapter('mo-dau', 'Mở đầu', [
    '# BÁO CÁO LUẬN SÂU TOÀN DIỆN (PHIÊN BẢN 2) – ' + (person.hoTen || 'BẠN').toUpperCase(),
    '',
    '*Vận lành an nhiên (vanlanhannhien.com) · Kim chỉ nam: "Tri mệnh tùy duyên, thuận thiên hành thiện"*',
    '',
    '---',
    '',
    '## Mở đầu: Hồ sơ Lá số Đa hệ & Tóm tắt trong 30 giây',
    '',
    '| Thông tin | Giá trị tính từ bộ máy Vận lành an nhiên |',
    '|---|---|',
    '| **Họ và tên** | ' + (person.hoTen || 'Người xem') + ' (' + (o.gioiTinh === 'nu' ? 'Nữ' : 'Nam') + ') |',
    '| **Ngày giờ sinh dương lịch** | ' + String(o.ngay).padStart(2, '0') + '/' + String(o.thang).padStart(2, '0') + '/' + o.nam + ' · ' + String(o.gio).padStart(2, '0') + ':' + String(o.phut).padStart(2, '0') + ' |',
    '| **Tứ Trụ (4 trụ Can Chi)** | ' + truStr + ' |',
    '| **Nhật chủ & Trạng thái** | **' + fNC.tenDayDu + '** · **' + rTT.vuongSuy.ketLuan + '** (phe ta ' + rTT.vuongSuy.tyLePheTa + '%) · ' + (rTT.cachCuc && rTT.cachCuc.cach ? rTT.cachCuc.cach : 'Chính cách') + ' |',
    '| **Ngũ hành Hỷ – Kỵ** | Hỷ hành (nâng đỡ): **' + hyHanh.join(', ') + '** · Kỵ hành (cần tiết chế): ' + (kyHanh.join(', ') || 'Chưa phân hóa rõ') + ' |',
    '| **Tử Vi (phái ' + rTV.phaiTuHoa + ')** | ' + rTV.cuc + ' · Mệnh: **' + (menhSao.join(', ') || 'Vô Chính Diệu') + '** · Quan Lộc: **' + (quanSao.join(', ') || 'Vô Chính Diệu') + '** · Tài Bạch: **' + (taiSao.join(', ') || 'Vô Chính Diệu') + '** · Phu Thê: **' + (phuTheSao.join(', ') || 'Vô Chính Diệu') + '** |',
    '| **Phong thủy Bát Trạch** | Quái **' + quaiName + '** (' + fQuai.nhom + ', hành ' + fQuai.hanh + ') |',
    '| **Chiêm tinh Phương Tây** | Mặt Trời **' + mt.cung + '** (' + mt.nguyenTo + ') · Mặt Trăng **' + mtr.cung + '** (' + mtr.nguyenTo + ') |',
    '| **Thần số học** | Đường đời **' + rTS.lifePath + '** · Ngày sinh ' + rTS.birthday + (rTS.expression ? ' · Biểu đạt ' + rTS.expression + ' · Linh hồn ' + rTS.soulUrge : '') + ' · Năm cá nhân 2027: **' + personalYear(o.ngay, o.thang, 2027) + '** |',
    '',
    '**Điểm cốt lõi trong 30 giây:** Bạn mang khí chất của **' + fNC.tenDayDu + '** ở thế **' + rTT.vuongSuy.ketLuan.toLowerCase() + '**, kết hợp cung Mệnh Tử Vi có **' + (menhSao.join(', ') || 'Vô Chính Diệu') + '** và Quái mệnh **' + quaiName + ' (' + fQuai.nhom + ')**. Hành nâng đỡ lá số mạnh nhất là **' + hyHanh.join(' và ') + '**. Mười chương dưới đây mở trọn bức tranh từ 4 trụ Tứ Trụ, đủ 12 cung Tử Vi, sự nghiệp – tài chính, tương hợp bạn đời & cộng sự, dưỡng sinh & Bát Trạch, 5 hành tinh Phương Tây & Thần số học, cho tới Đại vận 10 năm, Tiểu vận từng năm 2027–2036, Lịch 12 tháng 2027 và Lộ trình 90 ngày.',
    '',
    '---'
  ]);

  // CHƯƠNG 1
  const ch1 = [
    '## Chương 1: Tổng quan Bản mệnh sâu & Giải mã 4 trụ Tứ Trụ',
    '',
    '*' + fNC.moDau + '*',
    '',
    '### 1.1. Nền tảng Nhật chủ ' + nc + ' (' + rTT.vuongSuy.ketLuan + ')',
    '', fNC.banChat, '', fNC[vnKey], '',
    '### 1.2. Chính tinh thủ Mệnh trong Tử Vi: ' + (menhSao.join(', ') || 'Vô Chính Diệu'),
    '', '*' + fCT.moDau + '*', '', fCT.moTa, '', fCT.matCanGiu, '',
    '### 1.3. Giao thoa cốt lõi giữa Tứ Trụ và Tử Vi',
    '', F.banMenh.giaoThoaVuongNhuoc[giaoThoaKey], '',
    '### 1.4. Giải mã chi tiết 4 trụ Tứ Trụ (Năm – Tháng – Ngày – Giờ)',
    '', '*' + F.bonTru.moDau + '*', ''
  ];
  for (const t of rTT.tru) {
    const naHanh = napAmToHanh(t.napAm);
    const tcStr = (t.tangCan || []).map(x => x.can + ' (' + x.hanh + ' – ' + x.thapThan + ')').join(', ');
    const ttDesc = F.bonTru.thapThanChiTiet[t.thapThanCan] || '';
    ch1.push('**Trụ ' + t.ten + ' – ' + t.canChi + ' (Nạp âm: ' + (window.EMI_V355 ? window.EMI_V355.tenMenh(t.napAm) : t.napAm) + ' · Thiên can: ' + t.thapThanCan + ')**');
    ch1.push('- *Vai trò trụ:* ' + (F.bonTru.yNghiaTru[t.ten] || ''));
    ch1.push('- *Ý nghĩa Thập thần & Nạp âm:* ' + ttDesc + ' ' + (F.bonTru.napAmHanh[naHanh] || ''));
    ch1.push('- *Tàng can ẩn bên trong địa chi ' + t.chi + ':* ' + (tcStr || 'Bản khí thuần') + ' – đây là lớp năng lực tiềm ẩn thể hiện rõ nhất khi gặp đúng thời vận hoặc môi trường kích hoạt.');
    ch1.push('');
  }
  ch1.push('**Đọng lại sau Chương 1:** ' + fNC.ket, '', '---');
  addChapter('chuong-1', 'Chương 1', ch1);

  // CHƯƠNG 2
  const ch2 = [
    '## Chương 2: Bản đồ 12 cung Tử Vi – Bức tranh toàn cảnh cuộc đời',
    '', '*' + F.muoiHaiCung.moDau + '*', ''
  ];
  const cungOrder = ['Mệnh', 'Phụ Mẫu', 'Phúc Đức', 'Điền Trạch', 'Quan Lộc', 'Nô Bộc', 'Thiên Di', 'Tật Ách', 'Tài Bạch', 'Tử Nữ', 'Phu Thê', 'Huynh Đệ'];
  for (const tenC of cungOrder) {
    const c = getCung(tenC);
    const metaC = F.muoiHaiCung.cungMeta[tenC];
    const ct = saoNames(c);
    const pt = phuNames(c);
    const gKey = nhomCungKey(ct);
    const fG = F.muoiHaiCung.nhomTheoCung[gKey];
    const dhStr = Array.isArray(c.daiHan) ? (' · Đại hạn tuổi ' + c.daiHan[0] + '–' + c.daiHan[1]) : '';
    const primaryStar = ct[0] && F.banMenh.chinhTinhMenh[ct[0]] ? F.banMenh.chinhTinhMenh[ct[0]] : null;
    const starColor = primaryStar ? primaryStar.moDau : 'Cung không có chính tinh tọa thủ nên đặc biệt linh hoạt, chịu ảnh hưởng mạnh từ cung đối diện và môi trường bạn chủ động chọn lựa.';
    ch2.push('### ' + metaC.tenHienThi + ' [' + (c.canChi || c.chi || '') + dhStr + ']');
    ch2.push('- **Sao tọa thủ:** Chính tinh **' + (ct.join(', ') || 'Vô Chính Diệu') + '**' + (pt.length ? ' · Phụ tinh nổi bật: ' + pt.join(', ') : '') + '.');
    ch2.push('- **Ý nghĩa cung & Sắc thái sao:** ' + metaC.vaiTro + ' Khí chất của **' + (ct.join(' – ') || 'Vô Chính Diệu') + '** tại cung này gợi mở: *' + starColor + '*');
    ch2.push('- **Gợi ý ứng dụng:** Ở phương diện ' + tenC.toLowerCase().replace('tật ách', 'dưỡng sinh và điều tiết áp lực') + ', cấu trúc lá số của bạn ' + fG.sacThai + '. ' + fG.loiKhuyen);
    ch2.push('');
  }
  ch2.push('**Đọng lại sau Chương 2:** Đọc đủ 12 cung giúp bạn thấy mọi mảnh ghép đời sống đều nối liền với nhau – nuôi tốt cung Phúc Đức và giữ ấm gia đạo sẽ tự khắc nâng đỡ cho cả Quan Lộc lẫn Tài Bạch.', '', '---');
  addChapter('chuong-2', 'Chương 2', ch2);

  // CHƯƠNG 3
  const ch3 = [
    '## Chương 3: Sự nghiệp, Năng lực lõi & Cách tạo dựng Tài chính',
    '', '*' + fSN.moDau + '*', '',
    '### 3.1. Vai trò và môi trường giúp bạn phát huy tốt nhất',
    '', fSN.vaiTro, '', fSN.moiTruong, '',
    '### 3.2. Hướng ngành nghề và thói quen làm việc theo hành nâng đỡ (' + hyHanh.join(', ') + ')', ''
  ];
  for (const h of hyHanh.slice(0, 2)) {
    if (F.suNghiepTaiChinh.dungThanHanh[h]) { ch3.push(F.suNghiepTaiChinh.dungThanHanh[h], ''); }
  }
  ch3.push(
    '### 3.3. Tâm lý tài chính và nguyên tắc giữ thành quả',
    '', F.suNghiepTaiChinh.taiChinhVuongNhuoc[vnKey], '',
    '*Lưu ý: Các gợi ý trên giúp bạn hiểu phong cách quản trị tài chính cá nhân, không phải lời khuyên đầu tư tài chính hay kêu gọi giao dịch cụ thể.*',
    '', '**Đọng lại sau Chương 3:** Sự nghiệp bền vững bắt đầu khi bạn đặt đúng sở trường của mình vào một hệ thống biết nhân sức lên và giữ kỷ luật tài chính ngay cả lúc thuận lợi.', '', '---'
  );
  addChapter('chuong-3', 'Chương 3', ch3);

  // CHƯƠNG 4
  const fTH = F.tuongHopCongSu.theoHyHanh[dungThanChinh] || F.tuongHopCongSu.theoHyHanh['Thủy'];
  const ch4 = [
    '## Chương 4: Tình cảm, Gia đạo & Hồ sơ Tương hợp (Bạn đời – Cộng sự)',
    '', '*' + fPT.moDau + '*', '',
    '### 4.1. Đời sống hôn nhân qua cung Phu Thê (' + (phuTheSao.join(', ') || 'Vô Chính Diệu') + ') và Chi ngày',
    '', fPT.moTa, '', F.tinhCamGiaDao.chiNgayThapThan[chiNgayKey], '',
    '### 4.2. Cách giữ hòa khí và hóa giải lệch nhịp trong nhà',
    '', fPT.dungHoa, '',
    '### 4.3. Hồ sơ Tương hợp: Kiểu bạn đời & Kiểu cộng sự bù trừ tốt nhất cho bạn',
    '', '*' + F.tuongHopCongSu.moDau + '*', '',
    '- **Trong tình cảm – hôn nhân:** ' + fTH.banDoi,
    '- **Trong công việc – kinh doanh:** ' + fTH.congSu,
    '- **Nguyên tắc phối hợp bền lâu:** ' + F.tuongHopCongSu.phoiHopVuongNhuoc[vnKey],
    '', '**Đọng lại sau Chương 4:** Người hợp nhất không phải người giống hệt bạn, mà là người bù được vào chỗ bạn dễ hao sức và cùng bạn giữ chung một chuẩn giá trị.', '', '---'
  ];
  addChapter('chuong-4', 'Chương 4', ch4);

  // CHƯƠNG 5
  const fUD = F.batTrachPhongThuy.ungDungNguHanh[dungThanChinh] || F.batTrachPhongThuy.ungDungNguHanh['Thủy'];
  const ch5 = [
    '## Chương 5: Sức khỏe Dưỡng sinh & Phong thủy Bát Trạch Cá nhân',
    '', '*' + F.sucKhoeNhipSong.moDau + '*', '',
    'Tỷ lệ phân bố ngũ hành trên lá số: ' + sortedLuc.map(([h, v]) => '**' + h + '** ' + pct(v) + '%').join(' · ') + '. Hành nổi trội nhất là **' + hanhDu + '** và hành ít nhất là **' + hanhThieu + '**.',
    '', '### 5.1. Điều tiết hành đang vượng (' + hanhDu + ') & Bồi đắp hành đang thiếu (' + hanhThieu + ')',
    '', F.sucKhoeNhipSong.hanhDu[hanhDu], '', F.sucKhoeNhipSong.hanhThieu[hanhThieu], '',
    '*' + F.sucKhoeNhipSong.luuY + '*', '',
    '### 5.2. Phong thủy Bát Trạch cá nhân: Quái ' + quaiName + ' (' + fQuai.nhom + ')',
    '', '*' + F.batTrachPhongThuy.moDau + '*', '',
    fQuai.moTa,
    '', '- **Bốn hướng thuận theo Bát Trạch:** ' + fQuai.huongTot.join(' · ') + '.',
    '- **Ứng dụng đời thường:** Ưu tiên xoay hướng bàn làm việc về hướng Sinh Khí hoặc Phục Vị để đầu óc tỉnh táo; phòng ngủ ưu tiên sự yên tĩnh, thoáng khí theo hướng Thiên Y hoặc Diên Niên (linh hoạt theo thực tế kiến trúc nhà, không cần đập phá tốn kém).',
    '- **Bảng màu sắc & chất liệu gợi ý theo hành nâng đỡ (' + dungThanChinh + '):** Tông màu phù hợp là ' + fUD.mau + '; chất liệu và không gian hợp nhịp là ' + fUD.chatLieu + '. ' + fUD.luuY,
    '', '**Đọng lại sau Chương 5:** Không gian sống gọn sạch, nhịp ăn ngủ đúng giờ và tâm thế nhẹ nhàng chính là phong thủy tốt nhất mà không món đồ nào thay thế được.', '', '---'
  ];
  addChapter('chuong-5', 'Chương 5', ch5);

  // CHƯƠNG 6
  const ch6 = [
    '## Chương 6: Góc nhìn Chiêm tinh Phương Tây & Thần số học',
    '', '*' + F.phuongTayThanSo.moDau + '*', '',
    '### 6.1. Năm hành tinh cá nhân trong Chiêm tinh Phương Tây', ''
  ];
  for (const s of tpList) {
    const mapS = F.phuongTayThanSo.hanhTinhNguyenTo[s.ten];
    const desc = (mapS && mapS[s.nguyenTo]) ? mapS[s.nguyenTo] : ('Vị trí ' + s.ten + ' ở cung ' + s.cung + ' (' + s.nguyenTo + ') góp thêm nét sắc thái riêng cho tính cách của bạn.');
    ch6.push('- **' + s.ten + ' tại ' + s.cung + ' (' + s.nguyenTo + '):** ' + desc);
  }
  const py27 = personalYear(o.ngay, o.thang, 2027);
  const py28 = personalYear(o.ngay, o.thang, 2028);
  const py29 = personalYear(o.ngay, o.thang, 2029);
  ch6.push(
    '', '### 6.2. Năm chỉ số cốt lõi & Chu kỳ Năm Cá nhân Thần số học (2027–2029)', '',
    '- **Đường đời ' + rTS.lifePath + ':** ' + lpText,
    '- **Chỉ số bổ trợ:** Ngày sinh **' + rTS.birthday + '** (năng khiếu tự nhiên dễ thấy)' + (rTS.expression ? ', Biểu đạt **' + rTS.expression + '** (cách bạn thể hiện năng lực qua công việc), Linh hồn **' + rTS.soulUrge + '** (điều khiến bạn thật sự thấy mãn nguyện bên trong) và Nhân cách **' + rTS.personality + '** (ấn tượng đầu tiên người khác cảm nhận ở bạn).' : '.'),
    '', '**Chu kỳ Năm Cá nhân 3 năm tới (Personal Year):**',
    '- **Năm 2027 – Năm Cá nhân số ' + py27 + ' (' + F.phuongTayThanSo.namCaNhan[String(py27)].ten + '):** ' + F.phuongTayThanSo.namCaNhan[String(py27)].yNghia,
    '- **Năm 2028 – Năm Cá nhân số ' + py28 + ' (' + F.phuongTayThanSo.namCaNhan[String(py28)].ten + '):** ' + F.phuongTayThanSo.namCaNhan[String(py28)].yNghia,
    '- **Năm 2029 – Năm Cá nhân số ' + py29 + ' (' + F.phuongTayThanSo.namCaNhan[String(py29)].ten + '):** ' + F.phuongTayThanSo.namCaNhan[String(py29)].yNghia,
    '', '**Đọng lại sau Chương 6:** Khi bốn hệ thống Đông và Tây cùng chỉ về một nét tính cách hay một nhịp chuyển, đó chính là tín hiệu rất đáng tin cậy để bạn ưu tiên hành động.', '', '---'
  );
  addChapter('chuong-6', 'Chương 6', ch6);

  // CHƯƠNG 7
  const ch7 = [
    '## Chương 7: Bản đồ Đại vận 10 năm – Biết thời để tiến và giữ',
    '', '*' + F.daiVan.moDau + '*', ''
  ];
  for (let i = 0; i < Math.min(7, daiVans.length); i++) {
    const dv = daiVans[i];
    const canDV = dv.canChi.split(' ')[0];
    const ttName = ctx.LuanNC.thapThan(nc, canDV);
    const ttKey = nhomThapThan(ttName);
    const dgKey = danhGiaKey(dv.danhGia);
    const ctKey = changTuoiKey(dv.tuoi);
    const fTT = F.daiVan.thapThanCan[ttKey];
    const fDG = F.daiVan.nhomDanhGia[dgKey];
    const fCTuoi = F.daiVan.changTuoi[ctKey];
    const isNow = i === dvHienTaiIdx;
    const isNext = i === dvHienTaiIdx + 1;
    const tag = isNow ? ' *(Giai đoạn hiện tại)*' : (isNext ? ' *(Chặng chuyển giao sắp tới)*' : '');
    const cungDH = cungs.find(c => Array.isArray(c.daiHan) && dv.tuoi >= c.daiHan[0] && dv.tuoi <= c.daiHan[1]);
    const dhNote = cungDH ? (' · Đối chiếu Tử Vi: Đại hạn đi qua cung **' + (cungDH.ten || cungDH.chuc) + '** (' + (saoNames(cungDH).join(', ') || 'Vô Chính Diệu') + ')') : '';
    ch7.push('### Chặng ' + (i + 1) + ': ' + dv.tuNam + '–' + dv.denNam + ' (tuổi ' + dv.tuoi + '–' + (dv.tuoi + 9) + ') – Đại vận ' + dv.canChi + tag);
    ch7.push('- **Nhịp chung:** ' + fDG.nhan + ' · **Chủ đề cốt lõi (' + ttName + '):** ' + fTT.chuDe + dhNote + '.');
    if (dv.quanHe && dv.quanHe.length) {
      ch7.push('- **Tương tác đặc biệt với lá số gốc:** ' + dv.quanHe.map(q => q.loai + ' (' + q.mo + ')').join('; ') + ' – báo hiệu những mốc chuyển đáng chú ý trong giai đoạn này.');
    }
    ch7.push('- **Phân tích:** ' + fTT.dienGiai + ' ' + fDG.chiDan + ' ' + fCTuoi);
    ch7.push('');
  }
  ch7.push('**Đọng lại sau Chương 7:** ' + F.daiVan.ket, '', '---');
  addChapter('chuong-7', 'Chương 7', ch7);

  // CHƯƠNG 8
  const natalChis = rTT.tru.map(t => ({ ten: t.ten, chi: t.chi }));
  const ch8 = [
    '## Chương 8: Tiểu vận từng năm cho 10 năm tới (2027–2036)',
    '', '*' + F.tieuVan10Nam.moDau + '*', ''
  ];
  for (let yr = 2027; yr <= 2036; yr++) {
    const cc = canChiNam(yr);
    const sc = scoreHanh(cc.hanhCan, cc.hanhChi, hySet, kySet);
    const mKey = sc > 0 ? 'tangToc' : (sc < 0 ? 'cuCo' : 'danXen');
    const fD = F.tieuVan10Nam.danhGiaNam[mKey];
    const ttY = ctx.LuanNC.thapThan(nc, cc.can);
    const ttGroup = F.daiVan.thapThanCan[nhomThapThan(ttY)];
    const py = personalYear(o.ngay, o.thang, yr);
    const rels = [];
    for (const ncItem of natalChis) {
      if (LUC_XUNG[cc.chi] === ncItem.chi) rels.push('Xung trụ ' + ncItem.ten + ' (' + cc.chi + '–' + ncItem.chi + ') – dễ có thay đổi hoặc dịch chuyển ở phương diện trụ ' + ncItem.ten);
      if (LUC_HOP[cc.chi] === ncItem.chi) rels.push('Hợp trụ ' + ncItem.ten + ' (' + cc.chi + '–' + ncItem.chi + ') – thuận kết nối, dễ gặp sự đồng thuận ở phương diện trụ ' + ncItem.ten);
    }
    ch8.push('**Năm ' + yr + ' – ' + cc.canChi + ' (' + cc.hanhCan + '/' + cc.hanhChi + ') · ' + fD.nhan + '**');
    ch8.push('- *Chủ đề năm (' + ttY + ' · Năm cá nhân Thần số ' + py + '):* ' + ttGroup.chuDe + '.');
    if (rels.length) ch8.push('- *Tương tác Địa chi với lá số gốc:* ' + rels.join('; ') + '.');
    ch8.push('- *Định hướng:* ' + fD.dinhHuong);
    ch8.push('');
  }
  ch8.push('**Đọng lại sau Chương 8:** Nhìn xa 10 năm giúp bạn không sốt ruột ở một năm chậm và biết chuẩn bị nguồn lực sớm trước khi bước vào các năm thuận đà.', '', '---');
  addChapter('chuong-8', 'Chương 8', ch8);

  // CHƯƠNG 9
  const ch9 = [
    '## Chương 9: Kế hoạch 12 tháng năm ' + F.keHoach2027.namTen + ' & Khung ngày thuận',
    '', '*' + F.keHoach2027.moDau + '*', '',
    '### 9.1. Bức tranh chung năm Đinh Mùi 2027 cho riêng lá số của bạn',
    '', F.keHoach2027.tongQuan2027[key2027], ''
  ];
  const thangList = F.keHoach2027.thang.map(t => {
    const sc = scoreHanh(t.hanhCan, t.hanhChi, hySet, kySet);
    const mode = sc > 0 ? 'tangToc' : (sc < 0 ? 'cuCo' : 'chonLoc');
    return { ...t, mode, hd: F.keHoach2027.huongDanThang[mode] };
  });
  const thuanThangs = thangList.filter(x => x.mode === 'tangToc').map(x => 'Tháng ' + x.thangAm + ' âm (' + x.canChi + ')');
  const cuCoThangs = thangList.filter(x => x.mode === 'cuCo').map(x => 'Tháng ' + x.thangAm + ' âm (' + x.canChi + ')');
  const ngayHyChi = CHI_12.filter(c => hySet.has(HANH_CHI[c])).join(', ');
  ch9.push('- **Nhóm tháng thuận đà nhất để bứt phá:** ' + (thuanThangs.length ? thuanThangs.join(', ') : 'Các tháng đan xen chọn lọc') + '.');
  ch9.push('- **Nhóm tháng nên ưu tiên củng cố, giữ chắc nền:** ' + (cuCoThangs.length ? cuCoThangs.join(', ') : 'Ít tháng ngược chiều, vẫn giữ kỷ luật đều') + '.');
  ch9.push('- **Nhịp ngày thuận trong mỗi tháng:** Khi cần chọn ngày khởi động việc quan trọng, ký kết hoặc trao đổi lớn, bạn có thể ưu tiên các ngày mang Địa chi thuộc hành nâng đỡ (**' + hyHanh.join(', ') + '** – tức các ngày **' + ngayHyChi + '** trên tab Lịch vạn niên / Chọn ngày), kết hợp đối chiếu lịch thực tế của bản thân.');
  ch9.push('', '### 9.2. Lịch hành động chi tiết 12 tháng năm 2027', '');
  for (const t of thangList) {
    ch9.push('**Tháng ' + t.thangAm + ' âm – ' + t.canChi + ' (' + t.hanhCan + '/' + t.hanhChi + ', dương lịch ' + t.mocDuong + ') · ' + t.hd.nhan + '**');
    ch9.push('- *Nhịp mùa:* ' + t.mua + '.');
    ch9.push('- *Công việc:* ' + t.hd.congViec);
    ch9.push('- *Tài chính, Gia đạo & Dưỡng sinh:* ' + t.hd.taiChinh + ' ' + t.hd.nhipSong);
    ch9.push('');
  }
  ch9.push('**Đọng lại sau Chương 9:** ' + F.keHoach2027.ket, '', '---');
  addChapter('chuong-9', 'Chương 9', ch9);

  // CHƯƠNG 10
  const lt = F.hanhDong90Ngay.loTrinhTheoDungThan[dungThanChinh] || F.hanhDong90Ngay.loTrinhTheoDungThan['Thủy'];
  const ch10 = [
    '## Chương 10: Điểm mạnh, Điểm cần rèn, Lộ trình 90 ngày & Từ điển bỏ túi',
    '', '*' + F.hanhDong90Ngay.moDau + '*', '',
    '### 10.1. Ba điểm mạnh cốt lõi cần khai thác tối đa',
    '1. **Bản sắc Nhật chủ ' + nc + ':** ' + fNC.tenDayDu + ' – mang lại khí chất riêng khó trộn lẫn trong cách bạn định hướng cuộc đời.',
    '2. **Năng lực hành động từ Tử Vi (' + (menhSao.join(', ') || 'Vô Chính Diệu') + ' – ' + (quanSao.join(', ') || 'Vô Chính Diệu') + '):** giúp bạn tạo giá trị rõ rệt khi đặt đúng môi trường phù hợp.',
    '3. **Đòn bẩy cân bằng từ Hỷ hành (' + hyHanh.join(', ') + '):** càng gắn công việc, cộng sự và thói quen sống với các yếu tố này, kết quả càng nhẹ nhàng và bền vững.',
    '', '### 10.2. Ba điểm mù cần giữ nhịp để tránh hao lực',
    '1. **Tránh để hành đang dư (' + hanhDu + ' – ' + pct(sortedLuc[0][1]) + '%) chi phối phản ứng lúc áp lực:** khi thấy mình nóng vội hoặc căng cứng, hãy dừng lại 10 phút trước khi ra quyết định.',
    '2. **Không tự gánh mọi khâu một mình:** ' + (isVuong ? 'dù nội lực tốt, ôm đồm quá nhiều sẽ làm giảm chất lượng những việc thật sự quan trọng.' : 'vì Nhật chủ ở thế thân nhược, hệ thống công cụ, quy trình gọn và cộng sự tin cậy là cánh tay nối dài bắt buộc để bạn đi xa.'),
    '3. **Tôn trọng nhịp thời gian:** dùng các tháng thuận của năm 2027 và các năm thuận trong chu kỳ 2027–2036 để mở rộng, dùng các giai đoạn củng cố để hoàn thiện nền tảng thay vì cố ép kết quả ngược gió.',
    '', '### 10.3. Lộ trình thực hành 30 – 60 – 90 ngày (không tốn tiền, làm được ngay)', '',
    '- **Mốc 30 ngày:** ' + lt.ngay30,
    '- **Mốc 60 ngày:** ' + lt.ngay60,
    '- **Mốc 90 ngày:** ' + lt.ngay90,
    '', '### 10.4. Từ điển thuật ngữ bỏ túi', ''
  ];
  for (const item of F.tuDienThuatNgu) {
    ch10.push('- **' + item.thuatNgu + ':** ' + item.giaiThich);
  }
  ch10.push(
    '', '### Lời kết', '', F.hanhDong90Ngay.loiKet, '', '---', '',
    '<small>',
    '**Nguồn sách tham khảo:** ' + F.nguonSach.join(' ') + '  ',
    '*Nội dung mang tính tham khảo văn hóa và tự nhận thức, không thay thế tư vấn y tế, pháp lý hay tài chính.*',
    '</small>'
  );
  addChapter('chuong-10', 'Chương 10', ch10);

  const wc = (s) => (s || '').trim().split(/\s+/).filter(Boolean).length;
  const markdown = chapters.map(c => c.text).join('\n\n');
  const words = wc(markdown);
  const chapterWords = Object.fromEntries(chapters.map(c => [c.id, wc(c.text)]));
  return { markdown, words, chapterWords, meta: { nc, vuongSuy: rTT.vuongSuy.ketLuan, hyHanh, menhSao, quanSao, taiSao, phuTheSao, quaiName, hanhDu, hanhThieu, sun: mt.cung, lifePath: rTS.lifePath, py2027: py27 } };
}


  function esc(s) {
    return String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  }
  function noiDong(s) {
    return esc(s).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>').replace(/\*(.+?)\*/g, '<i>$1</i>');
  }
  function veMarkdown(md) {
    const lines = String(md || '').split('\n');
    const out = [];
    let bang = [];
    const xaBang = () => {
      if (!bang.length) return;
      const rows = bang.filter((r) => !/^\|\s*-+/.test(r));
      out.push('<div class="scroll"><table>' + rows.map((r, i) => {
        const cells = r.split('|').slice(1, -1).map((c) => c.trim());
        const tag = i === 0 ? 'th' : 'td';
        return '<tr>' + cells.map((c) => '<' + tag + '>' + noiDong(c) + '</' + tag + '>').join('') + '</tr>';
      }).join('') + '</table></div>');
      bang = [];
    };
    for (const raw of lines) {
      const line = raw.replace(/\s+$/,'');
      if (line.startsWith('|')) { bang.push(line); continue; }
      xaBang();
      if (!line.trim() || line.trim() === '---') continue;
      if (line.startsWith('# ')) out.push('<h3>' + noiDong(line.slice(2)) + '</h3>');
      else if (line.startsWith('## ')) out.push('<h3>' + noiDong(line.slice(3)) + '</h3>');
      else if (line.startsWith('### ')) out.push('<h4>' + noiDong(line.slice(4)) + '</h4>');
      else if (line.startsWith('- ')) out.push('<p>' + noiDong(line.slice(2)) + '</p>');
      else if (/^\d+\.\s/.test(line)) out.push('<p>' + noiDong(line) + '</p>');
      else out.push('<p' + (/Nguồn sách|tham khảo văn hóa/.test(line) ? ' class="dan-cuoi"' : '') + '>' + noiDong(line.replace(/<\/?small>/g, '')) + '</p>');
    }
    xaBang();
    return out.join('');
  }
  function htmlBaoCao(person) {
    const F = root.LUAN_SAU_FRAGMENTS;
    if (!F) return '<p class="ref">Chưa nạp được nội dung luận sâu.</p>';
    const r = composeReport(person, F);
    const md = r.markdown || '';
    if (/undefined|NaN/.test(md)) throw new Error('Bài luận sâu còn chỗ chưa tính được');
    return '<div class="the luan-sau-day"><h3>Báo cáo toàn diện</h3><p class="ref">Mười chương dưới đây bổ sung cho phần luận hiện có. Lời văn dựa trên lá số vừa lập, để tham khảo và hiểu mình.</p>' + veMarkdown(md) + '</div>';
  }
  root.LuanSauV35 = { composeReport, htmlBaoCao, veMarkdown };
})(typeof self !== 'undefined' ? self : this);
