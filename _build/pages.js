/* Cấu hình 18 trang con — dùng cho build.js
   `src`   : thư mục trang cũ để lấy nội dung (null = nội dung viết mới trong `body`)
   `tone`  : lớp màu viền trên (xem site.css)
   `image` : ảnh hero trang con (đường dẫn tuyệt đối từ gốc site)
   `related`: slug các khóa liên quan hiện ở cuối trang
*/
module.exports = {
  site: {
    name: 'Fast English',
    sub: 'Trung tâm tiếng Anh Vũng Tàu',
    phoneMai: '0939.886.989',
    phoneMaiRaw: '0939886989',
    phoneDuc: '093.8888.958',
    phoneDucRaw: '0938888958',
    email: 'Center@fast.edu.vn',
    address: '51 Lê Văn Lộc, Phường 6, TP. Vũng Tàu',
    facebook: 'https://www.facebook.com/FAST.ENGLISH.EVERYDAY.BETTER',
    youtube: 'https://www.youtube.com/@fastenglishcenter3043',
    zalo: 'https://zalo.me/0939886989',
    messenger: 'https://m.me/FAST.ENGLISH.EVERYDAY.BETTER'
  },

  groups: [
    {
      label: 'Khóa học TOEIC',
      items: [
        ['/toeic/', 'Khóa học TOEIC tại Vũng Tàu'],
        ['/toeic-can-ban-300-500/', 'TOEIC căn bản 300–500+'],
        ['/toeic-giai-de-500-650/', 'TOEIC giải đề 500–650+'],
        ['/toeic-4-ky-nang/', 'TOEIC 4 kỹ năng (L-R-S-W)'],
        ['/luyen-thi-toeic-speaking-writing/', 'TOEIC Speaking & Writing'],
        ['/lop-toeic-online/', 'Lớp TOEIC online 1 kèm 1'],
        ['/thi-cac-chung-chi-toeic/', 'Thông tin các chứng chỉ TOEIC']
      ]
    },
    {
      label: 'Giao tiếp & đi làm',
      items: [
        ['/tieng-anh-giao-tiep/', 'Khóa tiếng Anh giao tiếp'],
        ['/tieng-anh-giao-tiep-can-ban/', 'Giao tiếp căn bản cho người mất gốc'],
        ['/khoa-hoc-tieng-anh-phong-van-xin-viec/', 'Tiếng Anh phỏng vấn xin việc'],
        ['/luyen-phong-van/', 'Luyện phỏng vấn 1 kèm 1']
      ]
    },
    {
      label: 'Dạy kèm',
      items: [
        ['/day-kem-luyen-thi/', 'Dạy kèm – luyện thi tiếng Anh'],
        ['/day-kem-tieng-anh-hoc-sinh-cap-123/', 'Dạy kèm học sinh cấp 1, 2, 3']
      ]
    }
  ],

  pages: [
    /* ---------------- TOEIC ---------------- */
    {
      slug: 'toeic', src: 'toeic', tone: 't-toeic', group: 'Khóa học TOEIC',
      title: 'Khóa Học TOEIC Tại Vũng Tàu | Fast English',
      desc: 'Khóa học TOEIC tại Fast English Vũng Tàu: lộ trình từ căn bản đến 4 kỹ năng, lớp dưới 10 học viên hoặc kèm 1–3 người, cam kết đầu ra. Tư vấn: 0939.886.989.',
      h1: 'Khóa Học TOEIC Tại Vũng Tàu',
      eyebrow: 'Chương trình TOEIC',
      lead: 'Toàn bộ lộ trình TOEIC của Fast English, từ người mất gốc đến TOEIC 4 kỹ năng. Lớp nhóm dưới 10 học viên hoặc học kèm 1–3 người, giáo án dựng riêng theo điểm kiểm tra đầu vào.',
      image: '/assets/img/hero-toeic.webp',
      related: ['toeic-can-ban-300-500', 'toeic-giai-de-500-650', 'toeic-4-ky-nang']
    },
    {
      slug: 'toeic-can-ban-300-500', src: 'toeic-can-ban-300-500', tone: 't-canban', group: 'Khóa học TOEIC',
      title: 'Khóa TOEIC Căn Bản 300–500+ | Fast English Vũng Tàu',
      desc: 'Khóa TOEIC căn bản 300–500+ cho người mới bắt đầu tại Vũng Tàu. Xây nền ngữ pháp – từ vựng – kỹ năng làm bài. Đăng ký: 0939.886.989.',
      h1: 'Khóa TOEIC Căn Bản 300–500+',
      eyebrow: 'TOEIC · Chặng xây nền',
      lead: 'Dành cho người mới bắt đầu hoặc đã mất gốc. Xây lại ngữ pháp lõi, từ vựng TOEIC thông dụng và kỹ năng làm bài từ con số 0.',
      image: '/assets/img/hero-toeic-can-ban-300-500.webp',
      related: ['toeic-giai-de-500-650', 'toeic-4-ky-nang', 'lop-toeic-online']
    },
    {
      slug: 'toeic-giai-de-500-650', src: 'toeic-giai-de-500-650', tone: 't-toeic', group: 'Khóa học TOEIC',
      title: 'Khóa TOEIC Giải Đề 500–650+ | Fast English Vũng Tàu',
      desc: 'Khóa TOEIC giải đề 500–650+ tại Vũng Tàu: luyện đề bám sát format thật, chữa đề chi tiết, tăng tốc điểm số. Hotline 0939.886.989.',
      h1: 'Khóa TOEIC Giải Đề 500–650+',
      eyebrow: 'TOEIC · Chặng tăng tốc',
      lead: 'Luyện đề bám sát format thật, chữa chi tiết từng câu sai và rèn chiến thuật quản lý thời gian trong phòng thi.',
      image: '/assets/img/hero-toeic-giai-de-500-650.webp',
      related: ['toeic-can-ban-300-500', 'toeic-4-ky-nang', 'luyen-thi-toeic-speaking-writing']
    },
    {
      slug: 'toeic-4-ky-nang', src: 'toeic-4-ky-nang', tone: 't-toeic4', group: 'Khóa học TOEIC',
      title: 'Luyện Thi TOEIC 4 Kỹ Năng (L-R-S-W) | Fast English Vũng Tàu',
      desc: 'Luyện thi TOEIC 4 kỹ năng Listening, Reading, Speaking & Writing tại Vũng Tàu. Giáo trình chuẩn, lớp nhỏ, lộ trình cá nhân hóa. Hotline 0939.886.989.',
      h1: 'Luyện Thi TOEIC 4 Kỹ Năng Tại Vũng Tàu',
      eyebrow: 'TOEIC · Toàn diện',
      lead: 'Học trọn cả bốn kỹ năng Listening, Reading, Speaking và Writing theo giáo trình chuẩn, lộ trình dựng riêng theo mục tiêu điểm số.',
      image: '/assets/img/hero-toeic-4-ky-nang.webp',
      related: ['luyen-thi-toeic-speaking-writing', 'toeic-giai-de-500-650', 'thi-cac-chung-chi-toeic']
    },
    {
      slug: 'luyen-thi-toeic-speaking-writing', src: 'luyen-thi-toeic-speaking-writing', tone: 't-sw', group: 'Khóa học TOEIC',
      title: 'Luyện Thi TOEIC Speaking & Writing | Fast English Vũng Tàu',
      desc: 'Khóa luyện thi TOEIC Speaking & Writing tại Vũng Tàu: kỹ thuật trả lời, viết email/bài luận chuẩn band điểm cao. Đăng ký: 0939.886.989.',
      h1: 'Luyện Thi TOEIC Speaking & Writing',
      eyebrow: 'TOEIC · Nói & viết',
      lead: 'Kỹ thuật trả lời từng dạng câu hỏi Speaking, viết email và bài luận chuẩn band điểm cao, sửa lỗi phát âm trực tiếp trong buổi học.',
      image: '/assets/img/hero-luyen-thi-toeic-speaking-writing.webp',
      related: ['toeic-4-ky-nang', 'lop-toeic-online', 'thi-cac-chung-chi-toeic']
    },
    {
      slug: 'lop-toeic-online', src: 'lop-toeic-online', tone: 't-online', group: 'Khóa học TOEIC',
      title: 'Lớp TOEIC Online 1 Kèm 1 | Fast English',
      desc: 'Lớp TOEIC online tương tác trực tiếp với giáo viên, lộ trình cá nhân hóa, linh hoạt thời gian. Học mọi nơi cùng Fast English. Hotline 0939.886.989.',
      h1: 'Lớp TOEIC Online 1 Kèm 1',
      eyebrow: 'TOEIC · Học từ xa',
      lead: 'Tương tác trực tiếp với giáo viên qua màn hình, linh hoạt giờ học. Phù hợp người đi làm, người ở xa trung tâm hoặc lịch thất thường.',
      image: '/assets/img/hero-lop-toeic-online.webp',
      related: ['toeic-can-ban-300-500', 'toeic-4-ky-nang', 'tieng-anh-giao-tiep']
    },
    {
      slug: 'thi-cac-chung-chi-toeic', src: 'thi-cac-chung-chi-toeic', tone: 't-toeic', group: 'Khóa học TOEIC',
      title: 'Thông Tin Các Chứng Chỉ TOEIC | Fast English Vũng Tàu',
      desc: 'Tổng hợp thông tin các chứng chỉ TOEIC (Listening-Reading, Speaking-Writing): cấu trúc, thang điểm, lịch thi và lộ trình ôn luyện cùng Fast English.',
      h1: 'Các Chứng Chỉ TOEIC',
      eyebrow: 'Kiến thức TOEIC',
      lead: 'Phân biệt các loại chứng chỉ TOEIC, cấu trúc bài thi và thang điểm, để bạn chọn đúng chứng chỉ cần thi trước khi bắt đầu ôn.',
      image: '/assets/img/hero-thi-cac-chung-chi-toeic.webp',
      related: ['toeic', 'toeic-4-ky-nang', 'luyen-thi-toeic-speaking-writing']
    },

    /* ---------------- GIAO TIẾP & ĐI LÀM ---------------- */
    {
      slug: 'tieng-anh-giao-tiep', src: null, tone: 't-giaotiep', group: 'Giao tiếp & đi làm',
      title: 'Khóa Tiếng Anh Giao Tiếp | Fast English Vũng Tàu',
      desc: 'Khóa tiếng Anh giao tiếp tại Vũng Tàu: phản xạ nghe – nói tự nhiên, thực hành trực tiếp với giáo viên, ứng dụng thực tế. Hotline 0939.886.989.',
      h1: 'Khóa Tiếng Anh Giao Tiếp',
      eyebrow: 'Giao tiếp',
      lead: 'Học để nói được, không phải để làm bài tập. Lớp dưới 10 học viên, mỗi buổi đều có thời gian nói và được sửa trực tiếp.',
      image: '/assets/img/hero-tieng-anh-giao-tiep.webp',
      related: ['tieng-anh-giao-tiep-can-ban', 'khoa-hoc-tieng-anh-phong-van-xin-viec', 'lop-toeic-online'],
      body: `
<h2>Khóa tiếng Anh giao tiếp ở Fast English dành cho ai?</h2>
<p>Khóa học này dành cho người đã có nền tiếng Anh cơ bản — đọc hiểu được câu đơn giản, biết một lượng từ vựng nhất định — nhưng khi cần nói thì ngập ngừng, phải dịch trong đầu trước khi mở miệng, hoặc nghe người bản xứ nói thì không theo kịp.</p>
<p>Nếu bạn đang ở mức chưa đọc được câu đơn giản và chưa phát âm được, hãy bắt đầu từ <a href="/tieng-anh-giao-tiep-can-ban/">khóa giao tiếp căn bản cho người mất gốc</a> trước. Buổi kiểm tra đầu vào miễn phí sẽ cho biết bạn nên vào khóa nào.</p>

<h2>Vấn đề thật sự không phải là thiếu từ vựng</h2>
<p>Phần lớn học viên đến với Fast English đều đã học tiếng Anh nhiều năm ở trường. Vốn từ không thiếu, ngữ pháp cũng biết. Cái thiếu là <strong>phản xạ</strong> — khoảng thời gian từ lúc nghe câu hỏi đến lúc bật ra được câu trả lời.</p>
<p>Phản xạ chỉ hình thành khi bạn thực sự nói, nhiều lần, và được sửa ngay lúc nói sai. Đó là lý do lớp giao tiếp ở Fast English luôn dưới 10 học viên: trong một buổi 90 phút, mỗi người phải có đủ thời gian để nói, chứ không phải ngồi nghe người khác nói. Ai cần tập trung hơn có thể chọn học kèm 1–3 người.</p>

<h2>Khóa học gồm những gì</h2>
<h3>Phát âm và trọng âm</h3>
<p>Sửa lại những âm người Việt hay phát sai, luyện trọng âm từ và ngữ điệu câu. Đây là phần quyết định việc người nghe có hiểu bạn hay không — quan trọng hơn vốn từ vựng.</p>
<h3>Nghe và phản xạ</h3>
<p>Nghe hội thoại ở tốc độ thật, không làm chậm. Luyện nghe ý chính trước, chi tiết sau, và quan trọng nhất là luyện phản ứng lại ngay thay vì dừng để phân tích.</p>
<h3>Mẫu câu theo tình huống</h3>
<p>Học theo tình huống dùng được ngay: giới thiệu bản thân, hỏi đường, đặt phòng, gọi món, trao đổi công việc, tiếp khách nước ngoài, gọi điện thoại. Mỗi tình huống đều có phần đóng vai với giáo viên.</p>
<h3>Mở rộng chủ đề</h3>
<p>Khi phản xạ đã ổn, chuyển sang nói về chủ đề dài hơn: kể một trải nghiệm, nêu quan điểm, so sánh hai lựa chọn. Đây là bước chuẩn bị nếu sau này bạn muốn thi <a href="/luyen-thi-toeic-speaking-writing/">TOEIC Speaking</a> hoặc <a href="/khoa-hoc-tieng-anh-phong-van-xin-viec/">phỏng vấn xin việc bằng tiếng Anh</a>.</p>

<h2>Cách học ở Fast English</h2>
<ul>
<li><strong>Lớp dưới 10 học viên.</strong> Giáo viên nghe được từng người nói và sửa ngay trong buổi, không để lỗi tích lại đến cuối khóa.</li>
<li><strong>Kiểm tra đầu vào trước khi xếp lớp.</strong> Bạn biết mình đang ở đâu và cần bao nhiêu buổi để tới mục tiêu.</li>
<li><strong>Học trực tiếp với giáo viên.</strong> Không video thu sẵn, không trợ giảng thay thế.</li>
<li><strong>Giáo án theo đúng điểm yếu của bạn.</strong> Người sai phát âm thì tập trung phát âm; người nghe kém thì tăng phần nghe.</li>
<li><strong>Lịch linh hoạt.</strong> Sắp xếp theo giờ làm việc; bận đột xuất có thể chuyển sang buổi online 1 kèm 1.</li>
</ul>

<h2>Bắt đầu thế nào</h2>
<p>Gọi <a href="tel:0939886989">0939.886.989</a> hoặc <a href="https://zalo.me/0939886989">nhắn Zalo</a> để hẹn giờ. Bạn làm bài kiểm tra đầu vào khoảng 30 phút, nhận kết quả cùng lộ trình đề xuất, học thử một buổi thật với giáo viên — rồi mới quyết định có đăng ký hay không. Cả hai bước này đều miễn phí.</p>
`
    },
    {
      slug: 'tieng-anh-giao-tiep-can-ban', src: 'tieng-anh-giao-tiep-can-ban', tone: 't-canban', group: 'Giao tiếp & đi làm',
      title: 'Tiếng Anh Giao Tiếp Căn Bản Cho Người Mất Gốc | Fast English',
      desc: 'Khóa tiếng Anh giao tiếp căn bản cho người mất gốc tại Vũng Tàu: phát âm, từ vựng và mẫu câu thông dụng. Bắt đầu nói tự tin. Hotline 0939.886.989.',
      h1: 'Tiếng Anh Giao Tiếp Căn Bản',
      eyebrow: 'Giao tiếp · Mất gốc',
      lead: 'Bắt đầu lại từ phát âm, từ vựng và mẫu câu thông dụng — để nói được câu đầu tiên một cách tự tin.',
      image: '/assets/img/hero-tieng-anh-giao-tiep-can-ban.webp',
      related: ['tieng-anh-giao-tiep', 'toeic-can-ban-300-500', 'day-kem-luyen-thi']
    },
    {
      slug: 'khoa-hoc-tieng-anh-phong-van-xin-viec', src: 'khoa-hoc-tieng-anh-phong-van-xin-viec', tone: 't-phongvan', group: 'Giao tiếp & đi làm',
      title: 'Khóa Tiếng Anh Phỏng Vấn Xin Việc | Fast English Vũng Tàu',
      desc: 'Khóa tiếng Anh phỏng vấn xin việc: luyện trả lời phỏng vấn, viết CV và email chuyên nghiệp bằng tiếng Anh. Tự tin chinh phục nhà tuyển dụng.',
      h1: 'Khóa Tiếng Anh Phỏng Vấn Xin Việc',
      eyebrow: 'Tiếng Anh đi làm',
      lead: 'Chuẩn bị trọn gói cho vòng phỏng vấn tiếng Anh: câu trả lời, CV, email và phản xạ trước câu hỏi bất ngờ.',
      image: '/assets/img/hero-khoa-hoc-tieng-anh-phong-van-xin-viec.webp',
      related: ['luyen-phong-van', 'tieng-anh-giao-tiep', 'luyen-thi-toeic-speaking-writing']
    },
    {
      slug: 'luyen-phong-van', src: 'luyen-phong-van', tone: 't-phongvan', group: 'Giao tiếp & đi làm',
      title: 'Luyện Phỏng Vấn Tiếng Anh 1 Kèm 1 | Fast English',
      desc: 'Luyện phỏng vấn tiếng Anh 1 kèm 1 tại Fast English: mô phỏng phỏng vấn thực tế, sửa lỗi phát âm và phản xạ. Hotline 0939.886.989.',
      h1: 'Luyện Phỏng Vấn Tiếng Anh 1 Kèm 1',
      eyebrow: 'Tiếng Anh đi làm · 1 kèm 1',
      lead: 'Mô phỏng buổi phỏng vấn thật với giáo viên, sửa phát âm và phản xạ ngay tại chỗ. Dành cho người sắp có lịch phỏng vấn.',
      image: '/assets/img/hero-luyen-phong-van.webp',
      related: ['khoa-hoc-tieng-anh-phong-van-xin-viec', 'tieng-anh-giao-tiep', 'lop-toeic-online']
    },

    /* ---------------- DẠY KÈM ---------------- */
    {
      slug: 'day-kem-luyen-thi', src: 'day-kem-luyen-thi', tone: 't-daykem', group: 'Dạy kèm',
      title: 'Dạy Kèm – Luyện Thi Tiếng Anh | Fast English Vũng Tàu',
      desc: 'Dạy kèm và luyện thi tiếng Anh tại Vũng Tàu: lớp nhỏ 1–3 học viên, lộ trình cá nhân hóa theo mục tiêu của từng học viên. Hotline 0939.886.989.',
      h1: 'Dạy Kèm – Luyện Thi Tiếng Anh',
      eyebrow: 'Dạy kèm',
      lead: 'Lớp 1–3 học viên, lộ trình dựng riêng theo mục tiêu của từng người — không chạy theo giáo trình đại trà.',
      image: '/assets/img/hero-day-kem-luyen-thi.webp',
      related: ['day-kem-tieng-anh-hoc-sinh-cap-123', 'toeic-can-ban-300-500', 'tieng-anh-giao-tiep']
    },
    {
      slug: 'day-kem-tieng-anh-hoc-sinh-cap-123', src: 'day-kem-tieng-anh-hoc-sinh-cap-123', tone: 't-daykem', group: 'Dạy kèm',
      title: 'Dạy Kèm Tiếng Anh Học Sinh Cấp 1, 2, 3 | Fast English',
      desc: 'Dạy kèm tiếng Anh cho học sinh cấp 1, 2, 3 tại Vũng Tàu: bám sát chương trình, củng cố nền tảng và nâng cao điểm số. Hotline 0939.886.989.',
      h1: 'Dạy Kèm Tiếng Anh Học Sinh Cấp 1, 2, 3',
      eyebrow: 'Dạy kèm · Học sinh phổ thông',
      lead: 'Bám sát chương trình trên lớp, củng cố phần hổng và nâng dần điểm số. Phụ huynh nhận phản hồi tiến độ định kỳ.',
      image: '/assets/img/hero-day-kem-tieng-anh-hoc-sinh-cap-123.webp',
      related: ['day-kem-luyen-thi', 'tieng-anh-giao-tiep-can-ban', 'toeic-can-ban-300-500']
    },

    /* ---------------- TRANG THÔNG TIN ---------------- */
    {
      slug: 'cau-hoi-thuong-gap', src: 'cau-hoi-thuong-gap', tone: '', group: '', kind: 'faq',
      title: 'Câu Hỏi Thường Gặp (FAQ) | Fast English Vũng Tàu',
      desc: 'Giải đáp các câu hỏi thường gặp về khóa học, học phí, lộ trình và lịch học tại Trung tâm tiếng Anh Fast English Vũng Tàu.',
      h1: 'Câu Hỏi Thường Gặp',
      eyebrow: 'Hỏi đáp',
      lead: 'Những điều học viên và phụ huynh hay hỏi trước khi đăng ký. Không tìm thấy câu trả lời? Gọi 0939.886.989.',
      image: '/assets/img/hero-cau-hoi-thuong-gap.webp',
      related: ['toeic', 'tieng-anh-giao-tiep', 'day-kem-luyen-thi']
    },
    {
      slug: 'thong-tin', src: null, tone: '', group: '',
      title: 'Thông Tin Về Fast English Vũng Tàu',
      desc: 'Thông tin về Trung tâm tiếng Anh Fast English Vũng Tàu: phương pháp giảng dạy, đội ngũ giáo viên và các khóa học TOEIC, giao tiếp.',
      h1: 'Về Fast English',
      eyebrow: 'Thông tin trung tâm',
      lead: 'Trung tâm tiếng Anh tại Vũng Tàu: lớp nhóm dưới 10 học viên và dạy kèm 1–3 người cho TOEIC, giao tiếp và tiếng Anh đi làm.',
      image: '/assets/img/hero-thong-tin.webp',
      related: ['toeic', 'tieng-anh-giao-tiep', 'day-kem-luyen-thi'],
      body: `
<h2>Fast English là ai</h2>
<p>Fast English Center là trung tâm tiếng Anh tại Vũng Tàu, trực thuộc Fast Group Company Limited, đặt tại ${'51 Lê Văn Lộc, Phường 6, TP. Vũng Tàu'}. Trung tâm do <a href="/ms-mai-founder/">Ms. Mai</a> sáng lập. Cả nhà sáng lập và giảng viên <a href="/mr-duc-founder/">Mr. Đức</a> đều trực tiếp đứng lớp.</p>
<p>Chúng tôi không mở lớp đông. Lớp nhóm luôn dưới 10 học viên; lớp dạy kèm chỉ 1–3 học viên, và có cả hình thức 1 kèm 1. Đó là lựa chọn có chủ đích: tiếng Anh chỉ tiến bộ khi người học thực sự được nói và được sửa, điều mà một lớp 20 người không làm nổi trong 90 phút.</p>

<h2>Cách Fast English dạy</h2>
<h3>Kiểm tra đầu vào trước, xếp lớp sau</h3>
<p>Mọi học viên đều làm bài kiểm tra đầu vào khoảng 30 phút trước khi bắt đầu. Kết quả cho biết bạn đang ở mức nào, hổng ở đâu, và cần bao nhiêu buổi để tới mục tiêu. Không có chuyện xếp lớp theo cảm tính hay theo lớp nào đang còn chỗ.</p>
<h3>Giáo án dựng riêng</h3>
<p>Hai học viên cùng mục tiêu TOEIC 600 nhưng một người yếu nghe, một người yếu ngữ pháp sẽ có giáo án khác nhau. Giáo viên điều chỉnh theo tiến độ thật của từng người chứ không chạy hết giáo trình cho kịp.</p>
<h3>Học trực tiếp với giáo viên</h3>
<p>Không video thu sẵn, không trợ giảng đứng thay. Người xây chương trình cũng là người dạy.</p>
<h3>Sửa ngay trong buổi</h3>
<p>Lỗi phát âm, lỗi ngữ pháp, lỗi viết đều được chỉ ra tại chỗ. Lớp nhỏ nên giáo viên có thời gian làm việc này với từng người.</p>

<h2>Các chương trình đang dạy</h2>
<h3>Nhóm TOEIC</h3>
<p>Lộ trình ba chặng: <a href="/toeic-can-ban-300-500/">TOEIC căn bản 300–500+</a> cho người xây nền, <a href="/toeic-giai-de-500-650/">TOEIC giải đề 500–650+</a> cho giai đoạn tăng tốc, và <a href="/toeic-4-ky-nang/">TOEIC 4 kỹ năng</a> cho người cần cả Speaking và Writing. Có thêm <a href="/luyen-thi-toeic-speaking-writing/">lớp TOEIC Speaking &amp; Writing</a> riêng và <a href="/lop-toeic-online/">lớp TOEIC online 1 kèm 1</a>.</p>
<h3>Nhóm giao tiếp và tiếng Anh đi làm</h3>
<p><a href="/tieng-anh-giao-tiep/">Tiếng Anh giao tiếp</a>, <a href="/tieng-anh-giao-tiep-can-ban/">giao tiếp căn bản cho người mất gốc</a>, <a href="/khoa-hoc-tieng-anh-phong-van-xin-viec/">tiếng Anh phỏng vấn xin việc</a> và <a href="/luyen-phong-van/">luyện phỏng vấn 1 kèm 1</a>.</p>
<h3>Nhóm dạy kèm</h3>
<p><a href="/day-kem-luyen-thi/">Dạy kèm – luyện thi tiếng Anh</a> và <a href="/day-kem-tieng-anh-hoc-sinh-cap-123/">dạy kèm học sinh cấp 1, 2, 3</a> bám sát chương trình trên lớp.</p>

<h2>Cam kết đầu ra</h2>
<p>Mỗi khóa có cam kết đầu ra bằng văn bản theo mục tiêu đã thống nhất từ đầu. Nếu không đạt, học viên được học lại theo chính sách của trung tâm. Mục tiêu được chốt sau bài kiểm tra đầu vào, dựa trên điểm xuất phát thật chứ không hứa suông.</p>

<h2>Thông tin liên hệ</h2>
<ul>
<li><strong>Địa chỉ:</strong> 51 Lê Văn Lộc, Phường 6, TP. Vũng Tàu</li>
<li><strong>Hotline:</strong> <a href="tel:0939886989">0939.886.989</a> (Ms. Mai) · <a href="tel:0938888958">093.8888.958</a> (Mr. Đức)</li>
<li><strong>Email:</strong> <a href="mailto:Center@fast.edu.vn">Center@fast.edu.vn</a></li>
<li><strong>Kênh khác:</strong> <a href="https://zalo.me/0939886989">Zalo</a> · <a href="https://www.facebook.com/FAST.ENGLISH.EVERYDAY.BETTER">Facebook</a> · <a href="https://www.youtube.com/@fastenglishcenter3043">YouTube</a></li>
</ul>
<p>Xem thêm <a href="/cau-hoi-thuong-gap/">câu hỏi thường gặp</a> hoặc <a href="/lien-he/">gửi thông tin đăng ký học thử</a>.</p>
`
    },
    {
      slug: 'mr-duc-founder', src: 'mr-duc-founder', tone: '', group: '',
      title: 'Mr. Đức – Giảng Viên Fast English Vũng Tàu',
      desc: 'Giới thiệu Mr. Đức – giảng viên Fast English Vũng Tàu, phụ trách lớp tiếng Anh phỏng vấn xin việc và luyện phỏng vấn 1 kèm 1.',
      h1: 'Mr. Đức — Giảng viên',
      eyebrow: 'Người đứng lớp',
      lead: 'Giảng viên Fast English, phụ trách các lớp tiếng Anh phỏng vấn xin việc và luyện phỏng vấn 1 kèm 1.',
      image: '/wp-content/uploads/2023/10/duc-01.webp',
      related: ['khoa-hoc-tieng-anh-phong-van-xin-viec', 'luyen-phong-van', 'tieng-anh-giao-tiep']
    },
    {
      slug: 'ms-mai-founder', src: null, tone: '', group: '',
      title: 'Ms. Mai – Founder Fast English Vũng Tàu',
      desc: 'Giới thiệu Ms. Mai – nhà sáng lập Fast English Vũng Tàu, kinh nghiệm giảng dạy TOEIC và tiếng Anh giao tiếp.',
      h1: 'Ms. Mai — Founder',
      eyebrow: 'Người sáng lập',
      lead: 'Nhà sáng lập Fast English, phụ trách các lớp luyện thi TOEIC và tiếng Anh giao tiếp.',
      image: '/wp-content/uploads/2023/06/mai-hinh-nen-910x1024.webp',
      related: ['toeic', 'toeic-4-ky-nang', 'tieng-anh-giao-tiep'],
      body: `
<!-- ============================================================
     TRANG NÀY CẦN BỔ SUNG THÔNG TIN THẬT
     Trang gốc hoàn toàn trống (chỉ có thẻ H1), nên phần dưới chỉ
     dựng khung theo những gì website đã công bố. Hãy thay các đoạn
     có đánh dấu [CẦN BỔ SUNG] bằng thông tin thật trước khi đăng:
     bằng cấp, chứng chỉ, số năm giảng dạy, điểm TOEIC, trường/đơn vị
     từng công tác. KHÔNG đăng khi chưa điền — thông tin sai về một
     người thật gây hại hơn là để trống.
     ============================================================ -->

<h2>Vai trò tại Fast English</h2>
<p>Ms. Mai là người sáng lập Fast English Center và trực tiếp đứng lớp. Cô phụ trách nhóm chương trình TOEIC — từ <a href="/toeic-can-ban-300-500/">TOEIC căn bản 300–500+</a>, <a href="/toeic-giai-de-500-650/">TOEIC giải đề 500–650+</a> đến <a href="/toeic-4-ky-nang/">TOEIC 4 kỹ năng</a> — cùng các lớp <a href="/tieng-anh-giao-tiep/">tiếng Anh giao tiếp</a>.</p>
<p>Cô cũng là người trực tiếp chấm bài kiểm tra đầu vào và dựng lộ trình cho từng học viên trước khi xếp lớp.</p>

<h2>Quan điểm giảng dạy</h2>
<p>Lớp nhóm của Ms. Mai luôn dưới 10 học viên, lớp kèm chỉ 1–3 người. Lý do rất thực tế: trong 90 phút, một lớp 20 người không thể cho mỗi học viên đủ thời gian nói và được sửa. Mà tiếng Anh thì chỉ tiến bộ khi người học thực sự dùng nó và được chỉ ra chỗ sai ngay lúc sai.</p>
<p>Mỗi học viên nhận một giáo án riêng dựng theo điểm kiểm tra đầu vào, không chạy chung một giáo trình. Hai người cùng mục tiêu TOEIC 600 nhưng yếu ở hai kỹ năng khác nhau sẽ học hai lộ trình khác nhau.</p>

<!-- [CẦN BỔ SUNG] mục "Kinh nghiệm và chuyên môn": số năm giảng dạy, bằng cấp,
     chứng chỉ, điểm TOEIC, đơn vị từng công tác. Tạm ẩn cho tới khi có thông tin thật. -->

<h2>Các lớp đang phụ trách</h2>
<ul>
<li><a href="/toeic-can-ban-300-500/">TOEIC căn bản 300–500+</a> — chặng xây nền cho người mới hoặc mất gốc</li>
<li><a href="/toeic-giai-de-500-650/">TOEIC giải đề 500–650+</a> — chặng tăng tốc, luyện đề và chữa đề</li>
<li><a href="/toeic-4-ky-nang/">TOEIC 4 kỹ năng (L-R-S-W)</a> — chương trình toàn diện</li>
<li><a href="/luyen-thi-toeic-speaking-writing/">TOEIC Speaking &amp; Writing</a></li>
<li><a href="/tieng-anh-giao-tiep/">Tiếng Anh giao tiếp</a></li>
</ul>

<h2>Liên hệ</h2>
<p>Gọi <a href="tel:0939886989">0939.886.989</a> hoặc <a href="https://zalo.me/0939886989">nhắn Zalo</a> để hẹn giờ kiểm tra trình độ và học thử. Xem thêm về <a href="/mr-duc-founder/">Mr. Đức</a> hoặc <a href="/thong-tin/">trung tâm Fast English</a>.</p>
`
    },
    {
      slug: 'lien-he', src: null, tone: '', group: '', kind: 'contact',
      title: 'Liên Hệ Fast English Vũng Tàu | Hotline 0939.886.989',
      desc: 'Liên hệ Trung tâm tiếng Anh Fast English Vũng Tàu để được tư vấn lộ trình học TOEIC và giao tiếp. Hotline 0939.886.989. Đăng ký học thử ngay.',
      h1: 'Liên Hệ Fast English',
      eyebrow: 'Liên hệ & đăng ký',
      lead: 'Để lại thông tin hoặc gọi trực tiếp. Buổi kiểm tra trình độ và học thử đều miễn phí.',
      image: '/assets/img/hero-lien-he.webp',
      related: ['toeic', 'tieng-anh-giao-tiep', 'cau-hoi-thuong-gap']
    }
  ]
};
