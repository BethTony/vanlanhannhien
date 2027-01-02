/* Hiển thị v3.5.1: văn khấn và phần đọc thêm của đánh giá tổng hòa. Lời mới đi qua esc(), không qua S(). */
(function (g) {
  const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
  let dip = 0, ban = 0, moBai = false;
  const khan = (text) => esc(text).replace(/\[([^\]\n]+)\]/g, '<mark class="vk-cho">[$1]</mark>');
  const nguonNho = (md) => esc(md).replace(/^#+ /gm, '').replace(/\*\*/g, '');
  // v3.5.3: một mục văn khấn duy nhất. Hai bài chép từ Văn Khấn Toàn Tập (trước ở khối Chuẩn bị Tết) đứng cuối dịp lễ tương ứng.
  const THEM = { ong_cong_ong_tao: 'ong-tao', mung_1_tet: 'mung-1' };
  const dsDip = () => ((g.VAN_KHAN && g.VAN_KHAN.occasions) || []).map((o) => { const k = THEM[o.key]; return k ? { ...o, bai: [...o.bai, { ten_ban: g.L_(`tc41.vk.${k}.tieu-de`), van_ban: g.L_('tc41.vk.' + k), chep: true }] } : o; });
  // Vài dòng đầu, cắt từ chính bài: tối đa 5 dòng có chữ và khoảng 320 ký tự
  const doanDau = (v) => { const ds = v.split('\n'), ra = []; let n = 0, dai = 0; for (const x of ds) { if (x.trim() && ra.length && (n === 5 || dai + x.length > 320)) break; ra.push(x); dai += x.length; if (x.trim()) n++; } const s = ra.join('\n').trimEnd(); return s.length <= 360 ? s : s.slice(0, 320).replace(/\s+\S*$/, ''); };

  function htmlVanKhan() {
    const ds = dsDip();
    if (!ds.length) return '';
    if (dip < 0 || dip >= ds.length) dip = 0;
    const o = ds[dip];
    if (ban < 0 || ban >= o.bai.length) ban = 0;
    const b = o.bai[ban];
    return `<h2>Văn khấn</h2><div class="the vk-khoi">
      <p>Chọn một dịp lễ, rồi chọn bản văn khấn phù hợp với nhà mình. Chỗ trong ngoặc vuông được tô để điền họ tên, địa chỉ và ngày tháng. Lễ vật tùy tâm, điều quan trọng là lòng thành.</p>
      <p class="tm-nho">Dịp lễ</p>
      <div class="vk-ds" role="group" aria-label="Dịp lễ">${ds.map((x, i) => `<button type="button" class="ghost" data-vk-dip="${i}" aria-pressed="${i === dip}">${esc(x.ten)}</button>`).join('')}</div>
      <h3>${esc(o.ten)}</h3>
      <p>${esc(o.mo_ta)}</p>
      <dl class="vk-tin">
        <dt>Lễ vật</dt><dd>${esc(o.le_vat)}</dd>
        <dt>Thời điểm</dt><dd>${esc(o.thoi_diem)}</dd>
        <dt>Lưu ý</dt><dd>${esc(o.luu_y)}</dd>
      </dl>
      <p class="vk-tai"><a class="tm-doc" href="emi-vankhan/docx/vk_${esc(o.key)}_tong_hop.docx" download>Tải cả bộ (Word)</a></p>
      <p class="tm-nho">Chọn bản</p>
      <div class="vk-ban" role="group" aria-label="Chọn bản">${o.bai.map((x, i) => `<button type="button" class="ghost" data-vk-ban="${i}" aria-pressed="${i === ban}">${esc(x.ten_ban)}</button>`).join('')}</div>
      <h4 id="vk-bai">${esc(b.ten_ban)}</h4>
      <div class="tm-khan" id="vk-chu"${moBai ? '' : ' data-gon="1"'}>${moBai ? khan(b.van_ban) : khan(doanDau(b.van_ban)) + ' …'}</div>
      <p class="vk-tai"><button type="button" data-vk-mo="1" aria-expanded="${moBai}" aria-controls="vk-chu">${moBai ? 'Thu gọn' : 'Xem toàn văn'}</button>${b.chep ? '' : `<a href="emi-vankhan/docx/vk_${o.key}_${ban + 1}.docx" download>Tải Word</a>`}</p>
      ${b.chep ? `<p class="dan-cuoi">${esc(g.L_('tc41.vk.nguon'))}</p>` : `<details class="ng"><summary>Nguồn</summary><p class="ref vk-nguon">${nguonNho(g.VAN_KHAN_NGUON || '')}</p></details>`}
      ${g.EMI_V355 ? g.EMI_V355.cuoi('van-khan', 'tm-van-khan') : ''}
    </div>`;
  }

  // k: 'dip' chọn dịp lễ, 'ban' chọn bản, 'mo' mở hoặc thu gọn. Đổi dịp, đổi bản thì bài trở về dạng thu gọn.
  function bam(k, i) {
    if (k === 'dip') { dip = i; ban = 0; } else if (k === 'ban') ban = i;
    moBai = k === 'mo' ? !moBai : false;
    return htmlVanKhan();
  }

  function htmlTongHoa(mo) {
    if (!mo || !mo.sections || !mo.sections.length) return '';
    const nguon = (g.TONG_HOA_DATA && g.TONG_HOA_DATA.nguon) || [];
    return `<div class="th-mo"><h4>Đọc thêm về chân dung</h4>${mo.sections.map((s) => `<h4>${esc(s.tieu_de)}</h4>${(s.doan || []).map((p) => `<p>${esc(p)}</p>`).join('')}`).join('')}
      <p class="ref">Nguồn phần đọc thêm: ${esc(nguon.join(' '))}</p>
      <p class="ref">Bài đọc thêm dùng để tham khảo. Việc đối chiếu ngũ hành giữa Nhật chủ và chính tinh là quy ước biên soạn, không phải kết luận cố định của sách cổ.</p></div>`;
  }

  // v3.5.8: lịch chọn dịp theo ngày âm. Mùng 1 và rằm mọi tháng mở văn khấn rằm/mùng 1; ông Táo chỉ ngày 23 tháng Chạp.
  function chonDipKhoa(key) {
    const i = dsDip().findIndex((o) => o.key === key);
    if (i >= 0) { dip = i; ban = 0; moBai = false; }
    return htmlVanKhan();
  }

  g.V351 = { htmlVanKhan, bam, dsDip, doanDau, htmlTongHoa, chonDipKhoa };
})(typeof self !== 'undefined' ? self : globalThis);
