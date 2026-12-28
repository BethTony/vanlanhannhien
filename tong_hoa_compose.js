// Bộ ghép tham khảo cho bản nháp. Không phụ thuộc mã nguồn trang.
(function (root) {
  function create(data) {
    const SINH = { Mộc:'Hỏa', Hỏa:'Thổ', Thổ:'Kim', Kim:'Thủy', Thủy:'Mộc' };
    const KHAC = { Mộc:'Thổ', Thổ:'Thủy', Thủy:'Hỏa', Hỏa:'Kim', Kim:'Mộc' };
    const S = data.tong_hop;
    const words = t => (t.trim().match(/\S+/g) || []).length;
    function fill(t, v) {
      return t.replace(/\{([a-zA-Z0-9_]+)\}/g, (m,k) => {
        if (!(k in v) || v[k] == null) throw new Error('Missing placeholder ' + k);
        return String(v[k]);
      });
    }
    function join(a) { return a.length < 2 ? (a[0] || '') : a.slice(0,-1).join(', ') + ' và ' + a[a.length-1]; }
    function normalize(x) {
      const t = String(x || '').trim().toLowerCase();
      if (t.startsWith('thân vượng') || t === 'vuong') return 'vuong';
      if (t.startsWith('thân nhược') || t === 'nhuoc') return 'nhuoc';
      if (t.includes('trung hòa') || t === 'trunghoa') return 'trunghoa';
      return null;
    }
    function relation(a,b) {
      if (a === b) return 'dong';
      if (SINH[a] === b) return 'toi_sinh';
      if (SINH[b] === a) return 'sinh_toi';
      if (KHAC[a] === b) return 'toi_khac';
      if (KHAC[b] === a) return 'khac_toi';
      throw new Error('Unknown elements');
    }
    function compose(input) {
      const nc = data.nhat_chu[input.can];
      const st = normalize(input.vuongSuy);
      if (!nc || !st) return null;
      let stars = [...new Set(input.sao || [])];
      const borrowed = stars.length === 0;
      if (borrowed) stars = [...new Set(input.saoMuon || [])];
      if (stars.length > 2 || stars.some(x => !data.chinh_tinh[x] || x === 'Mệnh vô chính diệu')) return null;
      const v = {
        can: input.can, hanh_can: nc.hanh,
        net_hanh_goc: S.net_hanh_goc[nc.hanh],
        diem_goc: S.tom_tat[st],
        ...Object.fromEntries(['tinh_cach','cong_viec','tai_chinh','quan_he'].map(k => [k, S.hanh[nc.hanh][k]])),
        net_hanh: S.hanh[nc.hanh].net
      };
      const sections = [];
      const add = (id, tieu_de, doan) => sections.push({id, tieu_de, doan: doan.filter(Boolean)});
      add('nhat_chu', 'Nền tảng từ Tứ Trụ', nc[st].doan.slice());
      if (stars.length) {
        Object.assign(v, {
          sao: stars[0], hanh_sao: data.chinh_tinh[stars[0]].hanh,
          cum_sao: (borrowed ? 'sao ' : 'sao ') + join(stars),
          net_sao_goc: stars.map((x,i) => (stars.length > 1 ? (i === 0 ? 'có nét ' : 'có nét ') : '') + S.net_sao_goc[x]).join('; đồng thời ')
        });
      }
      // Câu tóm tắt giữ đầy đủ ý của đoạn hiện tại.
      if (stars.length) v.net_sao_goc = stars.length === 1 ? S.net_sao_goc[stars[0]] :
        S.net_sao_goc[stars[0]] + '. Đồng thời, sao ' + stars[1] + ' cho thấy bạn ' + S.net_sao_goc[stars[1]];
      const summary = () => {
        if (!borrowed) return fill(S.tom_tat.doan, v);
        if (stars.length) return fill(S.vo_chinh_dieu.tom, {...v, ds_muon: join(stars)});
        return fill(S.vo_chinh_dieu.khong_co, v);
      };

      let advice;
      if (borrowed) {
        let p = data.chinh_tinh['Mệnh vô chính diệu'].doan.slice();
        if (stars.length) {
          p = S.vo_chinh_dieu.ghep.map(t => fill(t, {ds_muon:join(stars)}));
          for (const x of stars) p.push(data.chinh_tinh[x].ngan);
        }
        add('tu_vi', 'Cung Mệnh trong Tử Vi', p);
      } else if (stars.length === 1) {
        add('tu_vi', 'Cung Mệnh trong Tử Vi', data.chinh_tinh[stars[0]].doan.slice());
      } else {
        const a = data.chinh_tinh[stars[0]], b = data.chinh_tinh[stars[1]];
        const p = [fill(S.dong_cung.mo, {sao:stars[0], sao2:stars[1]}), a.ngan, b.ngan];
        add('tu_vi','Cung Mệnh trong Tử Vi',p);
      }

      const bridge = [summary()];
      if (stars.length) {
        const a = data.chinh_tinh[stars[0]];
        const rel = relation(nc.hanh, a.hanh);
        v.dieu_chinh = S.dieu_chinh[st][rel];
        let relText = fill(S.quan_he[rel].doan, v);
        if (borrowed) relText = relText.replace('Những nét', 'Những nét');
        bridge.push(relText);
        if (stars.length === 2 && !borrowed) {
          const b = data.chinh_tinh[stars[1]];
          const vv = {...v, sao2:stars[1], hanh_sao2:b.hanh, nhom:S.nhom[a.nhom].ten,
            nhom2:S.nhom[b.nhom].ten, mo_ta_nhom2:S.mo_ta_nhom[b.nhom],
            quan_he_ngan2:S.quan_he_ngan[relation(nc.hanh,b.hanh)]};
          bridge.push(fill(a.nhom === b.nhom ? S.dong_cung.cung_nhom : S.dong_cung.khac_nhom, vv));
        }
        add('giao_thoa', S.quan_he[rel].ten, bridge);
        const g = S.nhom[a.nhom];
        add('doi_song','Bốn phương diện trong cuộc sống',[
          fill(g.tinh_cach,v), fill(g.cong_viec,v), fill(g.tai_chinh,v), fill(g.quan_he,v)
        ]);
        advice = g.loi_khuyen;
      } else {
        const e = S.vo_chinh_dieu;
        bridge.push(fill(e.doan,v));
        add('giao_thoa','Hai hệ gặp nhau',bridge);
        add('doi_song','Bốn phương diện trong cuộc sống',[
          'Trong tính cách, bạn có thể thay đổi cách ứng xử tùy nơi chốn. ' + v.tinh_cach,
          'Trong công việc, hãy tìm môi trường mà bạn được học hỏi. ' + v.cong_viec,
          'Về tiền bạc, một kế hoạch thu chi đơn giản sẽ giúp bạn giữ sự chủ động. ' + v.tai_chinh,
          'Trong các mối quan hệ, bạn dễ lắng nghe và hòa hợp với nhiều người. ' + v.quan_he
        ]);
        advice = e.loi_khuyen;
      }
      const close = [fill(S.ket[st], {loi_khuyen:advice}), S.thong_diep];
      add('loi_khuyen','Lời khuyên dành cho bạn',close);

      // Phần điều hòa theo mùa: tùy chọn, mặc định tắt để giữ độ dài.
      if (input.includeDieuHau && input.dieuHau) {
        const match = stars.length && data.chinh_tinh[stars[0]].hanh === input.dieuHau;
        const t = fill(match ? S.dieu_hau.trung : S.dieu_hau.khac, {...v, dieu_hau:input.dieuHau});
        sections[2].doan.push(t);
      }

      // Trường hợp mượn hai sao có thể dài: rút phần Tử Vi về các đoạn ngắn đã chọn.
      const body = () => sections.flatMap(x => x.doan).join('\n\n');
      return {sections, text:body(), words:words(body())};
    }
    return {compose, normalize, relation, words};
  }
  if (typeof module !== 'undefined' && module.exports) module.exports = {create};
  else root.TongHoaCompose = {create};
})(typeof self !== 'undefined' ? self : this);
