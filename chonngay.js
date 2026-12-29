/* CHỌN NGÀY v0.1 (24/12/2026) – dữ liệu lịch pháp lunar-javascript (theo Hiệp Kỷ Biện Phương Thư 协纪辨方书): 12 Trực, Hoàng/Hắc đạo, 28 Tú, xung tuổi, việc nên/kiêng. */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory(require('lunar-javascript'));
  else root.ChonNgay = factory(root);
})(typeof self !== 'undefined' ? self : this, function (L) {
  const V = { 建: 'Kiến', 除: 'Trừ', 满: 'Mãn', 平: 'Bình', 定: 'Định', 执: 'Chấp', 破: 'Phá', 危: 'Nguy', 成: 'Thành', 收: 'Thu', 开: 'Khai', 闭: 'Bế',
    青龙: 'Thanh Long', 明堂: 'Minh Đường', 天刑: 'Thiên Hình', 朱雀: 'Chu Tước', 金匮: 'Kim Quỹ', 天德: 'Thiên Đức (Bảo Quang)', 白虎: 'Bạch Hổ', 玉堂: 'Ngọc Đường', 天牢: 'Thiên Lao', 玄武: 'Huyền Vũ', 司命: 'Tư Mệnh', 勾陈: 'Câu Trần',
    黄道: 'Hoàng đạo', 黑道: 'Hắc đạo', 吉: 'Cát', 凶: 'Hung',
    嫁娶: 'cưới hỏi', 祭祀: 'cúng tế', 祈福: 'cầu phúc', 求嗣: 'cầu con', 开光: 'khai quang', 出行: 'xuất hành', 解除: 'giải trừ', 入宅: 'nhập trạch', 移徙: 'chuyển nhà', 纳畜: 'nuôi gia súc',
    入殓: 'nhập liệm', 破土: 'phá thổ', 修坟: 'sửa mộ', 立碑: 'dựng bia', 伐木: 'chặt cây', 作梁: 'gác đòn dông', 动土: 'động thổ', 安床: 'kê giường', 栽种: 'trồng trọt', 造桥: 'làm cầu',
    开市: 'khai trương', 交易: 'giao dịch', 立券: 'ký giấy tờ', 纳财: 'thu tiền', 订盟: 'đính ước', 纳采: 'dạm ngõ', 冠笄: 'lễ trưởng thành', 裁衣: 'cắt may', 修造: 'sửa chữa', 起基: 'đặt móng',
    上梁: 'cất nóc', 竖柱: 'dựng cột', 盖屋: 'lợp nhà', 安门: 'lắp cửa', 安葬: 'an táng', 启攒: 'cải táng', 求医: 'chữa bệnh', 治病: 'trị bệnh', 词讼: 'kiện tụng', 赴任: 'nhậm chức',
    入学: 'nhập học', 沐浴: 'tắm gội', 扫舍: 'dọn nhà', 会亲友: 'gặp họ hàng', 理发: 'cắt tóc', 结网: 'đan lưới', 捕捉: 'săn bắt', 畋猎: 'săn bắn', 置产: 'mua sản nghiệp', 作灶: 'làm bếp',
    诸事不宜: 'mọi việc không nên', 余事勿取: 'việc khác không nên', 馀事勿取: 'việc khác không nên', 安机械: 'lắp máy móc', 经络: 'dệt vải', 酝酿: 'ủ rượu', 掘井: 'đào giếng', 开池: 'đào ao', 开仓: 'mở kho', 出货财: 'xuất hàng' };
  const TU = {'角': 'Giác', '亢': 'Cang', '氐': 'Đê', '房': 'Phòng', '心': 'Tâm', '尾': 'Vĩ', '箕': 'Cơ', '斗': 'Đẩu', '牛': 'Ngưu', '女': 'Nữ', '虚': 'Hư', '危': 'Nguy', '室': 'Thất', '壁': 'Bích', '奎': 'Khuê', '娄': 'Lâu', '胃': 'Vị', '昴': 'Mão', '毕': 'Tất', '觜': 'Chủy', '参': 'Sâm', '井': 'Tỉnh', '鬼': 'Quỷ', '柳': 'Liễu', '星': 'Tinh', '张': 'Trương', '翼': 'Dực', '轸': 'Chẩn'};
  const V_GIO = { 酬神: 'tạ thần', 求财: 'cầu tài', 见贵: 'gặp quý nhân', 订婚: 'đính hôn', 无: 'không có việc nên làm riêng', 斋醮: 'lập đàn chay', 进人口: 'thêm người vào nhà', 乘船: 'đi thuyền', 造船: 'đóng thuyền', 合脊: 'làm nóc nhà', 造庙: 'xây miếu' };
  const v = (s) => V[s] || V_GIO[s] || s;
  const CAN = { 甲: 'Giáp', 乙: 'Ất', 丙: 'Bính', 丁: 'Đinh', 戊: 'Mậu', 己: 'Kỷ', 庚: 'Canh', 辛: 'Tân', 壬: 'Nhâm', 癸: 'Quý' };
  const CHI = { 子: 'Tý', 丑: 'Sửu', 寅: 'Dần', 卯: 'Mão', 辰: 'Thìn', 巳: 'Tị', 午: 'Ngọ', 未: 'Mùi', 申: 'Thân', 酉: 'Dậu', 戌: 'Tuất', 亥: 'Hợi' };
  const gz = (s) => (CAN[s[0]] || s[0]) + ' ' + (CHI[s[1]] || s[1]);
  function ngay(nam, thang, d) {
    const l = L.Solar.fromYmd(nam, thang, d).getLunar(); const vn = L.AmLich ? L.AmLich.doi(nam, thang, d) : null;
    return {
      duong: `${d}/${thang}/${nam}`, am: vn ? `${vn.ngay}/${vn.thang}${vn.nhuan ? ' (nhuận)' : ''}` : `${l.getDay()}/${Math.abs(l.getMonth())}${l.getMonth() < 0 ? ' (nhuận)' : ''}`, canChiNgay: gz(l.getDayInGanZhi()),
      truc: v(l.getZhiXing()), than: v(l.getDayTianShen()), hoangDao: v(l.getDayTianShenType()), tu: 'Sao ' + (TU[l.getXiu()] || l.getXiu()) + ' (' + v(l.getXiuLuck()) + ')',
      xungTuoi: gz(l.getDayChongGan() + l.getDayChong()), nen: l.getDayYi().map(v), kieng: l.getDayJi().map(v),
      gioHoangDao: l.getTimes().filter((t) => t.getTianShenType() === '黄道').map((t) => CHI[t.getZhi()]).filter((x, i, a) => a.indexOf(x) === i),
      ref: 'CN01 (lịch pháp – Hiệp Kỷ Biện Phương Thư, qua lunar-javascript)', muc: 'B',
    };
  }
  /** Tìm ngày hợp việc trong khoảng: viec = từ tiếng Việt trong danh sách "nên" (vd 'khai trương'); tuoiChi = chi năm sinh người làm, để tránh ngày xung */
  function timNgay(viec, tuNgay, soNgay, tuoiChi) {
    const out = []; let d = new Date(Date.UTC(...tuNgay.split('-').map((x, i) => (i === 1 ? x - 1 : +x))));
    for (let i = 0; i < soNgay; i++) {
      const r = ngay(d.getUTCFullYear(), d.getUTCMonth() + 1, d.getUTCDate());
      const xung = tuoiChi && r.xungTuoi.endsWith(tuoiChi);
      if (r.nen.includes(viec) && !r.kieng.includes(viec) && !xung) out.push({ ngay: r.duong, am: r.am, canChi: r.canChiNgay, truc: r.truc, than: r.than + ' – ' + r.hoangDao, gio: r.gioHoangDao.join(', ') });
      d = new Date(d.getTime() + 86400000);
    }
    return out;
  }
  // ===== Phiên 33 (25/12/2026): giờ theo đồng hồ, lý do giờ tốt, xếp hạng ngày và giờ =====
  const KHUNG_GIO = { Tý: '23h–1h', Sửu: '1h–3h', Dần: '3h–5h', Mão: '5h–7h', Thìn: '7h–9h', Tị: '9h–11h', Ngọ: '11h–13h', Mùi: '13h–15h', Thân: '15h–17h', Dậu: '17h–19h', Tuất: '19h–21h', Hợi: '21h–23h' };
  const tenGio = (chi) => `Giờ ${chi === 'Tị' ? 'Tỵ' : chi} (${KHUNG_GIO[chi] || ''})`;
  const XUNG_CHI = { Tý: 'Ngọ', Ngọ: 'Tý', Sửu: 'Mùi', Mùi: 'Sửu', Dần: 'Thân', Thân: 'Dần', Mão: 'Dậu', Dậu: 'Mão', Thìn: 'Tuất', Tuất: 'Thìn', Tị: 'Hợi', Hợi: 'Tị' };
  const BAN_NGAY = ['Mão', 'Thìn', 'Tị', 'Ngọ', 'Mùi', 'Thân', 'Dậu']; // v3.5.5: 5h–19h
  const chuanChi = (c) => (c === 'Tỵ' ? 'Tị' : c);
  /** 12 canh giờ của một ngày, kèm sao, hoàng/hắc đạo, xung tuổi, việc nên/kiêng theo giờ */
  function gioTrongNgay(nam, thang, d, tuoiChi) {
    const l = L.Solar.fromYmd(nam, thang, d).getLunar(); const ra = [];
    for (const t of l.getTimes()) {
      const chi = CHI[t.getZhi()]; if (!chi) continue;
      let g = ra.find((x) => x.chi === chi);
      if (!g) { g = { chi, ten: tenGio(chi), khung: KHUNG_GIO[chi], canChi: gz(t.getGanZhi()), than: v(t.getTianShen()), loai: v(t.getTianShenType()), lanh: v(t.getTianShenLuck()), xung: CHI[t.getChong()] || t.getChong(), nen: t.getYi().map(v), kieng: t.getJi().map(v) }; ra.push(g); }
    }
    const tuoi = tuoiChi ? chuanChi(tuoiChi) : '';
    for (const g of ra) {
      g.hoangDao = g.loai === 'Hoàng đạo';
      g.xungTuoi = !!tuoi && XUNG_CHI[g.chi] === tuoi;
      g.tot = g.hoangDao && !g.xungTuoi;
      g.banNgay = BAN_NGAY.includes(g.chi);
      const ly = [];
      ly.push(`${g.ten} gặp sao ${g.than}, thuộc ${g.loai.toLowerCase()}, lịch xếp là ${g.lanh.toLowerCase()}`);
      if (tuoi) ly.push(g.xungTuoi ? `giờ này xung với tuổi ${tuoiChi} của bạn (giờ ${g.chi} xung tuổi ${tuoi})` : `không xung với tuổi ${tuoiChi} của bạn`);
      g.lyDo = ly.join('; ') + '.';
    }
    return ra;
  }
  /** Xếp hạng các ngày đã lọc: hoàng đạo của ngày, 28 tú, số giờ hoàng đạo không xung tuổi. Chỉ dùng dữ liệu lịch mà ứng dụng đã tính. */
  function xepHang(viec, tuNgay, soNgay, tuoiChi) {
    const ds = timNgay(viec, tuNgay, soNgay, tuoiChi);
    const kq = ds.map((x) => {
      const [d, m, y] = x.ngay.split('/').map(Number); const r = ngay(y, m, d);
      const gio = gioTrongNgay(y, m, d, tuoiChi);
      const tot = gio.filter((g) => g.tot);
      const ngayHD = r.hoangDao === 'Hoàng đạo', tuCat = /\(Cát\)/.test(r.tu), tuHung = /\(Hung\)/.test(r.tu);
      const diem = 50 + (ngayHD ? 15 : -10) + (tuCat ? 8 : tuHung ? -8 : 0) + 3 * tot.length;
      const ly = [`ngày ${ngayHD ? 'hoàng đạo' : 'hắc đạo'} (sao ${r.than})`, `${r.tu.toLowerCase()}`, `trực ${r.truc}`, `${tot.length} giờ hoàng đạo không xung tuổi`];
      return { ...x, truc: r.truc, than: r.than, hoangDao: r.hoangDao, tu: r.tu, diem, lyDo: ly.join(', '), gio, gioTot: tot.map((g) => g.ten).join(', ') };
    });
    const xep = [...kq].sort((a, b) => b.diem - a.diem);
    const gioTot = [];
    for (const n of kq) for (const g of n.gio) if (g.tot) gioTot.push({ ngay: n.ngay, canChiNgay: n.canChi, diemNgay: n.diem, ...g, diem: n.diem + 5 });
    gioTot.sort((a, b) => b.diem - a.diem || b.banNgay - a.banNgay); // cùng điểm thì giờ ban ngày đứng trước
    return { ds: kq, xep, gioTot };
  }
  return { ngay, timNgay, gioTrongNgay, xepHang, tenGio, KHUNG_GIO };
});
