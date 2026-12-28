/* CỔ THƯ v1 (24/12/2026) – nguồn thứ hai bằng nguyên văn cổ thư (phạm vi công cộng), khớp theo điều kiện ghi kèm từng đoạn.
 * Dữ liệu: COTHU (1.263 đoạn đã lọc lời nhạy cảm) từ Tử Vi Đẩu Số Toàn Thư, Cùng Thông Bảo Giám, Uyên Hải Tử Bình,
 * Tử Bình Chân Thuyên, Tam Mệnh Thông Hội, Tăng San Bốc Dịch, Bốc Phệ Chính Tông, Trích Thiên Tủy.
 * "Ý chính" do máy tóm theo từ khóa (AI), luôn kèm nguyên văn để đối chiếu. */
if (typeof L_ === 'undefined' && typeof require === 'function') require('./loi.js');
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory(require('./cothu_data.json'));
  else root.CoThu = factory(root.COTHU);
})(typeof self !== 'undefined' ? self : this, function (P) {
  const SAO = { 'Tử Vi': '紫微', 'Thiên Cơ': '天机', 'Thái Dương': '太阳', 'Vũ Khúc': '武曲', 'Thiên Đồng': '天同', 'Liêm Trinh': '廉贞', 'Thiên Phủ': '天府', 'Thái Âm': '太阴', 'Tham Lang': '贪狼', 'Cự Môn': '巨门', 'Thiên Tướng': '天相', 'Thiên Lương': '天梁', 'Thất Sát': '七杀', 'Phá Quân': '破军',
    'Tả Phù': '左辅', 'Tả Phụ': '左辅', 'Hữu Bật': '右弼', 'Văn Xương': '文昌', 'Văn Khúc': '文曲', 'Thiên Khôi': '天魁', 'Thiên Việt': '天钺', 'Lộc Tồn': '禄存', 'Thiên Mã': '天马', 'Kình Dương': '擎羊', 'Đà La': '陀罗', 'Hỏa Tinh': '火星', 'Linh Tinh': '铃星', 'Địa Không': '地空', 'Địa Kiếp': '地劫', 'Thiên Hình': '天刑', 'Thiên Diêu': '天姚' };
  const CUNG = { 'Mệnh': '命宫', 'Huynh Đệ': '兄弟', 'Phu Thê': '夫妻', 'Tử Nữ': '子女', 'Tài Bạch': '财帛', 'Tật Ách': '疾厄', 'Thiên Di': '迁移', 'Nô Bộc': '仆役', 'Quan Lộc': '官禄', 'Điền Trạch': '田宅', 'Phúc Đức': '福德', 'Phụ Mẫu': '父母' };
  const CHI = { 'Tý': '子', 'Sửu': '丑', 'Dần': '寅', 'Mão': '卯', 'Thìn': '辰', 'Tỵ': '巳', 'Tị': '巳', 'Ngọ': '午', 'Mùi': '未', 'Thân': '申', 'Dậu': '酉', 'Tuất': '戌', 'Hợi': '亥' };
  const CAN = { 'Giáp': '甲', 'Ất': '乙', 'Bính': '丙', 'Đinh': '丁', 'Mậu': '戊', 'Kỷ': '己', 'Canh': '庚', 'Tân': '辛', 'Nhâm': '壬', 'Quý': '癸' };
  const CAN_V = Object.fromEntries(Object.entries(CAN).map(([v, h]) => [h, v]));
  const HANH_CAN = { 甲: 'Mộc', 乙: 'Mộc', 丙: 'Hỏa', 丁: 'Hỏa', 戊: 'Thổ', 己: 'Thổ', 庚: 'Kim', 辛: 'Kim', 壬: 'Thủy', 癸: 'Thủy' };
  const SANG = { 'Miếu': '庙', 'Vượng': '旺', 'Đắc': '得', 'Lợi': '利', 'Bình': '平', 'Hãm': '陷', 'Bất': '不' };
  const CACH = { 'Chính Quan': '正官', 'Thất Sát': '七杀', 'Chính Ấn': '正印', 'Thiên Ấn': '偏印', 'Ấn': '正印', 'Thực Thần': '食神', 'Thương Quan': '伤官', 'Chính Tài': '正财', 'Thiên Tài': '偏财', 'Tài': '正财', 'Dương Nhận': '羊刃', 'Kiến Lộc': '建禄', 'Nguyệt Kiếp': '月劫' };
  const MUA = { 寅: '春', 卯: '春', 辰: '春', 巳: '夏', 午: '夏', 未: '夏', 申: '秋', 酉: '秋', 戌: '秋', 亥: '冬', 子: '冬', 丑: '冬' };
  const tach = (s) => (s || '').split('/');

  // ===== Ý chính theo từ khóa (AI) – văn phong nhẹ nhàng =====
  const TOT = /吉|贵|富|荣|福|显|达|美|清|秀|聪|禄|权|旺|利|昌|喜|和|顺|安|厚|善|高/g;
  const XAU = /凶|贫|贱|破|败|劳|难|克|伤|灾|祸|忧|散|浮|虚|辛苦|不利|不吉|不宜|无成|多耗/g;
  const CHUDE = [[/财|富|禄/, 'tài lộc'], [/官|贵|仕|名|爵|权/, 'công danh'], [/妻|夫|婚|配/, 'hôn nhân'], [/子|儿女/, 'con cái'], [/文|学|科|书/, 'học vấn'], [/田|宅|产/, 'nhà đất'], [/性|心|志|为人|聪/, 'tính cách']];
  function yChinh(v) {
    const t = (v.match(TOT) || []).length, x = (v.match(XAU) || []).length;
    const cd = [...new Set(CHUDE.filter(([re]) => re.test(v)).map((c) => c[1]))].slice(0, 3);
    const ve = cd.length ? ' về ' + cd.join(', ') : '';
    if (t > x + 1) return L_('cothu.y-chinh', ve);
    if (t > x) return L_('cothu.y-chinh~2', ve);
    if (x > t) return L_('cothu.y-chinh~3', ve);
    return L_('cothu.y-chinh~4', ve);
  }
  const goi = (p, lyDo) => ({ sach: p.s, muc: p.t, van: p.v, y: yChinh(p.v), lyDo, ma: p.m });

  // ===== Tử Vi: khớp đoạn Toàn Thư theo cung, sao, độ sáng, chi, tam phương =====
  const chiCua = (c) => c.canChi.split(' ').pop();
  function saoCua(c) {
    const ds = c.chinhTinh.map((s) => SAO[s.ten]).filter(Boolean);
    (c.phuTinh || []).forEach((x) => { const k = Object.keys(SAO).find((t) => x.startsWith(t)); if (k) ds.push(SAO[k]); });
    return ds;
  }
  function tuViCung(rTV, tenCung, gioiHan = 2) {
    const c = rTV.cung.find((x) => x.ten === tenCung); if (!c) return [];
    const ORD = ['Tý', 'Sửu', 'Dần', 'Mão', 'Thìn', 'Tỵ', 'Ngọ', 'Mùi', 'Thân', 'Dậu', 'Tuất', 'Hợi'];
    const chiV = chiCua(c).replace('Tị', 'Tỵ'), i = ORD.indexOf(chiV);
    const tam = [4, 8, 6].map((k) => rTV.cung.find((x) => chiCua(x).replace('Tị', 'Tỵ') === ORD[(i + k) % 12])).filter(Boolean);
    const trong = saoCua(c), quanh = [...trong, ...tam.flatMap(saoCua)];
    const sangH = c.chinhTinh.map((s) => SANG[s.sang]).filter(Boolean);
    const palace = CUNG[tenCung], chiH = CHI[chiV];
    const kq = [];
    for (const p of P) {
      if (p.s !== 'Tử Vi Đẩu Số Toàn Thư') continue;
      const ok = p.d.some((d) => {
        if (!d.palace || !tach(d.palace).includes(palace)) return false;
        if (!d.star && !d.allStars && !d.stars) return false;
        if (d.star && !tach(d.star).some((s) => trong.includes(s))) return false;
        if (d.allStars && !tach(d.allStars).every((s) => trong.includes(s))) return false;
        if (d.stars && !tach(d.stars).some((s) => trong.includes(s))) return false;
        if (d.branches && !tach(d.branches).includes(chiH)) return false;
        if (d.brightness && !tach(d.brightness).some((b) => sangH.includes(b))) return false;
        if (d.meet && !tach(d.meet).some((s) => quanh.includes(s))) return false;
        if (d.meetAll && !tach(d.meetAll).every((s) => quanh.includes(s))) return false;
        if (d.gender && d.gender !== (rTV.gioiTinh === 'nu' ? 'female' : 'male') && !/女|男/.test(d.gender)) return false;
        return true;
      });
      if (ok) kq.push(goi(p, `cung ${tenCung} có ${trong.filter((s) => p.v.includes(s.slice(0, 1)) || true).slice(0, 2).join('、')}`));
      if (kq.length >= gioiHan) break;
    }
    return kq;
  }

  // ===== Tứ Trụ: Cùng Thông Bảo Giám theo can ngày + tháng; Uyên Hải / Chân Thuyên theo cách =====
  function tuTru(rTT) {
    const dg = CAN[rTT.nhatChu.can], mz = CHI[rTT.tru[1].chi];
    const cung = [];
    for (const p of P) {
      if (p.s !== 'Cùng Thông Bảo Giám') continue;
      const ok = p.d.some((d) => (d.dayGan === dg || tach(d.dayGans).includes(dg)) && (d.monthZhi === mz || tach(d.monthZhis).includes(mz)));
      if (ok) cung.push(p);
    }
    const thang = cung[0] || P.find((p) => p.s === 'Cùng Thông Bảo Giám' && p.d.some((d) => d.dayGan === dg && d.season === MUA[mz]));
    let dieuHau = null;
    if (thang) {
      const dung = [...new Set([...thang.v.matchAll(/(?:用|取|先|喜|宜|佐之以|仗)([甲乙丙丁戊己庚辛壬癸])/g)].map((m) => m[1]))].slice(0, 3);
      const hanh = [...new Set(dung.map((c) => HANH_CAN[c]))];
      const khop = hanh.filter((h) => rTT.hyKy.hyHanh.includes(h));
      dieuHau = { ...goi(thang, `ngày ${rTT.nhatChu.can}, tháng ${rTT.tru[1].chi}`), dungCan: dung.map((c) => CAN_V[c]), hanh, khop,
        doiChieu: !hanh.length ? L_('cothu.tu-tru.dieu-hau.doi-chieu') : khop.length && hanh.some((h) => rTT.hyKy.kyHanh.includes(h)) ? L_('cothu.tu-tru.dieu-hau.doi-chieu~2', dung.map((c) => CAN_V[c]).join(', '), hanh.join(', '), khop.join(', '), hanh.filter((h) => !khop.includes(h)).join(', ')) : khop.length ? L_('cothu.tu-tru.dieu-hau.doi-chieu~3', dung.map((c) => CAN_V[c]).join(', '), hanh.join(', '), khop.join(', ')) : L_('cothu.tu-tru.dieu-hau.doi-chieu~4', dung.map((c) => CAN_V[c]).join(', '), hanh.join(', '), rTT.hyKy.hyHanh.join(', ')) };
    }
    const key = Object.keys(CACH).find((k) => rTT.cachCuc.cach.includes(k));
    const cach = [];
    if (key) { const pat = CACH[key] + '格'; for (const p of P) { if (!/Uyên Hải|Chân Thuyên|Tam Mệnh/.test(p.s)) continue; if (p.d.some((d) => d.pattern === pat || d.tenGod === CACH[key])) cach.push(goi(p, rTT.cachCuc.cach)); if (cach.length >= 2) break; } }
    return { dieuHau, cach };
  }

  // ===== Kinh Dịch: Tăng San Bốc Dịch, Bốc Phệ Chính Tông theo tên quẻ =====
  const TUONG = { 'Càn': ['乾', '天'], 'Khôn': ['坤', '地'], 'Chấn': ['震', '雷'], 'Tốn': ['巽', '风'], 'Khảm': ['坎', '水'], 'Ly': ['离', '火'], 'Cấn': ['艮', '山'], 'Đoài': ['兑', '泽'] };
  function tenQueHan(thuong, ha, ten) { const a = TUONG[thuong], b = TUONG[ha]; if (!a || !b) return ''; return thuong === ha ? a[0] + '为' + a[1] : a[1] + b[1] + ten; }
  function que(thuong, ha, tenHan, gioiHan = 2) {
    const full = tenQueHan(thuong, ha, tenHan); const kq = [];
    for (const p of P) { if (!/Bốc/.test(p.s)) continue; if (p.d.some((d) => tach(d.hexagram).includes(full) || tach(d.hexagrams).includes(full))) kq.push(goi(p, 'quẻ ' + full)); if (kq.length >= gioiHan) break; }
    return kq;
  }
  return { tuViCung, tuTru, que, yChinh, tenQueHan };
});
