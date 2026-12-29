/* Hiển thị nội dung bổ sung v3.5. Lời mới đi qua esc(), không qua S(). */
(function (root) {
  const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const Q3 = { Càn: '111', Đoài: '110', Ly: '101', Chấn: '100', Tốn: '011', Khảm: '010', Cấn: '001', Khôn: '000' };
  const HANH_QUAI = { Càn: 'Kim', Đoài: 'Kim', Ly: 'Hỏa', Chấn: 'Mộc', Tốn: 'Mộc', Khảm: 'Thủy', Cấn: 'Thổ', Khôn: 'Thổ' };
  const SINH = { Mộc: 'Hỏa', Hỏa: 'Thổ', Thổ: 'Kim', Kim: 'Thủy', Thủy: 'Mộc' };
  const KHAC = { Mộc: 'Thổ', Thổ: 'Thủy', Thủy: 'Hỏa', Hỏa: 'Kim', Kim: 'Mộc' };

  function md(src) {
    const lines = String(src || '').split('\n');
    const out = [];
    let para = [];
    const xa = () => { if (para.length) { out.push('<p>' + inline(para.join(' ')) + '</p>'); para = []; } };
    const inline = (s) => esc(s).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>');
    for (const raw of lines) {
      const line = raw.trim();
      if (!line) { xa(); continue; }
      if (line.startsWith('# ')) { xa(); out.push('<h3>' + inline(line.slice(2)) + '</h3>'); }
      else if (line.startsWith('## ')) { xa(); out.push('<h4>' + inline(line.slice(3)) + '</h4>'); }
      else if (line.startsWith('- ')) { xa(); out.push('<p class="dan-cuoi">' + inline(line.slice(2).replace(/<\/?small>/g, '')) + '</p>'); }
      else if (line.startsWith('<small>')) { xa(); out.push('<p class="dan-cuoi">' + inline(line.replace(/<\/?small>/g, '')) + '</p>'); }
      else para.push(line.replace(/<\/?small>/g, ''));
    }
    xa();
    return out.join('');
  }

  function nguonNho(ds) {
    if (!ds || !ds.length) return '';
    return '<p class="dan-cuoi">Nguồn: ' + ds.map((x) => esc(typeof x === 'string' ? x : x.ten)).join('; ') + '.</p>';
  }

  function htmlNguonGoc() {
    const ds = root.NGUON_GOC || [];
    return ds.map((m) => '<article class="the"><h3>' + esc(m.tieu_de) + '</h3><p class="tom">' + esc(m.tom_tat) + '</p>' + md(m.noi_dung_markdown) + nguonNho(m.nguon) + '</article>').join('');
  }

  function queTheoHao(hao) {
    const ha = Object.keys(Q3).find((k) => Q3[k] === hao.slice(0, 3).join(''));
    const thuong = Object.keys(Q3).find((k) => Q3[k] === hao.slice(3).join(''));
    return (root.QUE64 || []).find((q) => q.ha === ha && q.thuong === thuong);
  }
  function haoCua(ten) {
    const q = (root.QUE64 || []).find((x) => x.ten === ten);
    if (!q) return null;
    return [...(Q3[q.ha] + Q3[q.thuong])].map((x) => (x === '1' ? 1 : 0));
  }
  function quanHe(the, dung) {
    const a = HANH_QUAI[the], b = HANH_QUAI[dung];
    if (a === b) return 'ty_hoa';
    if (SINH[b] === a) return 'dung_sinh_the';
    if (KHAC[b] === a) return 'dung_khac_the';
    if (SINH[a] === b) return 'the_sinh_dung';
    return 'the_khac_dung';
  }
  function yQue(ten) {
    const q = (root.QUE64 || []).find((x) => x.ten === ten);
    const y = q && root.MAU_GHEP && root.MAU_GHEP.yNghia64Que[String(q.so)];
    return y ? y.y : '';
  }
  function dien(mau, map) {
    return String(mau || '').replace(/\{(\w+)\}/g, (_, k) => (map[k] == null ? '' : String(map[k])));
  }
  function haiCau(s) {
    const p = String(s || '').replace(/\.\s+/g, '.\u0000').split('\u0000');
    return p.slice(0, 2).join(' ');
  }
  function demTieng(s) { return String(s || '').trim().split(/\s+/).filter(Boolean).length; }

  function tinhBo(chuTen, dong) {
    const hao = haoCua(chuTen);
    if (!hao) return null;
    const bienHao = hao.slice();
    (dong || []).forEach((v) => { if (v >= 1 && v <= 6) bienHao[v - 1] = 1 - bienHao[v - 1]; });
    const hoHao = [hao[1], hao[2], hao[3], hao[2], hao[3], hao[4]];
    const daoHao = hao.slice().reverse();
    const thacHao = hao.map((x) => 1 - x);
    const ten = (h) => { const q = queTheoHao(h); return q ? q.ten : ''; };
    return {
      hao, dong: dong || [],
      chu: chuTen,
      ho: ten(hoHao),
      bien: (dong && dong.length) ? ten(bienHao) : '',
      dao: ten(daoHao),
      thac: ten(thacHao),
      hoHao, bienHao
    };
  }

  function luanTheDung(the, dung) {
    const o = root.THE_DUNG_8X8 && root.THE_DUNG_8X8.toHop[the + '|' + dung];
    return o ? o.luan : '';
  }

  function baiGhep(bo, soQue, phuongPhap) {
    const M = root.MAU_GHEP.mau;
    const X = root.MAU_GHEP.xuHuong;
    const maiHoa = phuongPhap !== 'lucHao';
    const coDong = bo.dong.length > 0;
    const qChu = root.QUE64.find((q) => q.ten === bo.chu);
    const dongDau = bo.dong[0] || 0;
    const the = dongDau && dongDau <= 3 ? qChu.thuong : qChu.ha;
    const dung = dongDau && dongDau <= 3 ? qChu.ha : qChu.thuong;
    const qBien = bo.bien ? root.QUE64.find((q) => q.ten === bo.bien) : null;
    const dungBien = qBien ? (dongDau <= 3 ? qBien.ha : qBien.thuong) : '';
    const qhChu = quanHe(the, dung);
    const qhBien = qBien ? quanHe(the, dungBien) : qhChu;
    const hieu = (X.mucThuan[qhBien] || 0) - (X.mucThuan[qhChu] || 0);
    const xu = !coDong ? 'giu_nguyen' : hieu > 0 ? 'tot_len' : hieu < 0 ? 'xau_di' : 'giu_nguyen';
    const map = {
      chu: bo.chu, ho: bo.ho, bien: bo.bien, dao: bo.dao, thac: bo.thac,
      yChu: yQue(bo.chu), yHo: yQue(bo.ho), yBienQue: yQue(bo.bien), yDao: yQue(bo.dao), yThac: yQue(bo.thac),
      the, dung, hanhThe: HANH_QUAI[the], hanhDung: HANH_QUAI[dung],
      dungBien, hanhDungBien: HANH_QUAI[dungBien] || '',
      luanTheDung: luanTheDung(the, dung),
      yBien: X.yQuanHe[qhBien] || '',
      khuyenBien: X.khuyen[qhBien] || '',
      soDong: String(bo.dong.length),
      haoThe: '', haoUng: '', yDong: ''
    };
    const hoQ = root.QUE64.find((q) => q.ten === bo.ho);
    if (hoQ) {
      map.yHoDuoi = X.yQuanHe[quanHe(the, hoQ.ha)] || '';
      map.yHoTren = X.yQuanHe[quanHe(the, hoQ.thuong)] || '';
    }
    const doan = [];
    const them = (s) => { if (s) doan.push(s); };
    if (!maiHoa) {
      them(M.lucHao.moDau);
      them(dien(M.chu, map));
      them(coDong ? dien(M.lucHao.coDong, map) : M.lucHao.khongDong);
      if (soQue >= 3) them(dien(M.lucHao.ho, map));
      if (coDong && bo.bien) them(dien(bo.bien === bo.ho ? M.bien.trungHo : M.bien.macDinh, map));
      else if (!coDong) them(M.khongDong);
      if (soQue >= 4 || !coDong) them(gocNhin(M, map, bo));
      if (soQue === 2 && coDong) them(M.boSung['2']);
      them(M.boSung.lucHao);
      them(dien(M.ketLuan.giu_nguyen, { hanhDong: M.hanhDong.chung }));
    } else if (!coDong) {
      them(M.moDau.khongDong);
      them(dien(M.chu, map));
      if (soQue >= 2) them(hoDoan(M, map, bo, the));
      them(M.khongDong);
      if (soQue >= 3) them(gocNhin(M, map, bo));
      them(dien(M.ketLuan.giu_nguyen, { hanhDong: M.hanhDong.chung }));
    } else {
      them(M.moDau[String(soQue)] || M.moDau['4']);
      them(dien(M.chu, map));
      them(dien(M.theDungChu, map));
      if (soQue >= 3) them(hoDoan(M, map, bo, the));
      them(dien(bo.bien === bo.ho ? M.bien.trungHo : M.bien.macDinh, map));
      const mauXu = xu === 'giu_nguyen' ? X.mau.giu_nguyen[qhChu === qhBien ? 'cungQuanHe' : 'khacQuanHe'] : X.mau[xu];
      them(dien(mauXu, map));
      if (soQue >= 4) them(gocNhin(M, map, bo));
      if (soQue === 2) them(M.boSung['2']);
      them(dien(M.ketLuan[xu], { hanhDong: M.hanhDong.chung }));
    }
    let bai = doan.join('\n\n');
    if (demTieng(bai) < 400) bai += '\n\n' + M.boSung.khongDuTu;
    if (demTieng(bai) > 700) {
      bai = doan.map((d, i) => (i > 0 && (d.startsWith('Đi vào chặng giữa') || d.startsWith('Nếu đứng') || d.startsWith('Để nhìn') || d.startsWith('Khi lật') || d.startsWith('Trong lần này')) ? haiCau(d) : d)).join('\n\n');
    }
    return { bai, xu, the, dung, bo };
  }

  function hoDoan(M, map, bo) {
    let s = map.yHoDuoi === map.yHoTren ? dien(M.ho.cungQuanHe, map) : dien(M.ho.macDinh, map);
    if (bo.chu === 'Thuần Càn' || bo.chu === 'Thuần Khôn') {
      const hao = haoCua(bo.chu).slice();
      (bo.dong || []).forEach((v) => { hao[v - 1] = 1 - hao[v - 1]; });
      const hoKhac = queTheoHao([hao[1], hao[2], hao[3], hao[2], hao[3], hao[4]]);
      if (hoKhac) s += dien(M.ho.canKhon, { chu: bo.chu, hoKhac: hoKhac.ten, yHoKhac: yQue(hoKhac.ten) });
    }
    return s;
  }

  function gocNhin(M, map, bo) {
    let s;
    if (bo.dao === bo.chu) s = dien(M.gocNhin.daoTrung, map);
    else if (bo.dao === bo.thac) s = dien(M.gocNhin.trungDaoThac, map);
    else s = dien(M.gocNhin.thac, map);
    if ([bo.ho, bo.bien, bo.chu].includes(bo.dao === bo.chu ? bo.thac : bo.thac) && bo.dao !== bo.chu) s += M.gocNhin.trungTruoc;
    return s;
  }

  const NHAN_LUAN = [
    ['yChinh', 'Ý chính'], ['hinhTuong', 'Hình tượng'], ['thoiVaThe', 'Thời và thế'],
    ['congViec', 'Công việc'], ['taiLoc', 'Tiền bạc'], ['tinhCam', 'Tình cảm'],
    ['sucKhoe', 'Sức khỏe và nhịp sống'], ['viecKhac', 'Những việc khác'],
    ['loiKhuyen', 'Lời khuyên'], ['khichLe', 'Lời khích lệ']
  ];
  function htmlLuanQue(ten, nhan) {
    const q = (root.QUE64 || []).find((x) => x.ten === ten);
    const e = q && root.LUAN_64 && root.LUAN_64[String(q.so)];
    if (!e) return '';
    return '<details class="luan-que"><summary>Lời luận quẻ ' + esc(ten) + (nhan ? ' · ' + esc(nhan) : '') + '</summary><div class="trong">'
      + NHAN_LUAN.map(([k, n]) => '<h5>' + n + '</h5><p>' + esc(e.luan[k]) + '</p>').join('')
      + (e.luuY ? '<p class="ref">' + esc(e.luuY) + '</p>' : '')
      + nguonNho(e.nguon) + '</div></details>';
  }

  function htmlKetHop(luu, soQue) {
    if (!luu) return '';
    const bo = tinhBo(luu.chu, luu.dong);
    if (!bo) return '';
    const kq = baiGhep(bo, soQue, luu.phuongPhap);
    const theQue = (nhan, ten) => ten ? '<div><b>' + esc(nhan) + '</b><strong>' + esc(ten) + '</strong></div>' : '';
    return '<div class="the" id="ket-hop-que"><h3>Đọc nhiều quẻ cùng lúc</h3>'
      + '<p class="ref">Các quẻ dưới đây được tính từ đúng lần gieo vừa rồi. Đổi số quẻ không gieo lại.</p>'
      + '<div class="que">' + theQue('Quẻ chủ', bo.chu) + (soQue >= 3 || !bo.bien ? theQue('Quẻ hỗ', bo.ho) : '') + theQue('Quẻ biến', bo.bien) + (soQue >= 4 ? theQue('Quẻ đảo', bo.dao) + theQue('Quẻ thác', bo.thac) : '') + '</div>'
      + kq.bai.split('\n\n').map((p) => '<p>' + esc(p) + '</p>').join('')
      + '<p class="dan-cuoi">' + esc(root.MAU_GHEP.mau.luuY) + '</p>'
      + (soQue >= 3 ? htmlLuanQue(bo.ho, 'quẻ hỗ') : '')
      + '</div>';
  }

  function htmlKinhDichTinh() {
    return '<div class="the"><h3>Ứng dụng và góc nhìn khoa học</h3>' + md(root.KINH_DICH_KHOA_HOC || '') + '</div>'
      + '<div class="the"><h3>Đọc nhiều quẻ như đọc một câu chuyện</h3>' + md(root.HUONG_DAN_KET_HOP || '') + '</div>';
  }

  function timCung(ten) {
    return ((root.CUNG_12 && root.CUNG_12.cung) || []).find((c) => c.ten === ten);
  }
  function htmlPhuongTay(b, namXem) {
    if (!b || !b.sao || !b.sao[0]) return '';
    const C = root.CUNG_12;
    const sun = timCung(b.sao[0].cung);
    const moon = !b._khongGio && timCung(b.sao[1] && b.sao[1].cung);
    const moc = !b._khongGio && b.mocMoc && timCung(b.mocMoc.cung);
    if (!sun) return '';
    const td = C.tieu_de;
    const muc = (khoa, mo) => '<h4>' + esc(td[khoa]) + '</h4><p class="ref">' + esc(mo) + '</p><p>' + esc(sun.noi_dung[khoa]) + '</p>';
    const nam = ((root.NAM_2027_CUNG && root.NAM_2027_CUNG.cung) || []).find((c) => c.ten === sun.ten);
    const macDinh = !b._coNoiSinh;
    return '<div class="the"><h3>Đọc bản đồ sao của bạn như thế nào?</h3><p class="ref">Ba lớp giúp bạn hiểu mình từ nhiều phía</p>'
      + '<p>Chiêm tinh phương Tây chia đường đi của Mặt Trời trên bầu trời trong một năm thành mười hai cung hoàng đạo. Cung Mặt Trời cho biết nét chính trong cách bạn sống và theo đuổi điều mình muốn. Mặt Trăng nói về cảm xúc bên trong, còn cung Mọc nói về cách bạn thường xuất hiện trước người khác. Vì vậy, hai người cùng một cung Mặt Trời vẫn có thể rất khác nhau. Hãy đọc những dòng dưới đây như một dịp để hiểu mình hơn, và chỉ giữ lại điều bạn thấy đúng với trải nghiệm của mình.</p>'
      + '<p class="ref">Nguyên tố: Lửa gắn với nhiệt huyết, Đất với sự thực tế, Khí với suy nghĩ, Nước với cảm xúc. Bốn nhóm này không đồng nhất với ngũ hành phương Đông.</p>'
      + '<p class="ref">Tính chất: nhóm khởi xướng thích bắt đầu, nhóm cố định giỏi duy trì, nhóm biến đổi dễ thích nghi.</p>'
      + '<p class="ref">Hành tinh chủ quản: thiên thể mà chiêm tinh xem là đại diện cho cung đó.</p>'
      + '<p class="ref">Nhà: mười hai lĩnh vực đời sống. Nhà trọn cung nghĩa là mỗi cung đảm nhận trọn một nhà, bắt đầu từ cung Mọc.</p>'
      + '<p class="ref">Góc chiếu: khoảng cách góc giữa hai thiên thể, dùng để xem hai ý nghĩa ấy hỗ trợ hay tạo thử thách cho nhau.</p></div>'
      + '<div class="the"><h3>Chân dung cung Mặt Trời</h3><p class="ref">Cung Mặt Trời: cách bạn thể hiện mình và điều thúc đẩy bạn</p>'
      + '<p class="tom">' + esc(sun.ten) + ' · ' + esc(sun.nguyen_to) + ' · ' + esc(sun.tinh_chat) + ' · ' + esc(sun.chu_quan) + '</p><p>' + esc(sun.tom_tat) + '</p>'
      + muc('ban_chat', 'Những nét chính của cung Mặt Trời')
      + muc('diem_manh', 'Những khả năng bạn có thể phát huy')
      + muc('dieu_can_luu_y', 'Những thói quen có thể điều chỉnh để sống cân bằng hơn')
      + muc('tinh_cam', 'Cách bạn yêu thương và gắn bó')
      + muc('su_nghiep', 'Môi trường và cách làm việc thường hợp với bạn')
      + muc('suc_khoe_tinh_than', 'Gợi ý chăm sóc bản thân hằng ngày')
      + (b._khongGio ? '<p class="ref">Chưa rõ giờ sinh nên phần Mặt Trăng và cung Mọc chưa hiện. Cần giờ sinh để đọc hai lớp này.</p>' : '')
      + (moon ? '<h4>Mặt Trăng – thế giới bên trong</h4><p class="ref">Mặt Trăng nói về cảm xúc và điều giúp bạn thấy an tâm</p><p>' + esc(moon.mat_trang) + '</p>' : '')
      + (moc ? '<h4>Cung Mọc – cách bạn bước ra với đời</h4><p class="ref">Cung Mọc là cung đang ở đường chân trời phía đông lúc bạn sinh ra</p><p>' + esc(moc.cung_moc) + '</p>' + (macDinh ? '<p class="ref">Cung Mọc này được tính theo tọa độ mặc định của Hà Nội, nên chỉ để tham khảo. Cung Mọc thay đổi khá nhanh theo giờ và nơi sinh.</p>' : '') : '')
      + (nam ? '<h4>Năm 2027 của bạn</h4><p class="ref">Đọc theo cung Mặt Trời, cho cả năm dương lịch 2027' + (namXem && namXem !== 2027 ? '. Năm bạn đang xem là ' + esc(namXem) + ', còn bài này nói riêng về năm 2027' : '') + '</p><p>' + esc(nam.noi_dung) + '</p>' : '')
      + muc('loi_khuyen', 'Những việc nhỏ có thể bắt đầu ngay')
      + '<p>Tri mệnh tùy duyên, thuận thiên hành thiện: hiểu mình để sống hài hòa với hoàn cảnh và làm điều tốt đẹp.</p>'
      + '<p class="ref">Nội dung mang tính tham khảo văn hóa, không thay thế tư vấn y tế, pháp lý hoặc tài chính.</p>'
      + nguonNho([].concat(C.nguon || [], (root.NAM_2027_CUNG && root.NAM_2027_CUNG.nguon) || []))
      + '</div>';
  }

  function htmlNam12Cung() {
    const ds = (root.NAM_2027_CUNG && root.NAM_2027_CUNG.cung) || [];
    if (!ds.length) return '';
    return '<h4>Năm 2027 của mười hai cung hoàng đạo</h4>'
      + '<p>Mỗi cung hoàng đạo đón năm 2027 ở một khía cạnh khác nhau của đời sống. Để viết những bài dưới đây, EMI xem các hành tinh đang đi qua lĩnh vực nào khi lấy cung Mặt Trời làm điểm bắt đầu. Cách đọc chung này gọi là nhà tính theo Mặt Trời: cung Mặt Trời là nhà thứ nhất, nói về bản thân, rồi đếm tiếp qua các cung còn lại. Mộc tinh tượng trưng cho sự mở rộng; Thổ tinh tượng trưng cho trách nhiệm và sự bền bỉ; Thiên Vương tinh tượng trưng cho sự đổi mới. Đi lùi là hiện tượng nhìn từ Trái Đất, hành tinh dường như lùi lại, và chiêm tinh thường xem đó là lúc để xem xét lại. Các mốc ngày tính theo giờ Việt Nam. Đây là những gợi ý chung cho từng cung, không phải điều chắc chắn xảy ra với riêng bạn.</p>'
      + '<div class="tm-12" id="pt-12">' + ds.map((c, i) => '<button type="button" class="ghost" data-cung="' + i + '"><b>' + esc(c.ten) + '</b></button>').join('') + '</div>'
      + '<div id="pt-12-bai"><p>' + esc(ds[0].noi_dung) + '</p></div>';
  }

  root.V35 = { md, htmlNguonGoc, htmlLuanQue, htmlKetHop, htmlKinhDichTinh, htmlPhuongTay, htmlNam12Cung, tinhBo, baiGhep, haoCua };
})(typeof self !== 'undefined' ? self : this);
