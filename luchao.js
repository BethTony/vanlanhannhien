/* LỤC HÀO NẠP GIÁP v0.1 (24/12/2026) – theo Vương Hổ Ứng "Lục Hào Nhập Môn" (kho, tr.12–16): nạp giáp ca, hào biến pháp an Thế Ứng tầm cung quyết, lục thân, lục thần. */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory(require('./que64.json'));
  else root.LucHao = factory(root.QUE64);
})(typeof self !== 'undefined' ? self : this, function (Q) {
  const QUAI = { Càn: [1, 1, 1], Đoài: [1, 1, 0], Ly: [1, 0, 1], Chấn: [1, 0, 0], Tốn: [0, 1, 1], Khảm: [0, 1, 0], Cấn: [0, 0, 1], Khôn: [0, 0, 0] };
  const HANH = { Càn: 'Kim', Đoài: 'Kim', Ly: 'Hỏa', Chấn: 'Mộc', Tốn: 'Mộc', Khảm: 'Thủy', Cấn: 'Thổ', Khôn: 'Thổ' };
  // Nạp giáp ca (tr.12): [nội 3 hào], [ngoại 3 hào] – chỉ địa chi
  const NAP = { Càn: ['Tý Dần Thìn', 'Ngọ Thân Tuất'], Khảm: ['Dần Thìn Ngọ', 'Thân Tuất Tý'], Chấn: ['Tý Dần Thìn', 'Ngọ Thân Tuất'], Cấn: ['Thìn Ngọ Thân', 'Tuất Tý Dần'],
    Khôn: ['Mùi Tị Mão', 'Sửu Hợi Dậu'], Tốn: ['Sửu Hợi Dậu', 'Mùi Tị Mão'], Ly: ['Mão Sửu Hợi', 'Dậu Mùi Tị'], Đoài: ['Tị Mão Sửu', 'Hợi Dậu Mùi'] };
  const HANH_CHI = { Tý: 'Thủy', Hợi: 'Thủy', Dần: 'Mộc', Mão: 'Mộc', Tị: 'Hỏa', Ngọ: 'Hỏa', Thân: 'Kim', Dậu: 'Kim', Thìn: 'Thổ', Tuất: 'Thổ', Sửu: 'Thổ', Mùi: 'Thổ' };
  const SINH = { Mộc: 'Hỏa', Hỏa: 'Thổ', Thổ: 'Kim', Kim: 'Thủy', Thủy: 'Mộc' }, KHAC = { Mộc: 'Thổ', Thổ: 'Thủy', Thủy: 'Hỏa', Hỏa: 'Kim', Kim: 'Mộc' };
  const THAN = ['Thanh Long', 'Chu Tước', 'Câu Trần', 'Đằng Xà', 'Bạch Hổ', 'Huyền Vũ'];
  const KHOI = { Giáp: 0, Ất: 0, Bính: 1, Đinh: 1, Mậu: 2, Kỷ: 3, Canh: 4, Tân: 4, Nhâm: 5, Quý: 5 };
  const tenQuai = (h) => Object.keys(QUAI).find((k) => QUAI[k].join('') === h.join(''));
  const queTu = (hao) => { const lo = tenQuai(hao.slice(0, 3)), up = tenQuai(hao.slice(3)); return Q.find((q) => q.thuong === up && q.ha === lo); };
  // Hào biến pháp an Thế Ứng tầm cung quyết (tr.13–14)
  function theUng(hao) {
    const h = hao.slice(); const same = () => tenQuai(h.slice(0, 3)) === tenQuai(h.slice(3));
    if (same()) return { the: 6, cung: tenQuai(h.slice(3)), loai: 'Bát thuần' };
    for (let i = 0; i < 5; i++) { h[i] = 1 - h[i]; if (same()) return { the: i + 1, cung: tenQuai(h.slice(3)), loai: (i + 1) + ' thế' }; }
    for (let i = 3; i >= 0; i--) { h[i] = 1 - h[i]; if (same()) return i === 3 ? { the: 4, cung: tenQuai(h.slice(3)), loai: 'Du hồn' } : { the: 3, cung: tenQuai(h.slice(3)), loai: 'Quy hồn' }; }
    return null;
  }
  function lucThan(hanhCung, hanhHao) {
    if (hanhHao === hanhCung) return 'Huynh Đệ';
    if (SINH[hanhCung] === hanhHao) return 'Tử Tôn';
    if (KHAC[hanhCung] === hanhHao) return 'Thê Tài';
    if (KHAC[hanhHao] === hanhCung) return 'Quan Quỷ';
    return 'Phụ Mẫu';
  }
  const chiCua = (hao) => [...NAP[tenQuai(hao.slice(0, 3))][0].split(' '), ...NAP[tenQuai(hao.slice(3))][1].split(' ')];
  /** so: mảng 6 số từ hào sơ, mỗi số 6 (lão âm, động), 7 (thiếu dương), 8 (thiếu âm), 9 (lão dương, động); canNgay: 'Giáp'… */
  function trangQue(so, canNgay) {
    const hao = so.map((x) => (x === 7 || x === 9 ? 1 : 0));
    const dong = so.map((x) => x === 6 || x === 9);
    const bien = hao.map((v, i) => (dong[i] ? 1 - v : v));
    const tu = theUng(hao); const hanhCung = HANH[tu.cung];
    const chi = chiCua(hao), chiBien = chiCua(bien);
    const k = canNgay ? KHOI[canNgay] : null;
    const haoList = hao.map((v, i) => ({
      hao: i + 1, amDuong: v ? 'Dương' : 'Âm', dong: dong[i], chi: chi[i], hanh: HANH_CHI[chi[i]], lucThan: lucThan(hanhCung, HANH_CHI[chi[i]]),
      theUng: i + 1 === tu.the ? 'Thế' : i + 1 === ((tu.the + 2) % 6) + 1 ? 'Ứng' : '',
      lucThan6: k === null ? '' : THAN[(k + i) % 6],
      bien: dong[i] ? { chi: chiBien[i], hanh: HANH_CHI[chiBien[i]], lucThan: lucThan(hanhCung, HANH_CHI[chiBien[i]]) } : null,
    }));
    return { queChu: queTu(hao).ten, queBien: dong.some(Boolean) ? queTu(bien).ten : null, cung: tu.cung, hanhCung, loai: tu.loai, the: tu.the, hao: haoList,
      ref: 'KD03 (Vương Hổ Ứng – Lục Hào Nhập Môn tr.12–16)', muc: 'B' };
  }
  // Dụng thần theo việc hỏi (tr.17 ý nghĩa lục thân + Tăng San Bốc Dịch tr.20: "Xem cầu tài: Thê Tài…")
  const DUNG_THAN = { 'cầu tài': 'Thê Tài', 'công danh': 'Quan Quỷ', 'công việc': 'Quan Quỷ', 'văn thư, hợp đồng, nhà cửa, học hành': 'Phụ Mẫu', 'con cái': 'Tử Tôn', 'bạn bè, anh em': 'Huynh Đệ', 'hôn nhân (nam hỏi vợ)': 'Thê Tài', 'hôn nhân (nữ hỏi chồng)': 'Quan Quỷ' };
  return { trangQue, theUng, DUNG_THAN };
});
