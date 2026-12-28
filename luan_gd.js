/* LUẬN GIA ĐÌNH v1 (24/12/2026) – theo LN03 "EMI FAMILY DESTINY & CHILD PLANNING ENGINE".
 * Báo cáo gia đình 12 mục (chế độ 4) và kế hoạch sinh con (chế độ 5).
 * Quan hệ can chi: hợp/xung can; tam hợp, lục hợp, xung, hình, hại, phá chi (Uyên Hải Tử Bình, Tam Mệnh Thông Hội).
 * Không chấm điểm số; phân hạng theo quy tắc công khai. Không khuyên trì hoãn sinh con, không can thiệp thời điểm sinh. */
if (typeof L_ === 'undefined' && typeof require === 'function') require('./loi.js');
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory(require('./luan_nc.js'));
  else root.LuanGD = factory(root.LuanNC);
})(typeof self !== 'undefined' ? self : this, function (NC) {
  const X = NC._; const { HANH_CAN, HANH_CHI, SINH, KHAC, TRAIT, TEN_NHOM, muc, SRC } = X;
  const SRC_HX = L_('gd.src-hx');
  const SRC_TM = L_('gd.src-tm');
  const chuan = (c) => (c === 'Tỵ' ? 'Tị' : c);
  const cap = (ds, a, b) => ds.some(([x, y]) => (x === a && y === b) || (x === b && y === a));
  const CAN_HOP = [['Giáp', 'Kỷ'], ['Ất', 'Canh'], ['Bính', 'Tân'], ['Đinh', 'Nhâm'], ['Mậu', 'Quý']];
  const CAN_XUNG = [['Giáp', 'Canh'], ['Ất', 'Tân'], ['Bính', 'Nhâm'], ['Đinh', 'Quý']];
  const LUC_HOP = [['Tý', 'Sửu'], ['Dần', 'Hợi'], ['Mão', 'Tuất'], ['Thìn', 'Dậu'], ['Tị', 'Thân'], ['Ngọ', 'Mùi']];
  const TAM_HOP = [['Thân', 'Tý', 'Thìn'], ['Dần', 'Ngọ', 'Tuất'], ['Tị', 'Dậu', 'Sửu'], ['Hợi', 'Mão', 'Mùi']];
  const XUNG = [['Tý', 'Ngọ'], ['Sửu', 'Mùi'], ['Dần', 'Thân'], ['Mão', 'Dậu'], ['Thìn', 'Tuất'], ['Tị', 'Hợi']];
  const HINH = [['Dần', 'Tị'], ['Tị', 'Thân'], ['Dần', 'Thân'], ['Sửu', 'Tuất'], ['Tuất', 'Mùi'], ['Sửu', 'Mùi'], ['Tý', 'Mão']];
  const TU_HINH = ['Thìn', 'Ngọ', 'Dậu', 'Hợi'];
  const HAI = [['Tý', 'Mùi'], ['Sửu', 'Ngọ'], ['Dần', 'Tị'], ['Mão', 'Thìn'], ['Thân', 'Hợi'], ['Dậu', 'Tuất']];
  const PHA = [['Tý', 'Dậu'], ['Ngọ', 'Mão'], ['Thân', 'Tị'], ['Dần', 'Hợi'], ['Thìn', 'Sửu'], ['Tuất', 'Mùi']];
  function qhCan(a, b) { return cap(CAN_HOP, a, b) ? 'hợp' : cap(CAN_XUNG, a, b) ? 'xung' : ''; }
  function qhChi(a, b) {
    a = chuan(a); b = chuan(b); const r = [];
    if (cap(LUC_HOP, a, b)) r.push('lục hợp'); if (a !== b && TAM_HOP.some((g) => g.includes(a) && g.includes(b))) r.push('tam hợp');
    if (cap(XUNG, a, b)) r.push('xung'); if (cap(HINH, a, b) || (a === b && TU_HINH.includes(a))) r.push(a === b ? 'tự hình' : 'hình');
    if (cap(HAI, a, b)) r.push('hại'); if (cap(PHA, a, b)) r.push('phá'); return r;
  }
  const MEM = { 'can hợp': L_('gd.mem.can-hop'), 'can xung': L_('gd.mem.can-xung'), 'lục hợp': 'gắn kết', 'tam hợp': L_('gd.mem.tam-hop'), xung: L_('gd.mem.xung'), hình: L_('gd.mem.hinh'), 'tự hình': L_('gd.mem.tu-hinh'), hại: L_('gd.mem.hai'), phá: L_('gd.mem.pha') };
  const moTa = (ds) => ds.map((q) => `${q} (${MEM[q] || q})`).join(', ');
  const tot = (ds) => ds.filter((q) => /hợp/.test(q)).length, xau = (ds) => ds.filter((q) => /xung|hình/.test(q)).length, nhe = (ds) => ds.filter((q) => /hại|phá/.test(q)).length;
  const sao = (hs, c) => hs.saoCung(c);
  const coSao = (hs, cs, ds) => cs.flatMap((c) => sao(hs, c)).filter((s) => ds.includes(s)).length + cs.reduce((a, c) => a + ((hs.cung(c).phuTinh || []).some((x) => /Lộc Tồn/.test(x)) && ds.includes('Lộc Tồn') ? 1 : 0), 0);

  // ===== Đối chiếu hai người: can chi, ngũ hành =====
  function doiChieu(a, b, tenA, tenB) {
    const ta = a.rTT.tru, tb = b.rTT.tru;
    const hang = [['năm', 0], ['tháng', 1], ['ngày', 2], ['giờ', 3]].map(([t, i]) => ({ tru: t, can: qhCan(ta[i].can, tb[i].can), chi: qhChi(ta[i].chi, tb[i].chi), a: ta[i].canChi, b: tb[i].canChi }));
    const ha = HANH_CAN[a.nc], hb = HANH_CAN[b.nc];
    const nc = ha === hb ? L_('gd.doi-chieu.nc') : SINH[ha] === hb ? L_('gd.doi-chieu.nc~2', tenA, tenB, tenA) : SINH[hb] === ha ? L_('gd.doi-chieu.nc~3', tenB, tenA, tenB) : KHAC[ha] === hb ? L_('gd.doi-chieu.nc~4', tenA, tenB, tenA) : L_('gd.doi-chieu.nc~5', tenB, tenA, tenB);
    const manh = (h) => Object.entries(h.rTT.lucNguHanh).sort((x, y) => y[1] - x[1]).slice(0, 2).map((x) => x[0]);
    const boTro = [a.hy.filter((x) => manh(b).includes(x)).length ? L_('gd.doi-chieu.bo-tro', tenB, tenA, a.hy.filter((x) => manh(b).includes(x)).join(', ')) : '', b.hy.filter((x) => manh(a).includes(x)).length ? L_('gd.doi-chieu.bo-tro~2', tenA, tenB, b.hy.filter((x) => manh(a).includes(x)).join(', ')) : ''].filter(Boolean);
    return { hang, nc, boTro, canNgay: qhCan(a.nc, b.nc) };
  }

  // ===== Lợi thế từng người (mô hình luận giải – AI) =====
  function loiThe(a, b, tenA, tenB) {
    const tieu = [
      [L_('gd.loi-the.tieu.quan-ly-tai-chinh'), (h) => h.diem.TAI + coSao(h, ['Tài Bạch', 'Mệnh'], ['Vũ Khúc', 'Thiên Phủ', 'Thái Âm', 'Lộc Tồn']) * 0.7, L_('gd.loi-the.tieu.quan-ly-tai-chinh~2')],
      [L_('gd.loi-the.tieu'), (h) => h.diem.QUAN * 0.7 + h.diem.THUC * 0.5 + (h.vuong ? 0.8 : 0) + coSao(h, ['Mệnh', 'Quan Lộc'], ['Thất Sát', 'Phá Quân', 'Tham Lang', 'Tử Vi', 'Thái Dương']) * 0.6, L_('gd.loi-the.tieu~2')],
      [L_('gd.loi-the.tieu.doi-ngoai-ket-noi'), (h) => h.diem.THUC * 0.6 + h.diem.TY * 0.3 + coSao(h, ['Mệnh', 'Thiên Di'], ['Thái Dương', 'Tham Lang', 'Cự Môn', 'Thiên Cơ', 'Thiên Đồng']) * 0.7, L_('gd.loi-the.tieu.doi-ngoai-ket-noi~2')],
      [L_('gd.loi-the.tieu~3'), (h) => h.diem.AN * 0.8 + coSao(h, ['Mệnh', 'Điền Trạch', 'Phúc Đức'], ['Thiên Phủ', 'Thái Âm', 'Thiên Đồng', 'Thiên Lương', 'Thiên Tướng']) * 0.6, L_('gd.loi-the.tieu~4')]];
    return tieu.map(([ten, f, cc]) => { const x = f(a), y = f(b); const ai = Math.abs(x - y) < 0.5 ? 'tương đương' : x > y ? tenA : tenB;
      return muc(`Thiên hướng ${ten}: ${ai === 'tương đương' ? L_('gd.loi-the') : ai + ' nghiêng hơn'}.`, [SRC.TBCT, SRC.TTL('Mệnh và các cung liên quan'), SRC.TV02], 'AI', ai === 'tương đương' ? L_('gd.loi-the~2') : L_('gd.loi-the~3', ai), `Căn cứ: ${cc}`); });
  }

  // ===== Vận gia đình 10 năm =====
  function vanGiaDinh(a, b, tenA, tenB, namXet) {
    const Y = []; for (let y = namXet; y < namXet + 10; y++) Y.push(y);
    const lnOf = (hs, y) => { const cc = canChiNam(y); return X.vanNhan(hs, cc[0], cc[1]); };
    return Y.map((y) => { const va = lnOf(a, y), vb = lnOf(b, y); const cc = canChiNam(y);
      const g = va === 'thuận' && vb === 'thuận' ? L_('gd.van-gia-dinh.g') : va === 'nên củng cố' && vb === 'nên củng cố' ? L_('gd.van-gia-dinh.g~2') : va === 'thuận' || vb === 'thuận' ? L_('gd.van-gia-dinh.g~3', va === 'thuận' ? tenA : tenB) : L_('gd.van-gia-dinh.g~4');
      return { nam: y, canChi: cc.join(' '), a: va, b: vb, giaDinh: g }; });
  }
  const CAN = ['Giáp', 'Ất', 'Bính', 'Đinh', 'Mậu', 'Kỷ', 'Canh', 'Tân', 'Nhâm', 'Quý'], CHI = ['Tý', 'Sửu', 'Dần', 'Mão', 'Thìn', 'Tị', 'Ngọ', 'Mùi', 'Thân', 'Dậu', 'Tuất', 'Hợi'];
  const canChiNam = (y) => [CAN[(y - 4) % 10], CHI[(y - 4) % 12]];
  // Ngũ hổ độn: can tháng Dần theo can năm
  const DAU_THANG = { Giáp: 'Bính', Kỷ: 'Bính', Ất: 'Mậu', Canh: 'Mậu', Bính: 'Canh', Tân: 'Canh', Đinh: 'Nhâm', Nhâm: 'Nhâm', Mậu: 'Giáp', Quý: 'Giáp' };
  const THANG_TIET = [['Dần', 'Lập Xuân', '4/2', '5/3'], ['Mão', 'Kinh Trập', '6/3', '4/4'], ['Thìn', 'Thanh Minh', '5/4', '5/5'], ['Tị', 'Lập Hạ', '6/5', '5/6'], ['Ngọ', 'Mang Chủng', '6/6', '6/7'], ['Mùi', 'Tiểu Thử', '7/7', '7/8'], ['Thân', 'Lập Thu', '8/8', '7/9'], ['Dậu', 'Bạch Lộ', '8/9', '7/10'], ['Tuất', 'Hàn Lộ', '8/10', '6/11'], ['Hợi', 'Lập Đông', '7/11', '6/12'], ['Tý', 'Đại Tuyết', '7/12', '5/1'], ['Sửu', 'Tiểu Hàn', '6/1', '3/2']];
  function thangCuaNam(y) { const c0 = CAN.indexOf(DAU_THANG[canChiNam(y)[0]]); return THANG_TIET.map(([chi, tiet, tu, den], i) => ({ canChi: CAN[(c0 + i) % 10] + ' ' + chi, can: CAN[(c0 + i) % 10], chi, tiet, khoang: `${tu}/${i === 11 ? y + 1 : y} – ${den}/${i >= 10 ? y + 1 : y}` })); }

  // ===== Đánh giá một mốc (năm/tháng/ngày) với cha và mẹ =====
  function voiChaMe(can, chi, cha, me) {
    const xet = (hs, ten) => { const r = [...qhChi(chi, hs.rTT.tru[0].chi).map((q) => q + ' với tuổi'), ...qhChi(chi, hs.rTT.tru[2].chi).map((q) => q + ' với chi ngày')]; const qc = qhCan(can, hs.nc); if (qc) r.push('can ' + qc + ' với nhật chủ');
      const bt = [HANH_CAN[can], HANH_CHI[chi]].filter((h) => hs.hy.includes(h)); return { ten, ds: r, boTro: [...new Set(bt)] }; };
    const A = xet(cha, 'cha'), B = xet(me, 'mẹ');
    const t = tot(A.ds) + tot(B.ds) + (A.boTro.length ? 1 : 0) + (B.boTro.length ? 1 : 0) + A.ds.filter((x) => /can hợp/.test(x)).length + B.ds.filter((x) => /can hợp/.test(x)).length;
    const x = xau(A.ds) + xau(B.ds) + A.ds.filter((q) => /can xung/.test(q)).length + B.ds.filter((q) => /can xung/.test(q)).length; const n = nhe(A.ds) + nhe(B.ds);
    const hang = x === 0 && t >= 2 ? 'cao' : x === 0 ? 'khá' : 'cần cân nhắc';
    const mt = (o) => `${o.ds.length ? o.ds.map((q) => { const [r, w] = q.split(' với '); return `${r} với ${w} (${MEM[r] || r})`; }).join('; ') : L_('gd.voi-cha-me.mt')}${o.boTro.length ? '; mang hành ' + o.boTro.join(', ') + ' mà ' + o.ten + ' cần' : ''}`;
    return { hang, t, x, n, cha: mt(A), me: mt(B) };
  }
  const QUY_TAC = L_('gd.quy-tac');

  function keHoachSinh(cha, me, tuNam, soNam, ngayDuSinh, D) {
    const nam = []; for (let y = tuNam; y < tuNam + soNam; y++) { const [c, ch] = canChiNam(y); nam.push({ nam: y, canChi: c + ' ' + ch, hanh: `${HANH_CAN[c]}/${HANH_CHI[ch]}`, ...voiChaMe(c, ch, cha, me) }); }
    const thuTu = { cao: 0, khá: 1, 'cần cân nhắc': 2 };
    const xep = [...nam].sort((a, b) => thuTu[a.hang] - thuTu[b.hang] || b.t - a.t || a.n - b.n || a.nam - b.nam);
    const thang = (y) => { const [cn, chn] = canChiNam(y); return thangCuaNam(y).map((m) => { const v = voiChaMe(m.can, m.chi, cha, me); const vn = qhChi(m.chi, chn).filter((q) => /xung|hình/.test(q)); return { ...m, ...v, voiNam: vn.length ? moTa(vn) + ' với năm' : '', hang: vn.length && v.hang === 'cao' ? 'khá' : v.hang }; }); };
    const top = xep.slice(0, 3).map((n) => { const ts = thang(n.nam); const tot1 = [...ts].sort((a, b) => thuTu[a.hang] - thuTu[b.hang] || b.t - a.t)[0]; return { ...n, thangTot: tot1, thang: ts }; });
    let ngay = null;
    if (ngayDuSinh && D) { const r = D.TuTru.lapLaSo({ ...ngayDuSinh, gio: 12, phut: 0, gioiTinh: 'nam' }); const t = r.tru; ngay = { ngay: `${ngayDuSinh.ngay}/${ngayDuSinh.thang}/${ngayDuSinh.nam}`, nam: t[0].canChi, thang: t[1].canChi, ngayCC: t[2].canChi, tiet: r.dauVao.tietKhi, amLich: r.dauVao.amLich, ...voiChaMe(t[2].can, t[2].chi, cha, me), voiNam: voiChaMe(t[0].can, t[0].chi, cha, me), voiThang: voiChaMe(t[1].can, t[1].chi, cha, me) }; }
    return tongHopKeHoach({ nam, xep, top, ngay, quyTac: QUY_TAC }, cha, me, ngayDuSinh, D);
  }

  // ===== Báo cáo gia đình 12 mục =====
  function baoCao(yc, D) {
    const a = X.hoSo(yc.o, D); const tenA = yc.o.gioiTinh === 'nu' ? 'vợ' : 'chồng';
    const vc = (yc.nguoiKhac || []).find((x) => x.vaiTro === 'vợ/chồng' && x.o);
    const con = (yc.nguoiKhac || []).filter((x) => x.vaiTro.startsWith('con') && x.o);
    const thieu = []; if (!vc) thieu.push(L_('gd.bao-cao'));
    const phan = [];
    const tq = (hs, ten) => { const p = X.chanDung(hs, D); return { ten: L_('gd.bao-cao.tq.ten', ten), tom: p.tom, muc: p.muc }; };
    phan.push(tq(a, `người ${tenA} (bạn)`));
    let b = null, tenB = tenA === 'chồng' ? 'vợ' : 'chồng';
    if (vc) {
      b = X.hoSo({ ...vc.o, namXet: yc.o.namXet, phai: yc.o.phai }, D); phan.push(tq(b, `người ${tenB}`));
      const dc = doiChieu(a, b, 'bạn', tenB);
      const pt = b.saoCung('Phu Thê'), pa = a.saoCung('Phu Thê');
      phan.push({ ten: L_('gd.bao-cao.ten'), tom: `Nhật chủ: ${dc.nc}.`, bangTru: dc.hang, muc: [
        muc(L_('gd.bao-cao.muc', dc.hang.map((h) => `trụ ${h.tru} ${h.a} – ${h.b}: ${[h.can ? 'can ' + h.can : '', ...h.chi.map((q) => q + ' (' + MEM[q] + ')')].filter(Boolean).join(', ') || L_('gd.bao-cao.muc~2')}`).join('; ')), [SRC_HX, SRC_TM], dc.hang.some((h) => h.chi.some((q) => /xung|hình/.test(q))) ? 'C' : 'B', dc.hang.some((h) => h.chi.some((q) => /xung|hình/.test(q))) ? L_('gd.bao-cao.muc~3') : L_('gd.bao-cao.muc~4')),
        muc(L_('gd.bao-cao.muc~5', dc.boTro.join('; ') || L_('gd.bao-cao.muc~6')), [SRC.TBCT + ' (hỷ dụng)', SRC.CT], 'AI', ''),
        muc(L_('gd.bao-cao.muc~7', pa.join(', ') || L_('gd.bao-cao.muc~8'), tenB, pt.join(', ') || L_('gd.bao-cao.muc~9')), [SRC.TTL('Phu Thê'), SRC.TV02], pa.length && pt.length ? 'B' : 'D', L_('gd.bao-cao.muc~10')),
        muc(L_('gd.bao-cao.muc~11', a.saoCung('Mệnh').join(', ') || L_('gd.bao-cao.muc~12'), tenB, b.saoCung('Mệnh').join(', ') || L_('gd.bao-cao.muc~13'), TEN_NHOM[a.xep[0][0]], TRAIT[a.xep[0][0]][0], tenB, TEN_NHOM[b.xep[0][0]], TRAIT[b.xep[0][0]][0]), [SRC.TTT, SRC.TTL('Mệnh')], 'AI', a.xep[0][0] === b.xep[0][0] ? L_('gd.bao-cao.muc~14') : L_('gd.bao-cao.muc~15'))] });
      phan.push({ ten: L_('gd.bao-cao.ten~2'), tom: L_('gd.bao-cao.tom'), muc: loiThe(a, b, 'bạn', tenB) });
      const bot = (hs) => TRAIT[hs.xep[0][0]][1];
      phan.push({ ten: L_('gd.bao-cao.ten~3'), tom: L_('gd.bao-cao.tom~2'), muc: [
        muc(L_('gd.bao-cao.muc~16', TRAIT[a.xep[0][0]][0], bot(a)), [SRC.TBCT, SRC.TTT], 'AI', L_('gd.bao-cao.muc~17')),
        muc(L_('gd.bao-cao.muc~18', tenB[0].toUpperCase() + tenB.slice(1), TRAIT[b.xep[0][0]][0], bot(b)), [SRC.TBCT, SRC.TTT], 'AI', L_('gd.bao-cao.muc~19')),
        muc(L_('gd.bao-cao.muc~20', Math.abs(a.diem.TAI - b.diem.TAI) > 0.8 ? L_('gd.bao-cao.muc~21') : L_('gd.bao-cao.muc~22'), a.diem.TY + b.diem.TY > 3 ? L_('gd.bao-cao.muc~23') : ''), [SRC.TBCT, SRC.UH], 'AI', L_('gd.bao-cao.muc~24')),
        muc(L_('gd.bao-cao.muc~25'), [SRC.LN01, 'Chu Dịch – quẻ Gia Nhân (37), Đại Tượng'], 'AI', '')] });
      const vgd = vanGiaDinh(a, b, 'bạn', tenB, yc.o.namXet);
      phan.push({ ten: L_('gd.bao-cao.ten~4'), tom: L_('gd.bao-cao.tom~3', X.suNghiep(a, D).tom, tenB, X.suNghiep(b, D).tom), vanGD: vgd, muc: [
        muc(L_('gd.bao-cao.muc~26', X.taiLoc(a, D).tom, tenB[0].toUpperCase() + tenB.slice(1), X.taiLoc(b, D).tom), [SRC.TBCT, SRC.TTL('Tài Bạch')], 'B', L_('gd.bao-cao.muc~27')),
        muc(L_('gd.bao-cao.muc~28', vgd.filter((x) => x.a === 'thuận' && x.b === 'thuận').map((x) => x.nam).join(', ') || L_('gd.bao-cao.muc~29'), vgd.filter((x) => x.a === 'nên củng cố' && x.b === 'nên củng cố').map((x) => x.nam).join(', ') || 'không có'), [SRC.TT03, SRC.LN01], 'AI', L_('gd.bao-cao.muc~30'))] });
    }
    const gd = X.giaDao(a, D); phan.push({ ten: L_('gd.bao-cao.ten~5'), tom: gd.tom, muc: [...gd.muc, ...(b ? [muc(L_('gd.bao-cao.muc~31', tenB, b.saoCung('Phụ Mẫu').join(', ') || L_('gd.bao-cao.muc~32'), b.saoCung('Huynh Đệ').join(', ') || L_('gd.bao-cao.muc~33'), b.rTT.tru[0].canChi), [SRC.TTL('Phụ Mẫu, Huynh Đệ'), SRC.TBCT], 'B', L_('gd.bao-cao.muc~34'))] : [])] });
    const cc = X.conCai(a, D); const mucCon = [...cc.muc.filter((m) => m.nhan !== 'D')];
    con.forEach((c) => { const hk = X.hoSo({ ...c.o, namXet: yc.o.namXet, phai: yc.o.phai }, D); mucCon.push(muc(L_('gd.bao-cao~2', c.vaiTro[0].toUpperCase() + c.vaiTro.slice(1), hk.nc, HANH_CAN[hk.nc], hk.rTT.vuongSuy.ketLuan.toLowerCase(), hk.hy.join(', ') || L_('gd.bao-cao~3')), [SRC.TBCT, SRC.TTT], hk.rTT.vuongSuy.muc), ...X.veCon(a, hk, D).map((m) => ({ ...m, nhanDinh: `[${c.vaiTro} – với bạn] ` + m.nhanDinh })), ...(b ? X.tuongHop(b, hk, c.vaiTro, D, tenB).slice(0, 2).map((m) => ({ ...m, nhanDinh: `[${c.vaiTro} – với ${tenB}] ` + m.nhanDinh })) : [])); });
    if (!con.length) mucCon.push(muc(L_('gd.bao-cao~4'), ['LN03 – mục IV'], 'D', ''));
    phan.push({ ten: L_('gd.bao-cao.ten~6'), tom: cc.tom, muc: mucCon, luuY: L_('gd.bao-cao.luu-y') });
    phan.push({ ten: L_('gd.bao-cao.ten~7'), tom: L_('gd.bao-cao.tom~4'), muc: [muc(L_('gd.bao-cao.muc~35'), [SRC.LN01, 'LN03 – mục VII'], 'AI', L_('gd.bao-cao.muc~36'))] });
    return { thieu, phan, coVC: !!b, a, b, tenB };
  }

  // ===== Phiên 33 (25/12/2026): mức tương hợp tổng hợp khi chọn năm / tháng / ngày sinh cho con =====
  // Ba lớp theo thứ tự Tứ Trụ (45%) → Tử Vi (35%) → Phương Tây (20%). Mỗi lớp chấm 0–100, mốc trung tính 50.
  // Cách chấm là thiết kế minh bạch của EMI, dựa trên các quan hệ ứng dụng đã dùng (hợp xung hình hại can chi, hỷ dụng thần,
  // an Lộc Tồn – Kình Dương – Đà La – Khôi Việt theo can năm, cung Tử Nữ, cung Mặt Trời, số chủ đạo). Đây không phải điểm số ghi trong sách.
  const TRONG_SO = { tuTru: 0.45, tuVi: 0.35, tay: 0.20 };
  const kep = (x) => Math.max(0, Math.min(100, x));
  const lam = (x) => Math.round(x);
  function mucTH(d) { return d >= 75 ? 'Rất hợp' : d >= 62 ? 'Hợp' : d >= 48 ? 'Khá hòa hợp' : d >= 36 ? 'Cần dung hòa' : 'Cần cân nhắc'; }
  const chiCua = (cc) => chuan(String(cc || '').split(' ').pop());
  const dsTen = (a) => a.length <= 1 ? a.join('') : a.slice(0, -1).join(', ') + ' và ' + a[a.length - 1];
  const hanhCuc = (cuc) => (String(cuc || '').match(/Thủy|Mộc|Kim|Thổ|Hỏa/) || [''])[0];
  const nguoi2 = (cha, me) => [[cha, 'cha'], [me, 'mẹ']];
  // Sao theo can năm: Tử Vi Đẩu Số Tân Biên – Vân Đằng Thái Thứ Lang, tr. 7–9
  const LOC_TON = { Giáp: 'Dần', Ất: 'Mão', Bính: 'Tị', Mậu: 'Tị', Đinh: 'Ngọ', Kỷ: 'Ngọ', Canh: 'Thân', Tân: 'Dậu', Nhâm: 'Hợi', Quý: 'Tý' };
  const KHOI_VIET = { Giáp: ['Sửu', 'Mùi'], Mậu: ['Sửu', 'Mùi'], Ất: ['Tý', 'Thân'], Kỷ: ['Tý', 'Thân'], Canh: ['Ngọ', 'Dần'], Tân: ['Ngọ', 'Dần'], Bính: ['Hợi', 'Dậu'], Đinh: ['Hợi', 'Dậu'], Nhâm: ['Mão', 'Tị'], Quý: ['Mão', 'Tị'] };
  const keBen = (chi, b) => CHI[(CHI.indexOf(chuan(chi)) + b + 12) % 12];
  const SAT6 = ['Kình Dương', 'Đà La', 'Hỏa Tinh', 'Linh Tinh', 'Địa Không', 'Địa Kiếp'];
  const CAT_PHU = ['Tả Phù', 'Hữu Bật', 'Văn Xương', 'Văn Khúc', 'Thiên Khôi', 'Thiên Việt', 'Lộc Tồn', 'Thiên Mã'];
  function chatLuongCung(c) {
    let d = 0; const tot = [], xau = [];
    for (const s of c.chinhTinh || []) {
      if (/Miếu|Vượng|Đắc/.test(s.sang)) { d += 0.5; tot.push(s.ten + ' ' + String(s.sang).toLowerCase()); }
      if (/Hãm/.test(s.sang)) { d -= 0.5; xau.push(s.ten + ' hãm'); }
      if (s.hoa && s.hoa !== 'Kỵ') { d += 1; tot.push(s.ten + ' Hóa ' + s.hoa); }
      if (s.hoa === 'Kỵ') { d -= 1; xau.push(s.ten + ' Hóa Kỵ'); }
    }
    for (const p of c.phuTinh || []) {
      const ten = p.replace(/\(.*\)/, '');
      if (/\((Lộc|Quyền|Khoa)\)/.test(p)) { d += 1; tot.push(p.replace('(', ' Hóa ').replace(')', '')); }
      if (/\(Kỵ\)/.test(p)) { d -= 1; xau.push(ten + ' Hóa Kỵ'); }
      if (SAT6.includes(ten)) { d -= 0.5; xau.push(ten); }
      if (CAT_PHU.includes(ten)) { d += 0.4; tot.push(ten); }
    }
    return { d, tot, xau, vcd: !!c.vcd };
  }
  const DIEM_QH = { 'lục hợp': 10, 'tam hợp': 8, xung: -12, 'hình': -8, 'tự hình': -5, 'hại': -5, 'phá': -3 };
  const DIEM_CAN = { 'hợp': 6, 'xung': -6 };
  const Y_QH = { 'lục hợp': 'gắn bó', 'tam hợp': 'cùng nhịp', xung: 'dễ khác nhịp', 'hình': 'dễ va chạm nhỏ', 'tự hình': 'dễ giống tính nhau', 'hại': 'dễ hiểu lầm', 'phá': 'dễ xáo trộn' };
  const diemDS = (q) => q.reduce((a, r) => a + (r.startsWith('can ') ? DIEM_CAN[r.slice(4)] || 0 : DIEM_QH[r] || 0), 0);

  // ---- Lớp 1: Tứ Trụ ----
  function lopTuTru(moc, them, cha, me) {
    const cu = voiChaMe(moc.can, moc.chi, cha, me);
    let d = 50 + 4 * cu.t - 5 * cu.x - 1.5 * cu.n; const y = [];
    y.push('Theo cách đối chiếu can chi và ngũ hành như trước, ' + moc.ten + ' ' + moc.can + ' ' + moc.chi + ' với cha: ' + cu.cha + '; với mẹ: ' + cu.me + '.');
    const themQH = [];
    for (const [hs, ten] of nguoi2(cha, me)) {
      for (const i of [1, 3]) {
        const q = qhChi(moc.chi, hs.rTT.tru[i].chi); if (!q.length) continue;
        d += (i === 1 ? 0.6 : 0.4) * q.reduce((a, r) => a + (DIEM_QH[r] || 0), 0);
        themQH.push('chi ' + moc.chi + ' ' + dsTen(q) + ' với trụ ' + (i === 1 ? 'tháng' : 'giờ') + ' ' + hs.rTT.tru[i].canChi + ' của ' + ten);
      }
    }
    if (themQH.length) y.push('Xét thêm trụ tháng và trụ giờ của cha mẹ: ' + dsTen(themQH) + '.');
    const themBe = [];
    for (const t of them || []) {
      for (const [hs, ten] of nguoi2(cha, me)) {
        const q = [...qhChi(t.chi, hs.rTT.tru[0].chi), ...qhChi(t.chi, hs.rTT.tru[2].chi)];
        const qc = qhCan(t.can, hs.nc); if (qc) q.push('can ' + qc);
        if (!q.length) continue;
        d += 0.5 * diemDS(q);
        themBe.push('trụ ' + t.ten + ' ' + t.can + ' ' + t.chi + ' ' + dsTen(q) + ' với ' + ten);
      }
    }
    if (themBe.length) y.push('Các trụ khác đã biết của bé: ' + dsTen(themBe) + '.');
    const hanh = [...new Set([HANH_CAN[moc.can], HANH_CHI[moc.chi]])];
    const hy = [], ky = [];
    for (const [hs, ten] of nguoi2(cha, me)) {
      const h1 = hanh.filter((h) => hs.hy.includes(h)), k1 = hanh.filter((h) => (hs.ky || []).includes(h));
      if (h1.length) { d += 4 * h1.length; hy.push(ten + ' (cần ' + h1.join(', ') + ')'); }
      if (k1.length) { d -= 3 * k1.length; ky.push(ten + ' (kỵ ' + k1.join(', ') + ')'); }
    }
    const cauHanh = [];
    if (hy.length) cauHanh.push('Ngũ hành ' + hanh.join(', ') + ' của ' + moc.ten + ' này bổ sung cho ' + dsTen(hy));
    if (ky.length) cauHanh.push((cauHanh.length ? 'n' : 'N') + 'gũ hành này lại thuộc nhóm ' + dsTen(ky) + ' theo cách xét hỷ kỵ');
    if (!cha.hy.length && !me.hy.length) cauHanh.push('Lá số của cha mẹ chưa xác định rõ hành hỷ thần, nên phần bổ sung ngũ hành không làm thay đổi điểm');
    if (cauHanh.length) y.push(cauHanh.join('; ') + '.');
    const hc = HANH_CAN[moc.can]; const qhNC = [];
    for (const [hs, ten] of nguoi2(cha, me)) {
      const hp = HANH_CAN[hs.nc]; let diem = 0, mo;
      if (hc === hp) { diem = 2; mo = 'cùng hành ' + hc + ' với nhật chủ ' + hs.nc + ' của ' + ten; }
      else if (SINH[hc] === hp) { diem = 4; mo = 'hành ' + hc + ' sinh cho hành ' + hp + ' của nhật chủ ' + ten; }
      else if (SINH[hp] === hc) { diem = 4; mo = 'được hành ' + hp + ' của nhật chủ ' + ten + ' sinh cho'; }
      else if (KHAC[hc] === hp) { diem = -3; mo = 'hành ' + hc + ' khắc hành ' + hp + ' của nhật chủ ' + ten; }
      else { diem = -3; mo = 'bị hành ' + hp + ' của nhật chủ ' + ten + ' khắc'; }
      d += diem; qhNC.push(mo);
    }
    y.push('Can ' + moc.can + ' ' + qhNC[0] + ', và ' + qhNC[1] + '.');
    return { diem: kep(lam(d)), y, cu };
  }

  // ---- Lớp 2: Tử Vi (theo năm hoặc tháng, khi chưa có lá số đầy đủ của bé) ----
  function lopTuViNam(canNam, can, chi, cha, me, tenMoc) {
    let d = 50; const y = [];
    const loc = LOC_TON[canNam], kinh = keBen(loc, 1), da = keBen(loc, -1), [khoi, viet] = KHOI_VIET[canNam];
    chi = chuan(chi);
    for (const [hs, ten] of nguoi2(cha, me)) {
      const tn = hs.cung('Tử Nữ'), ct = chiCua(tn.canChi), cm = chiCua(hs.cung('Mệnh').canChi);
      const cau = [];
      const q = qhChi(chi, ct);
      if (q.length) { d += 0.8 * q.reduce((a, r) => a + (DIEM_QH[r] || 0), 0); cau.push('chi ' + chi + ' ' + q.join(', ') + ' với cung Tử Nữ của ' + ten + ' ở ' + tn.canChi + ' (' + (Y_QH[q[0]] || q[0]) + ')'); }
      else cau.push('chi ' + chi + ' không hợp cũng không xung với cung Tử Nữ của ' + ten + ' ở ' + tn.canChi);
      if (tenMoc === 'năm') {
        if (ct === loc) { d += 8; cau.push('cung này nằm đúng chỗ Lộc Tồn của năm sinh (' + loc + '), vị trí mang ý nghĩa phúc lộc'); }
        if (ct === khoi || ct === viet) { d += 6; cau.push('cung này là chỗ an ' + (ct === khoi ? 'Thiên Khôi' : 'Thiên Việt') + ' của năm sinh, sao quý nhân'); }
        if (ct === kinh || ct === da) { d -= 6; cau.push('cung này là chỗ an ' + (ct === kinh ? 'Kình Dương' : 'Đà La') + ' của năm sinh, sao dễ gây va chạm'); }
      }
      const q2 = qhChi(chi, cm);
      if (q2.length) { d += 0.4 * q2.reduce((a, r) => a + (DIEM_QH[r] || 0), 0); cau.push(q2.join(', ') + ' với cung Mệnh của ' + ten + ' ở ' + hs.cung('Mệnh').canChi); }
      const cl = chatLuongCung(tn);
      const sao = (tn.chinhTinh || []).map((s) => s.ten);
      const them = cl.tot.filter((x) => !sao.some((s) => x.startsWith(s)));
      cau.push('cung Tử Nữ của ' + ten + ' ' + (sao.length ? 'có ' + sao.join(', ') : 'không có chính tinh') + (them.length ? ', được ' + dsTen(them) + ' hỗ trợ' : '') + (cl.xau.length ? ', kèm ' + dsTen(cl.xau) : ''));
      d += Math.max(-3, Math.min(3, cl.d));
      y.push('Với ' + ten + ': ' + cau.join('; ') + '.');
    }
    return { diem: kep(lam(d)), y };
  }

  // Lá số Tử Vi đầy đủ của bé khi biết ngày sinh; chưa biết giờ thì lấy trung bình 12 canh giờ
  function lopTuViLaSo(ngay, cha, me, D) {
    const TV = (D && D.TuVi) || (typeof TuVi !== 'undefined' ? TuVi : null); if (!TV) return null;
    const ket = [];
    for (const g of [0, 2, 4, 6, 8, 10, 12, 14, 16, 18, 20, 22]) {
      let tv; try { tv = TV.lapLaSo({ ...ngay, gio: g, phut: 0, gioiTinh: 'nu', phai: (cha.o && cha.o.phai) || 'viet' }); } catch (e) { continue; }
      if (!tv || !tv.cung) continue;
      const menh = tv.cungMenh, tn = tv.cung.find((c) => c.ten === 'Tử Nữ');
      let d = 50; const y = [];
      const cM = chiCua(menh.canChi), cT = chiCua(tn.canChi);
      for (const [hs, ten] of nguoi2(cha, me)) {
        const pT = chiCua(hs.cung('Tử Nữ').canChi), pM = chiCua(hs.cung('Mệnh').canChi);
        const q1 = qhChi(cM, pT), q2 = qhChi(cT, pT), q3 = qhChi(cM, pM);
        d += 0.8 * q1.reduce((a, r) => a + (DIEM_QH[r] || 0), 0) + 0.5 * q2.reduce((a, r) => a + (DIEM_QH[r] || 0), 0) + 0.4 * q3.reduce((a, r) => a + (DIEM_QH[r] || 0), 0);
        y.push('Cung Mệnh của bé (' + menh.canChi + ') ' + (q1.length ? q1.join(', ') + ' với' : 'không hợp không xung với') + ' cung Tử Nữ của ' + ten + ' (' + hs.cung('Tử Nữ').canChi + '); cung Tử Nữ của bé (' + tn.canChi + ') ' + (q2.length ? q2.join(', ') : 'không hợp không xung') + ' với cung Tử Nữ của ' + ten + '; cung Mệnh của ' + ten + ' (' + hs.cung('Mệnh').canChi + ') ' + (q3.length ? q3.join(', ') : 'không hợp không xung') + ' với cung Mệnh của bé.');
      }
      const clM = chatLuongCung(menh), clT = chatLuongCung(tn);
      d += Math.max(-8, Math.min(8, 3 * clM.d)) + Math.max(-5, Math.min(5, 2 * clT.d));
      const saoM = menh.chinhTinh.map((s) => s.ten + (s.sang ? ' ' + String(s.sang).toLowerCase() : ''));
      y.push('Cung Mệnh của bé ' + (saoM.length ? 'có ' + saoM.join(', ') : 'vô chính diệu, tức không có chính tinh') + (clM.tot.filter((x) => !saoM.some((s) => x.startsWith(s))).length ? ', có thêm ' + dsTen(clM.tot.filter((x) => !saoM.some((s) => x.startsWith(s)))) : '') + (clM.xau.length ? ', gặp ' + dsTen(clM.xau) : '') + '; cung Tử Nữ của bé ' + (tn.chinhTinh.length ? 'có ' + tn.chinhTinh.map((s) => s.ten).join(', ') : 'vô chính diệu') + (clT.xau.length ? ', gặp ' + dsTen(clT.xau) : '') + '.');
      const hc = hanhCuc(tv.cuc); const cuc = [];
      for (const [hs, ten] of nguoi2(cha, me)) {
        const hp = hanhCuc(hs.rTV.cuc); if (!hc || !hp) continue;
        if (hc === hp) { d += 2; cuc.push('cùng hành ' + hc + ' với cục của ' + ten); }
        else if (SINH[hc] === hp || SINH[hp] === hc) { d += 3; cuc.push('cục ' + hc + ' tương sinh với cục ' + hp + ' của ' + ten); }
        else { d -= 3; cuc.push('cục ' + hc + ' tương khắc với cục ' + hp + ' của ' + ten); }
      }
      if (cuc.length) y.push('Về ngũ hành cục, bé thuộc ' + tv.cuc + ': ' + dsTen(cuc) + '.');
      ket.push({ d: kep(d), y });
    }
    if (!ket.length) return null;
    const ds = ket.map((k) => k.d);
    const giua = ket.slice().sort((a, b) => a.d - b.d)[Math.floor(ket.length / 2)];
    return { diem: lam(ds.reduce((a, b) => a + b, 0) / ds.length), y: giua.y, soGio: ket.length, thap: lam(Math.min(...ds)), cao: lam(Math.max(...ds)) };
  }

  // ---- Lớp 3: Phương Tây ----
  const NT_CUNG = (i) => ['Lửa', 'Đất', 'Khí', 'Nước'][i % 4];
  const GOC_CUNG = { 0: ['trùng cung', 6], 1: ['nằm cạnh nhau', -2], 2: ['lục hợp (cách nhau hai cung)', 7], 3: ['vuông góc', -6], 4: ['tam hợp', 10], 5: ['gần đối đỉnh', -2], 6: ['đối đỉnh', -3] };
  const NHOM_SO = [[1, 5, 7], [2, 4, 8], [3, 6, 9]];
  const rutSo = (n) => (n === 11 ? 2 : n === 22 ? 4 : n === 33 ? 6 : n);
  function tayMotNgay(dt, cha, me, TP) {
    const mt = TP.banDoSao({ ...dt, gio: 12, phut: 0, muiGio: 7 }).sao.find((s) => s.ten === 'Mặt Trời'); const iC = TP.CUNG.indexOf(mt.cung);
    const so = TP.soChuDao(dt.nam, dt.thang, dt.ngay).so;
    let d = 50; const y = [];
    for (const [hs, ten] of nguoi2(cha, me)) {
      const g = hs.o.goc || hs.o;
      const mp = TP.banDoSao({ nam: g.nam, thang: g.thang, ngay: g.ngay, gio: 12, phut: 0, muiGio: 7 }).sao.find((s) => s.ten === 'Mặt Trời'); const iP = TP.CUNG.indexOf(mp.cung);
      const kc = Math.min((iC - iP + 12) % 12, (iP - iC + 12) % 12); const [tenGoc, dg] = GOC_CUNG[kc];
      const eC = NT_CUNG(iC), eP = NT_CUNG(iP);
      let de = 0, ye;
      if (eC === eP) { de = 4; ye = 'cùng nguyên tố ' + eC; }
      else if ((eC === 'Lửa' && eP === 'Khí') || (eC === 'Khí' && eP === 'Lửa') || (eC === 'Đất' && eP === 'Nước') || (eC === 'Nước' && eP === 'Đất')) { de = 5; ye = 'nguyên tố ' + eC + ' và ' + eP + ' hỗ trợ nhau'; }
      else { de = -4; ye = 'nguyên tố ' + eC + ' và ' + eP + ' khác tính nhau'; }
      const sp = TP.soChuDao(g.nam, g.thang, g.ngay).so; const a = rutSo(so), b = rutSo(sp);
      let dso = 0, ys;
      if (a === b) { dso = 8; ys = 'cùng số chủ đạo ' + sp; }
      else if (NHOM_SO.some((n) => n.includes(a) && n.includes(b))) { dso = 4; ys = 'số chủ đạo ' + so + ' của bé và ' + sp + ' của ' + ten + ' cùng nhóm tính cách'; }
      else if (a + b === 9) { dso = 3; ys = 'số chủ đạo ' + so + ' của bé và ' + sp + ' của ' + ten + ' bổ sung cho nhau'; }
      else { ys = 'số chủ đạo ' + so + ' của bé và ' + sp + ' của ' + ten + ' khác nhóm'; }
      d += dg + de + dso;
      y.push('Với ' + ten + ' (' + mp.cung + ', số chủ đạo ' + sp + '): cung Mặt Trời ' + mt.cung + ' của bé ' + tenGoc + ' so với cung của ' + ten + ', ' + ye + '; ' + ys + '.');
    }
    return { d: kep(d), y, cung: mt.cung, so };
  }
  function ngayGiuaThang(m) {
    const a = m.khoang.split('–')[0].trim(); const [dd, mm, yy] = a.split('/').map(Number);
    const t = new Date(Date.UTC(yy, mm - 1, dd + 14)); return { nam: t.getUTCFullYear(), thang: t.getUTCMonth() + 1, ngay: t.getUTCDate() };
  }
  function lopTay(dsNgay, cha, me, D) {
    const TP = (D && D.TayPhuong) || (typeof TayPhuong !== 'undefined' ? TayPhuong : null); if (!TP) return null;
    const k = dsNgay.map((dt) => tayMotNgay(dt, cha, me, TP));
    const ds = k.map((x) => x.d);
    const dem = {}; k.forEach((x) => { dem[x.cung] = (dem[x.cung] || 0) + 1; });
    const giua = k.slice().sort((a, b) => a.d - b.d)[Math.floor(k.length / 2)];
    return { diem: lam(ds.reduce((a, b) => a + b, 0) / ds.length), y: giua.y, cung: Object.entries(dem).sort((a, b) => b[1] - a[1]).map((x) => x[0]), soMau: k.length, thap: lam(Math.min(...ds)), cao: lam(Math.max(...ds)) };
  }

  function gopDiem(tt, tv, tay) {
    if (!tv || !tay) return tt.diem;
    return lam(TRONG_SO.tuTru * tt.diem + TRONG_SO.tuVi * tv.diem + TRONG_SO.tay * tay.diem);
  }
  function loiKhuyen(th, ten) {
    const ds = [['Tứ Trụ', th.tuTru.diem], ['Tử Vi', th.tuVi ? th.tuVi.diem : 50], ['Phương Tây', th.tay ? th.tay.diem : 50]].sort((a, b) => a[1] - b[1]);
    if (th.tong >= 62) return 'Cả ba lớp nhìn chung khá thuận. Gia đình cứ chuẩn bị như bình thường; kết quả này chỉ là một điểm tham khảo về mặt tinh thần nếu bé sinh vào ' + ten + ' này.';
    if (ds[0][1] < 48) return 'Lớp ' + ds[0][0] + ' có vài điểm dễ khác nhịp giữa bé và cha mẹ. Nếu bé sinh vào ' + ten + ' này, cha mẹ chỉ cần kiên nhẫn hơn khi bé có ý riêng, dành thời gian lắng nghe và giữ nếp sinh hoạt đều đặn cho cả nhà.';
    return 'Các lớp ở mức trung bình, không có trở ngại đáng kể. Sự yêu thương, chăm sóc và việc theo dõi sức khỏe của mẹ và bé vẫn là điều quan trọng nhất.';
  }

  function tongHopKeHoach(k, cha, me, ngayDuSinh, D) {
    for (const n of k.nam) {
      const [can, chi] = n.canChi.split(' ');
      const thang = thangCuaNam(n.nam);
      const tt = lopTuTru({ can, chi, ten: 'năm' }, [], cha, me);
      const tv = lopTuViNam(can, can, chi, cha, me, 'năm');
      const tay = lopTay(thang.map(ngayGiuaThang), cha, me, D);
      n.th = { tuTru: tt, tuVi: tv, tay, tong: gopDiem(tt, tv, tay) }; n.th.muc = mucTH(n.th.tong); n.th.khuyen = loiKhuyen(n.th, 'năm');
      n.thangTH = thang.map((m) => {
        const t1 = lopTuTru({ can: m.can, chi: m.chi, ten: 'tháng' }, [{ ten: 'năm', can, chi }], cha, me);
        const v1 = lopTuViNam(can, m.can, m.chi, cha, me, 'tháng');
        const w1 = lopTay([ngayGiuaThang(m)], cha, me, D);
        const vn = qhChi(m.chi, chi).filter((q) => /xung|hình/.test(q));
        let tong = gopDiem(t1, v1, w1); if (vn.length) tong = Math.max(0, tong - 3);
        const th = { tuTru: t1, tuVi: v1, tay: w1, tong, voiNam: vn.length ? moTa(vn) + ' với năm' : '' }; th.muc = mucTH(tong); th.khuyen = loiKhuyen(th, 'tháng');
        return { ...m, th };
      });
    }
    k.xepTH = [...k.nam].sort((a, b) => b.th.tong - a.th.tong || a.nam - b.nam);
    k.topTH = k.xepTH.slice(0, 3).map((n) => ({ ...n, thangXep: [...n.thangTH].sort((a, b) => b.th.tong - a.th.tong) }));
    if (k.ngay && ngayDuSinh) {
      const r = ((D && D.TuTru) || TuTru).lapLaSo({ ...ngayDuSinh, gio: 12, phut: 0, gioiTinh: 'nu' }); const t = r.tru;
      const tt = lopTuTru({ can: t[2].can, chi: t[2].chi, ten: 'ngày' }, [{ ten: 'năm', can: t[0].can, chi: t[0].chi }, { ten: 'tháng', can: t[1].can, chi: t[1].chi }], cha, me);
      const tvLS = lopTuViLaSo(ngayDuSinh, cha, me, D);
      const tvNam = lopTuViNam(t[0].can, t[0].can, t[0].chi, cha, me, 'năm');
      const tv = tvLS ? { diem: lam(0.7 * tvLS.diem + 0.3 * tvNam.diem), laSo: tvLS, nam: tvNam, y: tvLS.y } : tvNam;
      const tay = lopTay([ngayDuSinh], cha, me, D);
      k.ngay.th = { tuTru: tt, tuVi: tv, tay, tong: gopDiem(tt, tv, tay), tru: t.map((x) => x.canChi) }; k.ngay.th.muc = mucTH(k.ngay.th.tong); k.ngay.th.khuyen = loiKhuyen(k.ngay.th, 'ngày');
    }
    k.trongSo = TRONG_SO;
    return k;
  }

  // ===== Phiên 36 (26/12/2026): tháng sinh đẹp nhất trong một năm =====
  // Ranh giới tháng lấy từ tutru.js (đổi tại tiết, giờ Việt Nam), chính xác tới phút.
  function mocTiet(y, TT) {
    const phut = (t) => { const d = new Date(t * 60000); return { nam: d.getUTCFullYear(), thang: d.getUTCMonth() + 1, ngay: d.getUTCDate(), gio: d.getUTCHours(), phut: d.getUTCMinutes() }; };
    const ds = [...THANG_TIET, THANG_TIET[0]].map(([, , tu], i) => { const [d, m] = tu.split('/').map(Number); const x = TT.tietSau(phut(Date.UTC(i >= 11 ? y + 1 : y, m - 1, d - 4) / 60000)); return Date.UTC(x.nam, x.thang - 1, x.ngay, x.gio, x.phut) / 60000; });
    return ds.slice(0, 12).map((t, i) => ({ tu: phut(t), den: phut(ds[i + 1] - 1) }));
  }
  // Cung Mặt Trời lúc 12 giờ trưa của một dãy ngày liền nhau trong một tháng tiết khí (đổi cung nhiều nhất một lần): dò ngày đổi thay vì lập bản đồ sao từng ngày.
  function cungTungNgay(ngay, TP) {
    const cung = (d) => TP.banDoSao({ ...d, gio: 12, phut: 0, muiGio: 7 }).sao.find((s) => s.ten === 'Mặt Trời').cung;
    const n = ngay.length, dau = cung(ngay[0]), cuoi = cung(ngay[n - 1]); if (dau === cuoi) return ngay.map(() => dau);
    let a = 0, b = n - 1; while (b - a > 1) { const c = (a + b) >> 1; if (cung(ngay[c]) === dau) a = c; else b = c; }
    return ngay.map((_, i) => (i <= a ? dau : cuoi));
  }
  const khoa = (s) => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[đĐ]/g, 'd').toLowerCase().replace(/ /g, '-');
  function thangDep(nam, cha, me, D) {
    const TT = (D && D.TuTru) || TuTru, TP0 = (D && D.TayPhuong) || TayPhuong; const [can, chi] = canChiNam(nam), moc = mocTiet(nam, TT);
    const nho = {}; const TP = { ...TP0, banDoSao: (o) => { const k = [o.nam, o.thang, o.ngay].join('-'); return nho[k] || (nho[k] = TP0.banDoSao(o)); } };
    const ds = thangCuaNam(nam).map((m, i) => {
      const { tu, den } = moc[i]; const ngay = []; const cuoi = Date.UTC(den.nam, den.thang - 1, den.ngay);
      for (let t = Date.UTC(tu.nam, tu.thang - 1, tu.ngay) + 864e5; t < cuoi; t += 864e5) { const d = new Date(t); ngay.push({ nam: d.getUTCFullYear(), thang: d.getUTCMonth() + 1, ngay: d.getUTCDate() }); } // bỏ hai ngày giao tiết
      const tt = lopTuTru({ can: m.can, chi: m.chi, ten: 'tháng' }, [{ ten: 'năm', can, chi }], cha, me);
      const tv = lopTuViNam(can, m.can, m.chi, cha, me, 'tháng');
      cungTungNgay(ngay, TP0).forEach((c, x) => { nho[[ngay[x].nam, ngay[x].thang, ngay[x].ngay].join('-')] = { sao: [{ ten: 'Mặt Trời', cung: c }] }; });
      const tay = lopTay(ngay, cha, me, { TayPhuong: TP });
      const vn = qhChi(m.chi, chi).filter((q) => /xung|hình/.test(q)); const tong = Math.max(0, gopDiem(tt, tv, tay) - (vn.length ? 3 : 0));
      const th = { tuTru: tt, tuVi: tv, tay, tong, voiNam: vn.length ? moTa(vn) + ' với năm' : '', muc: mucTH(tong) }; th.khuyen = loiKhuyen(th, 'tháng');
      // lý do ngắn: chỉ ghép dữ kiện đã tính
      const lyTV = nguoi2(cha, me).map(([hs, ten]) => { const c = ['Tử Nữ', 'Mệnh'].map((x) => { const cc = hs.cung(x).canChi, q = qhChi(m.chi, chiCua(cc)); return q.length ? `${q.map((r) => `${r} (${Y_QH[r] || r})`).join(', ')} với cung ${x} ở ${cc}` : ''; }).filter(Boolean); return ten + ': ' + (c.length ? c.join('; ') : L_('gd.voi-cha-me.mt')); });
      const ky = (hs, ten) => { const h = [...new Set([HANH_CAN[m.can], HANH_CHI[m.chi]])].filter((x) => (hs.ky || []).includes(x)); return h.length ? `; mang hành ${h.join(', ')} thuộc nhóm kỵ của ${ten}` : ''; };
      const lyDo = [['Tứ Trụ', `cha: ${tt.cu.cha}${ky(cha, 'cha')}. Mẹ: ${tt.cu.me}${ky(me, 'mẹ')}` + (th.voiNam ? `. Tháng ${th.voiNam}` : '')], ['Tử Vi', lyTV[0] + '. ' + lyTV[1].replace('mẹ', 'Mẹ')], ['Phương Tây', `Mặt Trời ở ${tay.cung.join(' hoặc ')}, ${tay.thap}–${tay.cao} điểm tùy ngày`]];
      return { ...m, tu, den, th, lyDo, loi: [L_('gd.thang-dep.muc.' + khoa(th.muc)), L_('gd.thang-dep.thang.' + khoa(m.chi))].filter(Boolean) };
    });
    const xep = [...ds].sort((a, b) => b.th.tong - a.th.tong || ds.indexOf(a) - ds.indexOf(b));
    return { nam, canChi: can + ' ' + chi, xep, top: xep.filter((m, i) => i < 3 || (i < 5 && m.th.tong >= 48)) }; // hạng 4, 5 chỉ nêu khi từ mức "Khá hòa hợp"
  }

  return { baoCao, keHoachSinh, thangDep, qhCan, qhChi, canChiNam, thangCuaNam, QUY_TAC, mucTH };
});
