/* BẢNG CHỮ ĐẶT TÊN v1.1 (24/12/2026) – AI soạn; đã đối chiếu ngũ hành bộ thủ với Giả Bỉnh Nhiên, "Hoàng Cực Tính Danh Học" (chương ngũ hành chữ Hán, tr. PDF 268–326). Chữ ngoài các bộ đã đối chiếu vẫn chờ kiểm.
 * Mỗi dòng: [âm Việt, chữ Hán, nghĩa, hành (theo bộ thủ / ý nghĩa chữ; null = chưa xác định), căn cứ xếp hành, nhóm ý nghĩa, giới (n nam, f nữ, c chung), vai (c tên chính, d tên đệm, b cả hai)]
 * Nhóm ý nghĩa: tt trí tuệ – học thức; nh nhân hậu – bình an; nl nghị lực – bản lĩnh; tn thiên nhiên – ánh sáng; tl thanh lịch – hiện đại; vh văn hóa phương Đông; pt phát triển – khám phá.
 * Một âm có thể ứng với nhiều chữ Hán; bảng chọn chữ thường dùng trong tên – gia đình nên xác nhận chữ mình muốn. */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.TEN_DB = factory();
})(typeof self !== 'undefined' ? self : this, function () {
  const R = [
    // ---- Mộc ----
    ['Lâm', '林', 'rừng cây, sum suê', 'Mộc', 'bộ Mộc 木', 'tn', 'n', 'b'], ['Tùng', '松', 'cây tùng, bền vững trước gió sương', 'Mộc', 'bộ Mộc 木', 'nl tn', 'n', 'c'],
    ['Bách', '柏', 'cây bách, cứng cỏi trường tồn', 'Mộc', 'bộ Mộc 木', 'nl tn', 'n', 'c'], ['Quế', '桂', 'cây quế, hương thơm quý', 'Mộc', 'bộ Mộc 木', 'tl tn', 'c', 'c'],
    ['Lan', '蘭', 'hoa lan, thanh cao', 'Mộc', 'bộ Thảo 艸', 'tl tn', 'f', 'c'], ['Cúc', '菊', 'hoa cúc, thanh tao bền bỉ', 'Mộc', 'bộ Thảo 艸', 'tn', 'f', 'c'],
    ['Mai', '梅', 'hoa mai, nở giữa giá lạnh', 'Mộc', 'bộ Mộc 木', 'tn nl', 'f', 'b'], ['Đào', '桃', 'hoa đào, tươi thắm', 'Mộc', 'bộ Mộc 木', 'tn', 'f', 'c'],
    ['Trúc', '竹', 'cây trúc, ngay thẳng có khí tiết', 'Mộc', 'bộ Trúc 竹', 'nl vh', 'c', 'b'], ['Phương', '芳', 'hương thơm, tiếng tốt lan xa', 'Mộc', 'bộ Thảo 艸', 'tl nh', 'c', 'b'],
    ['Vy', '薇', 'hoa tường vi, dịu dàng', 'Mộc', 'bộ Thảo 艸', 'tl tn', 'f', 'c'], ['Thảo', '草', 'cỏ cây, mộc mạc hiền hòa', 'Mộc', 'bộ Thảo 艸', 'tn nh', 'f', 'b'],
    ['Diệp', '葉', 'lá non, sức sống', 'Mộc', 'bộ Thảo 艸', 'tn', 'f', 'c'], ['Xuân', '春', 'mùa xuân, khởi đầu tươi mới', 'Mộc', 'ý nghĩa (mùa xuân thuộc Mộc)', 'tn pt', 'c', 'b'],
    ['Đông', '東', 'phương đông, nơi mặt trời mọc', 'Mộc', 'bộ Mộc 木; phương đông thuộc Mộc', 'pt vh', 'n', 'c'], ['Nhân', '仁', 'lòng nhân ái', 'Mộc', 'ý nghĩa (Ngũ thường: nhân thuộc Mộc)', 'nh vh', 'c', 'b'],
    ['Vinh', '榮', 'vinh hiển, tươi tốt', 'Mộc', 'bộ Mộc 木', 'pt', 'n', 'c'], ['Khoa', '科', 'khoa bảng, học vấn', 'Mộc', 'bộ Hòa 禾', 'tt', 'n', 'c'],
    ['Tú', '秀', 'ưu tú, thanh tú', 'Mộc', 'bộ Hòa 禾', 'tt tl', 'c', 'b'], ['Anh', '英', 'tinh anh, tài giỏi', 'Mộc', 'bộ Thảo 艸', 'tt tl', 'c', 'b'],
    ['Lam', '藍', 'màu xanh lam, trong trẻo', 'Mộc', 'bộ Thảo 艸', 'tl tn', 'f', 'b'], ['Nguyên', '元', 'khởi nguyên, đứng đầu', null, '', 'pt vh', 'n', 'b'],
    // ---- Hỏa ----
    ['Minh', '明', 'sáng suốt, rạng rỡ', 'Hỏa', 'bộ Nhật 日; ý ánh sáng', 'tt tn', 'c', 'b'], ['Quang', '光', 'ánh sáng', 'Hỏa', 'ý ánh sáng (bộ Nhân 儿 – xếp theo nghĩa)', 'tn pt', 'n', 'b'],
    ['Huy', '輝', 'rực rỡ, chói sáng', 'Hỏa', 'ý ánh sáng (bộ Quang 光)', 'tn pt', 'n', 'c'], ['Nhật', '日', 'mặt trời', 'Hỏa', 'bộ Nhật 日', 'tn', 'n', 'b'],
    ['Dương', '陽', 'mặt trời, khí dương ấm áp', 'Hỏa', 'ý nghĩa (dương khí)', 'tn nl', 'n', 'c'], ['Hạ', '夏', 'mùa hạ, rực rỡ', 'Hỏa', 'ý nghĩa (mùa hạ thuộc Hỏa)', 'tn', 'f', 'b'],
    ['Đăng', '燈', 'ngọn đèn soi đường', 'Hỏa', 'bộ Hỏa 火', 'tt tn', 'n', 'c'], ['Ánh', '映', 'soi chiếu, ánh sáng', 'Hỏa', 'bộ Nhật 日', 'tn tl', 'f', 'c'],
    ['Hy', '曦', 'ánh nắng ban mai', 'Hỏa', 'bộ Nhật 日', 'tn tl', 'c', 'c'], ['Chiêu', '昭', 'sáng tỏ, rạng ngời', 'Hỏa', 'bộ Nhật 日', 'tn', 'c', 'c'],
    ['Diệu', '耀', 'chói lọi, vẻ vang', 'Hỏa', 'ý ánh sáng (bộ Vũ 羽 – xếp theo nghĩa)', 'tn tl', 'f', 'b'], ['Nhiên', '然', 'tự nhiên, thuận lẽ', 'Hỏa', 'bộ Hỏa 灬', 'tl nh', 'c', 'c'],
    ['Đức', '德', 'đạo đức, đức độ', 'Hỏa', 'theo nhiều bảng đặt tên phổ thông (chờ đối chiếu)', 'nh vh', 'n', 'b'], ['Nam', '南', 'phương nam', 'Hỏa', 'ý nghĩa (phương nam thuộc Hỏa)', 'pt', 'n', 'c'],
    ['Trí', '智', 'trí tuệ', 'Hỏa', 'bộ Nhật 日 thuộc Hỏa; theo Ngũ thường "trí" thuộc Thủy – hai cách xếp khác nhau', 'tt', 'n', 'c'],
    // ---- Thổ ----
    ['Sơn', '山', 'núi, vững chãi', 'Thổ', 'bộ Sơn 山', 'nl', 'n', 'c'], ['Phong', '峰', 'đỉnh núi, vươn cao', 'Thổ', 'bộ Sơn 山', 'nl pt', 'n', 'c'],
    ['Kiên', '堅', 'vững chắc, kiên định', 'Thổ', 'bộ Thổ 土', 'nl', 'n', 'c'], ['An', '安', 'bình an', 'Thổ', 'theo nhiều bảng đặt tên phổ thông (chờ đối chiếu)', 'nh', 'c', 'b'],
    ['Tín', '信', 'chữ tín, đáng tin cậy', 'Thổ', 'ý nghĩa (Ngũ thường: tín thuộc Thổ)', 'nh vh', 'n', 'c'], ['Điền', '田', 'ruộng đất, nền tảng', 'Thổ', 'bộ Điền 田', 'vh', 'n', 'c'],
    ['Khôn', '坤', 'đất, đức dày bao dung', 'Thổ', 'bộ Thổ 土; quẻ Khôn', 'vh nh', 'c', 'c'], ['Thành', '成', 'thành công, trọn vẹn', null, '', 'pt', 'n', 'b'],
    // ---- Kim ----
    ['Kim', '金', 'vàng, quý giá', 'Kim', 'bộ Kim 金', 'tl', 'c', 'b'], ['Ngân', '銀', 'bạc, trong sáng', 'Kim', 'bộ Kim 金', 'tl', 'f', 'c'],
    ['Thu', '秋', 'mùa thu, dịu dàng', 'Kim', 'ý nghĩa (mùa thu thuộc Kim)', 'tn tl', 'f', 'b'], ['Nghĩa', '義', 'nghĩa khí, lẽ phải', 'Kim', 'ý nghĩa (Ngũ thường: nghĩa thuộc Kim)', 'nh vh', 'n', 'c'],
    ['Cương', '剛', 'cứng cỏi, kiên cường', 'Kim', 'bộ Đao 刀', 'nl', 'n', 'c'], ['Châu', '珠', 'ngọc trai', 'Thổ', 'bộ Ngọc 玉 – Hoàng Cực xếp Thổ theo nghĩa "đá đẹp"; nhiều bảng phổ thông xếp Kim', 'tl', 'f', 'c'],
    ['Trân', '珍', 'quý báu', 'Thổ', 'bộ Ngọc 玉 – Hoàng Cực xếp Thổ theo nghĩa "đá đẹp"; nhiều bảng phổ thông xếp Kim', 'tl', 'f', 'c'], ['Ngọc', '玉', 'ngọc quý', 'Thổ', 'bộ Ngọc 玉 – Hoàng Cực xếp Thổ theo nghĩa "đá đẹp"; nhiều bảng phổ thông xếp Kim', 'tl', 'f', 'b'],
    ['Duệ', '睿', 'thông tuệ, sáng suốt', null, '', 'tt', 'n', 'c'],
    // ---- Thủy ----
    ['Hải', '海', 'biển cả, rộng lớn', 'Thủy', 'bộ Thủy 氵', 'pt tn', 'n', 'b'], ['Giang', '江', 'dòng sông', 'Thủy', 'bộ Thủy 氵', 'tn', 'c', 'c'],
    ['Hà', '河', 'dòng sông', 'Thủy', 'bộ Thủy 氵', 'tn', 'f', 'c'], ['Uyên', '淵', 'sâu sắc, uyên bác', 'Thủy', 'bộ Thủy 氵', 'tt', 'f', 'c'],
    ['Trạch', '澤', 'ân trạch, thấm nhuần', 'Thủy', 'bộ Thủy 氵', 'nh vh', 'n', 'c'], ['Hạo', '浩', 'mênh mông, rộng lớn', 'Thủy', 'bộ Thủy 氵', 'pt', 'n', 'c'],
    ['Hàm', '涵', 'bao dung, hàm dưỡng', 'Thủy', 'bộ Thủy 氵', 'nh tt', 'c', 'c'], ['Khê', '溪', 'dòng suối nhỏ', 'Thủy', 'bộ Thủy 氵', 'tn tl', 'f', 'c'],
    ['Vân', '雲', 'mây', 'Thủy', 'bộ Vũ 雨', 'tn tl', 'f', 'b'], ['Tuyết', '雪', 'tuyết trắng, trong sạch', 'Thủy', 'bộ Vũ 雨', 'tn tl', 'f', 'c'],
    ['Băng', '冰', 'băng giá, trong suốt', 'Thủy', 'bộ Băng 冫', 'tl', 'f', 'c'], ['Thanh', '清', 'trong sạch, thanh khiết', 'Thủy', 'bộ Thủy 氵', 'tl nh', 'c', 'b'],
    ['Thục', '淑', 'hiền thục, nết na', 'Thủy', 'bộ Thủy 氵', 'nh vh', 'f', 'c'], ['Nhuận', '潤', 'thấm nhuần, tươi nhuận', 'Thủy', 'bộ Thủy 氵', 'nh', 'c', 'c'],
    ['Thủy', '水', 'nước, mềm mại mà bền bỉ', 'Thủy', 'bộ Thủy 水', 'tn', 'f', 'c'],
    // ---- chưa xác định hành (giữ để gia đình tham khảo nghĩa) ----
    ['Bảo', '寶', 'báu vật', null, '', 'tl', 'c', 'b'], ['Gia', '嘉', 'tốt đẹp, đáng khen', null, '', 'tl nh', 'c', 'd'], ['Khang', '康', 'khỏe mạnh, yên vui', null, '', 'nh', 'n', 'c'],
    ['Phúc', '福', 'phúc lành', null, '', 'nh vh', 'n', 'b'], ['Hòa', '和', 'hòa thuận', null, '', 'nh', 'c', 'b'], ['Bình', '平', 'bình yên', null, '', 'nh', 'c', 'b'],
    ['Tuấn', '俊', 'tuấn tú, tài giỏi', null, '', 'tt', 'n', 'c'], ['Hiếu', '孝', 'hiếu thảo', null, '', 'nh vh', 'n', 'c'], ['Khôi', '魁', 'đứng đầu, khôi ngô', null, '', 'tt', 'n', 'c'],
    ['Duy', '維', 'giữ gìn, duy trì', null, '', 'vh', 'n', 'b'], ['Đạt', '達', 'thành đạt, thông suốt', null, '', 'pt', 'n', 'c'], ['Hưng', '興', 'hưng thịnh', null, '', 'pt', 'n', 'c'],
    ['Tâm', '心', 'tấm lòng', null, '', 'nh', 'c', 'b'], ['Thư', '舒', 'thư thái, nhẹ nhàng', null, '', 'tl nh', 'f', 'c'], ['Như', '如', 'như ý', null, '', 'tl', 'f', 'c'],
    ['Nhi', '兒', 'bé con đáng yêu', null, '', 'tl', 'f', 'c'], ['Hân', '欣', 'vui vẻ, hân hoan', null, '', 'tl nh', 'f', 'c'], ['Khánh', '慶', 'niềm vui, chúc mừng', null, '', 'nh', 'c', 'b'],
    ['Long', '龍', 'rồng, cao quý', null, '', 'nl vh', 'n', 'c'], ['Dũng', '勇', 'dũng cảm', null, '', 'nl', 'n', 'c'], ['Hùng', '雄', 'hùng mạnh', null, '', 'nl', 'n', 'c'],
    ['Thiện', '善', 'lương thiện', null, '', 'nh', 'c', 'b'], ['Quân', '君', 'người quân tử', null, '', 'vh', 'n', 'c'], ['Hiền', '賢', 'hiền tài, hiền hậu', null, '', 'nh tt', 'c', 'c'],
    ['Triết', '哲', 'sáng suốt, hiểu lẽ', null, '', 'tt', 'n', 'c'], ['Tuệ', '慧', 'trí tuệ', null, '', 'tt', 'c', 'b'], ['Viên', '圓', 'tròn đầy, viên mãn', null, '', 'nh', 'f', 'c'],
    ['Thiên', '天', 'trời, rộng lớn', null, '', 'pt vh', 'c', 'd'], ['Linh', '靈', 'linh lợi, tinh anh', null, '', 'tt tl', 'f', 'c'], ['Ngân', '', '', null, '', '', '', ''],
    ['Khải', '凱', 'khải hoàn, vui mừng', null, '', 'pt', 'n', 'c'], ['Toàn', '全', 'vẹn toàn', null, '', 'nh', 'n', 'c'], ['Lộc', '祿', 'phúc lộc', null, '', 'nh', 'n', 'c'],
    ['Nhã', '雅', 'thanh nhã', null, '', 'tl vh', 'f', 'b'], ['Mỹ', '美', 'đẹp', null, '', 'tl', 'f', 'd'], ['Tường', '祥', 'cát tường, điềm lành', null, '', 'nh', 'c', 'd'],
    ['Cát', '吉', 'tốt lành', null, '', 'nh', 'c', 'd'], ['Khả', '可', 'đáng (yêu, quý)', null, '', 'tl', 'f', 'd'], ['Uyển', '婉', 'uyển chuyển, dịu dàng', null, '', 'tl', 'f', 'd'],
    ['Văn', '文', 'văn chương, học thức', null, '', 'tt vh', 'n', 'd'], ['Hữu', '有', 'có, giữ được', null, '', 'vh', 'n', 'd'], ['Đình', '廷', 'triều đình, trang nghiêm', null, '', 'vh', 'n', 'd'],
    ['Hoàng', '皇', 'lớn lao, rực rỡ', null, '', 'vh pt', 'n', 'd'], ['Trung', '忠', 'trung thực, trung thành', null, '', 'nh vh', 'n', 'd'], ['Thái', '泰', 'thái bình, an thái', null, '', 'nh', 'n', 'd'],
  ].filter((r) => r[1]);
  const BY = {}; R.forEach((r) => { const k = r[0].toLowerCase(); if (!BY[k]) BY[k] = { am: r[0], han: r[1], nghia: r[2], hanh: r[3], canCu: r[4], nhom: r[5].split(' ').filter(Boolean), gioi: r[6], vai: r[7] }; });
  const NHOM = { tt: 'trí tuệ – học thức', nh: 'nhân hậu – bình an', nl: 'nghị lực – bản lĩnh', tn: 'thiên nhiên – ánh sáng', tl: 'thanh lịch – hiện đại', vh: 'văn hóa phương Đông', pt: 'phát triển – khám phá' };
  const NHA = { tt: [['Bin', 'thông minh, lanh lợi'], ['Sóc', 'nhanh nhẹn']], nh: [['Bông', 'mềm mại, đáng yêu'], ['Mây', 'nhẹ nhàng, bình yên']], nl: [['Gấu', 'khỏe mạnh, vững vàng'], ['Su', 'mạnh mẽ, đáng yêu']], tn: [['Nắng', 'ấm áp, rạng rỡ'], ['Sao', 'lấp lánh'], ['Mầm', 'sức sống mới']], tl: [['Na', 'ngắn gọn, đáng yêu'], ['Mi', 'xinh xắn']], vh: [['Cốm', 'thanh tao như hương cốm'], ['Trà', 'thanh nhã']], pt: [['Tôm', 'hiếu động, khám phá'], ['Bi', 'tròn đầy, năng động']] };
  const ANH = { tt: { n: [['Sage', 'người hiền trí'], ['Albert', 'cao quý, sáng ngời']], f: [['Sophia', 'trí tuệ'], ['Clara', 'trong sáng, rạng rỡ']] }, nh: { n: [['Noah', 'nghỉ ngơi, bình an'], ['Felix', 'may mắn, hạnh phúc']], f: [['Irene', 'hòa bình'], ['Grace', 'ân phúc, duyên dáng']] }, nl: { n: [['Ethan', 'vững vàng, bền bỉ'], ['Andrew', 'can đảm, mạnh mẽ']], f: [['Valerie', 'mạnh mẽ'], ['Bridget', 'sức mạnh']] }, tn: { n: [['Lucas', 'ánh sáng'], ['Oliver', 'cây ô-liu, bình an']], f: [['Lucy', 'ánh sáng'], ['Lily', 'hoa huệ trắng']] }, tl: { n: [['Adrian', 'thanh lịch, cổ điển'], ['Julian', 'trẻ trung']], f: [['Elena', 'ánh sáng'], ['Audrey', 'cao quý']] }, vh: { n: [['Kai', 'biển cả (ngắn, dễ dùng nhiều nước)'], ['Ren', 'sen (gốc Nhật)']], f: [['Mei', 'đẹp (gốc Hoa)'], ['Hana', 'hoa']] }, pt: { n: [['Leo', 'sư tử, dũng cảm'], ['Theo', 'món quà']], f: [['Nova', 'ngôi sao mới'], ['Aurora', 'bình minh']] } };
  // ===== Phiên 35 (26/12/2026): kho tên ở nhà, tên tiếng Anh bổ sung =====
  // LỰA CHỌN BIÊN TẬP CỦA EMI, CHỈ ĐỂ THAM KHẢO, KHÔNG LẤY TỪ SÁCH. Hành xếp theo nghĩa của tên (cây cỏ: Mộc; lửa, ánh sáng: Hỏa; đất đá: Thổ; kim loại, màu trắng, mùa thu: Kim; nước: Thủy); null = không xếp.
  // Mỗi dòng: [tên, ý gợi, hành, giới (n nam, f nữ, c chung), nhóm ý nghĩa]
  const NHA_THEM = [
    ['Lúa', 'hạt lúa, no ấm', 'Mộc', 'c', 'nh vh'], ['Thóc', 'hạt thóc nhỏ, mộc mạc', 'Mộc', 'c', 'vh nh'], ['Đậu', 'hạt đậu tròn xinh', 'Mộc', 'c', 'nh'], ['Dâu', 'quả dâu ngọt ngào', 'Mộc', 'f', 'tl'], ['Táo', 'quả táo tròn, tươi tắn', 'Mộc', 'c', 'tl nh'],
    ['Mít', 'gần gũi, thân thuộc', 'Mộc', 'c', 'vh'], ['Mận', 'quả mận đỏ au', 'Mộc', 'f', 'tl tn'], ['Bắp', 'bắp ngô chắc khỏe', 'Mộc', 'n', 'nl'], ['Cà Rốt', 'tươi tắn, nhanh nhẹn', 'Mộc', 'c', 'pt'], ['Sen', 'hoa sen thanh khiết', 'Mộc', 'f', 'vh tn'], ['Tre', 'dẻo dai, ngay thẳng', 'Mộc', 'n', 'nl vh'], ['Chồi', 'chồi non đang lớn', 'Mộc', 'c', 'tn pt'],
    ['Hè', 'mùa hè rực rỡ', 'Hỏa', 'c', 'tn'], ['Sun', 'mặt trời (tiếng Anh)', 'Hỏa', 'c', 'tl tn'], ['Ban Mai', 'ánh sáng đầu ngày', 'Hỏa', 'f', 'tn'], ['Nến', 'ngọn nến ấm áp', 'Hỏa', 'f', 'tl nh'], ['Pháo', 'sôi nổi, vui vẻ', 'Hỏa', 'n', 'nl pt'], ['Đốm', 'đốm sáng nhỏ', 'Hỏa', 'c', 'tn tt'], ['Tia', 'tia nắng nhỏ', 'Hỏa', 'c', 'tn pt'], ['Lửa', 'nhiệt tình, ấm áp', 'Hỏa', 'n', 'nl'],
    ['Sỏi', 'viên sỏi rắn rỏi', 'Thổ', 'n', 'nl'], ['Gạch', 'chắc chắn, vững vàng', 'Thổ', 'n', 'nl'], ['Gốm', 'mộc mạc mà tinh khéo', 'Thổ', 'c', 'vh tl'], ['Cát', 'hạt cát mịn ngoài biển', 'Thổ', 'c', 'tn'], ['Núi', 'cao lớn, vững chãi', 'Thổ', 'n', 'nl tn'], ['Đồi', 'thoai thoải, yên bình', 'Thổ', 'c', 'tn nh'], ['Ngói', 'mái nhà che chở', 'Thổ', 'c', 'nh vh'], ['Sứ', 'trắng trong, thanh nhã', 'Thổ', 'f', 'tl vh'],
    ['Xu', 'đồng xu nhỏ xinh', 'Kim', 'c', 'tl'], ['Chuông', 'tiếng chuông trong trẻo', 'Kim', 'c', 'vh nh'], ['Leng Keng', 'vui tai, rộn ràng', 'Kim', 'c', 'pt'], ['Kèn', 'tiếng kèn đồng vui nhộn', 'Kim', 'n', 'pt nl'], ['Xèng', 'đồng xèng, tinh nghịch', 'Kim', 'n', 'pt'], ['Khánh Bạc', 'món trang sức bạc nhỏ', 'Kim', 'f', 'tl vh'], ['Chìa Khóa', 'mở ra điều mới', 'Kim', 'c', 'tt pt'], ['Thu', 'mùa thu dịu dàng', 'Kim', 'f', 'tn tl'],
    ['Mưa', 'cơn mưa mát lành', 'Thủy', 'f', 'tn'], ['Sóng', 'con sóng năng động', 'Thủy', 'c', 'pt tn'], ['Biển', 'rộng lớn, khoáng đạt', 'Thủy', 'c', 'pt tn'], ['Suối', 'dòng suối trong', 'Thủy', 'f', 'tn nh'], ['Cá', 'bơi lội tung tăng', 'Thủy', 'c', 'pt'], ['Ốc', 'nhỏ nhắn, điềm tĩnh', 'Thủy', 'c', 'nh'], ['Cua', 'bướng bỉnh đáng yêu', 'Thủy', 'n', 'nl'], ['Bống', 'cá bống trong ca dao', 'Thủy', 'f', 'vh'], ['Sương', 'giọt sương sớm', 'Thủy', 'f', 'tn tl'],
    ['Cún', 'quấn quýt, trung thành', null, 'c', 'nh'], ['Miu', 'nhẹ nhàng như mèo con', null, 'f', 'tl'], ['Thỏ', 'hiền lành, nhanh nhẹn', null, 'f', 'nh'], ['Nhím', 'thông minh, biết tự bảo vệ', null, 'c', 'tt'], ['Voi', 'to khỏe, hiền lành', null, 'n', 'nl nh'], ['Kiến', 'chăm chỉ, bền bỉ', null, 'c', 'nl'], ['Ong', 'siêng năng', null, 'c', 'nl tt'], ['Nghé', 'khỏe mạnh, thân thuộc', null, 'n', 'nl vh'],
  ];
  const ANH_THEM = [
    ['Olivia', 'gợi cây ô-liu', 'Mộc', 'f', 'nh tn'], ['Chloe', 'chồi non (gốc Hy Lạp)', 'Mộc', 'f', 'tn pt'], ['Daisy', 'hoa cúc nhỏ', 'Mộc', 'f', 'tn'], ['Violet', 'hoa tím', 'Mộc', 'f', 'tl tn'], ['Ivy', 'cây thường xuân, bền bỉ', 'Mộc', 'f', 'nl tn'], ['Jasmine', 'hoa nhài', 'Mộc', 'f', 'tl vh'], ['Rose', 'hoa hồng', 'Mộc', 'f', 'tl'], ['Hazel', 'cây phỉ', 'Mộc', 'f', 'tn'], ['Sylvia', 'thuộc về rừng (gốc Latinh)', 'Mộc', 'f', 'tn vh'],
    ['Stella', 'ngôi sao (gốc Latinh)', 'Hỏa', 'f', 'tn'], ['Helen', 'thường được hiểu là ngọn đuốc, ánh sáng', 'Hỏa', 'f', 'tn vh'], ['Phoebe', 'sáng, rạng rỡ (gốc Hy Lạp)', 'Hỏa', 'f', 'tn'], ['Summer', 'mùa hè', 'Hỏa', 'f', 'tn pt'],
    ['Ruby', 'hồng ngọc', 'Thổ', 'f', 'tl'], ['Pearl', 'ngọc trai', 'Thổ', 'f', 'tl'], ['Jade', 'ngọc bích', 'Thổ', 'f', 'vh tl'], ['Gemma', 'đá quý (gốc Latinh)', 'Thổ', 'f', 'tl'], ['Georgia', 'người làm ruộng (gốc Hy Lạp)', 'Thổ', 'f', 'vh nl'], ['Terra', 'đất (gốc Latinh)', 'Thổ', 'f', 'tn'],
    ['Aurelia', 'vàng óng (gốc Latinh)', 'Kim', 'f', 'tl'], ['Autumn', 'mùa thu', 'Kim', 'f', 'tn'], ['Bianca', 'màu trắng (gốc Ý)', 'Kim', 'f', 'tl'], ['Oriana', 'thường được gắn với chữ Latinh nghĩa là vàng', 'Kim', 'f', 'tl pt'],
    ['Marina', 'thuộc về biển (gốc Latinh)', 'Thủy', 'f', 'pt tn'], ['Brooke', 'dòng suối', 'Thủy', 'f', 'tn'], ['Muriel', 'biển sáng (gốc Celt)', 'Thủy', 'f', 'tn vh'], ['Lynn', 'hồ nước (gốc xứ Wales)', 'Thủy', 'f', 'tl nh'],
    ['Emma', 'trọn vẹn (gốc Đức cổ)', null, 'f', 'nh tl'], ['Zoe', 'sự sống (gốc Hy Lạp)', null, 'f', 'pt'], ['Joy', 'niềm vui', null, 'f', 'nh'], ['Beatrice', 'người mang niềm vui', null, 'f', 'nh vh'], ['Victoria', 'chiến thắng', null, 'f', 'nl'], ['Alice', 'cao quý', null, 'f', 'tl'], ['Athena', 'nữ thần trí tuệ trong thần thoại Hy Lạp', null, 'f', 'tt vh'],
    ['Silas', 'thường được gắn với chữ Latinh nghĩa là rừng', 'Mộc', 'n', 'tn'], ['Forrest', 'khu rừng', 'Mộc', 'n', 'tn nl'], ['Linden', 'cây đoạn', 'Mộc', 'n', 'tn tl'], ['Ash', 'cây tần bì', 'Mộc', 'n', 'tn tl'],
    ['Lucian', 'ánh sáng (gốc Latinh)', 'Hỏa', 'n', 'tn'], ['Robert', 'danh tiếng rạng rỡ (gốc Đức cổ)', 'Hỏa', 'n', 'vh pt'], ['Aidan', 'ngọn lửa nhỏ (gốc Ireland)', 'Hỏa', 'n', 'nl'], ['Phoenix', 'phượng hoàng lửa', 'Hỏa', 'n', 'pt nl'],
    ['Jasper', 'đá ngọc bích thạch', 'Thổ', 'n', 'tl'], ['Peter', 'tảng đá (gốc Hy Lạp)', 'Thổ', 'n', 'nl'], ['George', 'người làm ruộng (gốc Hy Lạp)', 'Thổ', 'n', 'vh nl'], ['Clay', 'đất sét', 'Thổ', 'n', 'tn'], ['Adam', 'gắn với chữ đất trong tiếng Do Thái cổ', 'Thổ', 'n', 'vh'],
    ['Sterling', 'bạc chuẩn', 'Kim', 'n', 'tl'], ['Finn', 'trắng, sáng (gốc Ireland)', 'Kim', 'n', 'pt tl'], ['Alban', 'gắn với chữ Latinh nghĩa là trắng', 'Kim', 'n', 'vh'],
    ['Dylan', 'gắn với biển (gốc xứ Wales)', 'Thủy', 'n', 'pt tn'], ['River', 'dòng sông', 'Thủy', 'n', 'tn pt'], ['Brooks', 'dòng suối', 'Thủy', 'n', 'tn'], ['Caspian', 'tên biển Caspi', 'Thủy', 'n', 'pt'],
    ['Alexander', 'người bảo vệ (gốc Hy Lạp)', null, 'n', 'nl vh'], ['William', 'ý chí và sự bảo vệ (gốc Đức cổ)', null, 'n', 'nl'], ['Leon', 'sư tử', null, 'n', 'nl'], ['Victor', 'người chiến thắng', null, 'n', 'nl pt'], ['Max', 'lớn nhất (gốc Latinh)', null, 'n', 'pt'], ['Henry', 'người coi sóc gia đình (gốc Đức cổ)', null, 'n', 'vh nh'], ['David', 'được yêu quý', null, 'n', 'nh'], ['Asher', 'hạnh phúc, được ban phúc', null, 'n', 'nh'], ['Hugo', 'tâm trí, tinh thần (gốc Đức cổ)', null, 'n', 'tt'], ['Alfred', 'lời khuyên thông thái (gốc Anh cổ)', null, 'n', 'tt vh'],
  ];
  // Hành và giới (biên tập, tham khảo) cho các tên đã có sẵn trong NHA, ANH
  const NHA_XEP = { Bông: ['Mộc', 'c'], Mây: ['Thủy', 'c'], Nắng: ['Hỏa', 'c'], Sao: ['Hỏa', 'c'], Mầm: ['Mộc', 'c'], Na: ['Mộc', 'f'], Mi: [null, 'f'], Cốm: ['Mộc', 'c'], Trà: ['Mộc', 'c'], Tôm: ['Thủy', 'c'], Bin: [null, 'n'], Gấu: [null, 'n'] };
  const ANH_XEP = { Lucas: 'Hỏa', Oliver: 'Mộc', Lucy: 'Hỏa', Lily: 'Mộc', Clara: 'Hỏa', Elena: 'Hỏa', Kai: 'Thủy', Ren: 'Mộc', Hana: 'Mộc', Aurora: 'Hỏa', Nova: 'Hỏa' };
  // Đối chiếu: Giả Bỉnh Nhiên, Hoàng Cực Tính Danh Học – "Xác định ngũ hành bộ thủ thường dùng". Nguyên tắc sách: lấy tự nghĩa làm gốc, bộ thủ khi chữ không có nghĩa thực.
  const HC = { '木': ['Mộc', 298], '艸': ['Mộc', 311], '竹': ['Mộc', 307], '禾': ['Mộc', 306], '日': ['Hỏa', 298], '火': ['Hỏa', 301], '灬': ['Hỏa', 301], '山': ['Thổ', 293], '土': ['Thổ', 290], '田': ['Thổ', 304], '金': ['Kim', 316], '刀': ['Kim', 287], '玉': ['Thổ', 303], '氵': ['Thủy', 300], '水': ['Thủy', 300], '雨': ['Thủy', 317], '冫': ['Thủy', 287], '羽': ['Mộc', 308], '儿': ['Mộc', 286], '亻': ['Mộc', 285] };
  Object.values(BY).forEach((o) => { const m = /bộ [^\s]+ (\S)/.exec(o.canCu || ''); const h = m && HC[m[1]]; if (h) o.hc = { bo: m[1], hanh: h[0], tr: h[1], khop: h[0] === o.hanh, theoNghia: /^ý/.test(o.canCu) }; });
  return { BY, NHOM, NHA, ANH, NHA_THEM, ANH_THEM, NHA_XEP, ANH_XEP, HC, SO_CHU: R.length };
});
