/* Đổi giờ đồng hồ ở Việt Nam về giờ chuẩn +7 (SO MAU THUAN M23).
   Bảng "cb": sách lịch của Trần Tiến Bình (2005) và công báo, theo tệp múi giờ IANA (tzdb: asia, backzone).
   Bảng "sach": Tử Bình Thuyết Minh (ML-0088, tr. 14), Tử Vi Chỉ Nam (ML-0177, tr. 153–154).
   Chưa chọn nơi sinh thì không đổi gì. */
(function (g) {
  // mỗi mốc: [từ lúc (giờ đồng hồ), số giờ đồng hồ chạy nhanh hơn +7]
  const CHUNG_CB = [['1943-01-01', 1], ['1945-03-15', 2], ['1945-09-02', 0], ['1947-04-01', 1]];
  const CHUNG_S = [['1943-01-01', 1], ['1945-04-01', 2], ['1947-04-01', 1], ['1955-07-01', 0]];
  const BANG = {
    cb: { ten: 'công báo và sách lịch Trần Tiến Bình', nguon: 'Trần Tiến Bình, Lịch Việt Nam thế kỷ XX–XXI, tr. 49–50 (dẫn theo tệp múi giờ IANA)',
      bac: [...CHUNG_CB, ['1954-10-01', 0]], nam: [...CHUNG_CB, ['1955-07-01', 0], ['1960-01-01', 1], ['1975-06-13', 0]] },
    sach: { ten: 'hai cuốn sách mệnh lý trong kho', nguon: 'ML-0088, tr. 14; ML-0177, tr. 153–154',
      bac: CHUNG_S, nam: [...CHUNG_S, ['1960-01-01', 1], ['1975-05-20', 0]] },
  };
  // 63 tỉnh, thành trước 1/7/2025; "nay" là tên đơn vị sau sáp nhập (34 tỉnh, thành). Chọn theo tên lúc sinh hoặc tên nay đều được.
  // Vùng giờ sau 1954 lấy vĩ tuyến 17 (sông Bến Hải): Quảng Bình và khu Vĩnh Linh theo miền Bắc.
  const boDau = (s) => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[đĐ]/g, 'd').toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();
  const MA = { 'TP. Hồ Chí Minh': 'sai-gon' }, ma = (ten) => MA[ten] || boDau(ten).replace(/ /g, '-');
  const doc = (s) => s.trim().split('|').map((x) => x.split('>').map((y) => y.trim())); // "Tên > nay thuộc"
  const TINH = {
    'Miền Bắc': ['bac', doc('Hà Nội|Hải Phòng|Bắc Giang>Bắc Ninh|Bắc Kạn>Thái Nguyên|Bắc Ninh|Cao Bằng|Điện Biên|Hà Giang>Tuyên Quang|Hà Nam>Ninh Bình|Hải Dương>Hải Phòng|Hòa Bình>Phú Thọ|Hưng Yên|Lai Châu|Lạng Sơn|Lào Cai|Nam Định>Ninh Bình|Ninh Bình|Phú Thọ|Quảng Ninh|Sơn La|Thái Bình>Hưng Yên|Thái Nguyên|Tuyên Quang|Vĩnh Phúc>Phú Thọ|Yên Bái>Lào Cai')],
    'Miền Trung và Tây Nguyên': ['nam', doc('Thanh Hóa|Nghệ An|Hà Tĩnh|Quảng Bình>Quảng Trị|Quảng Trị|Huế|Đà Nẵng|Quảng Nam>Đà Nẵng|Quảng Ngãi|Bình Định>Gia Lai|Phú Yên>Đắk Lắk|Khánh Hòa|Ninh Thuận>Khánh Hòa|Bình Thuận>Lâm Đồng|Kon Tum>Quảng Ngãi|Gia Lai|Đắk Lắk|Đắk Nông>Lâm Đồng|Lâm Đồng')],
    'Miền Nam': ['nam', doc('TP. Hồ Chí Minh|An Giang|Bà Rịa – Vũng Tàu>TP. Hồ Chí Minh|Bạc Liêu>Cà Mau|Bến Tre>Vĩnh Long|Bình Dương>TP. Hồ Chí Minh|Bình Phước>Đồng Nai|Cà Mau|Cần Thơ|Đồng Nai|Đồng Tháp|Hậu Giang>Cần Thơ|Kiên Giang>An Giang|Long An>Tây Ninh|Sóc Trăng>Cần Thơ|Tây Ninh|Tiền Giang>Đồng Tháp|Trà Vinh>Vĩnh Long|Vĩnh Long')],
  };
  const TINH_BAC = ['Thanh Hóa', 'Nghệ An', 'Hà Tĩnh', 'Quảng Bình'];
  // tên tỉnh cũ hơn, đã đổi hoặc đã nhập trước danh sách 63
  const CU = [['bac', doc('Hà Tây>Hà Nội|Hà Đông>Hà Nội|Sơn Tây>Hà Nội|Hà Sơn Bình>Hà Nội, Phú Thọ|Hà Bắc>Bắc Ninh|Hà Nam Ninh>Ninh Bình|Nam Hà>Ninh Bình|Hải Hưng>Hải Phòng, Hưng Yên|Kiến An>Hải Phòng|Vĩnh Phú>Phú Thọ|Vĩnh Yên>Phú Thọ|Bắc Thái>Thái Nguyên|Cao Lạng>Cao Bằng, Lạng Sơn|Hà Tuyên>Tuyên Quang|Hoàng Liên Sơn>Lào Cai|Hải Ninh>Quảng Ninh|Hồng Quảng>Quảng Ninh|Nghệ Tĩnh>Nghệ An, Hà Tĩnh')],
    ['nam', doc('Thừa Thiên>Huế|Quảng Nam – Đà Nẵng>Đà Nẵng|Quảng Tín>Đà Nẵng|Nghĩa Bình>Quảng Ngãi, Gia Lai|Phú Khánh>Đắk Lắk, Khánh Hòa|Thuận Hải>Khánh Hòa, Lâm Đồng|Gia Lai – Kon Tum>Gia Lai, Quảng Ngãi|Pleiku>Gia Lai|Quảng Đức>Lâm Đồng|Tuyên Đức>Lâm Đồng|Gia Định>TP. Hồ Chí Minh|Chợ Lớn>TP. Hồ Chí Minh, Tây Ninh|Biên Hòa>Đồng Nai|Long Khánh>Đồng Nai|Phước Tuy>TP. Hồ Chí Minh|Thủ Dầu Một>TP. Hồ Chí Minh|Sông Bé>TP. Hồ Chí Minh, Đồng Nai|Bình Long>Đồng Nai|Phước Long>Đồng Nai|Hậu Nghĩa>Tây Ninh, TP. Hồ Chí Minh|Kiến Tường>Tây Ninh|Tân An>Tây Ninh|Mỹ Tho>Đồng Tháp|Định Tường>Đồng Tháp|Gò Công>Đồng Tháp|Sa Đéc>Đồng Tháp|Kiến Phong>Đồng Tháp|Kiến Hòa>Vĩnh Long|Vĩnh Bình>Vĩnh Long|Cửu Long>Vĩnh Long|Long Xuyên>An Giang|Châu Đốc>An Giang|Rạch Giá>An Giang|Hà Tiên>An Giang|Phong Dinh>Cần Thơ|Ba Xuyên>Cần Thơ|Chương Thiện>Cần Thơ|An Xuyên>Cà Mau|Minh Hải>Cà Mau')]];
  // chữ gõ tìm thêm
  const GOI = { 'TP. Hồ Chí Minh': 'Sài Gòn HCM TPHCM', 'Huế': 'Thừa Thiên Huế Bình Trị Thiên', 'Quảng Bình': 'Bình Trị Thiên', 'Quảng Trị': 'Bình Trị Thiên', 'Đắk Lắk': 'Darlac Đăk Lăk Buôn Ma Thuột', 'Bà Rịa – Vũng Tàu': 'BRVT', 'Gia Lai': 'Pleiku', 'Lâm Đồng': 'Đà Lạt', 'Khánh Hòa': 'Nha Trang' };
  const muc = (vung) => ([ten, nay]) => ({ ma: ma(ten), ten, nay: nay || '', vung: TINH_BAC.includes(ten) ? 'bac' : vung, tim: boDau([ten, GOI[ten] || ''].join(' ')) });
  const NOI = [
    ['Theo miền', [['bac', 'Miền Bắc', 'bac'], ['trung-bac', 'Miền Trung, từ Quảng Bình trở ra', 'bac'], ['trung-nam', 'Miền Trung, từ Quảng Trị trở vào', 'nam'], ['nam', 'Miền Nam', 'nam']].map(([m, ten, vung]) => ({ ma: m, ten, nay: '', vung, tim: boDau(ten) }))],
    ...Object.entries(TINH).map(([nhom, [vung, ds]]) => [nhom, ds.map(muc(vung))]),
    ['Tên tỉnh cũ hơn', CU.flatMap(([vung, ds]) => ds.map(muc(vung))).map((x) => ({ ...x, ma: 'cu-' + x.ma, cu: true }))],
  ];
  { const T = NOI[2][1], i = T.findIndex((x) => x.ten === 'Quảng Trị'); T[i].ten = 'Quảng Trị (từ sông Bến Hải trở vào)'; T.splice(i, 0, { ma: 'vinh-linh', ten: 'Quảng Trị, khu Vĩnh Linh (bắc sông Bến Hải)', nay: '', vung: 'bac', tim: boDau('Quảng Trị Vĩnh Linh Bình Trị Thiên') }); }
  const TRA = Object.fromEntries(NOI.flatMap(([, ds]) => ds).map((x) => [x.ma, x]));
  // tìm nhanh, không cần gõ dấu; tên khớp đầu chữ đứng trước, rồi tới tỉnh nay thuộc nơi gõ
  function tim(q) { q = boDau(q); if (!q) return NOI.flatMap(([nhom, ds]) => ds.filter((x) => !x.cu).map((x) => ({ ...x, nhom })));
    const diem = (x) => (x.tim.startsWith(q) ? 0 : (' ' + x.tim).includes(' ' + q) ? 1 : x.nay && (' ' + boDau(x.nay)).includes(' ' + q) ? 2 : 9);
    return NOI.flatMap(([nhom, ds]) => ds.map((x) => ({ ...x, nhom, d: diem(x) }))).filter((x) => x.d < 9).sort((a, b) => a.d - b.d); }
  const p2 = (n) => String(n).padStart(2, '0');
  const lech = (o, vung, bang) => { const k = `${o.nam}-${p2(o.thang)}-${p2(o.ngay)}`; let r = 0; for (const [tu, l] of BANG[bang][vung]) if (k >= tu) r = l; return r; };
  const tru = (o, n) => { const d = new Date(Date.UTC(o.nam, o.thang - 1, o.ngay, o.gio - n, o.phut)); return { nam: d.getUTCFullYear(), thang: d.getUTCMonth() + 1, ngay: d.getUTCDate(), gio: d.getUTCHours(), phut: d.getUTCMinutes() }; };
  const chu = (o) => `${p2(o.gio)}:${p2(o.phut || 0)} ngày ${o.ngay}/${o.thang}/${o.nam}`;
  /* o: {nam, thang, ngay, gio, phut}; noi: mã nơi sinh hoặc ''; bang: 'cb' | 'sach' */
  function quyDoi(o, noi, bang) {
    bang = bang === 'sach' ? 'sach' : 'cb'; const goc = { nam: o.nam, thang: o.thang, ngay: o.ngay, gio: o.gio, phut: o.phut || 0 };
    const n = TRA[noi], k = o.nam * 10000 + o.thang * 100 + o.ngay;
    if (!n) return { lech: 0, goc, moi: goc, canChon: ['bac', 'nam'].some((v) => ['cb', 'sach'].some((b) => lech(o, v, b))) };
    const kia = bang === 'cb' ? 'sach' : 'cb', l = lech(o, n.vung, bang), lk = lech(o, n.vung, kia);
    const r = { lech: l, goc, moi: l ? tru(goc, l) : goc, noi: n.ten, vung: n.vung, tenBang: BANG[bang].ten, nguon: BANG[bang].nguon, canChon: false };
    if (l !== lk) r.thuyetKia = { lech: lk, moi: lk ? tru(goc, lk) : goc, tenBang: BANG[kia].ten, nguon: BANG[kia].nguon };
    if (n.vung === 'bac' && k >= 19470401 && k <= 19591231) r.boSung = 'Đang bổ sung nguồn cho miền Bắc: hiện mới có một nguồn ghi miền Bắc về giờ chuẩn trong tháng 10/1954, chưa rõ ngày; giờ dùng ở vùng kháng chiến trước đó cũng chưa rõ.';
    return r;
  }
  g.DoiGio = { quyDoi, NOI, BANG, chu, tim, TRA };
})(typeof self !== 'undefined' ? self : globalThis);
