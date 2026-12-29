/* LUẬN GIẢI v0.1 (24/12/2026) – biến kết quả tính toán thành lời luận đọc được, mỗi đoạn có nguồn.
 * Tứ Trụ: Thiên can luận (Trích Thiên Tủy – nguyên văn Hán Việt + diễn giải AI), cách cục (TBCT), hỷ kỵ, vận trình.
 * Tử Vi: cung Mệnh theo Thái Thứ Lang – Tử Vi Đẩu Số Tân Biên phần 4 (lọc theo độ sáng, giới tính; ẩn lời đoán bệnh tật, tai họa). */
if (typeof L_ === 'undefined' && typeof require === 'function') require('./loi.js');
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory(require('./luan_data.json'));
  else root.Luan = factory(root.LUAN_DATA);
})(typeof self !== 'undefined' ? self : this, function (D) {
  // Ý nghĩa cách khi thành (TBCT Ch.31–48 – mức khái quát; phú/quý là cách nói của sách, hiểu là thiên hướng)
  const CACH = {
    'Chính Quan': [L_('luan.cach.chinh-quan.chinh-quan-cach'), L_('luan.cach.chinh-quan.chinh-quan-cach~2'), 'TBCT – phần luận các cách (Ch.31–48); TT02.03'],
    'Tài': ['Tài cách', L_('luan.cach.tai.tai-cach'), 'TBCT – phần luận các cách (Ch.31–48); TT02.03'],
    'Ấn': ['Ấn cách', L_('luan.cach.an.an-cach'), 'TBCT – phần luận các cách (Ch.31–48); TT02.03'],
    'Thực Thần': [L_('luan.cach.thuc-than.thuc-than-cach'), L_('luan.cach.thuc-than.thuc-than-cach~2'), 'TBCT – phần luận các cách (Ch.31–48); TT02.03'],
    'Thất Sát': [L_('luan.cach.that-sat.that-sat-cach'), L_('luan.cach.that-sat.that-sat-cach~2'), 'TBCT – phần luận các cách (Ch.31–48); TT02.03'],
    'Thương Quan': [L_('luan.cach.thuong-quan.thuong-quan-cach'), L_('luan.cach.thuong-quan.thuong-quan-cach~2'), 'TBCT – phần luận các cách (Ch.31–48); TT02.03'],
    'Dương Nhận': [L_('luan.cach.duong-nhan.duong-nhan-cach'), L_('luan.cach.duong-nhan.duong-nhan-cach~2'), 'TBCT – phần luận các cách (Ch.31–48); TT02.03'],
    'Kiến Lộc': [L_('luan.cach.kien-loc.kien-loc-nguyet-kiep-cach'), L_('luan.cach.kien-loc.kien-loc-nguyet-kiep-cach~2'), 'TBCT – phần luận các cách (Ch.31–48); TT02.02'],
    'Nguyệt Kiếp': [L_('luan.cach.nguyet-kiep.kien-loc-nguyet-kiep-cach'), L_('luan.cach.nguyet-kiep.kien-loc-nguyet-kiep-cach~2'), 'TBCT – phần luận các cách (Ch.31–48); TT02.02'],
  };
  const HUONG = { Mộc: 'Đông', Hỏa: 'Nam', Thổ: 'Trung tâm', Kim: 'Tây', Thủy: 'Bắc' };
  const MAU = { Mộc: 'xanh lục', Hỏa: L_('luan.mau.hoa'), Thổ: 'vàng, nâu', Kim: 'trắng, bạc', Thủy: L_('luan.mau.thuy') };
  const NGHE = { Mộc: L_('luan.nghe.moc'), Hỏa: L_('luan.nghe.hoa'), Thổ: L_('luan.nghe.tho'), Kim: L_('luan.nghe.kim'), Thủy: L_('luan.nghe.thuy') };

  function tuTru(r) {
    const can = D.thienCan[r.nhatChu.can]; const out = [];
    out.push({ tieuDe: `Bản chất Nhật chủ ${r.nhatChu.can} ${r.nhatChu.hanh}`, nguyenVan: can.phu, doan: [can.giai], ref: `Trích Thiên Tủy – Thiên can luận, tr.${can.tr} (nguyên văn Hán Việt); diễn giải: AI tóm lược theo nguyên chú`, muc: 'B' });
    const vs = r.vuongSuy.ketLuan;
    out.push({ tieuDe: `Thế mạnh yếu: ${vs}`, doan: [r.vuongSuy.giaiThich,
      vs.startsWith('Thân nhược') ? L_('luan.tu-tru.doan') :
      vs === 'Thân vượng' ? L_('luan.tu-tru.doan~2') :
      L_('luan.tu-tru.doan~3')], ref: r.vuongSuy.ref, muc: r.vuongSuy.muc });
    const key = Object.keys(CACH).find((k) => r.cachCuc.cach.includes(k));
    if (key) { const c = CACH[key]; out.push({ tieuDe: `Cách cục: ${r.cachCuc.cach}`, doan: [c[1], r.cachCuc.dauHieu.length ? 'Lưu ý: ' + r.cachCuc.dauHieu.join('; ') + L_('luan.tu-tru.doan~4') : L_('luan.tu-tru.doan~5')], ref: c[2], muc: r.cachCuc.dauHieu.length ? 'B' : 'AI' }); }
    if (r.hyKy.hyHanh.length) {
      const h = r.hyKy.hyHanh;
      out.push({ tieuDe: `Hành có lợi: ${h.join(', ')}`, doan: [
        L_('luan.tu-tru.doan~6', r.hyKy.phuongPhap.toLowerCase(), h.join(', '), r.hyKy.kyHanh.join(', ') || '—'),
        L_('luan.tu-tru.doan~7', h.map((x) => HUONG[x]).join(', '), h.map((x) => MAU[x]).join('; '), h.map((x) => NGHE[x]).join('; ')),
        h.some((x) => x === 'Mộc' || x === 'Thổ') ? L_('luan.nghe.nong-nghiep') : '',
        r.hyKy.xungDot ? '⚠ ' + r.hyKy.xungDot : ''].filter(Boolean),
        ref: r.hyKy.ref + ' · hướng, màu theo bảng Ngũ Hành (NT01); nghề nghiệp: quy ước phổ thông hiện đại (AI)', muc: r.hyKy.muc });
    }
    const tot = r.daiVan.filter((v) => /Thuận/.test(v.danhGia)), xau = r.daiVan.filter((v) => /Nghịch/.test(v.danhGia)), bien = r.daiVan.filter((v) => v.bienCach);
    out.push({ tieuDe: L_('luan.tu-tru.tieu-de'), doan: [
      tot.length ? L_('luan.tu-tru.doan~8', tot.map((v) => `${v.canChi} (${v.tuNam}–${v.denNam}, ${v.tuoi} tuổi)`).join('; ')) : L_('luan.tu-tru.doan~9'),
      xau.length ? L_('luan.tu-tru.doan~10', xau.map((v) => `${v.canChi} (${v.tuNam}–${v.denNam})`).join('; ')) : '',
      bien.length ? L_('luan.tu-tru.doan~11', bien.map((v) => `${v.canChi} (${v.tuNam}–${v.denNam}): ${v.bienCach}`).join(' | ')) : ''].filter(Boolean),
      ref: 'TT03.04–09 (TBCT tr.128–133)', muc: 'AI' });
    const ln = r.luuNien[0];
    const dg = (x) => ({ '+': 'thuận', '−': 'nghịch', '0': 'trung tính' })[x];
    out.push({ tieuDe: `Năm ${ln.nam} (${ln.canChi})`, doan: [L_('luan.tu-tru.doan~12', dg(ln.can), dg(ln.chi), ln.quanHe ? L_('luan.tu-tru.doan~13') + ln.quanHe + '.' : '')], ref: r.luuNienRef, muc: 'AI' });
    return out;
  }

  const NHAY = /(?:^|[^\p{L}\p{M}])(?:hình khắc|con nuôi|chết|yểu|tù|bệnh|tật|tai nạn|tai họa|tai ương|mù|thương tàn|giảm thọ|non|đoản thọ|bỏ mạng|thú dữ|hỏa tai|đâm chém|tự tử|ác tử|dâm|góa|cô quả|khắc chồng|khắc vợ)(?![\p{L}\p{M}])/iu; // 25/12: chỉ khớp nguyên từ (tránh "Mùi" khớp "mù", "tùy" khớp "tù")
  // Lời hiển thị (it.loi) có thể thay bằng loi_luan.js; điều kiện chọn câu xét trên lời sách ban đầu (it.goc). Bộ lọc nhạy cảm xét cả hai.
  const goc = (it) => it.goc ?? it.loi, nhay = (it) => it.nhayCam || NHAY.test(goc(it)) || NHAY.test(it.loi);
  function tuVi(r, gioiTinh) {
    const m = r.cungMenh; const out = [];
    let sao = m.chinhTinh.length ? m.chinhTinh : []; let muon = '';
    if (!sao.length) {
      const CHI = ['Tý', 'Sửu', 'Dần', 'Mão', 'Thìn', 'Tỵ', 'Ngọ', 'Mùi', 'Thân', 'Dậu', 'Tuất', 'Hợi'];
      const ci = CHI.indexOf(m.canChi.split(' ').pop().replace('Tị', 'Tỵ'));
      const doi = r.cung.find((c) => c.canChi.split(' ').pop().replace('Tị', 'Tỵ') === CHI[(ci + 6) % 12]);
      sao = doi ? doi.chinhTinh : []; muon = doi ? L_('luan.tu-vi.muon', doi.ten) : '';
      out.push({ tieuDe: L_('luan.tu-vi.tieu-de'), doan: [L_('luan.tu-vi.doan'),
        doi && sao.length ? L_('luan.tu-vi.doan~2', doi.ten, doi.canChi, sao.map((x) => x.ten).join(', ')) : ''].filter(Boolean),
        ref: 'Thái Thứ Lang tr.42–43; phép mượn sao xung chiếu: quy ước phổ thông (AI – chưa trích trang)', muc: 'AI' });
    }
    for (const s of sao) {
      const ds = D.tuviMenh[s.ten] || [];
      const lv = (s.sang || '').toLowerCase();
      const tot = /miếu|vượng|đắc/.test(lv), ham = /hãm/.test(lv);
      let an = 0;
      const chon = ds.filter((it) => {
        if (it.gioi && it.gioi !== (gioiTinh === 'nu' ? 'nu' : 'nam')) return false;
        const head = goc(it).slice(0, 70).toLowerCase();
        const word = (lv.match(/miếu|vượng|đắc|hãm|bình/) || [''])[0];
        const okLv = word ? head.includes(word) && (word === 'hãm' || !/^[^,]*hãm/.test(head)) : false;
        const chung = !/miếu|vượng|đắc|hãm|bình/.test(head);
        if (!(okLv || (chung && goc(it).length < 260))) return false;
        if (nhay(it)) { an++; return false; }
        return true;
      }).slice(0, 5);
      out.push({ tieuDe: `${s.ten} ${s.sang ? '(' + s.sang + ')' : ''}${s.hoa ? ' hóa ' + s.hoa : ''}${muon || ' thủ Mệnh'}`, doan: chon.length ? chon.map((it) => it.loi + ` [tr.${it.tr}]`) : [L_('luan.tu-vi.doan~3')],
        an, ref: 'Thái Thứ Lang – Tử Vi Đẩu Số Tân Biên, phần 4 (cung Mệnh); độ sáng: M09', muc: 'B' });
    }
    out.push({ tieuDe: 'Cách đọc', doan: [L_('luan.tu-vi.doan~4')], ref: 'TV02.03', muc: 'B' });
    return out;
  }

  // ===== TỬ VI: luận từng cung (Thái Thứ Lang phần 5–15) =====
  const TAT = { 'Tử Vi': 'Tử', 'Liêm Trinh': 'Liêm', 'Thiên Đồng': 'Đồng', 'Vũ Khúc': 'Vũ', 'Thái Dương': 'Nhật', 'Thiên Cơ': 'Cơ', 'Thiên Phủ': 'Phủ', 'Thái Âm': 'Nguyệt', 'Tham Lang': 'Tham', 'Cự Môn': 'Cự', 'Thiên Tướng': 'Tướng', 'Thiên Lương': 'Lương', 'Thất Sát': 'Sát', 'Phá Quân': 'Phá' };
  const chiCua = (c) => c.canChi.split(' ').pop().replace('Tị', 'Tỵ');
  function chonLoi(ds, sao, chi, khac) {
    const ten = khac.map((x) => TAT[x]);
    const hop = (dk) => {
      const d = dk.replace('Tị', 'Tỵ');
      const dongCung = /đồng cung/.test(d);
      if (dongCung) return ten.length > 0 && ten.some((t) => new RegExp('(^|[ ,])' + t + '([ ,]|$)').test(d.split('đồng cung')[0])) && (!/tại/.test(d) || d.includes(chi));
      if (/Đơn thủ/.test(d)) return ten.length === 0 && (!/tại/.test(d) || d.includes(chi));
      if (/tại|Tý|Sửu|Dần|Mão|Thìn|Tỵ|Ngọ|Mùi|Thân|Dậu|Tuất|Hợi/.test(d)) return d.includes(chi) && !/Tuần|Triệt|Kình|Đà|Hỏa|Linh|Không|Kiếp|Kỵ|Hình|gặp|Gặp/.test(d);
      return false;
    };
    let an = 0;
    const kq = ds.filter((it) => { if (!hop(it.dk)) return false; if (nhay(it)) { an++; return false; } return true; });
    return { kq: kq.slice(0, 3), an };
  }
  function tuViCung(r, tenCung) {
    const c = r.cung.find((x) => x.ten === tenCung); if (!c) return null;
    const data = (D.tuviCung || {})[tenCung]; if (!data) return null;
    const chi = chiCua(c); let sao = c.chinhTinh.map((x) => x.ten), muon = '';
    if (!sao.length) { const CHI = ['Tý', 'Sửu', 'Dần', 'Mão', 'Thìn', 'Tỵ', 'Ngọ', 'Mùi', 'Thân', 'Dậu', 'Tuất', 'Hợi']; const d = r.cung.find((x) => chiCua(x) === CHI[(CHI.indexOf(chi) + 6) % 12]); sao = d ? d.chinhTinh.map((x) => x.ten) : []; muon = d ? L_('luan.tu-vi-cung.muon', d.ten) : ''; }
    const doan = []; let an = 0;
    // Không phán số con, số anh chị em, giới tính con (nguyên tắc an toàn): bỏ các câu có số lượng người
    const SO_NGUOI = /(một|hai|ba|bốn|năm|sáu|bảy|tám|chín|mười|\d+)\s*(người|con|trai|gái|anh|chị|em|lần)|nhiều con|ít con|không con|hiếm con|sinh đôi|con trai|con gái|có con|khó nuôi/i;
    for (const s of sao) { const { kq, an: a } = chonLoi(data[s] || [], s, chi, sao.filter((x) => x !== s)); an += a; kq.forEach((it) => { if (/Tử Nữ|Huynh Đệ/.test(tenCung) && (SO_NGUOI.test(goc(it)) || SO_NGUOI.test(it.loi))) { an++; return; } doan.push(`${s} – ${it.dk}: ${it.loi} [tr.${it.tr}]`); }); }
    const hoa = c.chinhTinh.filter((x) => x.hoa).map((x) => `${x.ten} hóa ${x.hoa}`).concat(c.phuTinh.filter((x) => /\((Lộc|Quyền|Khoa|Kỵ)\)/.test(x)));
    const sat = c.phuTinh.filter((x) => SAT.some((t) => x.startsWith(t)));
    return { cung: tenCung + muon, ten: tenCung, chi, sao, doan, an, hoa, sat, sang: c.chinhTinh.map((x) => x.sang || '') };
  }
  const SAT = ['Kình Dương', 'Đà La', 'Hỏa Tinh', 'Linh Tinh', 'Địa Không', 'Địa Kiếp'];

  // ===== TỨ TRỤ: luận theo lĩnh vực =====
  const SINH2 = { Mộc: 'Hỏa', Hỏa: 'Thổ', Thổ: 'Kim', Kim: 'Thủy', Thủy: 'Mộc' }, KHAC2 = { Mộc: 'Thổ', Thổ: 'Thủy', Thủy: 'Hỏa', Hỏa: 'Kim', Kim: 'Mộc' };
  const nhom = (tt) => (/Tỷ|Kiếp/.test(tt) ? 'Tỷ Kiếp' : /Thực|Thương/.test(tt) ? 'Thực Thương' : /Tài/.test(tt) ? 'Tài' : /Sát|Quan/.test(tt) ? 'Quan Sát' : /Ấn/.test(tt) ? 'Ấn' : '');
  function demThan(r) {
    const d = {}; const add = (n, w, vt) => { if (!n) return; d[n] = d[n] || { luc: 0, thau: [], tang: [] }; d[n].luc += w; (w >= 1 ? d[n].thau : d[n].tang).push(vt); };
    r.tru.forEach((t, i) => { if (i !== 2) add(nhom(t.thapThanCan), 1, 'can ' + t.ten.toLowerCase()); t.tangCan.forEach((c, j) => add(nhom(c.thapThan), [0.6, 0.3, 0.2][j], 'chi ' + t.ten.toLowerCase())); });
    return d;
  }
  function tuTruLinhVuc(r, gioiTinh) {
    const H = r.nhatChu.hanh; const hanhNhom = { 'Tỷ Kiếp': H, 'Ấn': Object.keys(SINH2).find((k) => SINH2[k] === H), 'Thực Thương': SINH2[H], 'Tài': KHAC2[H], 'Quan Sát': Object.keys(KHAC2).find((k) => KHAC2[k] === H) };
    const hy = (n) => (r.hyKy.hyHanh.includes(hanhNhom[n]) ? 'hỷ' : r.hyKy.kyHanh.includes(hanhNhom[n]) ? 'kỵ' : 'trung tính');
    const d = demThan(r); const co = (n) => d[n] && d[n].luc >= 0.5; const mo = (n) => d[n] ? (d[n].thau.length ? 'thấu ở ' + [...new Set(d[n].thau)].join(', ') : 'ẩn ở ' + [...new Set(d[n].tang)].join(', ')) : 'không có';
    const sig = (n) => (hy(n) === 'hỷ' ? 1 : hy(n) === 'kỵ' ? -1 : 0) * (co(n) ? 1 : 0.5);
    const out = {};
    out['su-nghiep'] = { diem: sig('Quan Sát') + 0.5 * sig('Ấn'), doan: [L_('luan.tu-tru-linh-vuc.doan', mo('Quan Sát'), hy('Quan Sát'), mo('Ấn'), hy('Ấn')),
      hy('Quan Sát') === 'hỷ' ? L_('luan.tu-tru-linh-vuc.doan~2') : hy('Quan Sát') === 'kỵ' ? L_('luan.tu-tru-linh-vuc.doan~3') : L_('luan.tu-tru-linh-vuc.doan~4')], ref: 'TT01.01, TT01.09; LN01 §4 – nhóm thần theo lĩnh vực; ngưỡng do AI', muc: 'AI' };
    out['tai-loc'] = { diem: sig('Tài') + 0.5 * sig('Thực Thương') - (co('Tỷ Kiếp') && hy('Tỷ Kiếp') === 'kỵ' ? 0.5 : 0), doan: [L_('luan.tu-tru-linh-vuc.doan~5', mo('Tài'), hy('Tài'), mo('Thực Thương'), hy('Thực Thương'), mo('Tỷ Kiếp')),
      hy('Tài') === 'hỷ' ? (co('Tài') ? L_('luan.tu-tru-linh-vuc.doan~6') : L_('luan.tu-tru-linh-vuc.doan~7')) : hy('Tài') === 'kỵ' ? L_('luan.tu-tru-linh-vuc.doan~8') : L_('luan.tu-tru-linh-vuc.doan~9'),
      co('Tỷ Kiếp') && hy('Tỷ Kiếp') === 'kỵ' ? L_('luan.tu-tru-linh-vuc.doan~10') : ''].filter(Boolean), ref: 'TT02.03 (TBCT tr.69–71); TT01.09', muc: 'AI' };
    const ngay = r.tru[2]; const banKhiNgay = ngay.tangCan[0];
    const sao = gioiTinh === 'nu' ? 'Quan Sát' : 'Tài';
    out['hon-nhan'] = { diem: (r.hyKy.hyHanh.includes(banKhiNgay.hanh) ? 1 : r.hyKy.kyHanh.includes(banKhiNgay.hanh) ? -1 : 0) + 0.5 * sig(sao), doan: [L_('luan.tu-tru-linh-vuc.doan~11', ngay.chi, banKhiNgay.thapThan, banKhiNgay.hanh, r.hyKy.hyHanh.includes(banKhiNgay.hanh) ? L_('luan.tu-tru-linh-vuc.doan~12') : r.hyKy.kyHanh.includes(banKhiNgay.hanh) ? L_('luan.tu-tru-linh-vuc.doan~13') : 'trung tính', gioiTinh === 'nu' ? L_('luan.tu-tru-linh-vuc.doan~14') : L_('luan.tu-tru-linh-vuc.doan~15'), mo(sao), hy(sao)),
      L_('luan.tu-tru-linh-vuc.doan~16')], ref: 'TBCT Ch.24 tr.125 (luận thê tử)', muc: 'B' };
    const con = gioiTinh === 'nu' ? 'Thực Thương' : 'Quan Sát';
    out['gia-dao'] = { diem: 0.5 * sig(con), doan: [L_('luan.tu-tru-linh-vuc.doan~17', r.tru[3].canChi, r.tru[3].thapThanCan, gioiTinh === 'nu' ? L_('luan.tu-tru-linh-vuc.doan~18') : L_('luan.tu-tru-linh-vuc.doan~19'), mo(con), hy(con), r.tru[0].canChi)], ref: 'TBCT Ch.24 tr.125–128', muc: 'B' };
    out['hoc-hanh'] = { diem: sig('Ấn') + 0.5 * sig('Thực Thương'), doan: [L_('luan.tu-tru-linh-vuc.doan~20', mo('Ấn'), hy('Ấn'), mo('Thực Thương'), hy('Thực Thương')), hy('Ấn') === 'hỷ' ? L_('luan.tu-tru-linh-vuc.doan~21') : L_('luan.tu-tru-linh-vuc.doan~22')], ref: 'TT01.01; LN01 §4', muc: 'AI' };
    out['nha-cua'] = { diem: 0, doan: [L_('luan.tu-tru-linh-vuc.doan~23', r.hyKy.hyHanh.map((x) => HUONG[x]).join(', ') || L_('luan.tu-tru-linh-vuc.doan~24'))], ref: 'NT01 (Ngũ Hành – phương vị); CN01', muc: 'AI' };
    return out;
  }

  // ===== TỔNG QUAN HỢP THAM =====
  const LV = { 'su-nghiep': [L_('luan.lv.su-nghiep.su-nghiep-cong-danh'), ['Quan Lộc']], 'tai-loc': ['Tài lộc', ['Tài Bạch', 'Điền Trạch']], 'hon-nhan': ['Hôn nhân', ['Phu Thê']], 'gia-dao': [L_('luan.lv.gia-dao.gia-dao-con-cai'), ['Tử Nữ', 'Phụ Mẫu', 'Huynh Đệ']], 'hoc-hanh': ['Học hành', ['Quan Lộc', 'Phụ Mẫu']], 'nha-cua': ['Nhà cửa', ['Điền Trạch']] };
  function diemTuVi(c) { if (!c) return 0; let d = 0; c.hoa.forEach((h) => { d += /Kỵ/.test(h) ? -1 : 1; }); d -= 0.5 * c.sat.length; c.sang.forEach((x) => { d += /Miếu|Vượng|Đắc/.test(x) ? 0.5 : /Hãm/.test(x) ? -0.5 : 0; }); return d; }
  const dau = (x) => (x > 0.4 ? '+' : x < -0.4 ? '−' : '0');
  function tongQuan(rTT, rTV, gioiTinh, tayPhuong) {
    const tt = tuTruLinhVuc(rTT, gioiTinh); const ketQua = [];
    for (const [k, [ten, cungs]] of Object.entries(LV)) {
      const tv = cungs.map((c) => tuViCung(rTV, c)).filter(Boolean);
      const dTV = tv.reduce((a, c) => a + diemTuVi(c), 0) / Math.max(1, tv.length);
      const s1 = dau(tt[k].diem), s2 = dau(dTV);
      const muc = s1 === s2 ? (s1 === '0' ? 'B1' : 'A') : (s1 === '0' || s2 === '0') ? 'B' : 'C';
      const nghia = { A: s1 === '+' ? L_('luan.tong-quan.nghia.a') : L_('luan.tong-quan.nghia.a~2'), B: ((s1 + s2).includes('+') ? L_('luan.tong-quan.nghia.b') : L_('luan.tong-quan.nghia.b~2')) + L_('luan.tong-quan.nghia.b~3'), B1: L_('luan.tong-quan.nghia.b1'), C: L_('luan.tong-quan.nghia.c') }[muc];
      ketQua.push({ key: k, ten, muc, nghia, tuTru: { dau: s1, ...tt[k] }, tuVi: { dau: s2, cung: tv } });
    }
    const tot = ketQua.filter((x) => x.muc === 'A' && x.tuTru.dau === '+').map((x) => x.ten), canhBao = ketQua.filter((x) => x.tuTru.dau === '−' && x.tuVi.dau === '−').map((x) => x.ten), bat = ketQua.filter((x) => x.muc === 'C').map((x) => x.ten);
    const tq = [L_('luan.tong-quan.tq', rTT.nhatChu.can, rTT.nhatChu.hanh, rTT.vuongSuy.ketLuan.toLowerCase(), rTT.cachCuc.cach, rTV.cungMenh.chinhTinh.map((s) => s.ten + (s.sang ? ' ' + s.sang.toLowerCase() : '')).join(', ') || L_('luan.tong-quan.tq~2'), rTV.cuc),
      tot.length ? L_('luan.tong-quan.tq~3', tot.join(', ')) : L_('luan.tong-quan.tq~4'),
      canhBao.length ? L_('luan.tong-quan.tq~5', canhBao.join(', ')) : '',
      bat.length ? L_('luan.tong-quan.tq~6', bat.join(', ')) : '',
      tayPhuong ? L_('luan.tong-quan.tq~7', tayPhuong.sao[0].cung, tayPhuong.sao[1].cung, tayPhuong.mocMoc ? ', cung Mọc ' + tayPhuong.mocMoc.cung : '') : ''].filter(Boolean);
    return { tongQuat: tq, linhVuc: ketQua, quyTac: L_('luan.tong-quan.quy-tac') };
  }

  // ===== VĂN PHONG: nói giảm nói tránh (áp dụng khi hiển thị; nguyên văn sách vẫn giữ để đối chiếu) =====
  const MEM = [[/hung dữ|hung hăng|hung bạo/gi, 'nóng nảy'], [/bại cách/gi, 'cách chưa trọn'], [/phá sản/gi, 'dễ hao tài'], [/phá tán|hao tán/gi, 'dễ hao hụt'], [/nghèo khổ|nghèo khó|nghèo hèn|bần hàn|bần tiện/gi, 'tài chính cần vun đắp'], [/nghèo/gi, 'eo hẹp'],
    [/khổ cực|cực khổ|khốn khổ|khốn khó/gi, 'nhiều thử thách'], [/vất vả/gi, 'cần bền bỉ'], [/lận đận/gi, 'cần kiên trì'], [/trắc trở/gi, 'có thử thách'], [/thất bại/gi, 'chưa thành'], [/hạ tiện|đê tiện|hèn kém/gi, 'khiêm tốn'],
    [/cô độc/gi, 'thích độc lập'], [/ly dị|ly hôn|bỏ nhau/gi, 'cần vun đắp tình cảm'], [/gian xảo|gian trá|gian tham|xảo trá/gi, 'tính toán quá mức'], [/xấu xa/gi, 'chưa đẹp'], [/rất xấu/gi, 'chưa thuận'], [/(^|[^\p{L}])xấu(?! hổ)(?!\p{L})/giu, '$1chưa thuận'],
    [/(^|[^\p{L}])hung(?!\p{L})/giu, '$1chưa thuận'], [/bất lợi/gi, 'chưa thuận lợi'], [/cảnh báo/gi, 'gợi ý thận trọng'], [/tai tiếng/gi, 'dễ bị hiểu lầm'], [/kiện tụng|kiện cáo/gi, 'tranh chấp giấy tờ'], [/mất của|mất tiền/gi, 'hao tài'], [/nguy hiểm/gi, 'cần cẩn trọng'], [/(^|[^\p{L}])nguy(?!\p{L})/giu, '$1cần cẩn trọng'],
    [/RẤT XẤU|XẤU/g, 'chưa thuận'], [/RẤT TỐT/g, 'rất thuận'], [/TỐT/g, 'thuận'], [/Giai đoạn nghịch/g, 'Giai đoạn nên giữ vững'], [/(^|[^\p{L}])nghịch(?!\p{L})/gu, '$1chưa thuận'], [/(^|[^\p{L}])kỵ(?!\p{L})/gu, '$1chưa hợp']];
  // Phiên 43: lời quẻ, Đại Tượng, lời hào bản dịch Ngô Tất Tố của cả 64 quẻ hiện đúng nguyên văn, không làm dịu.
  // Riêng hào 4 quẻ 54: dữ liệu dính cả lời giảng của Trình Di và Chu Hy, chỉ hiện phần dịch.
  const memNTT = (soQue, t) => { const s = t || '', i = soQue === 54 && s.startsWith('Hào Chín Tư: Em gái về nhà chồng lỗi hẹn, chậm về có thời.') ? s.indexOf('Truyện của Trình Di.') : -1; return i < 0 ? s : s.slice(0, i).trimEnd(); };
  function mem(t) { let x = t || ''; MEM.forEach(([re, v]) => { x = x.replace(re, v); }); return x; }

  // ===== KINH DỊCH: ý chính của hào/quẻ theo chữ chiêm (AI, văn phong mềm) =====
  const CHIEM = [[/元吉|大吉/, L_('luan.chiem')], [/(?:^|[^不无])吉/, L_('luan.chiem~2')], [/无咎/, L_('luan.chiem~3')], [/悔亡/, L_('luan.chiem~4')],
    [/利涉大川/, L_('luan.chiem~5')], [/利见大人/, L_('luan.chiem~6')], [/贞/, L_('luan.chiem~7')], [/吝/, L_('luan.chiem~8')],
    [/厉/, L_('luan.chiem~9')], [/凶/, L_('luan.chiem~10')], [/勿用|不可/, L_('luan.chiem~11')]];
  const V5 = (typeof self !== 'undefined' ? self : globalThis).EMI_V355; // v3.5.5: truyền số quẻ thì 15 quẻ không có chữ đoán lấy lời ở v355_them.js
  function yChinhHao(han, so) { const ds = []; for (const [re, y] of CHIEM) if (re.test(han || '') && !ds.includes(y)) ds.push(y); return ds.slice(0, 2).join(' ') || (so && V5 && V5.khuyenQue(so)) || L_('luan.y-chinh-hao'); }

  // ===== TÍNH CÁCH THEO CHÍNH TINH CUNG MỆNH (tóm lược khái quát – AI, đối chiếu TV02 / Thái Thứ Lang phần 4) =====
  const NET = { 'Tử Vi': L_('luan.net.tu-vi'), 'Thiên Cơ': L_('luan.net.thien-co'), 'Thái Dương': L_('luan.net.thai-duong'), 'Vũ Khúc': L_('luan.net.vu-khuc'), 'Thiên Đồng': L_('luan.net.thien-dong'), 'Liêm Trinh': L_('luan.net.liem-trinh'), 'Thiên Phủ': L_('luan.net.thien-phu'), 'Thái Âm': L_('luan.net.thai-am'), 'Tham Lang': L_('luan.net.tham-lang'), 'Cự Môn': L_('luan.net.cu-mon'), 'Thiên Tướng': L_('luan.net.thien-tuong'), 'Thiên Lương': L_('luan.net.thien-luong'), 'Thất Sát': L_('luan.net.that-sat'), 'Phá Quân': L_('luan.net.pha-quan') };
  const HANH_NET = { Mộc: L_('luan.hanh-net.moc'), Hỏa: L_('luan.hanh-net.hoa'), Thổ: L_('luan.hanh-net.tho'), Kim: L_('luan.hanh-net.kim'), Thủy: L_('luan.hanh-net.thuy') };

  // Phần đọc thêm lấy Nhật chủ từ can ngày, vượng nhược từ bộ máy, chính tinh từ cung Mệnh. Mệnh chủ không dùng ở đây.
  function moRongTongHoa(rTT, rTV, sao) {
    const kho = typeof self !== 'undefined' ? self : (typeof globalThis !== 'undefined' ? globalThis : {});
    const data = kho.TONG_HOA_DATA, lib = kho.TongHoaCompose;
    if (!data || !lib || !rTT || !rTT.nhatChu || !rTT.vuongSuy || !rTV) return null;
    const di = (rTV.cung || []).find((c) => c.ten === 'Thiên Di');
    const saoMuon = sao.length ? [] : ((di && di.chinhTinh) || []).map((x) => x.ten);
    try { return lib.create(data).compose({ can: rTT.nhatChu.can, vuongSuy: rTT.vuongSuy.ketLuan, sao, saoMuon }); }
    catch (e) { return null; }
  }

  // ===== ĐÁNH GIÁ TỔNG HÒA: Tứ Trụ + Tử Vi + Kinh Dịch (+ phương Tây tham khảo) =====
  function tongHoa(rTT, rTV, g, queBM, ctTT, tayPhuong, soChuDao, namXem) {
    const sao = rTV.cungMenh.chinhTinh.map((x) => x.ten);
    const net = sao.map((x) => NET[x]).filter(Boolean);
    const diem = g.linhVuc.map((x) => ({ ...x, tong: (x.tuTru.diem || 0) + (x.tuVi.cung.reduce((a, c) => a + diemTuVi(c), 0) / Math.max(1, x.tuVi.cung.length)) })).sort((a, b) => b.tong - a.tong);
    const manh = diem.filter((x) => x.tong > 0.4 && x.muc !== 'C').slice(0, 2), vun = diem.filter((x) => x.tong < -0.4).slice(-2).reverse();
    const dv = rTT.daiVan.find((v) => namXem >= v.tuNam && namXem <= v.denNam);
    const ln = rTT.luuNien.find((x) => x.nam === namXem) || rTT.luuNien[0];
    const dem = { A: 0, B: 0, C: 0 }; g.linhVuc.forEach((x) => { dem[x.muc[0]]++; });
    const tinCay = dem.C >= 3 ? L_('luan.tong-hoa.tin-cay') : dem.A >= 3 ? L_('luan.tong-hoa.tin-cay~2') : 'trung bình';
    const kd = queBM ? (self_KD(queBM.so) || {}) : {};
    const muc = [];
    muc.push({ ten: 'Chân dung', loi: L_('luan.tong-hoa.loi', rTT.nhatChu.can, rTT.nhatChu.hanh, HANH_NET[rTT.nhatChu.hanh], rTT.vuongSuy.ketLuan.toLowerCase(), sao.join(', ') || L_('luan.tong-hoa.loi~2'), net.length ? ': ' + net.join('; ') : '', rTT.vuongSuy.ketLuan.startsWith('Thân vượng') ? L_('luan.tong-hoa.loi~3') : rTT.vuongSuy.ketLuan.startsWith('Thân nhược') ? L_('luan.tong-hoa.loi~4') : L_('luan.tong-hoa.loi~5')), nguon: ['Trích Thiên Tủy – Thiên can luận', 'Thái Thứ Lang – Tử Vi Đẩu Số Tân Biên, phần 4', 'TV02 (tóm lược tính cách – AI)'], moRong: moRongTongHoa(rTT, rTV, sao) });
    muc.push({ ten: 'Thế mạnh', loi: manh.length ? L_('luan.tong-hoa.loi~6', manh.map((x) => `${x.ten.toLowerCase()} (${[x.tuTru.dau === '+' ? 'Tứ Trụ' : '', x.tuVi.dau === '+' ? 'Tử Vi' : ''].filter(Boolean).join(' và ')} ủng hộ)`).join(', ')) : L_('luan.tong-hoa.loi~7'), nguon: ['LN01 – nguyên tắc hợp tham', 'Tử Bình Chân Thuyên (nhóm thần theo lĩnh vực)', 'Thái Thứ Lang phần 5–15 (cung)'] });
    muc.push({ ten: L_('luan.tong-hoa.ten'), loi: vun.length ? L_('luan.tong-hoa.loi~8', vun.map((x) => x.ten).join(' và ')) : L_('luan.tong-hoa.loi~9'), nguon: ['LN01 §3', 'Tử Vi Đẩu Số Toàn Thư (đoạn khớp ở từng cung)'] });
    if (ctTT && ctTT.dieuHau) muc.push({ ten: L_('luan.tong-hoa.ten~2'), loi: L_('luan.tong-hoa.loi~10', rTT.hyKy.hyHanh.join(', '), rTT.hyKy.hyHanh.map((x) => MAU[x]).join('; '), rTT.hyKy.hyHanh.map((x) => HUONG[x]).join(', '), ctTT.dieuHau.doiChieu), nguon: ['Tử Bình Chân Thuyên – phép phù ức (TT01.09)', 'Cùng Thông Bảo Giám – ' + ctTT.dieuHau.muc] });
    if (queBM) muc.push({ ten: L_('luan.tong-hoa.ten~3'), loi: L_('luan.tong-hoa.loi~11', queBM.ten, queBM.so, kd.dtN ? L_('luan.tong-hoa.loi~12') + kd.dtN.replace(/\[\d+\]/g, '').replace(/^Lời Tượng nói rằng:\s*/, '') + '”' : '', yChinhHao(kd.qt || '', queBM.so)), nguon: [...(V5 ? V5.nguonQue(queBM.so) : []), 'Chu Dịch – Đại Tượng (nguyên văn)', 'Ngô Tất Tố – Kinh Dịch (dịch nghĩa)', 'Thiệu Khang Tiết – Mai Hoa Dịch Số (KD02, cách lập quẻ)'] });
    muc.push({ ten: `Năm ${ln.nam}`, loi: L_('luan.tong-hoa.loi~13', dv ? dv.canChi + ' (' + dv.tuNam + '–' + dv.denNam + ')' : '—', ln.canChi, ln.can === '+' && ln.chi === '+' ? L_('luan.tong-hoa.loi~14') : ln.can === '−' && ln.chi === '−' ? L_('luan.tong-hoa.loi~15') : L_('luan.tong-hoa.loi~16')), nguon: ['Tử Bình Chân Thuyên – luận hành vận (TT03)', 'Lịch can chi (lunar-javascript)'] });
    if (tayPhuong || soChuDao) muc.push({ ten: L_('luan.tong-hoa.ten~4'), loi: L_('luan.tong-hoa.loi~17', tayPhuong ? 'Mặt Trời ' + tayPhuong.sao[0].cung + ', Mặt Trăng ' + tayPhuong.sao[1].cung + '. ' : '', soChuDao ? L_('luan.tong-hoa.loi~18') + soChuDao.so + '. ' : ''), nguon: ['TY01 – Chiêm tinh', 'TY03 – Thần số học'] });
    return { muc, tinCay, dem, luuY: L_('luan.tong-hoa.luu-y') };
  }
  let self_KD = (so) => (typeof self !== 'undefined' && self.KD384 ? self.KD384[so - 1] : null);
  function datKD(fn) { self_KD = fn; }
  return { tuTru, tuVi, tuViCung, tuTruLinhVuc, tongQuan, tongHoa, mem, memNTT, yChinhHao, datKD };
});
