/* LUẬN ĐẶT TÊN v1 (24/12/2026) – theo LN06 "EMI NAME INTELLIGENCE MASTER".
 * Trình tự: bản mệnh trẻ → tiêu chí → kiến tạo 15–20 tên theo cấu trúc 2–5 chữ → top 5 / top 3 / 1 ưu tiên → đánh giá tên hiện tại → hài hòa gia đình → tên ở nhà, tên tiếng Anh.
 * Thang điểm công khai (QUY_TAC). Ngũ hành chữ: theo bộ thủ – ý nghĩa (ten_db, nhãn AI, chờ đối chiếu sách); không cộng ngũ hành theo số chữ.
 * Thần số học tính trên TOÀN BỘ họ tên, cùng một quy tắc chuẩn hóa. */
if (typeof L_ === 'undefined' && typeof require === 'function') require('./loi.js');
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory(require('./luan_nc.js'), require('./luan_nn.js'), require('./ten_db.js'));
  else root.LuanTen = factory(root.LuanNC, root.LuanNN, root.TEN_DB);
})(typeof self !== 'undefined' ? self : this, function (NC, NN, DB) {
  const X = NC._; const { TEN_NHOM, TRAIT, SRC, muc } = X;
  const SAO_NHOM = { 'Thất Sát': ['nl', 'pt'], 'Phá Quân': ['pt', 'nl'], 'Tham Lang': ['pt', 'tl'], 'Thiên Cơ': ['tt'], 'Cự Môn': ['tt'], 'Thiên Lương': ['nh', 'vh'], 'Thái Âm': ['nh', 'tl'], 'Thiên Đồng': ['nh'], 'Thái Dương': ['tn', 'pt'], 'Tử Vi': ['vh', 'nl'], 'Thiên Phủ': ['vh', 'nh'], 'Thiên Tướng': ['nh', 'vh'], 'Vũ Khúc': ['nl', 'tt'], 'Liêm Trinh': ['nl', 'vh'] };
  const NM = { QUAN: [L_('ten.nm.quan.the-leader-nguoi-dan-dat'), 'nl'], AN: [L_('ten.nm.an'), 'tt'], THUC: [L_('ten.nm.thuc'), 'tl'], TAI: [L_('ten.nm.tai'), 'pt'], TY: [L_('ten.nm.ty.the-hero-nguoi-kien-cuong'), 'nl'] };
  const NM_SAO = { 'Thiên Lương': L_('ten.nm-sao.thien-luong'), 'Thái Âm': L_('ten.nm-sao.thai-am'), 'Thiên Đồng': L_('ten.nm-sao.thien-dong'), 'Thái Dương': L_('ten.nm-sao.thai-duong'), 'Cự Môn': L_('ten.nm-sao.cu-mon'), 'Thiên Cơ': L_('ten.nm-sao.thien-co') };
  const NAN = { tt: L_('ten.nan.tt'), nh: L_('ten.nan.nh'), nl: L_('ten.nan.nl'), tn: L_('ten.nan.tn'), tl: L_('ten.nan.tl'), vh: L_('ten.nan.vh'), pt: L_('ten.nan.pt') };
  const thanh = (t) => (/[\u0301\u0309\u0303\u0323]/.test(t.normalize('NFD')) ? 'T' : 'B');
  const phuAmDau = (t) => (t.toLowerCase().match(/^(ngh|ng|nh|ch|gh|gi|kh|ph|th|tr|qu|[bcdđghklmnpqrstvx])/) || [''])[0];
  const tra = (am) => DB.BY[(am || '').toLowerCase()] || null;
  const QUY_TAC = 'Thang điểm công khai (dùng để sắp xếp, không phải điểm "tốt – xấu" của tên): tên chính mang hành có lợi +2, có tên đệm mang hành có lợi +0,5 (một lần, không cộng theo số chữ để tên dài không được lợi thế), tên chính mang hành nên tiết chế −1,5 (chữ chưa xác định hành: 0); trùng nhóm ý nghĩa gia đình chọn +1 mỗi chữ (tối đa +2); trùng nhóm ý nghĩa gợi ý từ lá số +0,5; có xen kẽ bằng – trắc +1; ba thanh liền nhau giống nhau −1; hai chữ liền kề cùng phụ âm đầu −0,5; tên đệm cùng nhóm ý nghĩa với tên chính +0,5. Ngũ hành xét từng chữ, không cộng theo số chữ.';

  function banMenh(be, D, gia) {
    const hs = X.hoSo({ ...be, namXet: be.nam }, D); const sao = hs.saoCung('Mệnh');
    const nhomLS = [...new Set([...sao.flatMap((s) => SAO_NHOM[s] || []), NM[hs.xep[0][0]][1]])];
    const nguyenMau = [...new Set([NM[hs.xep[0][0]][0], ...sao.map((s) => NM_SAO[s]).filter(Boolean)])].slice(0, 2);
    const que = D.Dich.theoThoiGian({ nam: be.nam, thang: be.thang, ngay: be.ngay, gio: be.gio, phut: be.phut || 0 }).queChu;
    const kd = D.KD && D.KD(que.so);
    let ct = null; if (be.noiSinh && D.TayPhuong) { try { ct = D.TayPhuong.banDoSao({ ...be, muiGio: 7, viDo: be.noiSinh.vi, kinhDo: be.noiSinh.kinh }); } catch (e) {} }
    return { hs, sao, nhomLS, nguyenMau, que, kd, ct, lp: NN.thanSo('', be).lifePath };
  }
  function phanTich(hoTen, ctx) {
    const chu = hoTen.trim().split(/\s+/); const ten = chu.slice(ctx.hoLen); const chinh = ten[ten.length - 1];
    const chiTiet = chu.map((c, i) => ({ ...(i >= ctx.hoLen ? tra(c) || {} : {}), chu: c, vai: i < ctx.hoLen ? 'họ' : i === chu.length - 1 ? 'tên chính' : 'tên đệm', thanh: thanh(c) }));
    const td = chiTiet.map((x) => x.thanh).join('');
    let d = 0; const ly = [];
    const tc = tra(chinh);
    if (tc && tc.hanh) { if (ctx.hy.includes(tc.hanh)) { d += 2; ly.push(`tên chính "${chinh}" mang hành ${tc.hanh} – hành lá số cần`); } else if (ctx.ky.includes(tc.hanh)) { d -= 1.5; ly.push(`tên chính "${chinh}" mang hành ${tc.hanh} – hành lá số nên tiết chế`); } }
    const demHy = ten.slice(0, -1).filter((c) => { const t = tra(c); return t && t.hanh && ctx.hy.includes(t.hanh); }); if (demHy.length) { d += 0.5; ly.push(`tên đệm ${demHy.map((c) => '"' + c + '" (' + tra(c).hanh + ')').join(', ')} mang hành lá số cần`); }
    const nhomTen = [...new Set(ten.flatMap((c) => (tra(c) || {}).nhom || []))];
    const giaKhop = nhomTen.filter((n) => ctx.giaDinh.includes(n)); d += Math.min(2, giaKhop.length); if (giaKhop.length) ly.push(L_('ten.phan-tich') + giaKhop.map((n) => DB.NHOM[n]).join(', '));
    const lsKhop = nhomTen.filter((n) => ctx.nhomLS.includes(n)); if (lsKhop.length) { d += 0.5; ly.push(L_('ten.phan-tich~2') + lsKhop.map((n) => DB.NHOM[n]).join(', ')); }
    if (/BT|TB/.test(td)) d += 1; if (/BBB|TTT/.test(td)) d -= 1;
    for (let i = 1; i < chu.length; i++) if (phuAmDau(chu[i]) && phuAmDau(chu[i]) === phuAmDau(chu[i - 1])) { d -= 0.5; break; }
    if (ten.length > 1 && tc && ten.slice(0, -1).some((c) => (tra(c) || { nhom: [] }).nhom.some((n) => tc.nhom.includes(n)))) d += 0.5;
    const ts = NN.thanSo(hoTen, ctx.be);
    const nghia = ten.map((c) => { const t = tra(c); return t ? `${c} (${t.han}) – ${t.nghia}` : `${c} – chưa có trong bảng chữ`; });
    const thongDiep = ten.map((c) => (tra(c) || {}).nghia).filter(Boolean);
    return { hoTen, soChu: chu.length, chiTiet, amDieu: td, diem: Math.round(d * 10) / 10, lyDo: ly, nhomTen, nghia, thongDiep: thongDiep.length ? 'Gửi gắm: ' + ten.map((c) => (tra(c) ? `${c} – ${tra(c).nghia}` : '')).filter(Boolean).join('; ') + '.' : '', ts };
  }
  function kienTao(ctx, cauTruc) {
    const ok = (t, vai) => t.vai === 'b' || t.vai === vai;
    const gk = ctx.gioi === 'nam' ? 'n' : ctx.gioi === 'nu' ? 'f' : ''; const gioi = (t) => !gk || t.gioi === 'c' || t.gioi === gk;
    const cam = new Set([...ctx.tranh, ...ctx.hoChu, ...ctx.nguoiThan.map((p) => p.ten.trim().split(/\s+/).pop())].map((x) => x.toLowerCase()));
    const ds = Object.values(DB.BY).filter((t) => gioi(t) && !cam.has(t.am.toLowerCase()));
    const chinhDs = ds.filter((t) => ok(t, 'c')), demDs = ds.filter((t) => ok(t, 'd'));
    const soCho = (n) => n - ctx.hoLen; const out = [];
    const ns = cauTruc === 'tron' ? [2, 3, 4, 5] : cauTruc === 'tu' ? [3, 4] : [+cauTruc];
    const moiLoai = Math.ceil(18 / ns.length);
    ns.forEach((n) => {
      const k = soCho(n); if (k < 1) return;
      const cand = [];
      chinhDs.forEach((c) => {
        if (k === 1) { cand.push([c.am]); return; }
        const demTot = demDs.filter((d) => d.am !== c.am).map((d) => ({ d, s: (d.hanh && ctx.hy.includes(d.hanh) ? 1 : 0) - (d.hanh && ctx.ky.includes(d.hanh) ? 0.5 : 0) + (d.nhom.some((x) => c.nhom.includes(x)) ? 1 : 0) + (d.nhom.some((x) => ctx.giaDinh.includes(x)) ? 0.5 : 0) + (d.vai === 'd' ? 0.7 : 0) + (d.gioi === gk ? 0.3 : 0) })).sort((a, b) => b.s - a.s || a.d.am.localeCompare(b.d.am)).slice(0, 8).map((x) => x.d.am);
        for (let i = 0; i < demTot.length; i++) {
          const ghep = [demTot[i]]; let j = i + 1; while (ghep.length < k - 1 && j < demTot.length) { if (!ghep.includes(demTot[j])) ghep.push(demTot[j]); j++; }
          if (ghep.length === k - 1) cand.push([...ghep, c.am]);
        }
      });
      const pt = cand.map((t) => phanTich([...ctx.hoChu, ...t].join(' '), ctx)).sort((a, b) => b.diem - a.diem);
      const daDung = new Set(); const demDem = {}; let lay = 0;
      for (const p of pt) { const w = p.hoTen.split(' ').slice(ctx.hoLen); const ch = w.pop(); if (daDung.has(ch)) continue; if (w.some((x) => (demDem[x] || 0) >= 2)) continue; daDung.add(ch); w.forEach((x) => { demDem[x] = (demDem[x] || 0) + 1; }); out.push(p); if (++lay >= moiLoai) break; }
    });
    return out.sort((a, b) => b.diem - a.diem).slice(0, 20);
  }
  function hoaHop(ten, ctx) {
    const ds = [];
    const chinh = ten.split(' ').pop().toLowerCase();
    ctx.nguoiThan.forEach((p) => { const c = p.ten.trim().split(/\s+/); if (c.map((x) => x.toLowerCase()).includes(chinh)) ds.push(L_('ten.hoa-hop', chinh, p.vai)); });
    return ds;
  }
  function baoCao(yc, D) {
    const be = yc.be; const hoChu = yc.ho.trim().split(/\s+/).filter(Boolean); const hoLen = hoChu.length;
    const bm = banMenh(be, D); const hs = bm.hs;
    const giaDinh = yc.phongCach && yc.phongCach.length ? yc.phongCach : [];
    const ctx = { be, hoChu, hoLen, hy: hs.hy, ky: hs.ky, nhomLS: bm.nhomLS, giaDinh, gioi: yc.gioi, tranh: (yc.tranh || '').split(/[,;]/).map((x) => x.trim()).filter(Boolean), nguoiThan: yc.nguoiThan || [] };
    const thieu = []; if (yc.duSinh) thieu.push(L_('ten.bao-cao')); if (!be.noiSinh) thieu.push(L_('ten.bao-cao~2')); if (!yc.gioi) thieu.push(L_('ten.bao-cao~3'));
    const C = [];
    C.push({ ten: L_('ten.bao-cao.ten'), tom: L_('ten.bao-cao.tom', yc.duSinh ? L_('ten.bao-cao.tom~2') : 'Ngày sinh', be.ngay, be.thang, be.nam, be.gio, String(be.phut || 0).padStart(2, '0'), hs.rTT.dauVao.amLich, hs.rTT.dauVao.tietKhi, yc.ho, hoLen > 1 ? L_('ten.bao-cao.tom~3') + hoLen + L_('ten.bao-cao.tom~4') : ''), muc: [muc(L_('ten.bao-cao.muc', hs.rTT.tru.map((t) => t.canChi).join(' – '), hs.nc, hs.rTT.vuongSuy.ketLuan.toLowerCase(), hs.rTT.cachCuc.cach), ['lunar-javascript (lịch pháp)', SRC.TBCT], 'A', '')] });
    const mE = [muc(`Dụng – hỷ hành (theo phù ức kết hợp điều hậu, xét toàn cục chứ không chỉ "thiếu hành nào bổ sung hành đó"): ${hs.hy.join(', ') || L_('ten.bao-cao.m-e')}; hành nên tiết chế: ${hs.ky.join(', ') || '—'}.`, [hs.rTT.hyKy.ref, SRC.CT], hs.rTT.hyKy.muc, L_('ten.bao-cao.m-e~2')),
      muc(L_('ten.bao-cao.m-e~3', bm.sao.join(', ') || L_('ten.bao-cao.m-e~4'), bm.nhomLS.map((n) => NAN[n]).join(', ')), [SRC.TTL('Mệnh'), SRC.TV02], 'B', ''),
      muc(L_('ten.bao-cao.m-e~5', bm.que.ten, bm.kd && bm.kd.dtN ? ' – ' + bm.kd.dtN.replace(/^[–\s-]*Lời Tượng nói rằng:\s*/, '') : ''), [SRC.KD, 'Mai Hoa Dịch Số (KD02) – lập quẻ theo năm, tháng, ngày, giờ'], 'B', '')];
    C.push({ ten: L_('ten.bao-cao.ten~2'), tom: `Nhật chủ ${hs.nc}: ${TRAIT[hs.xep[0][0]][0]}.`, muc: mE });
    const mW = [muc(L_('ten.bao-cao.m-w', bm.lp, NN.thanSo('', be).birthday), ['TY03 – Thần số học', 'Thần số học Pythagoras'], 'B', ''),
      muc(L_('ten.bao-cao.m-w~2', bm.nguyenMau.join('; ')), ['Hệ nguyên mẫu (LN06 – Phần IV.3)', SRC.TBCT], 'AI', '')];
    if (bm.ct) { const s = bm.ct.sao; mW.push(muc(L_('ten.bao-cao~4', s[0].cung, s[1].cung, bm.ct.mocMoc.cung, s[2].cung, s[3].cung, s[4].cung), ['TY01 – Chiêm tinh', 'astronomy-engine'], 'C', '')); } else mW.push(muc(L_('ten.bao-cao~5'), ['LN06 – Phần IV.2'], 'D', ''));
    C.push({ ten: L_('ten.bao-cao.ten~3'), tom: L_('ten.bao-cao.tom~5', bm.lp, bm.nguyenMau[0]), muc: mW });
    C.push({ ten: L_('ten.bao-cao.ten~4'), tom: L_('ten.bao-cao.tom~6'), tieuChi: [['Ưu tiên', `chữ (nhất là tên chính) mang hành ${hs.hy.join(', ') || '—'}; tránh để tên chính mang hành ${hs.ky.join(', ') || '—'}`], [L_('ten.bao-cao.tieu-chi'), bm.nhomLS.map((n) => NAN[n]).join(', ')], [L_('ten.bao-cao.tieu-chi.phong-cach-gia-dinh-chon'), giaDinh.map((n) => NAN[n]).join(', ') || 'chưa chọn'], ['Âm điệu', L_('ten.bao-cao.tieu-chi.am-dieu')], [L_('ten.bao-cao.tieu-chi.chu-can-tranh'), [...new Set([...ctx.tranh, ...ctx.nguoiThan.map((p) => p.ten.trim().split(/\s+/).pop())])].join(', ') || '—'], [L_('ten.bao-cao.tieu-chi.diem-khac-nhau-giua-cac-he'), L_('ten.bao-cao.tieu-chi.diem-khac-nhau-giua-cac-he~2')]], muc: [muc(QUY_TAC, ['LN06 – Phần V (công bố tiêu chí và trọng số)'], 'AI', '')] });
    // Phiên 35: gia đình đã nhập tên đệm và/hoặc tên chính thì chương 5–8 bám theo phần đã chọn; không nhập thì giữ nguyên cách cũ
    const chon = phanDaChon(yc, ctx); if (chon) theoChon(chon, ctx, yc, D);
    const dsTen = chon ? chon.ds : kienTao(ctx, yc.cauTruc || 'tron');
    dsTen.forEach((t) => { t.hoaHop = hoaHop(t.hoTen, ctx); });
    C.push({ ten: L_('ten.bao-cao.ten~5'), tom: chon ? chon.tom5 : L_('ten.bao-cao.tom~7', dsTen.length, [...new Set(dsTen.map((t) => t.soChu))].sort().join(', ')), dsTen, muc: [] });
    let top5 = dsTen.slice(0, 5);
    if (!chon && (yc.cauTruc || 'tron') === 'tron') { const moi = [2, 3, 4, 5].map((n) => dsTen.find((t) => t.soChu === n)).filter(Boolean); top5 = [...moi, ...dsTen.filter((t) => !moi.includes(t))].slice(0, 5).sort((a, b) => b.diem - a.diem); }
    const top3 = top5.slice(0, 3);
    C.push({ ten: L_('ten.bao-cao.ten~6'), tom: chon && chon.p ? L_('ten.chon.tom6') : L_('ten.bao-cao.tom~8'), sau: top3, muc: [] });
    C.push({ ten: L_('ten.bao-cao.ten~7'), tom: top5.length ? L_('ten.bao-cao.tom~9', (chon && chon.thay ? chon.thay : top5[0]).hoTen) : L_('ten.bao-cao.tom~10'), top5, muc: [] });
    const ud = chon && chon.thay ? chon.thay : top5[0]; // tên gia đình chọn có điểm nên tránh rõ: nêu ở đầu, rồi nói về phương án gần nhất
    C.push({ ten: L_('ten.bao-cao.ten~8'), tom: ud ? (chon ? chon.dau8 : '') + L_('ten.bao-cao.tom~11', ud.hoTen, ud.thongDiep, (chon ? ud.lyDo.filter((x) => !/tiết chế/.test(x)) : ud.lyDo).length ? L_('ten.bao-cao.tom~12') + (chon ? ud.lyDo.filter((x) => !/tiết chế/.test(x)) : ud.lyDo).slice(0, 2).join('; ') + '.' : '') + (chon ? chon.cuoi8 : '') : '', muc: [] });
    // đánh giá tên hiện tại
    let audit = null;
    if (yc.tenHienTai && yc.tenHienTai.trim()) {
      const p = phanTich(yc.tenHienTai, ctx); const kc = p.chiTiet.filter((x) => x.vai !== 'họ' && !x.nghia).map((x) => x.chu);
      const tc = p.chiTiet[p.chiTiet.length - 1];
      audit = { p, ket: [
        L_('ten.bao-cao.audit.ket', p.nghia.filter((x) => !/chưa có/.test(x)).join('; ') || L_('ten.bao-cao.audit.ket~2'), p.amDieu.split('').map((x) => (x === 'B' ? 'bằng' : 'trắc')).join(' – '), /BT|TB/.test(p.amDieu) ? ', có nhịp' : ''),
        L_('ten.bao-cao.audit.ket~3', p.lyDo.filter((x) => !/tiết chế/.test(x)).join('; ') || L_('ten.bao-cao.audit.ket~4')),
        L_('ten.bao-cao.audit.ket~5', [...p.lyDo.filter((x) => /tiết chế/.test(x)), ...(kc.length ? ['chữ ' + kc.join(', ') + L_('ten.bao-cao.audit.ket~6')] : []), ...hoaHop(yc.tenHienTai, ctx)].join('; ') || L_('ten.bao-cao.audit.ket~7')),
        L_('ten.bao-cao.audit.ket~8')] };
    }
    // gia đình
    const gd = (ctx.nguoiThan || []).map((p) => { const ts = NN.thanSo(p.ten, { ngay: 1, thang: 1, nam: 2000 }); const c = p.ten.trim().split(/\s+/).pop(); const t = tra(c); return { vai: p.vai, ten: p.ten, amDieu: p.ten.trim().split(/\s+/).map(thanh).join(''), chinh: c, hanh: t ? t.hanh : null, nhom: t ? t.nhom : [], expression: ts.expression }; });
    // tên ở nhà, tiếng Anh
    const { nha, anh } = tenGoi(bm, ctx, yc, chon);
    return { chuong: C, thieu, audit, gd, nha, anh, bm, ctx, QUY_TAC, chon };
  }
  // ===== Phiên 33 (25/12/2026): gợi ý tên tự nhiên, giữ phần tên gia đình đã chọn, thêm lớp thần số học =====
  // Danh sách tên quen dùng: chọn trong bảng chữ ten_db những tên phổ biến, hiện đại, dễ gọi trong tiếng Việt.
  // Đây là lựa chọn biên tập của EMI, không lấy từ sách. Chữ nào không có nghĩa trong bảng chữ thì không dùng.
  const QUEN = {
    nu: { dem: ['Ngọc', 'Bảo', 'Minh', 'Gia', 'Khánh', 'Tú', 'Hà', 'Thanh', 'Phương', 'Kim', 'Hoàng', 'Mai', 'An', 'Diệu'],
      chinh: ['Anh', 'Linh', 'Ngọc', 'Vy', 'Nhi', 'Hân', 'Châu', 'Trân', 'Thư', 'Uyên', 'Phương', 'Mai', 'Vân', 'Như', 'An', 'Ngân', 'Lan', 'Tú', 'Hà', 'Diệp', 'Quế', 'Thảo', 'Diệu', 'Ánh', 'Khuê', 'My', 'Trúc', 'Xuân', 'Hiền', 'Tâm', 'Khánh', 'Vân'] },
    nam: { dem: ['Minh', 'Gia', 'Hoàng', 'Đức', 'Quang', 'Hữu', 'Tuấn', 'Khôi', 'Nhật', 'Anh', 'Bảo', 'Duy', 'Đăng', 'Huy', 'Phúc', 'Thành', 'Trung', 'Xuân', 'Đình', 'Văn'],
      chinh: ['Anh', 'Minh', 'Khang', 'Phúc', 'Huy', 'Khôi', 'Đăng', 'Bảo', 'Nam', 'Long', 'Quân', 'Hiếu', 'Đạt', 'Hưng', 'Kiên', 'Dũng', 'Tuấn', 'Khoa', 'Phong', 'Sơn', 'Hải', 'Hạo', 'Duy', 'Nhật', 'Quang', 'Thành', 'Nguyên', 'Khải', 'Trí', 'Hiền', 'An', 'Phúc'] },
    chung: { dem: ['Minh', 'Gia', 'Bảo', 'Khánh', 'Anh', 'Thanh', 'Ngọc', 'Tú', 'An', 'Xuân', 'Nhật', 'Phương'],
      chinh: ['Anh', 'Minh', 'An', 'Bảo', 'Khánh', 'Linh', 'Ngọc', 'Phúc', 'Bình', 'Hòa', 'Tâm', 'Nhân', 'Hiền', 'Tuệ', 'Thiện', 'Phương', 'Thanh', 'Xuân'] },
  };
  const TRANH_AM = ['Cúc', 'Thủy', 'Băng', 'Đào', 'Cương', 'Điền', 'Chiêu', 'Thục', 'Nhuận', 'Khê', 'Hạ', 'Tuyết'];
  const dauThanh = (t) => { const d = t.normalize('NFD'); if (/\u0303/.test(d)) return 'ngã'; if (/\u0309/.test(d)) return 'hỏi'; if (/\u0301/.test(d)) return 'sắc'; if (/\u0323/.test(d)) return 'nặng'; if (/\u0300/.test(d)) return 'huyền'; return 'ngang'; };
  const KHONG_DAU = (t) => t.normalize('NFD').replace(/[\u0300-\u036f\u0323]/g, '').replace(/đ/g, 'd').replace(/Đ/g, 'D').toLowerCase();
  const vanCuoi = (t) => KHONG_DAU(t).replace(/^(ngh|ng|nh|ch|gh|gi|kh|ph|th|tr|qu|[bcdghklmnpqrstvx])/, '');
  // nói lái / đồng âm dễ gây nghĩa không hay: chỉ xét vài trường hợp rõ ràng
  function noiLaiXau(chu) {
    const kd = chu.map(KHONG_DAU).join(' ');
    const xau = [];
    if (/\b(lon|cac|dit|buoi|chim)\b/.test(kd)) xau.push('có âm dễ bị đọc chệch thành từ thô');
    return xau;
  }
  const NHOM_SO_TS = [[1, 5, 7], [2, 4, 8], [3, 6, 9]];
  const rutTS = (n) => (n === 11 ? 2 : n === 22 ? 4 : n === 33 ? 6 : n);
  function lopThanSo(hoTen, be) {
    const ts = NN.thanSo(hoTen, be); const lp = ts.lifePath;
    const so = (a, b, ten) => { const x = rutTS(a), y = rutTS(b);
      if (x === y) return { d: 3, y: `${ten} ${a} trùng với số chủ đạo ${b} của bé, hai bên đồng điệu` };
      if (NHOM_SO_TS.some((n) => n.includes(x) && n.includes(y))) return { d: 2, y: `${ten} ${a} cùng nhóm với số chủ đạo ${b} của bé` };
      if (x + y === 9) return { d: 1, y: `${ten} ${a} bổ sung cho số chủ đạo ${b} của bé` };
      return { d: 0, y: `${ten} ${a} khác nhóm với số chủ đạo ${b} của bé` }; };
    const e = so(ts.expression, lp, 'Số sứ mệnh (Expression)'), s = so(ts.soulUrge, lp, 'Số linh hồn (Soul Urge)'), p = so(ts.personality, lp, 'Số nhân cách (Personality)');
    const cau = `Tên viết không dấu là ${ts.tenKhongDau}. ${e.y}; ${s.y}; ${p.y}. Đây là cách tính phổ thông của thần số học Pythagoras, chỉ để tham khảo.`;
    return { diem: e.d + 0.5 * s.d + 0.5 * p.d, cau, ts };
  }
  function moTaNghia(ten) {
    return ten.map((c) => { const t = tra(c); return `${c} nghĩa là ${t.nghia}`; }).join('; ') + '.';
  }
  function chamTuNhien(hoChu, ten, ctx) {
    const chu = [...hoChu, ...ten]; let d = 0; const y = [];
    const thanh = chu.map(dauThanh);
    if (new Set(thanh).size === 1) { d -= 3; y.push('cả tên cùng một thanh nên đọc bị đều đều'); }
    else if (ten.length > 1 && new Set(chu.slice(-2).map(dauThanh)).size === 2) { d += 1; }
    const bt = chu.map((c) => thanh_(c));
    if (/BT|TB/.test(bt.join(''))) { d += 1; y.push('có nhịp bằng – trắc xen kẽ'); }
    for (let i = 1; i < chu.length; i++) {
      if (phuAmDau(chu[i]) && phuAmDau(chu[i]) === phuAmDau(chu[i - 1])) { d -= 1.5; y.push(`hai chữ liền nhau "${chu[i - 1]} ${chu[i]}" cùng phụ âm đầu, đọc hơi vấp`); break; }
    }
    for (let i = 1; i < chu.length; i++) if (vanCuoi(chu[i]) && vanCuoi(chu[i]) === vanCuoi(chu[i - 1]) && KHONG_DAU(chu[i]) !== KHONG_DAU(chu[i - 1])) { d -= 1; y.push(`"${chu[i - 1]} ${chu[i]}" vần gần giống nhau`); break; }
    for (let i = 1; i < chu.length; i++) if (KHONG_DAU(chu[i]) === KHONG_DAU(chu[i - 1])) { d -= 3; y.push('có hai chữ trùng âm liền nhau'); break; }
    const nl = noiLaiXau(chu); if (nl.length) { d -= 4; y.push(...nl); }
    return { d, y, thanh };
  }
  const thanh_ = (t) => (/[\u0301\u0309\u0303\u0323]/.test(t.normalize('NFD')) ? 'T' : 'B');

  // ===== Phiên 35 (26/12/2026): bám theo tên đệm, tên chính gia đình đã nhập =====
  const hoaDau = (s) => String(s || '').normalize('NFC').trim().split(/\s+/).filter(Boolean).map((x) => x.charAt(0).toLocaleUpperCase('vi') + x.slice(1));
  function phanDaChon(yc, ctx) {
    const dem = hoaDau(yc.demThich), c = hoaDau(yc.chinhThich); if (!dem.length && !c.length) return null;
    const chinh = c.pop() || ''; dem.push(...c); // gõ cả "Bảo Ngọc" vào ô tên chính: chữ cuối là tên chính
    const toiThieu = ctx.hoLen + dem.length + 1; const soChu = Math.max([2, 3, 4].includes(+yc.doDai) ? +yc.doDai : 3, toiThieu);
    const giu = [dem.length ? `tên đệm ${dem.join(' ')}` : '', chinh ? `tên chính ${chinh}` : ''].filter(Boolean);
    return { dem, chinh, soChu, giu, hoTen: chinh ? [...ctx.hoChu, ...dem, chinh].join(' ') : '', du: chinh && dem.length ? toiThieu : 0 };
  }
  /** Điều nên tránh rõ ràng: trùng người thân, trùng chữ cần tránh, trùng âm liền nhau, âm dễ đọc chệch */
  function vanDeRo(p, ctx) {
    const chu = p.hoTen.split(' '), ten = chu.slice(ctx.hoLen), ds = [...hoaHop(p.hoTen, ctx)];
    const tr = ten.filter((x) => ctx.tranh.some((y) => y.toLowerCase() === x.toLowerCase())); if (tr.length) ds.push(L_('ten.chon.van-de', tr.join(', ')));
    for (let i = 1; i < chu.length; i++) if (KHONG_DAU(chu[i]) === KHONG_DAU(chu[i - 1])) { ds.push(L_('ten.chon.van-de~2', chu[i - 1], chu[i])); break; }
    return [...ds, ...noiLaiXau(chu)];
  }
  function theoChon(chon, ctx, yc, D) {
    const goi = (dem, chinh) => goiYTen({ gioi: yc.gioi, demThich: dem.join(' '), chinhThich: chinh, doDai: chon.soChu, soLuong: 20 }, ctx, D).ds;
    const p = chon.hoTen && (chon.du || chon.soChu === ctx.hoLen + 1) ? phanTich(chon.hoTen, ctx) : null; chon.p = p;
    // đã đủ chữ: phương án khác giữ tên chính (đổi đệm) hoặc giữ tên đệm (đổi tên chính); còn thiếu chữ: giữ cả hai, thêm một đệm
    const ung = !p ? goi(chon.dem, chon.chinh) : chon.soChu > chon.du && chon.dem.length ? goi(chon.dem, chon.chinh) : !chon.dem.length ? [] : [...goi([], chon.chinh), ...goi(chon.dem, '')];
    const co = new Set(p ? [p.hoTen.toLowerCase()] : []); const con = [];
    for (const x of ung) { const k = x.hoTen.toLowerCase(); if (co.has(k)) continue; co.add(k); con.push({ x, vd: vanDeRo(x, ctx) }); }
    con.sort((a, b) => (a.vd.length > 0) - (b.vd.length > 0) || b.x.diem - a.x.diem || b.x.diemMoi - a.x.diemMoi || a.x.hoTen.localeCompare(b.x.hoTen, 'vi'));
    // chừa chỗ cho cả hai kiểu giữ (tên chính, tên đệm) ngay từ đầu danh sách
    let xep = con; if (p && chon.dem.length && chon.soChu === chon.du) { const giuChinh = con.filter((c) => c.x.hoTen.split(' ').pop() === chon.chinh), giuDem = con.filter((c) => !giuChinh.includes(c)); xep = []; for (let i = 0; i < Math.max(giuChinh.length, giuDem.length); i++) { if (giuChinh[i]) xep.push(giuChinh[i]); if (giuDem[i]) xep.push(giuDem[i]); } }
    chon.ds = [...(p ? [p] : []), ...xep.map((c) => c.x)].slice(0, 20);
    const nh = chon.giu.join(' và '), soCon = chon.ds.length - (p ? 1 : 0);
    chon.tom5 = p ? L_('ten.chon.tom5', p.hoTen) + (soCon ? ' ' + L_('ten.chon.tom5~2', soCon, chon.soChu > chon.du ? nh : chon.giu.join(' hoặc '), chon.soChu) : '') : L_('ten.chon.tom5~3', soCon, nh, chon.soChu);
    chon.dau8 = ''; chon.cuoi8 = '';
    const dau = chon.ds[0]; if (!dau) return;
    const vd = vanDeRo(dau, ctx);
    if (vd.length) { const thay = xep.find((c) => c.x !== dau && !c.vd.length); chon.vanDe = vd; chon.thay = thay ? thay.x : null;
      chon.dau8 = L_('ten.chon.tom8', dau.hoTen, vd.join('; ')) + ' ' + (thay ? L_('ten.chon.tom8~2', thay.x.hoTen) : L_('ten.chon.tom8~3')) + ' '; }
    const nhe = dau.lyDo.filter((x) => /tiết chế/.test(x)); if (nhe.length) chon.cuoi8 = ' ' + L_('ten.chon.tom8~4', nhe.join('; '));
  }

  // ===== Phiên 35: tên ở nhà, tên tiếng Anh xếp theo dữ liệu riêng của bé =====
  function tenGoi(bm, ctx, yc, chon) {
    const gk = ctx.gioi === 'nam' ? 'n' : ctx.gioi === 'nu' ? 'f' : '';
    const gom = (them, san) => { const m = new Map(); for (const x of [...san, ...them]) { const cu = m.get(x.ten); if (cu) cu.nhom = [...new Set([...cu.nhom, ...x.nhom])]; else m.set(x.ten, x); } return [...m.values()]; };
    const dong = ([ten, y, hanh, gioi, nhom]) => ({ ten, y, hanh, gioi, nhom: nhom.split(' '), bienTap: true });
    const nhaDs = gom(DB.NHA_THEM.map(dong), Object.entries(DB.NHA).flatMap(([n, ds]) => ds.map(([ten, y]) => { const x = DB.NHA_XEP[ten] || [null, 'c']; return { ten, y, hanh: x[0], gioi: x[1], nhom: [n] }; })));
    const anhDs = gom(DB.ANH_THEM.map(dong), Object.entries(DB.ANH).flatMap(([n, b]) => Object.entries(b).flatMap(([g, ds]) => ds.map(([ten, y]) => ({ ten, y, hanh: DB.ANH_XEP[ten] || null, gioi: g, nhom: [n] })))));
    const chinh = (chon && chon.chinh) || ''; const ho = ctx.hoChu[ctx.hoChu.length - 1];
    const camTen = new Set([...ctx.tranh, ...ctx.hoChu, ...ctx.nguoiThan.flatMap((p) => p.ten.trim().split(/\s+/)), ...(chon ? [...chon.dem, chinh] : [])].filter(Boolean).map((x) => x.toLowerCase()));
    const cham = (x, anh) => {
      let d = 0; const ly = [];
      if (x.hanh) { const i = ctx.hy.indexOf(x.hanh); if (i >= 0) { d += i === 0 ? 2 : 1.6; ly.push(`gợi hành ${x.hanh}, là hành lá số của bé cần`); } else if (ctx.ky.includes(x.hanh)) d -= 1.5; }
      const g = x.nhom.filter((n) => ctx.giaDinh.includes(n)); if (g.length) { d += Math.min(2, g.length); ly.push('hợp phong cách gia đình chọn: ' + g.map((n) => DB.NHOM[n]).join(', ')); }
      const l = x.nhom.filter((n) => ctx.nhomLS.includes(n)); if (l.length) { d += 0.6 * l.length; ly.push('gần phẩm chất lá số gợi ý: ' + l.map((n) => DB.NHOM[n]).join(', ')); }
      if (gk && x.gioi === gk) { d += 0.4; ly.push(gk === 'f' ? 'thường dùng cho bé gái' : 'thường dùng cho bé trai'); }
      const cuoi = x.ten.split(' ').pop();
      if (!anh) {
        if (chinh) { if (thanh(cuoi) !== thanh(chinh)) { d += 0.5; ly.push(`thanh ${thanh(cuoi) === 'B' ? 'bằng' : 'trắc'}, đổi nhịp với tên chính ${chinh}`); } if (vanCuoi(cuoi) === vanCuoi(chinh)) d -= 0.5; }
        if (thanh(cuoi) !== thanh(ho)) d += 0.2;
      } else {
        if (chinh && KHONG_DAU(cuoi)[0] === KHONG_DAU(chinh)[0]) { d += 0.6; ly.push(`cùng chữ cái đầu với tên chính ${chinh}`); }
        if (KHONG_DAU(cuoi).slice(-1) === KHONG_DAU(ho)[0]) d -= 0.3; else d += 0.1; // đọc liền "tên + họ" không bị dính âm
      }
      const ts = NN.thanSo(x.ten, ctx.be); const s = [[ts.expression, 'số biểu đạt']].map(([n]) => rutTS(n) === rutTS(bm.lp) ? 2 : NHOM_SO_TS.some((k) => k.includes(rutTS(n)) && k.includes(rutTS(bm.lp))) ? 1 : 0)[0]; d += 0.2 * s; if (s === 2) ly.push(`số biểu đạt ${ts.expression} trùng số chủ đạo của bé`);
      return { ten: x.ten, y: x.y, chuDe: x.nhom.map((n) => DB.NHOM[n]).join(', '), hanh: x.hanh, bienTap: !!x.bienTap, diem: Math.round(d * 100) / 100, lyDo: ly.slice(0, 3).join('; ') || 'dễ gọi, nghĩa lành' };
    };
    const lay = (ds, anh) => {
      const xep = ds.filter((x) => (!gk || x.gioi === 'c' || x.gioi === gk) && !x.ten.split(' ').some((c) => camTen.has(c.toLowerCase()))).map((x) => cham(x, anh)).sort((a, b) => b.diem - a.diem || a.ten.localeCompare(b.ten, 'vi'));
      const so = Math.max(10, Math.min(16, xep.filter((x) => x.diem >= 1).length)); const dem = {}; const ra = [];
      for (const x of xep) { const k = x.hanh || '-'; if ((dem[k] || 0) >= 7) continue; dem[k] = (dem[k] || 0) + 1; ra.push(x); if (ra.length >= so) break; }
      for (const x of xep) { if (ra.length >= 10) break; if (!ra.includes(x)) ra.push(x); }
      return ra;
    };
    return { nha: lay(nhaDs, false), anh: lay(anhDs, true) };
  }

  function goiYTen(yc, ctx, D) {
    const gioi = yc.gioi === 'nu' ? 'nu' : yc.gioi === 'nam' ? 'nam' : 'chung';
    const kho = QUEN[gioi];
    const coNghia = (c) => { const t = tra(c); return t && t.nghia; };
    const hopGioi = (c) => { const t = tra(c); if (!t) return false; if (gioi === 'chung') return true; return t.gioi === 'c' || t.gioi === (gioi === 'nu' ? 'f' : 'n'); };
    const cam = new Set([...ctx.tranh, ...ctx.nguoiThan.map((p) => p.ten.trim().split(/\s+/).pop())].map((x) => x.toLowerCase()));
    const loc = (ds) => [...new Set(ds)].filter((c) => coNghia(c) && hopGioi(c) && !TRANH_AM.includes(c) && !cam.has(c.toLowerCase()) && !ctx.hoChu.map((h) => h.toLowerCase()).includes(c.toLowerCase()));
    const dem = (yc.demThich || '').trim(), chinh = (yc.chinhThich || '').trim();
    const dai = [2, 3, 4].includes(+yc.doDai) ? +yc.doDai : 0;
    const soChuTen = (n) => n - ctx.hoLen; // số chữ phần tên
    const doDaiDs = dai ? [dai] : [3];
    const demCo = dem ? dem.split(/\s+/) : []; const ung = [];
    for (const n of doDaiDs) {
      const k = soChuTen(n); if (k < 1 && !dem && !chinh) continue;
      const dsDem = loc(kho.dem), dsChinh = chinh ? [chinh] : loc(kho.chinh); const can = Math.max(0, k - 1 - demCo.length); // số chữ đệm còn phải thêm
      let ghep = [[]]; for (let i = 0; i < can; i++) ghep = ghep.flatMap((g) => dsDem.filter((b) => !g.includes(b) && !demCo.includes(b)).map((b) => [...g, b]));
      for (const g of ghep) for (const c of dsChinh) if (!g.includes(c) && !demCo.includes(c)) ung.push([...demCo, ...g, c]);
    }
    const ket = [];
    const daXet = new Set();
    for (const ten of ung) {
      const key = ten.join(' ').toLowerCase(); if (daXet.has(key)) continue; daXet.add(key);
      if (ten.some((c) => !coNghia(c))) { if (ten.some((c) => !coNghia(c) && !demCo.includes(c) && c !== chinh)) continue; }
      const hoTen = [...ctx.hoChu, ...ten].join(' ');
      const p = phanTich(hoTen, ctx);
      const tn = chamTuNhien(ctx.hoChu, ten, ctx);
      const ts = lopThanSo(hoTen, ctx.be);
      const thieuNghia = ten.filter((c) => !coNghia(c));
      const diem = p.diem + tn.d + 0.3 * ts.diem - (thieuNghia.length ? 5 : 0);
      ket.push({ ...p, ten, diemTuNhien: tn, thanSoLop: ts, diemMoi: Math.round(diem * 10) / 10, thieuNghia });
    }
    ket.sort((a, b) => b.diemMoi - a.diemMoi || a.hoTen.localeCompare(b.hoTen, 'vi'));
    // đa dạng: mỗi tên chính không quá 2 lần, mỗi tên đệm không quá 3 lần
    const demChinh = {}, demDem = {}; const ra = [];
    for (const k of ket) {
      const c = k.ten[k.ten.length - 1]; if (!chinh && (demChinh[c] || 0) >= 2) continue;
      if (k.ten.slice(0, -1).some((x) => !demCo.includes(x) && (demDem[x] || 0) >= 3)) continue;
      demChinh[c] = (demChinh[c] || 0) + 1; k.ten.slice(0, -1).forEach((x) => { demDem[x] = (demDem[x] || 0) + 1; });
      ra.push(k); if (ra.length >= (yc.soLuong || 10)) break;
    }
    for (const k of ra) {
      const ten = k.ten; const chinhChu = ten[ten.length - 1]; const tc = tra(chinhChu);
      k.nghiaCau = ten.every((c) => coNghia(c)) ? 'Tên ' + [...ctx.hoChu, ...ten].join(' ') + ': ' + moTaNghia(ten) : 'Tên ' + [...ctx.hoChu, ...ten].join(' ') + ': ' + ten.filter(coNghia).map((c) => `${c} nghĩa là ${tra(c).nghia}`).join('; ') + (ten.some((c) => !coNghia(c)) ? `; chữ ${ten.filter((c) => !coNghia(c)).join(', ')} chưa có nghĩa trong bảng chữ của EMI nên không diễn giải.` : '.');
      const vi = [];
      if (tc && tc.hanh) { if (ctx.hy.includes(tc.hanh)) vi.push(`tên chính ${chinhChu} mang hành ${tc.hanh}, là hành lá số của bé cần`); else if (ctx.ky.includes(tc.hanh)) vi.push(`tên chính ${chinhChu} mang hành ${tc.hanh}, là hành lá số nên tiết chế`); else vi.push(`tên chính ${chinhChu} mang hành ${tc.hanh}, không thuộc hành cần bổ sung cũng không thuộc hành cần tiết chế`); }
      else vi.push(`bảng chữ chưa xác định ngũ hành của chữ ${chinhChu}`);
      const demHy = ten.slice(0, -1).filter((c) => tra(c) && tra(c).hanh && ctx.hy.includes(tra(c).hanh));
      if (demHy.length) vi.push(`tên đệm ${demHy.join(', ')} cũng mang hành lá số cần`);
      const am = k.diemTuNhien.y.length ? k.diemTuNhien.y.join(', ') : `các chữ ${[...ctx.hoChu, ...ten].map(dauThanh).join(', ')} có thanh khác nhau nên đọc tự nhiên`;
      vi.push('về âm điệu, ' + am);
      k.viSao = 'Hợp với bé vì ' + vi.join('; ') + '.';
      k.thanSoCau = ts_cau(k);
    }
    return { ds: ra, dem, chinh, dai, hy: ctx.hy, ky: ctx.ky };
  }
  const ts_cau = (k) => k.thanSoLop.cau;

  function danhGiaTenDayDu(hoTen, ctx) {
    const p = phanTich(hoTen, ctx); const chu = hoTen.trim().split(/\s+/); const ten = chu.slice(ctx.hoLen);
    const tn = chamTuNhien(chu.slice(0, ctx.hoLen), ten, ctx);
    return { p, tn, ts: lopThanSo(hoTen, ctx.be) };
  }
  return { baoCao, phanTich, QUY_TAC, goiYTen, danhGiaTenDayDu };
});
