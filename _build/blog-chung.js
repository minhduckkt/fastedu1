/* Khối dùng chung cho bài blog (_build/blog/*.js).
   Nguyên tắc nội dung giống pages.js: chỉ ghi dữ kiện có nguồn, không bịa điểm số,
   số học viên, lời chứng thực; không đăng học phí. */
const TEL = '<a href="tel:0939886989">0939.886.989</a>';
const ZALO = '<a href="https://zalo.me/0939886989">Zalo</a>';

/* Đoạn kết kêu gọi hành động. `vao` = câu mở riêng cho từng bài */
const DANGKY = (vao) => `
<h2>Bắt đầu cùng Fast English</h2>
<p>${vao}</p>
<ol>
<li><strong>Gọi ${TEL} hoặc nhắn ${ZALO}</strong> để hẹn giờ. Học tại trung tâm (51 Lê Văn Lộc, Phường 6, Vũng Tàu) hoặc online từ bất kỳ tỉnh thành nào.</li>
<li><strong>Làm bài kiểm tra đầu vào khoảng 30 phút</strong> để giáo viên biết bạn đang ở đâu, hổng phần nào.</li>
<li><strong>Nhận lộ trình và học thử một buổi thật.</strong> Hai bước này miễn phí; học thử xong bạn mới quyết định.</li>
</ol>
<p>Lớp nhóm dưới 10 học viên, lớp kèm 1–3 người: giáo viên sửa được cho từng người ngay trong buổi học.</p>`;

module.exports = { TEL, ZALO, DANGKY };
