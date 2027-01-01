// ===== SỬA BLOG Ở FILE NÀY =====
// Sửa xong thì tăng số ở "bai-viet.js?v=" trong index.html để người đọc thấy bản mới.
//
// THÊM BÀI: chép một khối { ... }, trong BAI_VIET, dán lên đầu rồi sửa chữ. Bài mới nhất tự lên trên theo ngày.
//   ma:   mã bài, không dấu, không trùng (thành địa chỉ /?bai=ma)
//   ngay: năm-tháng-ngày        muc: mã trong CHUYEN_MUC
//   anh:  ảnh minh họa, chép vào thư mục blog/anh (nên là ảnh ngang 800x500)
//   tomTat: chữ hiện cạnh ảnh ở trang chủ
//   noiDung: mỗi dòng là một đoạn. Tiêu đề nhỏ: { h: "..." }   Ảnh: { anh: "/blog/anh/x.webp", chu: "chú thích" }
//   nut:  nút ở cuối bài (không có thì bỏ dòng này)

const CHUYEN_MUC = {
  hi3: "Honkai Impact 3rd",
  hg2: "Houkai Gakuen 2",
};

// Ảnh banner: "chung" cho trang chủ; thêm mã mục (bài trong mục dùng theo) hoặc mã trang trong TRANG để có banner riêng.
// viTri: phần ảnh được giữ lại theo chiều dọc, 0% = mép trên, 100% = mép dưới. Thay ảnh cùng tên thì tăng ?v=
const BANNER = {
  chung: { anh: "/blog/anh/banner.webp?v=3", viTri: "0%" },
  hi3: { anh: "/blog/anh/banner-hi3.webp?v=2", viTri: "10%" },
  hg2: { anh: "/blog/anh/banner-hg2.webp?v=1", viTri: "30%", tacGia: "cici" },
  meigane: { anh: "/blog/anh/banner-meigane.webp?v=1", viTri: "0%", tacGia: "ai xiao meng" },
};

// Các bài hiện ở trang chủ, theo đúng thứ tự này (ghi "ma" của bài). Để trống [] thì hiện tất cả, mới nhất trước.
const TRANG_CHU = ["thatkiem", "erazero"];

const BAI_VIET = [
  {
    ma: "erazero", ngay: "2026-12-30", muc: "hg2", nhan: "Tiếng Việt",
    ten: "Era ZERO",
    anh: "/blog/anh/erazero.webp",
    tomTat: "Tại thành phố Nagazora, một cô gái không tên được đưa đến ME Corp làm vật thí nghiệm. Tiến sĩ Mei đặt tên cho cô là Kiana.",
    noiDung: [
      "Năm 2044, thảm họa Honkai đã phá hủy 87% đất liền trên Trái Đất. Nhân loại xóa bỏ ranh giới quốc gia, lập nên Liên Hợp Nhân và cầm cự suốt hai mươi năm nhờ vũ khí tối thượng Binh Thần của ME Corp.",
      "Tại thành phố Nagazora, một cô gái không tên được đưa đến ME Corp làm vật thí nghiệm. Tiến sĩ Mei đặt tên cho cô là Kiana. Từ đó, Kiana bắt đầu tìm hiểu thế giới bên ngoài và đi tìm lý do để sống.",
      "Truyện có 29 chương, kèm mục Nhân vật với bản đồ các phe.",
    ],
    nut: { chu: "Đọc Era ZERO", toi: "/erazero/" },
  },
  {
    ma: "bronseelehlw", ngay: "2026-12-28", muc: "hg2", nhan: "Tiếng Trung",
    ten: "Halloween Sonata",
    anh: "/blog/anh/bronseelehlw.webp",
    tomTat: "Bronya và Seele dừng chân ở một thị trấn đúng đêm Halloween. Đèn hoa rực rỡ, nhưng cả thị trấn không còn một đứa trẻ nào.",
    noiDung: [
      "Rời thế giới kẹo ngọt kỳ diệu, Seele và Bronya bước vào chuyến đi mới. Hai người dừng chân ở một thị trấn đúng đêm Halloween: nhà nào cũng trang hoàng như trong cổ tích, vậy mà ai nấy đều lo lắng, và không thấy bóng dáng một đứa trẻ nào.",
      "Bản trên trang hiện vẫn là tiếng Trung.",
    ],
    nut: { chu: "Mở Halloween Sonata", toi: "/bronseelehlw/" },
  },
  {
    ma: "azurewaters", ngay: "2026-12-27", muc: "hg2", nhan: "Tiếng Việt",
    ten: "Mật Thất Biển Ảo",
    anh: "/blog/anh/azurewaters.webp",
    tomTat: "Azure Waters, Hồi ức X-10S. Trong phòng thí nghiệm, một thiếu nữ dần tan biến khi chưa kịp gọi tên người mình yêu thương.",
    noiDung: [
      "Thiếu nữ lơ lửng giữa phòng thí nghiệm dần dần tan biến. Đến thời khắc cuối, cô còn không đủ sức để gọi tên chị Bronya.",
      "Azure Waters là câu chuyện về Seele trong Houkai Gakuen 2, thuộc chương Hồi Tưởng.",
    ],
    nut: { chu: "Đọc Mật Thất Biển Ảo", toi: "/azurewaters/" },
  },
  {
    ma: "durandal", ngay: "2026-12-24", muc: "hi3", nhan: "Tiếng Việt",
    ten: "Durandal",
    anh: "/blog/anh/durandal.webp",
    tomTat: "Ngày 29 tháng 2 năm 2012, Bianka và Rita bước vào một chiến dịch tuyệt mật giữa Biển Lượng Tử.",
    noiDung: [
      "Trong phòng lưu trữ hồ sơ Valkyrie của Schicksal có một xấp giấy đã ố vàng: chiến dịch tuyệt mật “LONELY PANTHALASSA”, bắt đầu ngày 29 tháng 2 năm 2012, địa điểm Biển Lượng Tử.",
      "Người thực hiện là Bianka “Durandal” Ataegina, 12 tuổi, và Rita Rossweisse, 16 tuổi. Truyện kể lại những gì đã xảy ra trong chuyến đi ấy.",
      "Bản tiếng Việt đủ 31 chương.",
    ],
    nut: { chu: "Đọc Durandal", toi: "/durandal/" },
  },
  {
    ma: "antientropy", ngay: "2026-12-24", muc: "hi3", nhan: "Tiếng Việt",
    ten: "Anti-Entropy",
    anh: "/blog/anh/antientropy.webp",
    tomTat: "Một “mẫu vật” bị trùm đầu, đưa tới một khuôn viên đại học lúc nửa đêm. Người chờ cậu ở đó là một cô gái tóc rối.",
    noiDung: [
      "Đêm 20 tháng 10, một chàng trai bị trùm túi đen lên đầu và đưa tới một nơi trông như khuôn viên đại học. Cô gái tóc rối bù đón cậu bằng đúng một câu: “Vất vả cho cậu rồi, chuột bạch.”",
      "Từ đó cậu theo chân Einstein, Tesla và những nhà khoa học khác trong câu chuyện về Anti-Entropy.",
      "Bản tiếng Việt đủ 26 chương.",
    ],
    nut: { chu: "Đọc Anti-Entropy", toi: "/antientropy/" },
  },
  {
    ma: "thatkiem", ngay: "2026-12-20", muc: "hi3", nhan: "Tiếng Việt",
    ten: "Thần Châu Chiết Kiếm Lục",
    anh: "/blog/anh/thatkiem.webp",
    tomTat: "Tô My leo lên Thiên Khung Phong, rốt cuộc định làm gì? Sự trở về của Xích Diên sẽ ảnh hưởng thế nào đến Lý Tố Thường?",
    noiDung: [
      "Câu chuyện võ hiệp về Xích Diên, bảy đệ tử Thất Kiếm và cô gái Lý Tố Thường.",
      "Truyện chia thành các hồi Thí Kiếm, Thần Kiếm, Ức Kiếm, cùng những phần hồi ức riêng và Tiểu Kịch Trường.",
      "Trong trang còn có mục Thông tin về nhân vật và thư viện hình ảnh.",
    ],
    nut: { chu: "Đọc Thần Châu Chiết Kiếm Lục", toi: "/thatkiem/" },
  },
];

// Trang riêng, không nằm trong danh sách bài (địa chỉ /?trang=ma)
const TRANG = {
  // Mở khi bấm chữ "Meigane" trên thanh mục
  meigane: {
    ten: "Meigane",
    khongKhung: true, // chữ nằm trên lớp nền nhạt trong mờ, không có khung trắng và tiêu đề
    noiDung: [
      "Xin chào các bạn, mình lập ra trang này là để lưu giữ lại nội dung về những tựa game mình yêu thích, cũng là chỗ mình lưu những nội dung do mình viết. Mình rất vui nếu nó có thể giúp được các bạn.",
      // Địa chỉ web và email trong bài tự thành liên kết bấm được
      "Các bạn nếu có muốn thảo luận, đóng góp hay muốn liên hệ, có thể liên lạc với mình qua https://www.facebook.com/meigane95/, Discord meigane hoặc email vovannhantri@gmail.com",
    ],
  },
};

// Thanh mục. Có "con" thì thành mục sổ xuống, trong "con" có thể có "con" nữa. toi: "/" | "/?bai=ma" | "/?muc=ma" | "/?trang=ma" | link ngoài
const THANH_MUC = [
  { ten: "Trang chủ", toi: "/" },
  { ten: "Honkai Impact 3rd", con: [
    { ten: "Visual Novel", con: [
      { ten: "Thần Châu Chiết Kiếm Lục", toi: "/?bai=thatkiem" },
      { ten: "Anti-Entropy", toi: "/?bai=antientropy" },
      { ten: "Durandal", toi: "/?bai=durandal" },
    ] },
    { ten: "Tất cả bài trong mục", toi: "/?muc=hi3" },
  ] },
  { ten: "Houkai Gakuen 2", con: [
    { ten: "Visual Novel", con: [
      { ten: "Era ZERO", toi: "/?bai=erazero" },
    ] },
    { ten: "Suitohomu no Kitsune", con: [
      { ten: "Mật Thất Biển Ảo", toi: "/?bai=azurewaters" },
      { ten: "Halloween Sonata", toi: "/?bai=bronseelehlw" },
    ] },
    { ten: "Tất cả bài trong mục", toi: "/?muc=hg2" },
  ] },
];
