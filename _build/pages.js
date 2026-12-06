/* Cấu hình 18 trang con — dùng cho build.js
   `body`   : nội dung bài (HTML). <!--hinh--> = chỗ đặt ảnh minh hoạ, <!--lotrinh--> = chỗ đặt sơ đồ lộ trình
   `facts`  : hộp "thông tin khóa học" đầu bài, [[nhãn, giá trị HTML], ...]
   `chain`  : nhóm lộ trình (xem `chains`) để xâu chuỗi các khóa với nhau
   `figure` : ảnh minh hoạ trong bài {src, alt}
   `faqs`   : danh sách hỏi đáp [[câu hỏi, câu trả lời HTML], ...] (trang hỏi đáp)
   `src`    : (dự phòng) lấy nội dung từ _build/nguon/<src>/ nếu không có body
   `tone`   : lớp màu viền trên (xem site.css)
   `image`  : ảnh hero trang con
   `related`: slug các khóa liên quan hiện ở cuối trang

   NGUYÊN TẮC NỘI DUNG (đã thống nhất với chủ trung tâm):
   - Chỉ ghi dữ kiện có nguồn: trang WordPress cũ (_build/nguon) hoặc chủ trung tâm xác nhận.
   - Không bịa bằng cấp, điểm số, số học viên, lời chứng thực.
   - Sĩ số: lớp nhóm dưới 10 học viên, dạy kèm 1–3 học viên (chốt 06/12/2026).
   - Học phí: chưa đăng vì bảng giá cũ từ 2023; chờ chủ trung tâm xác nhận giá mới.
*/

const TEL = '<a href="tel:0939886989">0939.886.989</a>';
const ZALO = '<a href="https://zalo.me/0939886989">nhắn Zalo</a>';

/* Khối dùng chung cuối mỗi trang khóa học */
const START = `
<h2>Bắt đầu thế nào</h2>
<ol>
<li><strong>Gọi ${TEL} hoặc ${ZALO}</strong> để hẹn giờ, học tại trung tâm hay online đều được.</li>
<li><strong>Làm bài kiểm tra đầu vào khoảng 30 phút.</strong> Giáo viên xem bạn đang ở đâu, hổng phần nào.</li>
<li><strong>Nhận lộ trình và học thử một buổi thật.</strong> Hai bước này miễn phí; học xong buổi thử bạn mới quyết định đăng ký.</li>
</ol>`;

const HOW = `
<h2>Cách học ở Fast English</h2>
<ul>
<li><strong>Lớp nhỏ.</strong> Lớp nhóm dưới 10 học viên, lớp kèm 1–3 người, nên giáo viên sửa được cho từng người ngay trong buổi.</li>
<li><strong>Giáo án theo điểm yếu của bạn.</strong> Dựng từ kết quả kiểm tra đầu vào, không chạy chung một giáo trình cho mọi người.</li>
<li><strong>Học trực tiếp với giáo viên,</strong> tại trung tâm hoặc online. Không video thu sẵn, không trợ giảng dạy thay.</li>
<li><strong>Kiểm tra tiến độ trong suốt khóa,</strong> điều chỉnh lộ trình khi cần.</li>
</ul>`;

/* Hộp thông tin dùng chung */
const SISO = 'Lớp nhóm dưới 10 học viên · kèm 1–3 người';
const HINHTHUC = 'Tại trung tâm (51 Lê Văn Lộc, Vũng Tàu) hoặc online';
const HOCPHI = `Báo theo lộ trình sau buổi kiểm tra — gọi ${TEL}`;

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
        ['/toeic/', 'Tổng quan lộ trình TOEIC'],
        ['/toeic-can-ban-300-500/', 'TOEIC căn bản 300–500+'],
        ['/toeic-4-ky-nang/', 'TOEIC 4 kỹ năng (L-R-S-W)'],
        ['/toeic-giai-de-500-650/', 'TOEIC giải đề 500–650+'],
        ['/luyen-thi-toeic-speaking-writing/', 'TOEIC Speaking & Writing'],
        ['/thi-cac-chung-chi-toeic/', 'Luyện thi TOEIC cấp tốc'],
        ['/lop-toeic-online/', 'Lớp TOEIC online 1 kèm 1']
      ]
    },
    {
      label: 'Giao tiếp & đi làm',
      items: [
        ['/tieng-anh-giao-tiep-can-ban/', 'Giao tiếp căn bản cho người mất gốc'],
        ['/tieng-anh-giao-tiep/', 'Tiếng Anh giao tiếp'],
        ['/khoa-hoc-tieng-anh-phong-van-xin-viec/', 'Tiếng Anh phỏng vấn xin việc'],
        ['/luyen-phong-van/', 'Luyện phỏng vấn 1 kèm 1']
      ]
    },
    {
      label: 'Dạy kèm',
      items: [
        ['/day-kem-tieng-anh-hoc-sinh-cap-123/', 'Dạy kèm học sinh cấp 1, 2, 3'],
        ['/day-kem-luyen-thi/', 'Luyện thi tiếng Anh cho học sinh']
      ]
    }
  ],

  /* Lộ trình — xâu chuỗi các khóa. `next` = khóa nên học tiếp sau khóa đó. */
  chains: {
    toeic: {
      title: 'Lộ trình TOEIC tại Fast English',
      steps: [
        { slug: 'toeic-can-ban-300-500', label: 'Chặng 1 · TOEIC căn bản 300–500+', note: 'Nền tảng nghe – đọc cho người mới hoặc mất gốc', next: 'toeic-giai-de-500-650' },
        { slug: 'toeic-4-ky-nang', label: 'Chặng 1 · TOEIC 4 kỹ năng', note: 'Nền tảng cả nghe, đọc, nói, viết', next: 'luyen-thi-toeic-speaking-writing' },
        { slug: 'toeic-giai-de-500-650', label: 'Chặng 2 · TOEIC giải đề 500–650+', note: 'Luyện đề nghe – đọc theo format thật, 2 tháng', next: 'luyen-thi-toeic-speaking-writing' },
        { slug: 'luyen-thi-toeic-speaking-writing', label: 'Chặng 2 · TOEIC Speaking & Writing', note: 'Luyện chuyên sâu bài thi nói và viết' }
      ],
      after: 'Đây là chặng cuối của lộ trình TOEIC. Nếu cần dùng tiếng Anh để đi làm, xem tiếp <a href="/khoa-hoc-tieng-anh-phong-van-xin-viec/">tiếng Anh phỏng vấn xin việc</a>.'
    },
    giaotiep: {
      title: 'Lộ trình giao tiếp và tiếng Anh đi làm',
      steps: [
        { slug: 'tieng-anh-giao-tiep-can-ban', label: 'Bước 1 · Giao tiếp căn bản', note: 'Phát âm, từ vựng, mẫu câu cho người mất gốc', next: 'tieng-anh-giao-tiep' },
        { slug: 'tieng-anh-giao-tiep', label: 'Bước 2 · Tiếng Anh giao tiếp', note: 'Luyện phản xạ nghe – nói theo tình huống', next: 'khoa-hoc-tieng-anh-phong-van-xin-viec' },
        { slug: 'khoa-hoc-tieng-anh-phong-van-xin-viec', label: 'Bước 3 · Tiếng Anh phỏng vấn xin việc', note: 'Câu trả lời, CV, email và từ vựng ngành', next: 'luyen-phong-van' },
        { slug: 'luyen-phong-van', label: 'Bước 4 · Luyện phỏng vấn 1 kèm 1', note: 'Mô phỏng buổi phỏng vấn thật trước ngày đi' }
      ],
      after: 'Đây là bước cuối của lộ trình. Nếu nhà tuyển dụng yêu cầu chứng chỉ, xem <a href="/toeic/">lộ trình TOEIC</a>.'
    },
    daykem: {
      title: 'Lộ trình cho học sinh',
      steps: [
        { slug: 'day-kem-tieng-anh-hoc-sinh-cap-123', label: 'Học đều · Dạy kèm học sinh cấp 1, 2, 3', note: 'Bám sát chương trình trên lớp, lấp phần hổng', next: 'day-kem-luyen-thi' },
        { slug: 'day-kem-luyen-thi', label: 'Trước kỳ thi · Luyện thi tiếng Anh', note: 'Ôn tập có mục tiêu cho từng kỳ thi' }
      ],
      after: 'Học sinh cấp 3 muốn có chứng chỉ để xét tuyển hoặc đi làm sau này có thể học tiếp <a href="/toeic-can-ban-300-500/">TOEIC căn bản</a>.'
    }
  },

  pages: [
    /* ================================================================ TOEIC */
    {
      slug: 'toeic', src: null, tone: 't-toeic', group: 'Khóa học TOEIC', chain: 'toeic',
      title: 'Khóa Học TOEIC Tại Vũng Tàu | Fast English',
      desc: 'Lộ trình TOEIC tại Fast English Vũng Tàu: căn bản, 4 kỹ năng, giải đề, Speaking & Writing. Lớp dưới 10 học viên hoặc kèm 1–3 người. Tư vấn: 0939.886.989.',
      h1: 'Khóa Học TOEIC Tại Vũng Tàu',
      eyebrow: 'Tổng quan lộ trình TOEIC',
      lead: 'Một trang để chọn đúng khóa TOEIC: bạn đang ở đâu, cần điểm bao nhiêu, cần thi chứng chỉ nào. Lớp nhóm dưới 10 học viên hoặc học kèm 1–3 người.',
      image: '/assets/img/hero-toeic.webp',
      figure: { src: '/assets/img/body-toeic.webp', alt: 'Minh hoạ các chặng của lộ trình TOEIC tại Fast English' },
      facts: [
        ['Các khóa', '6 khóa, chia 2 chặng: nền tảng → phát triển'],
        ['Hình thức', HINHTHUC],
        ['Sĩ số', SISO],
        ['Học phí', HOCPHI]
      ],
      related: ['toeic-can-ban-300-500', 'toeic-giai-de-500-650', 'thi-cac-chung-chi-toeic'],
      body: `
<h2>TOEIC là gì và ai cần</h2>
<p>TOEIC là bài thi tiếng Anh dùng trong môi trường làm việc. Nhiều trường đại học dùng TOEIC làm chuẩn đầu ra, nhiều công ty dùng nó để tuyển dụng hoặc xét lương. Có hai chứng chỉ khác nhau:</p>
<ul>
<li><strong>TOEIC Listening &amp; Reading</strong> (nghe – đọc): thang điểm 10–990. Đây là bài thi phổ biến nhất.</li>
<li><strong>TOEIC Speaking &amp; Writing</strong> (nói – viết): mỗi phần thang 0–200. Một số trường và công ty yêu cầu thêm chứng chỉ này.</li>
</ul>
<p>Cấu trúc chi tiết từng bài thi có ở trang <a href="/thi-cac-chung-chi-toeic/">luyện thi TOEIC cấp tốc</a>.</p>

<h2>Chọn khóa theo tình huống của bạn</h2>
<table>
<thead><tr><th>Bạn đang ở đâu</th><th>Nên học</th></tr></thead>
<tbody>
<tr><td>Mới bắt đầu, mất gốc, chưa thi TOEIC lần nào</td><td><a href="/toeic-can-ban-300-500/">TOEIC căn bản 300–500+</a></td></tr>
<tr><td>Cần nền tảng cả nghe, đọc, nói và viết</td><td><a href="/toeic-4-ky-nang/">TOEIC 4 kỹ năng</a></td></tr>
<tr><td>Đã học xong căn bản, cần đẩy điểm nghe – đọc lên 500–650+</td><td><a href="/toeic-giai-de-500-650/">TOEIC giải đề 500–650+</a></td></tr>
<tr><td>Trường hoặc công ty yêu cầu chứng chỉ nói – viết</td><td><a href="/luyen-thi-toeic-speaking-writing/">TOEIC Speaking &amp; Writing</a></td></tr>
<tr><td>Có hạn nộp chứng chỉ gấp, cần thi trong khoảng 2 tháng</td><td><a href="/thi-cac-chung-chi-toeic/">Luyện thi TOEIC cấp tốc</a></td></tr>
<tr><td>Bận đi làm, ở xa trung tâm, lịch thất thường</td><td><a href="/lop-toeic-online/">Lớp TOEIC online 1 kèm 1</a></td></tr>
</tbody>
</table>
<p>Nếu không chắc mình thuộc dòng nào, buổi kiểm tra đầu vào miễn phí sẽ trả lời giúp bạn.</p>
<!--hinh-->
<!--lotrinh-->
${HOW}
${START}
`
    },
    {
      slug: 'toeic-can-ban-300-500', src: null, tone: 't-canban', group: 'Khóa học TOEIC', chain: 'toeic',
      title: 'Khóa TOEIC Căn Bản 300–500+ | Fast English Vũng Tàu',
      desc: 'Khóa TOEIC căn bản 300–500+ cho người mới bắt đầu tại Vũng Tàu: xây lại ngữ pháp, từ vựng và kỹ năng nghe – đọc từ đầu. Đăng ký: 0939.886.989.',
      h1: 'Khóa TOEIC Căn Bản 300–500+',
      eyebrow: 'TOEIC · Chặng 1 · Nền tảng',
      lead: 'Dành cho người mới bắt đầu hoặc đã mất gốc. Xây lại ngữ pháp lõi, từ vựng TOEIC thông dụng và kỹ năng nghe – đọc, để đi thi với mục tiêu 500+.',
      image: '/assets/img/hero-toeic-can-ban-300-500.webp',
      figure: { src: '/assets/img/body-toeic-can-ban-300-500.webp', alt: 'Minh hoạ xây nền tảng tiếng Anh trong khóa TOEIC căn bản' },
      facts: [
        ['Dành cho', 'Người mới, mất gốc, chưa từng thi TOEIC'],
        ['Mục tiêu', 'TOEIC nghe – đọc 300–500+'],
        ['Sĩ số', SISO],
        ['Học phí', HOCPHI]
      ],
      related: ['toeic-giai-de-500-650', 'toeic-4-ky-nang', 'lop-toeic-online'],
      body: `
<h2>Khóa này dành cho ai</h2>
<p>Bạn hợp với khóa này nếu bạn đang ở một trong các tình huống sau:</p>
<ul>
<li>Đã lâu không học tiếng Anh, quên gần hết ngữ pháp cơ bản.</li>
<li>Chưa thi TOEIC lần nào, không biết đề thi gồm những phần gì.</li>
<li>Cần chứng chỉ TOEIC để ra trường hoặc xin việc, nhưng chưa biết bắt đầu từ đâu.</li>
</ul>
<p>Nếu bạn cần học cả nói và viết ngay từ đầu, xem <a href="/toeic-4-ky-nang/">TOEIC 4 kỹ năng</a> thay cho khóa này.</p>

<h2>Học xong, bạn làm được gì</h2>
<ul>
<li>Nắm chắc các cấu trúc ngữ pháp cơ bản mà đề TOEIC hỏi nhiều nhất.</li>
<li>Có vốn từ vựng TOEIC thông dụng theo chủ đề công việc.</li>
<li>Nghe và đọc được các đoạn hội thoại, email, thông báo ngắn trong đề thi.</li>
<li>Biết cấu trúc đề và đủ nền để học tiếp chặng giải đề.</li>
</ul>
<!--hinh-->
<h2>Nội dung học</h2>
<h3>Ngữ pháp lõi</h3>
<p>Ôn lại các thì cơ bản, câu điều kiện, mệnh đề quan hệ và các cấu trúc hay gặp trong đề. Học ít nhưng chắc, để áp dụng được ngay khi làm bài.</p>
<h3>Từ vựng TOEIC theo chủ đề</h3>
<p>Từ vựng chia theo chủ đề công việc: văn phòng, hội họp, mua bán, đi lại. Học trong ngữ cảnh thay vì học thuộc danh sách.</p>
<h3>Nghe hiểu</h3>
<p>Luyện nghe ý chính trước, chi tiết sau; làm quen với tốc độ và giọng đọc trong đề thi.</p>
<h3>Đọc hiểu</h3>
<p>Đọc tìm ý chính, tìm thông tin cụ thể, đoán nghĩa từ qua ngữ cảnh.</p>
<!--lotrinh-->
${HOW}
${START}
`
    },
    {
      slug: 'toeic-4-ky-nang', src: null, tone: 't-toeic4', group: 'Khóa học TOEIC', chain: 'toeic',
      title: 'Luyện Thi TOEIC 4 Kỹ Năng (L-R-S-W) | Fast English Vũng Tàu',
      desc: 'Khóa TOEIC 4 kỹ năng tại Vũng Tàu: nền tảng nghe, đọc, nói, viết cùng từ vựng và ngữ pháp TOEIC. Tài liệu miễn phí, lớp nhỏ. Hotline 0939.886.989.',
      h1: 'TOEIC 4 Kỹ Năng (Nghe – Đọc – Nói – Viết)',
      eyebrow: 'TOEIC · Chặng 1 · Nền tảng toàn diện',
      lead: 'Học nền tảng cả bốn kỹ năng trong một khóa, kèm từ vựng và ngữ pháp TOEIC. Phù hợp khi bạn cần cả chứng chỉ nghe – đọc lẫn nói – viết.',
      image: '/assets/img/hero-toeic-4-ky-nang.webp',
      figure: { src: '/assets/img/body-toeic-4-ky-nang.webp', alt: 'Minh hoạ bốn kỹ năng nghe, đọc, nói, viết ghép lại với nhau' },
      facts: [
        ['Dành cho', 'Người cần nền tảng cả 4 kỹ năng TOEIC'],
        ['Tài liệu', 'Phát miễn phí'],
        ['Sĩ số', SISO],
        ['Học phí', HOCPHI]
      ],
      related: ['luyen-thi-toeic-speaking-writing', 'toeic-giai-de-500-650', 'toeic-can-ban-300-500'],
      body: `
<h2>Khóa này dành cho ai</h2>
<ul>
<li>Bạn biết sẽ cần cả chứng chỉ TOEIC nghe – đọc và nói – viết, muốn học nền tảng một lần cho cả hai.</li>
<li>Bạn muốn học TOEIC để dùng được trong công việc, không chỉ để có điểm.</li>
</ul>
<p>Nếu bạn chỉ cần chứng chỉ nghe – đọc, <a href="/toeic-can-ban-300-500/">TOEIC căn bản</a> sẽ tập trung hơn.</p>

<h2>Học xong, bạn làm được gì</h2>
<ul>
<li>Nghe và đọc hiểu các dạng bài trong đề TOEIC, tìm được ý chính và chi tiết.</li>
<li>Phát âm rõ, trả lời câu hỏi và trình bày ý kiến ngắn có bố cục.</li>
<li>Viết email và đoạn văn ngắn trong bối cảnh công việc, đúng ngữ pháp.</li>
<li>Có đủ nền để học tiếp <a href="/luyen-thi-toeic-speaking-writing/">TOEIC Speaking &amp; Writing</a>.</li>
</ul>
<!--hinh-->
<h2>Nội dung học</h2>
<h3>Nghe (Listening)</h3>
<p>Nghe các bài mẫu theo format TOEIC, tách thông tin chính và chi tiết, làm bài tập nghe giống đề thật.</p>
<h3>Đọc (Reading)</h3>
<p>Đọc bài mẫu để nắm từ vựng và cấu trúc câu, tìm ý chính – ý chi tiết, làm bài tập đọc theo dạng đề.</p>
<h3>Nói (Speaking)</h3>
<p>Luyện phát âm, mở rộng từ vựng, tập trả lời câu hỏi và sắp xếp ý cho bài nói rõ ràng, có logic.</p>
<h3>Viết (Writing)</h3>
<p>Viết email và đoạn văn ngắn trong môi trường công việc, dùng đúng ngữ pháp và từ vựng.</p>
<h3>Từ vựng và ngữ pháp</h3>
<p>Từ vựng TOEIC phổ biến học theo chủ đề; ngữ pháp cơ bản (các thì, câu điều kiện, mệnh đề quan hệ) và cách dùng chúng trong cả bốn kỹ năng.</p>
<!--lotrinh-->
${HOW}
${START}
`
    },
    {
      slug: 'toeic-giai-de-500-650', src: null, tone: 't-toeic', group: 'Khóa học TOEIC', chain: 'toeic',
      title: 'Khóa TOEIC Giải Đề 500–650+ | Fast English Vũng Tàu',
      desc: 'Khóa TOEIC giải đề 500–650+ tại Vũng Tàu: 2 tháng, 2 buổi/tuần, luyện đề theo format thật, chữa chi tiết từng câu sai. Hotline 0939.886.989.',
      h1: 'Khóa TOEIC Giải Đề 500–650+',
      eyebrow: 'TOEIC · Chặng 2 · Tăng tốc',
      lead: 'Luyện đề nghe – đọc theo format thật, chữa chi tiết từng câu sai và rèn chiến thuật quản lý thời gian. Khóa 2 tháng, 2 buổi mỗi tuần.',
      image: '/assets/img/hero-toeic-giai-de-500-650.webp',
      figure: { src: '/assets/img/body-toeic-giai-de-500-650.webp', alt: 'Minh hoạ luyện đề TOEIC có bấm giờ' },
      facts: [
        ['Thời lượng', '2 tháng · 2 buổi/tuần · 1,5 giờ/buổi'],
        ['Đầu vào', 'Đã học TOEIC căn bản hoặc 4 kỹ năng, hoặc đạt bài kiểm tra đầu vào'],
        ['Tài liệu', 'Phát miễn phí, kèm bài giảng video và bài luyện thêm'],
        ['Sĩ số', SISO]
      ],
      related: ['toeic-can-ban-300-500', 'luyen-thi-toeic-speaking-writing', 'thi-cac-chung-chi-toeic'],
      body: `
<h2>Khóa này dành cho ai</h2>
<ul>
<li>Bạn đã học xong <a href="/toeic-can-ban-300-500/">TOEIC căn bản</a> hoặc <a href="/toeic-4-ky-nang/">4 kỹ năng</a>.</li>
<li>Bạn đã có nền nhưng làm đề vẫn thiếu thời gian, hay sai ở cùng một dạng câu.</li>
<li>Bạn cần điểm nghe – đọc 500–650+ cho chuẩn đầu ra hoặc hồ sơ xin việc.</li>
</ul>
<p>Chưa học căn bản vẫn vào được nếu bạn đạt bài kiểm tra đầu vào.</p>

<h2>Học xong, bạn làm được gì</h2>
<ul>
<li>Nhận diện nhanh từng dạng câu hỏi và biết cách xử lý.</li>
<li>Làm trọn đề trong thời gian cho phép.</li>
<li>Biết rõ mình hay sai ở đâu và cách sửa.</li>
</ul>
<!--hinh-->
<h2>Nội dung học</h2>
<h3>Cấu trúc đề và thang điểm</h3>
<p>Nắm từng phần của bài thi, dạng câu hỏi và cách tính điểm, để biết nên dồn sức vào đâu.</p>
<h3>Phân tích từng dạng câu hỏi</h3>
<p>Cách đọc câu hỏi, xác định thông tin cần tìm và loại đáp án sai.</p>
<h3>Giải đề theo format thật</h3>
<p>Làm đề có bấm giờ, sau đó chữa chi tiết. Giáo viên chỉ ra lỗi bạn hay mắc và gợi ý cách sửa sau mỗi đề.</p>
<h3>Chiến thuật làm bài</h3>
<p>Quản lý thời gian, nhận biết từ khóa, đoán nghĩa từ qua ngữ cảnh, kỹ thuật nghe và đọc nhanh.</p>
<!--lotrinh-->
${HOW}
${START}
`
    },
    {
      slug: 'luyen-thi-toeic-speaking-writing', src: null, tone: 't-sw', group: 'Khóa học TOEIC', chain: 'toeic',
      title: 'Luyện Thi TOEIC Speaking & Writing | Fast English Vũng Tàu',
      desc: 'Luyện thi TOEIC Speaking & Writing tại Vũng Tàu: kỹ thuật trả lời từng dạng câu nói, viết email và bài luận, sửa phát âm trực tiếp. Đăng ký: 0939.886.989.',
      h1: 'Luyện Thi TOEIC Speaking & Writing',
      eyebrow: 'TOEIC · Chặng 2 · Nói & viết',
      lead: 'Kỹ thuật trả lời từng dạng câu hỏi Speaking, cách viết email và bài luận Writing, sửa phát âm và lỗi viết ngay trong buổi học.',
      image: '/assets/img/hero-luyen-thi-toeic-speaking-writing.webp',
      figure: { src: '/assets/img/body-luyen-thi-toeic-speaking-writing.webp', alt: 'Minh hoạ luyện nói và luyện viết cho bài thi TOEIC Speaking & Writing' },
      facts: [
        ['Dành cho', 'Người cần chứng chỉ TOEIC nói – viết'],
        ['Thang điểm', 'Speaking 0–200 · Writing 0–200'],
        ['Sĩ số', SISO],
        ['Học phí', HOCPHI]
      ],
      related: ['toeic-4-ky-nang', 'thi-cac-chung-chi-toeic', 'lop-toeic-online'],
      body: `
<h2>Khóa này dành cho ai</h2>
<p>Ngày càng nhiều trường đại học và công ty yêu cầu thêm chứng chỉ TOEIC Speaking &amp; Writing bên cạnh điểm nghe – đọc. Fast English đã dạy chứng chỉ này cho sinh viên nhiều trường đại học ở TP. Hồ Chí Minh từ khi các trường bắt đầu yêu cầu.</p>
<ul>
<li>Bạn cần nộp chứng chỉ nói – viết cho trường hoặc công ty.</li>
<li>Bạn nói được nhưng thiếu bố cục, viết được nhưng hay sai ngữ pháp.</li>
</ul>
<p>Nếu nền nói – viết còn yếu, học <a href="/toeic-4-ky-nang/">TOEIC 4 kỹ năng</a> trước sẽ nhẹ hơn.</p>

<h2>Học xong, bạn làm được gì</h2>
<ul>
<li>Biết cách trả lời từng dạng câu hỏi trong bài thi Speaking, trong đúng thời gian.</li>
<li>Viết email và bài luận đủ ý, đúng bố cục, ít lỗi ngữ pháp.</li>
<li>Phát âm rõ ràng hơn nhờ được sửa trực tiếp.</li>
</ul>
<!--hinh-->
<h2>Nội dung học</h2>
<h3>Speaking</h3>
<p>Đi qua từng dạng câu hỏi của bài thi: đọc thành tiếng, mô tả tranh, trả lời câu hỏi, nêu quan điểm. Mỗi dạng có khung trả lời riêng và được luyện cho tới khi nói tròn ý trong thời gian quy định.</p>
<h3>Writing</h3>
<p>Viết câu theo tranh, trả lời email, viết bài luận nêu quan điểm. Bài viết được chữa chi tiết về bố cục, ngữ pháp và cách dùng từ.</p>
<h3>Sửa lỗi tại chỗ</h3>
<p>Lớp nhỏ nên giáo viên nghe được từng người nói và đọc từng bài viết, sửa ngay trong buổi thay vì để lỗi tích lại.</p>
<!--lotrinh-->
${HOW}
${START}
`
    },
    {
      slug: 'thi-cac-chung-chi-toeic', src: null, tone: 't-toeic', group: 'Khóa học TOEIC', chain: 'toeic',
      title: 'Luyện Thi Chứng Chỉ TOEIC Cấp Tốc | Fast English Vũng Tàu',
      desc: 'Luyện thi TOEIC cấp tốc tại Vũng Tàu: 24 buổi trong 2 tháng, kèm nhóm 1–3 học viên, cho TOEIC 500+ và Speaking & Writing 200+. Hotline 0939.886.989.',
      h1: 'Luyện Thi Chứng Chỉ TOEIC Cấp Tốc',
      eyebrow: 'TOEIC · Cấp tốc',
      lead: 'Dành cho người có hạn nộp chứng chỉ gần. 24 buổi trong khoảng 2 tháng, học kèm nhóm 1–3 người, tập trung hệ thống kiến thức và kỹ thuật giải đề.',
      image: '/assets/img/hero-thi-cac-chung-chi-toeic.webp',
      figure: { src: '/assets/img/body-thi-cac-chung-chi-toeic.webp', alt: 'Minh hoạ ôn thi TOEIC cấp tốc theo lịch' },
      facts: [
        ['Thời lượng', '24 buổi · khoảng 2 tháng'],
        ['Sĩ số', 'Kèm nhóm 1–3 học viên'],
        ['Khóa', 'TOEIC 500+ · TOEIC Speaking &amp; Writing 200+'],
        ['Học phí', HOCPHI]
      ],
      related: ['toeic-giai-de-500-650', 'luyen-thi-toeic-speaking-writing', 'lop-toeic-online'],
      body: `
<h2>Khóa này dành cho ai</h2>
<ul>
<li>Bạn cần chứng chỉ TOEIC hoặc TOEIC Speaking trong thời gian sớm nhất.</li>
<li>Bạn cần hệ thống lại kiến thức đã học và luyện kỹ thuật giải đề.</li>
<li>Bạn muốn học nhóm rất nhỏ để giáo viên giải đáp và sửa lỗi ngay.</li>
</ul>

<h2>Hai khóa cấp tốc</h2>
<table>
<thead><tr><th>Khóa</th><th>Thời lượng</th><th>Hình thức</th></tr></thead>
<tbody>
<tr><td>Luyện thi TOEIC 500+</td><td>24 buổi, khoảng 2 tháng</td><td>Kèm nhóm 1–3 học viên</td></tr>
<tr><td>Luyện thi TOEIC Speaking &amp; Writing 200+</td><td>24 buổi, khoảng 2 tháng</td><td>Kèm nhóm 1–3 học viên</td></tr>
</tbody>
</table>
<!--hinh-->
<h2>Hiểu các chứng chỉ TOEIC trước khi ôn</h2>
<p>Chọn đúng chứng chỉ sẽ tránh mất thời gian ôn sai bài thi. Đây là cấu trúc của hai bài thi TOEIC phổ biến:</p>
<table>
<thead><tr><th>Bài thi</th><th>Cấu trúc</th><th>Thang điểm</th></tr></thead>
<tbody>
<tr><td>TOEIC Listening &amp; Reading</td><td>200 câu trắc nghiệm trong 120 phút: 100 câu nghe (khoảng 45 phút) và 100 câu đọc (75 phút)</td><td>10–990</td></tr>
<tr><td>TOEIC Speaking</td><td>11 câu hỏi, khoảng 20 phút</td><td>0–200</td></tr>
<tr><td>TOEIC Writing</td><td>8 câu hỏi, khoảng 60 phút</td><td>0–200</td></tr>
</tbody>
</table>
<p>Chứng chỉ TOEIC có giá trị 2 năm kể từ ngày thi. Hỏi rõ trường hoặc công ty cần chứng chỉ nào và mức điểm bao nhiêu trước khi đăng ký học.</p>

<h2>Vì sao học nhóm nhỏ giúp ôn nhanh</h2>
<ul>
<li>Ít người nên tương tác với giáo viên nhiều, thắc mắc được giải đáp ngay.</li>
<li>Lỗi sai được sửa và củng cố tại chỗ, bạn thấy tiến bộ sau từng buổi.</li>
</ul>
<!--lotrinh-->
${START}
`
    },
    {
      slug: 'lop-toeic-online', src: null, tone: 't-online', group: 'Khóa học TOEIC',
      title: 'Lớp TOEIC Online 1 Kèm 1 | Fast English',
      desc: 'Lớp TOEIC online 1 kèm 1 cùng Fast English: học trực tiếp với giáo viên qua màn hình, tự chọn giờ học, lộ trình riêng. Hotline 0939.886.989.',
      h1: 'Lớp TOEIC Online 1 Kèm 1',
      eyebrow: 'TOEIC · Học từ xa',
      lead: 'Học trực tiếp với giáo viên qua màn hình, tự chọn giờ học. Phù hợp người đi làm, người ở xa Vũng Tàu hoặc có lịch thất thường.',
      image: '/assets/img/hero-lop-toeic-online.webp',
      figure: { src: '/assets/img/body-lop-toeic-online.webp', alt: 'Minh hoạ học TOEIC online với giáo viên' },
      facts: [
        ['Hình thức', 'Online, học trực tiếp với giáo viên'],
        ['Sĩ số', '1 kèm 1'],
        ['Lịch học', 'Tự chọn theo thời gian của bạn'],
        ['Học phí', HOCPHI]
      ],
      related: ['toeic-can-ban-300-500', 'toeic-giai-de-500-650', 'tieng-anh-giao-tiep'],
      body: `
<h2>Lớp online này dành cho ai</h2>
<ul>
<li>Bạn đi làm, không sắp xếp được giờ cố định để đến lớp.</li>
<li>Bạn ở xa trung tâm hoặc không sống ở Vũng Tàu.</li>
<li>Bạn muốn một giáo viên kèm riêng, tiến độ theo đúng sức mình.</li>
</ul>

<h2>Học online ở Fast English khác gì tự học qua video</h2>
<ul>
<li><strong>Có giáo viên thật, học trực tiếp.</strong> Giáo viên nghe bạn trả lời, xem bài bạn làm và sửa ngay trong buổi.</li>
<li><strong>Nội dung giống lớp tại trung tâm.</strong> Bạn học đúng lộ trình TOEIC: căn bản, 4 kỹ năng, giải đề hay Speaking &amp; Writing.</li>
<li><strong>Linh hoạt thời gian.</strong> Chọn giờ học theo lịch của bạn, không mất thời gian đi lại.</li>
<li><strong>Tài liệu gửi qua mạng,</strong> học và ôn lại ở nhà.</li>
</ul>
<!--hinh-->
<h2>Chọn nội dung học</h2>
<p>Lớp online không phải một khóa riêng, mà là một <strong>hình thức học</strong> cho bất kỳ khóa nào trong lộ trình TOEIC:</p>
<ul>
<li><a href="/toeic-can-ban-300-500/">TOEIC căn bản 300–500+</a> nếu bạn mới bắt đầu.</li>
<li><a href="/toeic-giai-de-500-650/">TOEIC giải đề 500–650+</a> nếu bạn cần đẩy điểm.</li>
<li><a href="/luyen-thi-toeic-speaking-writing/">TOEIC Speaking &amp; Writing</a> nếu bạn cần chứng chỉ nói – viết.</li>
</ul>
${START}
`
    },

    /* ======================================================= GIAO TIẾP & ĐI LÀM */
    {
      slug: 'tieng-anh-giao-tiep-can-ban', src: null, tone: 't-canban', group: 'Giao tiếp & đi làm', chain: 'giaotiep',
      title: 'Tiếng Anh Giao Tiếp Căn Bản Cho Người Mất Gốc | Fast English',
      desc: 'Khóa tiếng Anh giao tiếp căn bản cho người mất gốc tại Vũng Tàu: phát âm, từ vựng và mẫu câu thông dụng, bắt đầu nói tự tin. Hotline 0939.886.989.',
      h1: 'Tiếng Anh Giao Tiếp Căn Bản',
      eyebrow: 'Giao tiếp · Bước 1 · Mất gốc',
      lead: 'Bắt đầu lại từ phát âm, từ vựng và mẫu câu thông dụng, để nói được những câu đầu tiên một cách tự tin.',
      image: '/assets/img/hero-tieng-anh-giao-tiep-can-ban.webp',
      figure: { src: '/assets/img/body-tieng-anh-giao-tiep-can-ban.webp', alt: 'Minh hoạ từng bước học giao tiếp tiếng Anh từ đầu' },
      facts: [
        ['Dành cho', 'Người mất gốc, mới bắt đầu'],
        ['Hình thức', HINHTHUC],
        ['Sĩ số', SISO],
        ['Học phí', HOCPHI]
      ],
      related: ['tieng-anh-giao-tiep', 'toeic-can-ban-300-500', 'day-kem-tieng-anh-hoc-sinh-cap-123'],
      body: `
<h2>Khóa này dành cho ai</h2>
<ul>
<li>Bạn học tiếng Anh ở trường nhưng gần như không nói được câu nào.</li>
<li>Bạn chưa phát âm đúng các âm cơ bản, nghe người khác nói không bắt được từ.</li>
<li>Bạn ngại mở miệng vì sợ sai.</li>
</ul>
<p>Nếu bạn đã đọc hiểu được câu đơn giản và chỉ thiếu phản xạ, vào thẳng <a href="/tieng-anh-giao-tiep/">khóa tiếng Anh giao tiếp</a>.</p>

<h2>Học xong, bạn làm được gì</h2>
<ul>
<li>Phát âm đúng các âm cơ bản và trọng âm từ.</li>
<li>Giới thiệu bản thân, hỏi và trả lời những câu quen thuộc hằng ngày.</li>
<li>Nghe hiểu câu ngắn nói ở tốc độ chậm và vừa.</li>
<li>Đủ nền để học tiếp khóa giao tiếp phản xạ.</li>
</ul>
<!--hinh-->
<h2>Nội dung học</h2>
<h3>Phát âm từ đầu</h3>
<p>Học lại các âm tiếng Anh, đặc biệt những âm người Việt hay phát sai, cùng trọng âm và nối âm cơ bản.</p>
<h3>Từ vựng thông dụng</h3>
<p>Từ vựng theo chủ đề gần gũi: bản thân, gia đình, công việc, mua sắm, ăn uống, đi lại.</p>
<h3>Mẫu câu theo tình huống</h3>
<p>Mỗi buổi học một nhóm mẫu câu và thực hành đóng vai với giáo viên ngay trong lớp.</p>
<!--lotrinh-->
${HOW}
${START}
`
    },
    {
      slug: 'tieng-anh-giao-tiep', src: null, tone: 't-giaotiep', group: 'Giao tiếp & đi làm', chain: 'giaotiep',
      title: 'Khóa Tiếng Anh Giao Tiếp | Fast English Vũng Tàu',
      desc: 'Khóa tiếng Anh giao tiếp tại Vũng Tàu: phản xạ nghe – nói tự nhiên, thực hành trực tiếp với giáo viên, lớp dưới 10 học viên. Hotline 0939.886.989.',
      h1: 'Khóa Tiếng Anh Giao Tiếp',
      eyebrow: 'Giao tiếp · Bước 2 · Phản xạ',
      lead: 'Học để nói được, không phải để làm bài tập. Lớp dưới 10 học viên, buổi nào cũng có thời gian nói và được sửa trực tiếp.',
      image: '/assets/img/hero-tieng-anh-giao-tiep.webp',
      figure: { src: '/assets/img/body-tieng-anh-giao-tiep.webp', alt: 'Minh hoạ hai người trò chuyện qua điện thoại dây' },
      facts: [
        ['Dành cho', 'Người đã có nền cơ bản, thiếu phản xạ'],
        ['Hình thức', HINHTHUC],
        ['Sĩ số', SISO],
        ['Học phí', HOCPHI]
      ],
      related: ['tieng-anh-giao-tiep-can-ban', 'khoa-hoc-tieng-anh-phong-van-xin-viec', 'lop-toeic-online'],
      body: `
<h2>Khóa này dành cho ai</h2>
<p>Khóa học dành cho người đã có nền tiếng Anh cơ bản: đọc hiểu được câu đơn giản, biết một lượng từ vựng nhất định. Nhưng khi cần nói thì ngập ngừng, phải dịch trong đầu trước khi mở miệng, hoặc nghe người nước ngoài nói thì không theo kịp.</p>
<p>Nếu bạn chưa đọc được câu đơn giản và chưa phát âm được, bắt đầu từ <a href="/tieng-anh-giao-tiep-can-ban/">giao tiếp căn bản cho người mất gốc</a>.</p>

<h2>Vấn đề thật sự không phải thiếu từ vựng</h2>
<p>Phần lớn học viên đã học tiếng Anh nhiều năm ở trường. Vốn từ không thiếu, ngữ pháp cũng biết. Cái thiếu là <strong>phản xạ</strong>: khoảng thời gian từ lúc nghe câu hỏi tới lúc nói được câu trả lời.</p>
<p>Phản xạ chỉ hình thành khi bạn thực sự nói, nhiều lần, và được sửa ngay lúc sai. Vì vậy lớp giao tiếp luôn dưới 10 học viên để mỗi người đều có đủ thời gian nói trong buổi 90 phút. Ai cần tập trung hơn có thể học kèm 1–3 người.</p>
<!--hinh-->
<h2>Nội dung học</h2>
<h3>Phát âm và trọng âm</h3>
<p>Sửa những âm người Việt hay phát sai, luyện trọng âm từ và ngữ điệu câu. Phần này quyết định người nghe có hiểu bạn hay không.</p>
<h3>Nghe và phản xạ</h3>
<p>Nghe hội thoại ở tốc độ thật. Luyện bắt ý chính trước, chi tiết sau, và quan trọng nhất là đáp lại ngay thay vì dừng lại phân tích.</p>
<h3>Mẫu câu theo tình huống</h3>
<p>Giới thiệu bản thân, hỏi đường, đặt phòng, gọi món, trao đổi công việc, tiếp khách nước ngoài, gọi điện thoại. Tình huống nào cũng có phần đóng vai với giáo viên.</p>
<h3>Mở rộng chủ đề</h3>
<p>Khi phản xạ đã ổn, chuyển sang nói dài hơn: kể một trải nghiệm, nêu quan điểm, so sánh hai lựa chọn.</p>
<!--lotrinh-->
${HOW}
${START}
`
    },
    {
      slug: 'khoa-hoc-tieng-anh-phong-van-xin-viec', src: null, tone: 't-phongvan', group: 'Giao tiếp & đi làm', chain: 'giaotiep',
      title: 'Khóa Tiếng Anh Phỏng Vấn Xin Việc | Fast English Vũng Tàu',
      desc: 'Khóa tiếng Anh phỏng vấn xin việc tại Vũng Tàu: luyện câu trả lời, CV, email và từ vựng chuyên ngành, có lớp riêng cho ngành dầu khí. Hotline 0939.886.989.',
      h1: 'Khóa Tiếng Anh Phỏng Vấn Xin Việc',
      eyebrow: 'Tiếng Anh đi làm · Bước 3',
      lead: 'Chuẩn bị cho vòng phỏng vấn tiếng Anh: câu trả lời, CV, email và phản xạ trước câu hỏi bất ngờ. Có định hướng riêng cho ngành dầu khí.',
      image: '/assets/img/hero-khoa-hoc-tieng-anh-phong-van-xin-viec.webp',
      figure: { src: '/assets/img/body-khoa-hoc-tieng-anh-phong-van-xin-viec.webp', alt: 'Minh hoạ chuẩn bị hồ sơ cho buổi phỏng vấn tiếng Anh' },
      facts: [
        ['Dành cho', 'Sinh viên mới ra trường, người chuyển việc'],
        ['Giảng viên', '<a href="/mr-duc-founder/">Mr. Đức</a>, từng làm cho Schlumberger, Baker Hughes'],
        ['Sĩ số', SISO],
        ['Học phí', HOCPHI]
      ],
      related: ['luyen-phong-van', 'tieng-anh-giao-tiep', 'luyen-thi-toeic-speaking-writing'],
      body: `
<h2>Khóa này dành cho ai</h2>
<ul>
<li>Sinh viên mới ra trường chuẩn bị phỏng vấn ở công ty nước ngoài.</li>
<li>Người đi làm muốn chuyển sang môi trường dùng tiếng Anh.</li>
<li>Người muốn vào ngành dầu khí: Vũng Tàu có nhiều công ty dầu khí nước ngoài, phỏng vấn thường hoàn toàn bằng tiếng Anh.</li>
</ul>

<h2>Năm yếu tố quyết định buổi phỏng vấn tiếng Anh</h2>
<ol>
<li><strong>Nghe hiểu:</strong> hiểu đúng câu hỏi, kể cả khi người phỏng vấn nói nhanh hoặc có giọng địa phương.</li>
<li><strong>Nói và diễn đạt:</strong> trả lời có bố cục, đúng trọng tâm.</li>
<li><strong>Từ vựng và ngữ pháp:</strong> dùng đúng từ chuyên ngành, ít lỗi cơ bản.</li>
<li><strong>Đọc và viết:</strong> CV, thư xin việc, email trao đổi với nhà tuyển dụng.</li>
<li><strong>Tự tin và linh hoạt:</strong> xử lý được câu hỏi bất ngờ.</li>
</ol>
<!--hinh-->
<h2>Nội dung học</h2>
<h3>Câu hỏi phỏng vấn thường gặp</h3>
<p>Giới thiệu bản thân, điểm mạnh – điểm yếu, kinh nghiệm, lý do ứng tuyển, mong muốn về lương. Mỗi câu xây dựng câu trả lời của riêng bạn, không học thuộc văn mẫu.</p>
<h3>Kịch bản phỏng vấn thực tế</h3>
<p>Làm quen với cách nhà tuyển dụng đặt câu hỏi và cách phản hồi chuyên nghiệp.</p>
<h3>Từ vựng chuyên ngành</h3>
<p>Từ vựng theo ngành bạn ứng tuyển. Với ngành dầu khí, giảng viên Mr. Đức có kinh nghiệm làm việc trực tiếp tại các công ty dầu khí nước ngoài.</p>
<h3>CV, thư xin việc và email</h3>
<p>Viết và chỉnh CV, thư xin việc, email trả lời nhà tuyển dụng bằng tiếng Anh.</p>
<!--lotrinh-->
${HOW}
${START}
`
    },
    {
      slug: 'luyen-phong-van', src: null, tone: 't-phongvan', group: 'Giao tiếp & đi làm', chain: 'giaotiep',
      title: 'Luyện Phỏng Vấn Tiếng Anh 1 Kèm 1 | Fast English',
      desc: 'Luyện phỏng vấn tiếng Anh 1 kèm 1 tại Fast English: mô phỏng buổi phỏng vấn thật theo vị trí bạn ứng tuyển, nhận xét và sửa ngay. Hotline 0939.886.989.',
      h1: 'Luyện Phỏng Vấn Tiếng Anh 1 Kèm 1',
      eyebrow: 'Tiếng Anh đi làm · Bước 4 · 1 kèm 1',
      lead: 'Mô phỏng buổi phỏng vấn thật với giáo viên, theo đúng vị trí bạn ứng tuyển. Dành cho người đã có lịch phỏng vấn và cần chuẩn bị gấp.',
      image: '/assets/img/hero-luyen-phong-van.webp',
      figure: { src: '/assets/img/body-luyen-phong-van.webp', alt: 'Minh hoạ bàn phỏng vấn chuẩn bị cho buổi luyện 1 kèm 1' },
      facts: [
        ['Dành cho', 'Người đã có lịch phỏng vấn'],
        ['Hình thức', '1 kèm 1, tại trung tâm hoặc online'],
        ['Liên hệ trực tiếp', '<a href="tel:0938888958">093.8888.958</a> (Mr. Đức)'],
        ['Học phí', HOCPHI]
      ],
      related: ['khoa-hoc-tieng-anh-phong-van-xin-viec', 'tieng-anh-giao-tiep', 'lop-toeic-online'],
      body: `
<h2>Khác gì khóa phỏng vấn xin việc</h2>
<p><a href="/khoa-hoc-tieng-anh-phong-van-xin-viec/">Khóa tiếng Anh phỏng vấn xin việc</a> xây kỹ năng từ đầu qua nhiều buổi. <strong>Luyện phỏng vấn 1 kèm 1</strong> thì ngắn và sát hơn: bạn đã có lịch phỏng vấn, cần tập dượt đúng vị trí đó trước ngày đi.</p>

<h2>Một buổi luyện diễn ra thế nào</h2>
<ol>
<li><strong>Gửi trước thông tin vị trí.</strong> Mô tả công việc và CV của bạn, để giáo viên chuẩn bị câu hỏi sát thực tế.</li>
<li><strong>Phỏng vấn thử như thật.</strong> Giáo viên đóng vai người phỏng vấn, hỏi liền mạch, có cả câu hỏi bất ngờ.</li>
<li><strong>Nhận xét chi tiết.</strong> Câu nào trả lời chưa trúng ý, từ nào dùng chưa đúng, chỗ nào phát âm khó nghe.</li>
<li><strong>Sửa và phỏng vấn lại.</strong> Tập lại những câu yếu cho tới khi trả lời trôi chảy.</li>
</ol>
<!--hinh-->
<h2>Bạn được luyện những gì</h2>
<ul>
<li>Phần giới thiệu bản thân trong 1–2 phút, rõ ràng và tự tin.</li>
<li>Câu trả lời cho các câu hỏi về kinh nghiệm, điểm mạnh – điểm yếu, tình huống.</li>
<li>Từ vựng chuyên ngành của vị trí ứng tuyển, kể cả ngành dầu khí.</li>
<li>Câu hỏi nên hỏi lại nhà tuyển dụng ở cuối buổi.</li>
</ul>
<p>Lịch phỏng vấn gấp? Gọi thẳng Mr. Đức theo số <a href="tel:0938888958">093.8888.958</a>, người trực tiếp dạy lớp này.</p>
<!--lotrinh-->
${START}
`
    },

    /* =============================================================== DẠY KÈM */
    {
      slug: 'day-kem-tieng-anh-hoc-sinh-cap-123', src: null, tone: 't-daykem', group: 'Dạy kèm', chain: 'daykem',
      title: 'Dạy Kèm Tiếng Anh Học Sinh Cấp 1, 2, 3 | Fast English',
      desc: 'Dạy kèm tiếng Anh cho học sinh cấp 1, 2, 3 tại Vũng Tàu: bám sát chương trình trên lớp, lớp kèm 1–3 học sinh, nhận từ 7 tuổi. Hotline 0939.886.989.',
      h1: 'Dạy Kèm Tiếng Anh Học Sinh Cấp 1, 2, 3',
      eyebrow: 'Dạy kèm · Học sinh phổ thông',
      lead: 'Bám sát chương trình trên lớp, lấp phần hổng và nâng dần điểm số. Lớp kèm 1–3 học sinh, giáo viên trao đổi tiến độ với gia đình.',
      image: '/assets/img/hero-day-kem-tieng-anh-hoc-sinh-cap-123.webp',
      figure: { src: '/assets/img/body-day-kem-tieng-anh-hoc-sinh-cap-123.webp', alt: 'Minh hoạ đồ dùng học tập của học sinh phổ thông' },
      facts: [
        ['Độ tuổi', 'Từ 7 tuổi (lớp 2) đến hết cấp 3'],
        ['Sĩ số', 'Kèm 1–3 học sinh'],
        ['Hình thức', HINHTHUC],
        ['Học phí', 'Đóng theo tháng, đầu mỗi tháng']
      ],
      related: ['day-kem-luyen-thi', 'tieng-anh-giao-tiep-can-ban', 'toeic-can-ban-300-500'],
      body: `
<h2>Lớp kèm này dành cho ai</h2>
<ul>
<li>Học sinh từ 7 tuổi (lớp 2) đến lớp 12.</li>
<li>Con theo không kịp chương trình trên lớp, điểm tiếng Anh thấp hoặc không đều.</li>
<li>Con học được nhưng ngại nói, cần thêm thời gian thực hành.</li>
</ul>

<h2>Mỗi cấp học tập trung vào gì</h2>
<table>
<thead><tr><th>Cấp học</th><th>Trọng tâm</th></tr></thead>
<tbody>
<tr><td>Cấp 1</td><td>Từ vựng cơ bản, ngữ pháp đơn giản, nghe – nói qua hoạt động và trò chơi học tập, để con thích học</td></tr>
<tr><td>Cấp 2</td><td>Đọc hiểu, viết và phản xạ sử dụng ngôn ngữ; bài tập thực tế và thảo luận để con tự tin hơn</td></tr>
<tr><td>Cấp 3</td><td>Đọc hiểu, viết, nghe, phát âm; kỹ thuật làm bài cho các kỳ thi quan trọng như tốt nghiệp THPT</td></tr>
</tbody>
</table>
<!--hinh-->
<h2>Cách dạy kèm ở Fast English</h2>
<ul>
<li><strong>Kiểm tra trước khi học.</strong> Con làm bài kiểm tra để giáo viên biết con hổng phần nào.</li>
<li><strong>Bám sát chương trình trên lớp.</strong> Học trước, ôn lại bài trên lớp và làm thêm bài tập theo đúng sách con đang học.</li>
<li><strong>Lớp 1–3 học sinh.</strong> Giáo viên kèm sát từng em, sửa lỗi ngay.</li>
<li><strong>Trao đổi với gia đình.</strong> Giáo viên theo dõi kết quả học tập và trao đổi với phụ huynh để cùng hỗ trợ con.</li>
</ul>
<!--lotrinh-->
${START}
`
    },
    {
      slug: 'day-kem-luyen-thi', src: null, tone: 't-daykem', group: 'Dạy kèm', chain: 'daykem',
      title: 'Luyện Thi Tiếng Anh Cho Học Sinh | Fast English Vũng Tàu',
      desc: 'Luyện thi tiếng Anh cho học sinh tại Vũng Tàu: ôn thi tốt nghiệp THPT, Cambridge, TOEIC theo mục tiêu từng em, lớp kèm 1–3 học sinh. Hotline 0939.886.989.',
      h1: 'Dạy Kèm – Luyện Thi Tiếng Anh Cho Học Sinh',
      eyebrow: 'Dạy kèm · Trước kỳ thi',
      lead: 'Ôn thi có mục tiêu cho từng kỳ thi của học sinh. Lớp kèm 1–3 em, lộ trình dựng riêng theo điểm hiện tại và thời gian còn lại.',
      image: '/assets/img/hero-day-kem-luyen-thi.webp',
      figure: { src: '/assets/img/body-day-kem-luyen-thi.webp', alt: 'Minh hoạ sách ôn thi đánh dấu theo từng phần' },
      facts: [
        ['Dành cho', 'Học sinh cấp 1, 2, 3 chuẩn bị thi'],
        ['Kỳ thi', 'Tốt nghiệp THPT, Cambridge English, TOEIC'],
        ['Sĩ số', 'Kèm 1–3 học sinh'],
        ['Học phí', 'Đóng theo tháng, đầu mỗi tháng']
      ],
      related: ['day-kem-tieng-anh-hoc-sinh-cap-123', 'toeic-can-ban-300-500', 'tieng-anh-giao-tiep-can-ban'],
      body: `
<h2>Khác gì lớp dạy kèm thường</h2>
<p><a href="/day-kem-tieng-anh-hoc-sinh-cap-123/">Lớp dạy kèm học sinh cấp 1, 2, 3</a> giúp con học đều theo chương trình trên lớp. <strong>Lớp luyện thi</strong> dành cho giai đoạn trước một kỳ thi cụ thể: có mục tiêu điểm, có thời hạn, và ôn theo đúng dạng đề của kỳ thi đó.</p>

<h2>Các kỳ thi Fast English ôn luyện</h2>
<ul>
<li><strong>Kỳ thi tốt nghiệp THPT</strong> môn tiếng Anh.</li>
<li><strong>Cambridge English</strong> cho học sinh.</li>
<li><strong>TOEIC và TOEIC 4 kỹ năng</strong> cho học sinh cấp 3 muốn có chứng chỉ sớm.</li>
</ul>
<!--hinh-->
<h2>Lộ trình ôn thi</h2>
<ol>
<li><strong>Kiểm tra đầu vào</strong> theo đúng dạng đề kỳ thi, biết con đang ở mức nào.</li>
<li><strong>Chốt mục tiêu điểm</strong> cùng phụ huynh, dựa trên điểm hiện tại và thời gian còn lại.</li>
<li><strong>Lấp phần hổng trước,</strong> rồi mới luyện đề, để điểm tăng chắc chứ không phải nhờ may.</li>
<li><strong>Luyện đề có bấm giờ</strong> và chữa chi tiết, tập quản lý thời gian trong phòng thi.</li>
<li><strong>Báo tiến độ cho gia đình</strong> trong suốt quá trình ôn.</li>
</ol>

<h2>Vì sao học kèm nhóm nhỏ</h2>
<p>Mỗi em hổng một chỗ khác nhau. Lớp 1–3 em cho phép giáo viên dựng lộ trình riêng và sửa bài cho từng em trong buổi học. Lịch học linh hoạt, có thể học nhóm, học riêng hoặc học online.</p>
<!--lotrinh-->
${START}
`
    },

    /* ======================================================= TRANG THÔNG TIN */
    {
      slug: 'cau-hoi-thuong-gap', src: null, tone: '', group: '', kind: 'faq',
      title: 'Câu Hỏi Thường Gặp (FAQ) | Fast English Vũng Tàu',
      desc: 'Giải đáp câu hỏi thường gặp về khóa học, độ tuổi, sĩ số, học phí, cách đăng ký và theo dõi tiến độ tại Trung tâm tiếng Anh Fast English Vũng Tàu.',
      h1: 'Câu Hỏi Thường Gặp',
      eyebrow: 'Hỏi đáp',
      lead: 'Những điều học viên và phụ huynh hay hỏi trước khi đăng ký, chia theo bốn nhóm. Không thấy câu trả lời? Gọi 0939.886.989.',
      image: '/assets/img/hero-cau-hoi-thuong-gap.webp',
      related: ['toeic', 'tieng-anh-giao-tiep', 'day-kem-tieng-anh-hoc-sinh-cap-123'],
      body: `
<p>Các câu hỏi xếp theo thứ tự một người thường thắc mắc: <strong>chương trình → lớp học → đăng ký và học phí → trong quá trình học</strong>.</p>
`,
      faqs: [
        /* --- Chương trình --- */
        ['Fast English dạy những chương trình nào?',
         `<p>Trung tâm có một cơ sở tại 51 Lê Văn Lộc, Phường 6, TP. Vũng Tàu, dạy ba nhóm chương trình:</p>
        <ul><li><a href="/toeic/">TOEIC</a>: căn bản, 4 kỹ năng, giải đề, Speaking &amp; Writing, cấp tốc.</li>
        <li><a href="/tieng-anh-giao-tiep/">Giao tiếp và tiếng Anh đi làm</a>: giao tiếp từ căn bản đến nâng cao, phỏng vấn xin việc.</li>
        <li><a href="/day-kem-tieng-anh-hoc-sinh-cap-123/">Dạy kèm học sinh</a> cấp 1, 2, 3 và luyện thi.</li></ul>`],
        ['Fast English nhận học viên từ độ tuổi nào?',
         `<p>Từ 7 tuổi (học sinh lớp 2) trở lên: học sinh cấp 1, 2, 3, sinh viên trung cấp, cao đẳng, đại học, cao học và người đi làm.</p>`],
        ['Có chương trình học cấp tốc không?',
         `<p>Có: <a href="/thi-cac-chung-chi-toeic/">luyện thi TOEIC và TOEIC Speaking &amp; Writing cấp tốc</a> (24 buổi, khoảng 2 tháng), giao tiếp và <a href="/luyen-phong-van/">phỏng vấn xin việc cấp tốc</a>, và <a href="/day-kem-luyen-thi/">luyện thi cấp tốc cho học sinh</a>.</p>`],
        ['Fast English có kinh nghiệm dạy TOEIC Speaking & Writing không?',
         `<p>Có. Trước khi mở cơ sở Vũng Tàu, Fast English dạy nhiều năm cho sinh viên các trường đại học ở TP. Hồ Chí Minh như Bách Khoa, Khoa học Tự nhiên, Luật, Sư phạm, Sài Gòn, Văn Lang, Tôn Đức Thắng, Nguyễn Tất Thành. Một số trường yêu cầu chứng chỉ Speaking &amp; Writing từ rất sớm. Xem <a href="/luyen-thi-toeic-speaking-writing/">khóa TOEIC Speaking &amp; Writing</a>.</p>`],
        ['Tôi sắp phỏng vấn xin việc bằng tiếng Anh, Fast English giúp được không?',
         `<p>Được. Có <a href="/khoa-hoc-tieng-anh-phong-van-xin-viec/">khóa tiếng Anh phỏng vấn xin việc</a> và <a href="/luyen-phong-van/">luyện phỏng vấn 1 kèm 1</a> khi bạn đã có lịch phỏng vấn. Liên hệ thẳng Mr. Đức: <a href="tel:0938888958">093.8888.958</a>, người trực tiếp dạy.</p>`],
        /* --- Lớp học --- */
        ['Một lớp có bao nhiêu học viên?',
         `<p>Lớp nhóm luôn dưới 10 học viên. Lớp dạy kèm chỉ 1–3 học viên, và có cả hình thức 1 kèm 1.</p>`],
        ['Có học online được không?',
         `<p>Được. Các chương trình đều có lớp online học trực tiếp với giáo viên, bên cạnh lớp tại trung tâm. Xem <a href="/lop-toeic-online/">lớp TOEIC online 1 kèm 1</a>.</p>`],
        ['Fast English dạy theo phương pháp nào?',
         `<p>Giáo viên kết hợp nhiều phương pháp tùy mục tiêu của lớp:</p>
        <ul><li><strong>Hội thoại:</strong> nói và nghe qua thảo luận, đóng vai, trò chuyện.</li>
        <li><strong>Ngữ cảnh:</strong> học qua tình huống đời sống và công việc thật.</li>
        <li><strong>Đa phương tiện:</strong> video, âm thanh, ứng dụng học trực tuyến.</li>
        <li><strong>Nhóm nhỏ:</strong> làm việc theo nhóm để tương tác và giải quyết vấn đề bằng tiếng Anh.</li></ul>`],
        ['Tài liệu học lấy từ đâu?',
         `<p>Tài liệu lấy từ các nguồn có uy tín và được giáo viên chọn theo trình độ của lớp. Một số khóa phát tài liệu miễn phí.</p>`],
        /* --- Đăng ký và học phí --- */
        ['Làm sao để biết con tôi hợp khóa nào?',
         `<p>Cho con làm bài kiểm tra trình độ (khoảng 30 phút) và học thử một buổi, rồi trao đổi trực tiếp với giáo viên. Hai bước này miễn phí.</p>`],
        ['Đăng ký học như thế nào?',
         `<p>Gọi <a href="tel:0939886989">0939.886.989</a> (Ms. Mai) hoặc <a href="tel:0938888958">093.8888.958</a> (Mr. Đức), nhắn <a href="https://zalo.me/0939886989">Zalo</a>, hoặc <a href="/lien-he/">để lại thông tin</a>. Trung tâm sẽ hẹn lịch kiểm tra đầu vào, học thử và tư vấn khóa phù hợp.</p>`],
        ['Học phí đóng như thế nào?',
         `<ul><li><strong>Khóa học cố định:</strong> đóng đầu khóa, chậm nhất vào buổi học thứ ba.</li>
        <li><strong>Lớp kèm theo tháng:</strong> đóng đầu mỗi tháng.</li>
        <li><strong>Hình thức:</strong> đóng trực tiếp tại trung tâm hoặc chuyển khoản. Trung tâm gửi thông tin tài khoản khi xác nhận đăng ký.</li></ul>`],
        /* --- Trong quá trình học --- */
        ['Phụ huynh theo dõi tiến độ học của con bằng cách nào?',
         `<p>Giáo viên theo sát, kiểm tra và đánh giá kết quả học tập trong suốt khóa, và trao đổi với gia đình để cùng giúp con đạt kết quả tốt nhất.</p>`]
      ]
    },
    {
      slug: 'thong-tin', src: null, tone: '', group: '',
      title: 'Thông Tin Về Fast English Vũng Tàu',
      desc: 'Fast English: trung tâm tiếng Anh tại Vũng Tàu do Ms. Mai sáng lập năm 2017. Lớp nhóm dưới 10 học viên, dạy kèm 1–3 người, TOEIC, giao tiếp, dạy kèm.',
      h1: 'Về Fast English',
      eyebrow: 'Thông tin trung tâm',
      lead: 'Trung tâm tiếng Anh tại Vũng Tàu: lớp nhóm dưới 10 học viên và dạy kèm 1–3 người cho TOEIC, giao tiếp và tiếng Anh đi làm.',
      image: '/assets/img/hero-thong-tin.webp',
      related: ['toeic', 'tieng-anh-giao-tiep', 'day-kem-tieng-anh-hoc-sinh-cap-123'],
      body: `
<h2>Fast English là ai</h2>
<p>Fast English Center là trung tâm tiếng Anh trực thuộc Fast Group Company Limited, đặt tại 51 Lê Văn Lộc, Phường 6, TP. Vũng Tàu. Trung tâm do <a href="/ms-mai-founder/">Ms. Mai</a> sáng lập. Cả nhà sáng lập và giảng viên <a href="/mr-duc-founder/">Mr. Đức</a> đều trực tiếp đứng lớp.</p>

<h2>Chặng đường</h2>
<ul>
<li><strong>Tháng 2/2017:</strong> Ms. Mai sáng lập Fast English tại TP. Hồ Chí Minh, dạy TOEIC cho sinh viên nhiều trường đại học.</li>
<li><strong>Năm 2019:</strong> mở cơ sở tại TP. Vũng Tàu.</li>
<li><strong>Hiện nay:</strong> dạy TOEIC, giao tiếp, tiếng Anh đi làm và dạy kèm học sinh, tại trung tâm và online.</li>
</ul>

<h2>Bốn nguyên tắc dạy học</h2>
<h3>1. Kiểm tra đầu vào trước, xếp lớp sau</h3>
<p>Mọi học viên làm bài kiểm tra khoảng 30 phút trước khi học. Kết quả cho biết bạn đang ở mức nào, hổng ở đâu, cần bao lâu để tới mục tiêu.</p>
<h3>2. Lớp nhỏ</h3>
<p>Lớp nhóm luôn dưới 10 học viên, lớp kèm chỉ 1–3 người. Tiếng Anh chỉ tiến bộ khi người học thực sự được nói và được sửa, điều một lớp 20 người không làm nổi trong 90 phút.</p>
<h3>3. Giáo án dựng riêng</h3>
<p>Hai học viên cùng mục tiêu TOEIC 600 nhưng một người yếu nghe, một người yếu ngữ pháp sẽ học hai giáo án khác nhau.</p>
<h3>4. Học trực tiếp, sửa ngay trong buổi</h3>
<p>Không video thu sẵn, không trợ giảng đứng thay. Lỗi phát âm, ngữ pháp, lỗi viết được chỉ ra tại chỗ.</p>

<h2>Ba nhóm chương trình</h2>
<table>
<thead><tr><th>Nhóm</th><th>Các khóa</th></tr></thead>
<tbody>
<tr><td><a href="/toeic/">TOEIC</a></td><td><a href="/toeic-can-ban-300-500/">Căn bản</a> · <a href="/toeic-4-ky-nang/">4 kỹ năng</a> · <a href="/toeic-giai-de-500-650/">Giải đề</a> · <a href="/luyen-thi-toeic-speaking-writing/">Speaking &amp; Writing</a> · <a href="/thi-cac-chung-chi-toeic/">Cấp tốc</a> · <a href="/lop-toeic-online/">Online 1 kèm 1</a></td></tr>
<tr><td>Giao tiếp &amp; đi làm</td><td><a href="/tieng-anh-giao-tiep-can-ban/">Giao tiếp căn bản</a> · <a href="/tieng-anh-giao-tiep/">Giao tiếp</a> · <a href="/khoa-hoc-tieng-anh-phong-van-xin-viec/">Phỏng vấn xin việc</a> · <a href="/luyen-phong-van/">Luyện phỏng vấn 1 kèm 1</a></td></tr>
<tr><td>Dạy kèm học sinh</td><td><a href="/day-kem-tieng-anh-hoc-sinh-cap-123/">Học sinh cấp 1, 2, 3</a> · <a href="/day-kem-luyen-thi/">Luyện thi</a></td></tr>
</tbody>
</table>

<h2>Cam kết đầu ra</h2>
<p>Mỗi khóa có cam kết đầu ra bằng văn bản theo mục tiêu đã thống nhất từ đầu. Mục tiêu được chốt sau bài kiểm tra đầu vào, dựa trên điểm xuất phát thật.</p>

<h2>Liên hệ</h2>
<ul>
<li><strong>Địa chỉ:</strong> 51 Lê Văn Lộc, Phường 6, TP. Vũng Tàu</li>
<li><strong>Hotline:</strong> <a href="tel:0939886989">0939.886.989</a> (Ms. Mai) · <a href="tel:0938888958">093.8888.958</a> (Mr. Đức)</li>
<li><strong>Email:</strong> <a href="mailto:Center@fast.edu.vn">Center@fast.edu.vn</a></li>
<li><strong>Kênh khác:</strong> <a href="https://zalo.me/0939886989">Zalo</a> · <a href="https://www.facebook.com/FAST.ENGLISH.EVERYDAY.BETTER">Facebook</a> · <a href="https://www.youtube.com/@fastenglishcenter3043">YouTube</a></li>
</ul>
<p>Xem thêm <a href="/cau-hoi-thuong-gap/">câu hỏi thường gặp</a> hoặc <a href="/lien-he/">đăng ký học thử</a>.</p>
`
    },
    {
      slug: 'mr-duc-founder', src: null, tone: '', group: '',
      title: 'Mr. Đức – Giảng Viên Fast English Vũng Tàu',
      desc: 'Mr. Đặng Minh Đức – giảng viên Fast English Vũng Tàu, kỹ sư dầu khí từng làm cho Schlumberger, Baker Hughes, phụ trách lớp tiếng Anh phỏng vấn xin việc.',
      h1: 'Mr. Đức — Giảng viên',
      eyebrow: 'Người đứng lớp',
      lead: 'Kỹ sư dầu khí, giảng viên Fast English từ 2017. Phụ trách các lớp tiếng Anh phỏng vấn xin việc, luyện phỏng vấn 1 kèm 1, TOEIC 4 kỹ năng và giao tiếp.',
      image: '/wp-content/uploads/2023/10/duc-01.webp',
      related: ['khoa-hoc-tieng-anh-phong-van-xin-viec', 'luyen-phong-van', 'toeic-4-ky-nang'],
      body: `
<h2>Mr. Đặng Minh Đức</h2>
<p>Sinh năm 1991 tại TP. Vũng Tàu. Học tiếng Anh vì công việc, đi làm bằng tiếng Anh nhiều năm tại các công ty dầu khí nước ngoài, nên Mr. Đức dạy theo hướng <strong>học để dùng được trong công việc thật</strong>.</p>

<h2>Học vấn và công việc</h2>
<table>
<tbody>
<tr><th>2006–2009</th><td>Trường THPT Chuyên Lê Quý Đôn, TP. Vũng Tàu</td></tr>
<tr><th>2014</th><td>Tốt nghiệp Đại học Bách Khoa TP. Hồ Chí Minh</td></tr>
<tr><th>2014–2016</th><td>Mud Engineer, M-I SWACO (công ty thuộc Schlumberger)</td></tr>
<tr><th>2017–2019</th><td>Account Manager, EOSS Singapore</td></tr>
<tr><th>2021</th><td>Drilling Fluid Engineer, Baker Hughes</td></tr>
<tr><th>Từ 2017</th><td>Enterprise Lecturer, Đại học Nguyễn Tất Thành</td></tr>
<tr><th>Từ 2017</th><td>Giảng viên Fast English Center</td></tr>
</tbody>
</table>

<h2>Lớp đang phụ trách</h2>
<ul>
<li><a href="/khoa-hoc-tieng-anh-phong-van-xin-viec/">Tiếng Anh phỏng vấn xin việc</a>, có định hướng riêng cho ngành dầu khí.</li>
<li><a href="/luyen-phong-van/">Luyện phỏng vấn 1 kèm 1</a>.</li>
<li><a href="/toeic-4-ky-nang/">TOEIC 4 kỹ năng</a>: học để ứng dụng được vào thực tế.</li>
<li><a href="/tieng-anh-giao-tiep/">Tiếng Anh giao tiếp</a> cho sinh viên và người đi làm.</li>
</ul>

<h2>Câu chuyện của tôi</h2>
<p>Tôi từng là sinh viên Đại học Bách Khoa TP. HCM với nhiều đam mê kỹ thuật dầu khí. Khi đó tiếng Anh không phải điểm mạnh của tôi. Trong hành trình học ngành dầu khí, tôi nhận ra muốn đối mặt với thử thách và có mức lương tốt thì không thể thiếu tiếng Anh. Vì vậy tôi đặt mục tiêu học tiếng Anh thật rõ ràng.</p>
<p>Tôi học với nhiều giáo viên, thử nhiều phương pháp, và cuối cùng tìm ra cách học hiệu quả nhất cho mình. Tiếng Anh tốt dần lên đã mở ra nhiều cơ hội nghề nghiệp ở các công ty nước ngoài.</p>
<p>Đó cũng là lý do tôi đồng hành cùng em gái mình, <a href="/ms-mai-founder/">Ms. Mai</a>, khi cô sáng lập Fast English tại TP. Hồ Chí Minh vào tháng 2/2017. Mục tiêu của chúng tôi là lan tỏa tinh thần học tập và truyền động lực cho các thế hệ sinh viên. Học viên từ nhiều trường như Sài Gòn, Sư phạm, Khoa học Tự nhiên, Bách Khoa, Nguyễn Tất Thành, Luật, Hồng Bàng, Văn Lang đã đến đây để đặt và đạt mục tiêu TOEIC của mình.</p>
<p>Năm 2019, Fast English mở cơ sở tại Vũng Tàu, để các bạn học viên ở quê nhà có thêm điều kiện chuẩn bị cho những thử thách mới.</p>
`
    },
    {
      slug: 'ms-mai-founder', src: null, tone: '', group: '',
      title: 'Ms. Mai – Founder Fast English Vũng Tàu',
      desc: 'Ms. Mai – nhà sáng lập Fast English (2017), trực tiếp đứng lớp TOEIC và tiếng Anh giao tiếp, chấm bài kiểm tra đầu vào và dựng lộ trình cho học viên.',
      h1: 'Ms. Mai — Founder',
      eyebrow: 'Người sáng lập',
      lead: 'Sáng lập Fast English năm 2017, trực tiếp đứng lớp các khóa TOEIC và tiếng Anh giao tiếp.',
      image: '/wp-content/uploads/2023/06/mai-hinh-nen-910x1024.webp',
      related: ['toeic', 'toeic-4-ky-nang', 'tieng-anh-giao-tiep'],
      body: `
<!-- [CẦN BỔ SUNG] mục "Kinh nghiệm và chuyên môn": số năm giảng dạy, bằng cấp,
     chứng chỉ, điểm TOEIC, đơn vị từng công tác. Tạm ẩn cho tới khi có thông tin thật. -->

<h2>Vai trò tại Fast English</h2>
<p>Ms. Mai sáng lập Fast English tại TP. Hồ Chí Minh vào tháng 2/2017 và mở cơ sở Vũng Tàu năm 2019. Cô trực tiếp đứng lớp nhóm chương trình TOEIC và các lớp tiếng Anh giao tiếp.</p>
<p>Cô cũng là người chấm bài kiểm tra đầu vào và dựng lộ trình cho từng học viên trước khi xếp lớp.</p>

<h2>Quan điểm giảng dạy</h2>
<p>Lớp nhóm của Ms. Mai luôn dưới 10 học viên, lớp kèm chỉ 1–3 người. Lý do rất thực tế: trong 90 phút, một lớp 20 người không thể cho mỗi học viên đủ thời gian nói và được sửa. Mà tiếng Anh chỉ tiến bộ khi người học thực sự dùng nó và được chỉ ra chỗ sai ngay lúc sai.</p>
<p>Mỗi học viên nhận một giáo án riêng dựng theo điểm kiểm tra đầu vào. Hai người cùng mục tiêu TOEIC 600 nhưng yếu ở hai kỹ năng khác nhau sẽ học hai lộ trình khác nhau.</p>

<h2>Các lớp đang phụ trách</h2>
<ul>
<li><a href="/toeic-can-ban-300-500/">TOEIC căn bản 300–500+</a>: chặng xây nền cho người mới hoặc mất gốc.</li>
<li><a href="/toeic-4-ky-nang/">TOEIC 4 kỹ năng</a>: nền tảng cả nghe, đọc, nói, viết.</li>
<li><a href="/toeic-giai-de-500-650/">TOEIC giải đề 500–650+</a>: chặng tăng tốc.</li>
<li><a href="/luyen-thi-toeic-speaking-writing/">TOEIC Speaking &amp; Writing</a>.</li>
<li><a href="/tieng-anh-giao-tiep/">Tiếng Anh giao tiếp</a>.</li>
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
