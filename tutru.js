/* ĐỘNG CƠ TỨ TRỤ v0.1 (24/12/2026)
 * Lịch, tiết khí, can chi, tàng can, Thập Thần, Nạp Âm, Trường Sinh, đại vận: lunar-javascript (MIT, 6tail).
 * Luận (vượng suy, cách cục, hỷ kỵ): theo KHO TRI THUC – mỗi kết luận có trường `ref` (mã mục, trang sách) và `muc` (độ chắc chắn A/B/C/AI).
 * Dùng được trong Node (require) và trình duyệt (window.TuTru, cần nạp lunar-javascript trước).
 */
if (typeof L_ === 'undefined' && typeof require === 'function') require('./loi.js');
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory(require('lunar-javascript'));
  else root.TuTru = factory(root);
})(typeof self !== 'undefined' ? self : this, function (L) {
  const Solar = L.Solar;
  const CAN = { 甲: 'Giáp', 乙: 'Ất', 丙: 'Bính', 丁: 'Đinh', 戊: 'Mậu', 己: 'Kỷ', 庚: 'Canh', 辛: 'Tân', 壬: 'Nhâm', 癸: 'Quý' };
  const CHI = { 子: 'Tý', 丑: 'Sửu', 寅: 'Dần', 卯: 'Mão', 辰: 'Thìn', 巳: 'Tị', 午: 'Ngọ', 未: 'Mùi', 申: 'Thân', 酉: 'Dậu', 戌: 'Tuất', 亥: 'Hợi' };
  const HANH_CAN = { 甲: 'Mộc', 乙: 'Mộc', 丙: 'Hỏa', 丁: 'Hỏa', 戊: 'Thổ', 己: 'Thổ', 庚: 'Kim', 辛: 'Kim', 壬: 'Thủy', 癸: 'Thủy' };
  const DUONG = '甲丙戊庚壬';
  const TT = { 比肩: 'Tỷ Kiên', 劫财: 'Kiếp Tài', 食神: 'Thực Thần', 伤官: 'Thương Quan', 偏财: 'Thiên Tài', 正财: 'Chính Tài', 七杀: 'Thất Sát', 正官: 'Chính Quan', 偏印: 'Thiên Ấn', 正印: 'Chính Ấn', 日主: 'Nhật Chủ' };
  const DISHI = { 长生: 'Trường Sinh', 沐浴: 'Mộc Dục', 冠带: 'Quan Đới', 临官: 'Lâm Quan', 帝旺: 'Đế Vượng', 衰: 'Suy', 病: 'Bệnh', 死: 'Tử', 墓: 'Mộ', 绝: 'Tuyệt', 胎: 'Thai', 养: 'Dưỡng' };
  const NAPAM = { 海中金: 'Hải Trung Kim', 炉中火: 'Lư Trung Hỏa', 大林木: 'Đại Lâm Mộc', 路旁土: 'Lộ Bàng Thổ', 剑锋金: 'Kiếm Phong Kim', 山头火: 'Sơn Đầu Hỏa', 涧下水: 'Giản Hạ Thủy', 城头土: 'Thành Đầu Thổ', 白蜡金: 'Bạch Lạp Kim', 杨柳木: 'Dương Liễu Mộc', 泉中水: 'Tuyền Trung Thủy', 屋上土: 'Ốc Thượng Thổ', 霹雳火: 'Tích Lịch Hỏa', 松柏木: 'Tùng Bách Mộc', 长流水: 'Trường Lưu Thủy', 砂中金: 'Sa Trung Kim', 沙中金: 'Sa Trung Kim', 山下火: 'Sơn Hạ Hỏa', 平地木: 'Bình Địa Mộc', 壁上土: 'Bích Thượng Thổ', 金箔金: 'Kim Bạch Kim', 覆灯火: 'Phú Đăng Hỏa', 天河水: 'Thiên Hà Thủy', 大驿土: 'Đại Dịch Thổ', 钗钏金: 'Thoa Xuyến Kim', 桑柘木: 'Tang Đố Mộc', 大溪水: 'Đại Khê Thủy', 沙中土: 'Sa Trung Thổ', 天上火: 'Thiên Thượng Hỏa', 石榴木: 'Thạch Lựu Mộc', 大海水: 'Đại Hải Thủy' };
const TIET = {'立春': 'Lập Xuân', '雨水': 'Vũ Thủy', '惊蛰': 'Kinh Trập', '春分': 'Xuân Phân', '清明': 'Thanh Minh', '谷雨': 'Cốc Vũ', '立夏': 'Lập Hạ', '小满': 'Tiểu Mãn', '芒种': 'Mang Chủng', '夏至': 'Hạ Chí', '小暑': 'Tiểu Thử', '大暑': 'Đại Thử', '立秋': 'Lập Thu', '处暑': 'Xử Thử', '白露': 'Bạch Lộ', '秋分': 'Thu Phân', '寒露': 'Hàn Lộ', '霜降': 'Sương Giáng', '立冬': 'Lập Đông', '小雪': 'Tiểu Tuyết', '大雪': 'Đại Tuyết', '冬至': 'Đông Chí', '小寒': 'Tiểu Hàn', '大寒': 'Đại Hàn', 'DONG_ZHI': 'Đông Chí', 'DA_XUE': 'Đại Tuyết', 'XIAO_HAN': 'Tiểu Hàn', 'DA_HAN': 'Đại Hàn', 'LI_CHUN': 'Lập Xuân', 'YU_SHUI': 'Vũ Thủy', 'JING_ZHE': 'Kinh Trập'};
  const SINH = { Mộc: 'Hỏa', Hỏa: 'Thổ', Thổ: 'Kim', Kim: 'Thủy', Thủy: 'Mộc' };
  const KHAC = { Mộc: 'Thổ', Thổ: 'Thủy', Thủy: 'Hỏa', Hỏa: 'Kim', Kim: 'Mộc' };
  const sinhRa = (h) => Object.keys(SINH).find((k) => SINH[k] === h); // hành sinh ra h
  const khacBoi = (h) => Object.keys(KHAC).find((k) => KHAC[k] === h); // hành khắc h
  const gz = (s) => CAN[s[0]] + ' ' + CHI[s[1]];
  const TRONG_SO = [1, 0.5, 0.3]; // bản khí / trung khí / dư khí – trọng số do AI đặt (muc AI), xem NT01.12, M02


  // Quan hệ chi (NT01.18–20): tam hợp, tam hội, lục xung, lục hợp
  const TAM_HOP = [['申子辰', 'Thủy'], ['亥卯未', 'Mộc'], ['寅午戌', 'Hỏa'], ['巳酉丑', 'Kim']];
  const TAM_HOI = [['亥子丑', 'Thủy'], ['寅卯辰', 'Mộc'], ['巳午未', 'Hỏa'], ['申酉戌', 'Kim']];
  const XUNG = ['子午', '丑未', '寅申', '卯酉', '辰戌', '巳亥'];
  const LUC_HOP = ['子丑', '寅亥', '卯戌', '辰酉', '巳申', '午未'];
  function quanHeChi(chiVan, chiGoc) {
    const out = [];
    const all = new Set([chiVan, ...chiGoc]);
    for (const [bo, h] of TAM_HOP) if (bo.includes(chiVan) && [...bo].filter((c) => c !== chiVan && chiGoc.includes(c)).length === 2) out.push({ loai: 'Tam hợp', hanh: h, mo: [...bo].map((c) => CHI[c]).join(' ') });
    for (const [bo, h] of TAM_HOI) if (bo.includes(chiVan) && [...bo].filter((c) => c !== chiVan && chiGoc.includes(c)).length === 2) out.push({ loai: 'Tam hội', hanh: h, mo: [...bo].map((c) => CHI[c]).join(' ') });
    for (const x of XUNG) if (x.includes(chiVan)) { const k = x.replace(chiVan, ''); if (chiGoc.includes(k)) out.push({ loai: 'Lục xung', mo: CHI[chiVan] + ' xung ' + CHI[k] }); }
    for (const x of LUC_HOP) if (x.includes(chiVan)) { const k = x.replace(chiVan, ''); if (k && chiGoc.includes(k)) out.push({ loai: 'Lục hợp', mo: CHI[chiVan] + ' hợp ' + CHI[k] }); }
    return out;
  }

  function nhomThan(tt) {
    if (/Tỷ|Kiếp/.test(tt)) return 'Tỷ Kiếp';
    if (/Thực|Thương/.test(tt)) return 'Thực Thương';
    if (/Tài/.test(tt)) return 'Tài';
    if (/Sát|Quan/.test(tt)) return 'Quan Sát';
    if (/Ấn/.test(tt)) return 'Ấn';
    return tt;
  }

  /** opts: {nam, thang, ngay, gio, phut, gioiTinh: 'nam'|'nu', kinhDo (tuỳ chọn, hiệu chỉnh giờ địa phương), tyMuon: true (23h tính sang ngày sau)} */
  function lapLaSo(o) {
    let d = new Date(Date.UTC(o.nam, o.thang - 1, o.ngay, o.gio, o.phut || 0));
    let hieuChinh = 0; const luc0 = d;   // luc0: giờ đồng hồ Việt Nam (+7), dùng để so với thời điểm giao tiết
    if (typeof o.kinhDo === 'number') { hieuChinh = Math.round((o.kinhDo - 105) * 4); d = new Date(d.getTime() + hieuChinh * 60000); } // múi giờ VN chuẩn kinh tuyến 105°E
    const s = Solar.fromYmdHms(d.getUTCFullYear(), d.getUTCMonth() + 1, d.getUTCDate(), d.getUTCHours(), d.getUTCMinutes(), 0);
    const lunar = s.getLunar();
    // Thư viện ghi giờ giao tiết theo múi giờ +8; giờ Việt Nam là +7. Trụ năm, trụ tháng, khởi vận phải so theo cùng một thời điểm,
    // nên lấy từ thời điểm sinh đổi sang +8. Trụ ngày, trụ giờ vẫn theo giờ địa phương.
    const bk = new Date(luc0.getTime() + 3600e3);
    const lunarTiet = Solar.fromYmdHms(bk.getUTCFullYear(), bk.getUTCMonth() + 1, bk.getUTCDate(), bk.getUTCHours(), bk.getUTCMinutes(), 0).getLunar();
    for (const k of ['yearGanIndexExact', 'yearZhiIndexExact', 'monthGanIndexExact', 'monthZhiIndexExact']) { if (lunarTiet._p[k] === undefined) throw new Error(L_('tutru.lap-la-so') + k); lunar._p[k] = lunarTiet._p[k]; }
    const e = lunar.getEightChar();
    e.setSect(o.tyMuon === false ? 2 : 1);
    const dm = e.getDayGan();
    const hanhDM = HANH_CAN[dm];
    const tru = ['Year', 'Month', 'Day', 'Time'].map((k, i) => {
      const ganzhi = e['get' + k]();
      const tang = e['get' + k + 'HideGan']();
      const ttTang = e['get' + k + 'ShiShenZhi']();
      return {
        ten: ['Năm', 'Tháng', 'Ngày', 'Giờ'][i], canChi: gz(ganzhi), can: CAN[ganzhi[0]], chi: CHI[ganzhi[1]], hanhCan: HANH_CAN[ganzhi[0]],
        thapThanCan: i === 2 ? 'Nhật Chủ' : TT[e['get' + k + 'ShiShenGan']()],
        tangCan: tang.map((c, j) => ({ can: CAN[c], hanh: HANH_CAN[c], thapThan: TT[ttTang[j]], tang: ['bản khí', 'trung khí', 'dư khí'][j] })),
        napAm: NAPAM[e['get' + k + 'NaYin']()] || e['get' + k + 'NaYin'](), truongSinh: DISHI[e['get' + k + 'DiShi']()],
        _raw: ganzhi,
      };
    });

    // ---- Ngũ hành lực (AI) ----
    const luc = { Mộc: 0, Hỏa: 0, Thổ: 0, Kim: 0, Thủy: 0 };
    tru.forEach((t, i) => { luc[t.hanhCan] += 1; t.tangCan.forEach((c, j) => { luc[c.hanh] += TRONG_SO[j] * (i === 1 ? 1.5 : 1); }); }); // chi tháng ×1.5: nguyệt lệnh là trọng (TT01.04)

    // ---- Vượng suy Nhật chủ (TT01.04–05) ----
    const thangChi = tru[1]._raw[1];
    const banKhiThang = HANH_CAN[e.getMonthHideGan()[0]];
    const dacLenh = banKhiThang === hanhDM || banKhiThang === sinhRa(hanhDM);
    const goc = tru.filter((t, i) => i !== 1 && t.tangCan.some((c) => c.hanh === hanhDM)).map((t) => t.ten);
    const phe = luc[hanhDM] + luc[sinhRa(hanhDM)];
    const tong = Object.values(luc).reduce((a, b) => a + b, 0);
    const tyLe = phe / tong;
    let vuongSuy = tyLe >= 0.55 ? 'Thân vượng' : tyLe < 0.37 ? 'Thân nhược' : (dacLenh ? 'Gần trung hòa (nghiêng vượng)' : 'Gần trung hòa (nghiêng nhược)');
    const vs = {
      ketLuan: vuongSuy, dacLenh, gocODiaChi: goc, tyLePheTa: Math.round(tyLe * 100),
      giaiThich: L_('tutru.lap-la-so.vs.giai-thich', CAN[dm], hanhDM, dacLenh ? 'đắc lệnh' : L_('tutru.lap-la-so.vs.giai-thich~2'), CHI[thangChi], goc.join(', ') || '— (không)', Math.round(tyLe * 100)),
      ref: 'TT01.04 ([TBCT] tr.46; [TTT] tr.31) – ngưỡng định lượng do AI đặt', muc: 'AI',
    };

    // ---- Cách cục (TT02, quy trình mục 5) ----
    const tangThang = e.getMonthHideGan();
    const ttThang = e.getMonthShiShenZhi();
    const canLo = [e.getYearGan(), e.getMonthGan(), e.getTimeGan()];
    let cach, cachRef = 'TT02.01 ([TBCT] tr.57, 69)', ghiChu = '';
    const dishiThang = e.getMonthDiShi();
    if (ttThang[0] === '比肩' || ttThang[0] === '劫财') {
      if (DUONG.includes(dm) && dishiThang === '帝旺') cach = 'Dương Nhận cách';
      else if (dishiThang === '临官') cach = 'Kiến Lộc cách';
      else cach = 'Nguyệt Kiếp cách';
      cachRef = 'TT02.02 ([TBCT] tr.69)';
      ghiChu = L_('tutru.lap-la-so.ghi-chu');
    } else {
      let idx = 0;
      if ('辰戌丑未'.includes(thangChi)) {
        const j = tangThang.findIndex((c, k) => canLo.includes(c) && !['比肩', '劫财'].includes(ttThang[k]));
        idx = j >= 0 ? j : 0; cachRef = 'TT02.08 ([TBCT] tr.102–104)';
        ghiChu = j >= 0 ? L_('tutru.lap-la-so.ghi-chu~2', CAN[tangThang[j]]) : L_('tutru.lap-la-so.ghi-chu~3');
      } else if ('寅申巳亥'.includes(thangChi)) {
        const banThau = canLo.includes(tangThang[0]);
        const j = tangThang.findIndex((c, k) => k > 0 && canLo.includes(c) && !['比肩', '劫财'].includes(ttThang[k]));
        if (!banThau && j > 0) { idx = j; ghiChu = L_('tutru.lap-la-so.ghi-chu~4', CAN[tangThang[j]]); }
      }
      const t = TT[ttThang[idx]];
      cach = ({ 'Chính Quan': 'Chính Quan cách', 'Thất Sát': 'Thất Sát cách', 'Chính Tài': 'Tài cách (Chính Tài)', 'Thiên Tài': 'Tài cách (Thiên Tài)', 'Chính Ấn': 'Ấn cách (Chính Ấn)', 'Thiên Ấn': 'Ấn cách (Thiên Ấn)', 'Thực Thần': 'Thực Thần cách', 'Thương Quan': 'Thương Quan cách' })[t] || t;
    }
    // Kiểm vài điều kiện thành/bại tiêu biểu (TT02.03) – chỉ trên thiên can lộ, mức gợi ý
    const lo = [e.getYearShiShenGan(), e.getMonthShiShenGan(), e.getTimeShiShenGan()].map((x) => TT[x]);
    const co = (n) => lo.some((x) => x && x.includes(n));
    const canhBao = [];
    if (cach.startsWith('Chính Quan') && co('Thương') && !co('Ấn')) canhBao.push(L_('tutru.lap-la-so~2'));
    if (cach.startsWith('Tài') && co('Thất Sát')) canhBao.push(L_('tutru.lap-la-so~3'));
    if (cach.startsWith('Thực') && co('Thiên Ấn')) canhBao.push(L_('tutru.lap-la-so~4'));
    if (cach.startsWith('Thất Sát') && !co('Thực') && !co('Thương') && co('Tài')) canhBao.push(L_('tutru.lap-la-so~5'));
    if (cach.startsWith('Dương Nhận') && !co('Quan') && !co('Sát')) canhBao.push(L_('tutru.lap-la-so~6'));
    const cachCuc = { cach, ghiChu, dauHieu: canhBao, ref: cachRef + '; thành/bại: TT02.03 ([TBCT] tr.69–71)', muc: canhBao.length ? 'B' : 'AI', luuY: L_('tutru.lap-la-so.cach-cuc.luu-y') };

    // ---- Hỷ / kỵ theo phù ức (TT01.09) ----
    const hanhTheoNhom = { 'Tỷ Kiếp': hanhDM, 'Ấn': sinhRa(hanhDM), 'Thực Thương': SINH[hanhDM], 'Tài': KHAC[hanhDM], 'Quan Sát': khacBoi(hanhDM) };
    let hy, ky;
    if (vuongSuy.startsWith('Thân nhược')) { hy = ['Ấn', 'Tỷ Kiếp']; ky = ['Tài', 'Quan Sát', 'Thực Thương']; }
    else if (vuongSuy === 'Thân vượng') { hy = ['Thực Thương', 'Tài', 'Quan Sát']; ky = ['Ấn', 'Tỷ Kiếp']; }
    else { hy = []; ky = []; }
    let hyHanh = hy.map((n) => hanhTheoNhom[n]); let kyHanh = ky.map((n) => hanhTheoNhom[n]);
    // Điều hậu (TT01.09, TT02.07): sinh mùa đông thiếu Hỏa / mùa hạ thiếu Thủy
    let dieuHau = null;
    if ('亥子丑'.includes(thangChi) && luc['Hỏa'] < 2) dieuHau = { hanh: 'Hỏa', lyDo: L_('tutru.lap-la-so.dieu-hau.ly-do', CHI[thangChi], Math.round(luc['Hỏa']*10)/10) };
    if ('巳午未'.includes(thangChi) && luc['Thủy'] < 2) dieuHau = { hanh: 'Thủy', lyDo: L_('tutru.lap-la-so.dieu-hau.ly-do~2', CHI[thangChi], Math.round(luc['Thủy']*10)/10) };
    let muc = 'AI', xungDot = '';
    if (dieuHau) {
      if (kyHanh.includes(dieuHau.hanh)) { xungDot = L_('tutru.lap-la-so.xung-dot', dieuHau.hanh, dieuHau.hanh); muc = 'C'; }
      kyHanh = kyHanh.filter((h) => h !== dieuHau.hanh);
      if (!hyHanh.includes(dieuHau.hanh)) hyHanh = [dieuHau.hanh, ...hyHanh];
    }
    const hyKy = { phuongPhap: dieuHau ? L_('tutru.lap-la-so.hy-ky.phuong-phap') : 'Phù ức', hyThan: hy, hyHanh, kyThan: ky, kyHanh, dieuHau, xungDot, ref: 'TT01.09 ([TBCT] tr.57–58); điều hậu TT02.07 ([TBCT] tr.94–100)', muc,
      luuY: L_('tutru.lap-la-so.hy-ky.luu-y') };

    // ---- Đại vận (TT03.01–02, TT03.05) ----
    const yun = lunarTiet.getEightChar().getYun(o.gioiTinh === 'nu' ? 0 : 1);
    const daiVan = yun.getDaYun().slice(1, 9).map((dy) => {
      const g = dy.getGanZhi(); const hc = HANH_CAN[g[0]];
      const tangChi = L.LunarUtil.ZHI_HIDE_GAN[g[1]];
      const hcChi = HANH_CAN[tangChi[0]];
      const danh = (h) => (hyHanh.includes(h) ? '+' : kyHanh.includes(h) ? '−' : '0');
      const dc = danh(hc), dz = danh(hcChi);
      let tong = dc === dz ? dc : (dc === '0' ? dz : dz === '0' ? dc : '±');
      const qh = quanHeChi(g[1], tru.map((t) => t._raw[1]));
      let bienCach = '';
      for (const q of qh.filter((q) => q.hanh)) {
        const dq = danh(q.hanh);
        if (dq !== '0') { tong = dq; bienCach = L_('tutru.lap-la-so.dai-van.bien-cach', q.loai, q.mo, q.hanh, dq === '+' ? 'hỷ' : 'kỵ'); }
        else bienCach = L_('tutru.lap-la-so.dai-van.bien-cach~2', q.loai, q.mo, q.hanh);
      }
      return { quanHe: qh, bienCach, canChi: gz(g), tuoi: dy.getStartAge(), tuNam: dy.getStartYear(), denNam: dy.getEndYear(), hanhCan: hc, hanhChiBanKhi: hcChi,
        danhGia: { '+': 'Thuận (hỷ)', '−': 'Nghịch (kỵ)', '0': 'Trung tính', '±': L_('tutru.lap-la-so.dai-van.danh-gia') }[tong] + (bienCach ? ' ★' : '') };
    });
    const khoiVan = { nam: yun.getStartYear(), thang: yun.getStartMonth(), ngay: yun.getStartDay(), chieu: yun.isForward() ? 'thuận' : 'nghịch',
      ref: 'TT03.01–02 ([BTCB] tr.143–144); M07 (làm tròn ± vài tháng)', muc: 'A' };

    // ---- Lưu niên (TT03.03) ----
    const namNay = o.namLuuNien || new Date().getFullYear();
    const luuNien = [];
    for (let y = namNay; y < namNay + 5; y++) {
      const g = Solar.fromYmd(y, 6, 15).getLunar().getYearInGanZhiByLiChun();
      const hc = HANH_CAN[g[0]], hz = HANH_CAN[L.LunarUtil.ZHI_HIDE_GAN[g[1]][0]];
      const danh = (h) => (hyHanh.includes(h) ? '+' : kyHanh.includes(h) ? '−' : '0');
      const qh = quanHeChi(g[1], tru.map((t) => t._raw[1]));
      luuNien.push({ nam: y, canChi: gz(g), can: danh(hc), chi: danh(hz), quanHe: qh.map((q) => q.loai + ' ' + q.mo + (q.hanh ? ' (' + q.hanh + ')' : '')).join('; ') });
    }
    const amLichVN = L.AmLich ? L.AmLich.doi(o.nam, o.thang, o.ngay) : null;
    // M19 – sinh 23:00–23:59: hai thuyết đổi ngày; hiện cả hai, mặc định theo thuyết đổi ngày từ 23 giờ
    let ghiChuGioTy = '';
    if (d.getUTCHours() === 23) {
      const viet = (sect) => { const x = s.getLunar().getEightChar(); x.setSect(sect); return `ngày ${gz(x.getDay())}, giờ ${gz(x.getTime())}`; };
      const t1 = L_('tutru.lap-la-so.t1', viet(1)), t2 = L_('tutru.lap-la-so.t2', viet(2));
      ghiChuGioTy = L_('tutru.lap-la-so.ghi-chu-gio-ty', e.getSect() === 1 ? t1 : t2, e.getSect() === 1 ? t2 : t1);
    }
    const kq = {
      luuNien, luuNienRef: 'TT03.03 ([BTCB] tr.143) – đặt trong khung đại vận; AI',
      dauVao: { duongLich: `${o.ngay}/${o.thang}/${o.nam} ${String(o.gio).padStart(2, '0')}:${String(o.phut || 0).padStart(2, '0')}`, gioiTinh: o.gioiTinh, hieuChinhPhut: hieuChinh,
        amLich: amLichVN ? L_('tutru.lap-la-so.dau-vao.am-lich', amLichVN.ngay, amLichVN.thang, amLichVN.nhuan ? ' nhuận' : '', amLichVN.nam) : `${lunar.getDay()}/${Math.abs(lunar.getMonth())}${lunar.getMonth() < 0 ? ' nhuận' : ''}/${lunar.getYear()} (âm lịch)`, tietKhi: TIET[lunarTiet.getPrevJieQi(false).getName()] || lunarTiet.getPrevJieQi(false).getName(), ghiChuGioTy, quyUocGioTy: e.getSect() === 1 ? L_('tutru.lap-la-so.dau-vao.quy-uoc-gio-ty') : L_('tutru.lap-la-so.dau-vao.quy-uoc-gio-ty~2') },
      nhatChu: { can: CAN[dm], hanh: hanhDM, amDuong: DUONG.includes(dm) ? 'Dương' : 'Âm' },
      tru: tru.map(({ _raw, ...r }) => r), lucNguHanh: Object.fromEntries(Object.entries(luc).map(([k, v]) => [k, Math.round(v * 10) / 10])),
      vuongSuy: vs, cachCuc, hyKy, khoiVan, daiVan,
      thongBao: L_('tutru.lap-la-so.thong-bao'),
    };
    // Phiên 35: tiểu vận từng năm (lunar-javascript), chỉ tính khi gọi; thuộc tính ẩn nên không đổi kết quả lá số
    Object.defineProperty(kq, 'tieuVan', { enumerable: false, value: () => yun.getDaYun().slice(0, 4).flatMap((d) => d.getXiaoYun().map((x) => ({ nam: x.getYear(), tuoi: x.getAge(), canChi: gz(x.getGanZhi()) }))) });
    return kq;
  }
  /** Tiết (đổi trụ tháng) kế tiếp sau một thời điểm giờ Việt Nam: phút đầu tiên thuộc tháng mới, cùng nguồn giờ với trụ tháng của lapLaSo */
  function tietSau(o) {
    const bk = new Date(Date.UTC(o.nam, o.thang - 1, o.ngay, (o.gio || 0) + 1, o.phut || 0));
    const s = Solar.fromYmdHms(bk.getUTCFullYear(), bk.getUTCMonth() + 1, bk.getUTCDate(), bk.getUTCHours(), bk.getUTCMinutes(), 0).getLunar().getNextJie().getSolar();
    const v = new Date(Math.ceil(Date.UTC(s.getYear(), s.getMonth() - 1, s.getDay(), s.getHour() - 1, s.getMinute(), s.getSecond()) / 60000) * 60000);
    return { nam: v.getUTCFullYear(), thang: v.getUTCMonth() + 1, ngay: v.getUTCDate(), gio: v.getUTCHours(), phut: v.getUTCMinutes() };
  }
  return { lapLaSo, gz, tietSau };
});
