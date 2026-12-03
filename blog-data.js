/* =========================================================
   DANH SÁCH BÀI VIẾT (dùng cho trang Blog và phần "bài liên quan")
   Muốn thêm bài: copy 1 khối { ... } bên dưới, đổi nội dung, nhớ có dấu phẩy ở cuối.
   - file    : tên file trang bài viết (khớp với file bạn tạo). Để "" = chỗ trống, chưa hiện
   - muc     : det | toeic | giao-tiep
   - ngay    : năm-tháng-ngày (bài mới nhất tự lên đầu)
   - phut    : số phút đọc
   - icon    : emoji hiện trên thẻ
   - tukhoa  : từ khóa không dấu để ô tìm kiếm tìm ra bài
   ========================================================= */
window.BLOG_BAI = [
  {
    file: "blog-luyen-noi-det.html",
    muc: "det",
    ngay: "2026-11-30",
    phut: 3,
    icon: "🎓",
    tieude: "Luyện nói DET: ghi âm mô tả ảnh mỗi ngày",
    tom: "Quy trình 10 phút mỗi ngày: nói thành tiếng, ghi âm, nghe lại và sửa để bớt bỡ ngỡ ở phần nói.",
    tukhoa: "noi speaking ghi am mo ta anh"
  },
  {
    file: "blog-part-5-toeic.html",
    muc: "toeic",
    ngay: "2026-11-30",
    phut: 3,
    icon: "💼",
    tieude: "Part 5 TOEIC: nhìn vị trí chỗ trống để chọn nhanh",
    tom: "Xác định loại từ cần điền dựa vào vị trí chỗ trống để chọn đáp án nhanh hơn, ít phải dịch cả câu.",
    tukhoa: "ngu phap reading part 5 dien tu loai tu"
  },
  {
    file: "blog-shadowing.html",
    muc: "giao-tiep",
    ngay: "2026-11-30",
    phut: 3,
    icon: "💬",
    tieude: "Shadowing: luyện nói tiếng Anh một mình",
    tom: "Nghe và nhại lại ngay lập tức để cải thiện phát âm, ngữ điệu và tốc độ nói mà không cần bạn tập cùng.",
    tukhoa: "noi phat am ngu dieu nhai lai"
  },
  {
    file: "blog-det-la-gi.html",
    muc: "det",
    ngay: "2026-11-29",
    phut: 5,
    icon: "🎓",
    tieude: "Duolingo English Test (DET) là gì? Những điều cần biết trước khi thi",
    tom: "Tổng quan về Duolingo English Test: hình thức thi, thang điểm 10 đến 160, đặc điểm bài thi thích ứng và cách bắt đầu ôn tập.",
    tukhoa: "duolingo english test du hoc thang diem thich ung"
  },
  {
    file: "blog-meo-listening-toeic.html",
    muc: "toeic",
    ngay: "2026-11-29",
    phut: 4,
    icon: "💼",
    tieude: "5 mẹo làm bài Listening TOEIC hiệu quả",
    tom: "Năm mẹo thực tế giúp bạn làm bài Nghe TOEIC chắc tay hơn: đọc trước câu hỏi, loại trừ đáp án, không \"kẹt\" ở một câu.",
    tukhoa: "nghe listening part 1 2 3 4 bay tu"
  },
  {
    file: "blog-hoc-tu-vung.html",
    muc: "giao-tiep",
    ngay: "2026-11-29",
    phut: 4,
    icon: "💬",
    tieude: "Học từ vựng nhớ lâu: phương pháp lặp lại ngắt quãng",
    tom: "Cách học từ vựng tiếng Anh nhớ lâu hơn bằng lặp lại ngắt quãng, học theo ngữ cảnh và ôn đúng lúc.",
    tukhoa: "tu vung flashcard anki ghi nho"
  },
  /* ===== CÁC CHỖ TRỐNG: mỗi mục còn lại bao nhiêu chỗ để đủ 8 bài. Muốn đăng: điền file, tiêu đề, tóm tắt, phút đọc, ngày (bỏ dấu [ ]) ===== */
  {
    file: "",
    muc: "det",
    ngay: "2026-01-01",
    phut: 3,
    icon: "🎓",
    tieude: "[Tiêu đề bài 3 - mục DET]",
    tom: "[Một hai câu tóm tắt]",
    tukhoa: ""
  },
  {
    file: "",
    muc: "det",
    ngay: "2026-01-01",
    phut: 3,
    icon: "🎓",
    tieude: "[Tiêu đề bài 4 - mục DET]",
    tom: "[Một hai câu tóm tắt]",
    tukhoa: ""
  },
  {
    file: "",
    muc: "det",
    ngay: "2026-01-01",
    phut: 3,
    icon: "🎓",
    tieude: "[Tiêu đề bài 5 - mục DET]",
    tom: "[Một hai câu tóm tắt]",
    tukhoa: ""
  },
  {
    file: "",
    muc: "det",
    ngay: "2026-01-01",
    phut: 3,
    icon: "🎓",
    tieude: "[Tiêu đề bài 6 - mục DET]",
    tom: "[Một hai câu tóm tắt]",
    tukhoa: ""
  },
  {
    file: "",
    muc: "det",
    ngay: "2026-01-01",
    phut: 3,
    icon: "🎓",
    tieude: "[Tiêu đề bài 7 - mục DET]",
    tom: "[Một hai câu tóm tắt]",
    tukhoa: ""
  },
  {
    file: "",
    muc: "det",
    ngay: "2026-01-01",
    phut: 3,
    icon: "🎓",
    tieude: "[Tiêu đề bài 8 - mục DET]",
    tom: "[Một hai câu tóm tắt]",
    tukhoa: ""
  },
  {
    file: "",
    muc: "toeic",
    ngay: "2026-01-01",
    phut: 3,
    icon: "💼",
    tieude: "[Tiêu đề bài 3 - mục TOEIC]",
    tom: "[Một hai câu tóm tắt]",
    tukhoa: ""
  },
  {
    file: "",
    muc: "toeic",
    ngay: "2026-01-01",
    phut: 3,
    icon: "💼",
    tieude: "[Tiêu đề bài 4 - mục TOEIC]",
    tom: "[Một hai câu tóm tắt]",
    tukhoa: ""
  },
  {
    file: "",
    muc: "toeic",
    ngay: "2026-01-01",
    phut: 3,
    icon: "💼",
    tieude: "[Tiêu đề bài 5 - mục TOEIC]",
    tom: "[Một hai câu tóm tắt]",
    tukhoa: ""
  },
  {
    file: "",
    muc: "toeic",
    ngay: "2026-01-01",
    phut: 3,
    icon: "💼",
    tieude: "[Tiêu đề bài 6 - mục TOEIC]",
    tom: "[Một hai câu tóm tắt]",
    tukhoa: ""
  },
  {
    file: "",
    muc: "toeic",
    ngay: "2026-01-01",
    phut: 3,
    icon: "💼",
    tieude: "[Tiêu đề bài 7 - mục TOEIC]",
    tom: "[Một hai câu tóm tắt]",
    tukhoa: ""
  },
  {
    file: "",
    muc: "toeic",
    ngay: "2026-01-01",
    phut: 3,
    icon: "💼",
    tieude: "[Tiêu đề bài 8 - mục TOEIC]",
    tom: "[Một hai câu tóm tắt]",
    tukhoa: ""
  },
  {
    file: "",
    muc: "giao-tiep",
    ngay: "2026-01-01",
    phut: 3,
    icon: "💬",
    tieude: "[Tiêu đề bài 3 - mục Giao tiếp]",
    tom: "[Một hai câu tóm tắt]",
    tukhoa: ""
  },
  {
    file: "",
    muc: "giao-tiep",
    ngay: "2026-01-01",
    phut: 3,
    icon: "💬",
    tieude: "[Tiêu đề bài 4 - mục Giao tiếp]",
    tom: "[Một hai câu tóm tắt]",
    tukhoa: ""
  },
  {
    file: "",
    muc: "giao-tiep",
    ngay: "2026-01-01",
    phut: 3,
    icon: "💬",
    tieude: "[Tiêu đề bài 5 - mục Giao tiếp]",
    tom: "[Một hai câu tóm tắt]",
    tukhoa: ""
  },
  {
    file: "",
    muc: "giao-tiep",
    ngay: "2026-01-01",
    phut: 3,
    icon: "💬",
    tieude: "[Tiêu đề bài 6 - mục Giao tiếp]",
    tom: "[Một hai câu tóm tắt]",
    tukhoa: ""
  },
  {
    file: "",
    muc: "giao-tiep",
    ngay: "2026-01-01",
    phut: 3,
    icon: "💬",
    tieude: "[Tiêu đề bài 7 - mục Giao tiếp]",
    tom: "[Một hai câu tóm tắt]",
    tukhoa: ""
  },
  {
    file: "",
    muc: "giao-tiep",
    ngay: "2026-01-01",
    phut: 3,
    icon: "💬",
    tieude: "[Tiêu đề bài 8 - mục Giao tiếp]",
    tom: "[Một hai câu tóm tắt]",
    tukhoa: ""
  },
];
