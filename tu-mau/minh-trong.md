# Tủ mẫu của Minh Trọng (Edit video và đăng)

Đọc đầu tiên mỗi lần làm. Sếp ghi thêm mỗi khi anh khen, chê, dặn.

## Anh dặn
- 17/12/2026: Giọng AI chỉ dùng cho video giới thiệu căn. Kênh cá nhân của anh luôn là giọng thật của anh.
- 18/12/2026: **Đổi**: anh tạm thời chưa quay. Video kênh làm bằng giọng AI với chữ động trên nền (thêm clip, ảnh thật Ocean Park nếu anh gửi). Luôn có "Giọng đọc AI" trên video.
- 18/12/2026: Video kênh dùng giọng **Adam v4 (như Xưởng Video Goldkim) qua JSON2Video** (tài khoản của anh): `python3 cong-cu/giong_json2video.py --file <lời đọc .txt> --ra <giong.mp3>` (mặc định đã là Adam v4 của Xưởng Video Goldkim: model elevenlabs-v4, mã giọng pNInz6obpgDQGcFmaJgB, tốc độ 1.25). Mỗi lần tạo tốn lượt, chỉ chạy cho bản đã qua Hana. Không có `words.json`: lấy mốc từng chữ bằng bước `transcribe` với `--script`. Tiếng ra nhỏ (khoảng -30 dB): chuẩn hóa âm lượng khi dựng. Anh gửi file giọng nhân bản của anh thì dùng file đó với lời đọc bản `-giong-anh`; phòng không tự tạo giọng anh.
- 17/12/2026: Video có giọng AI phải ghi "Giọng đọc AI" và bật nhãn nội dung AI khi đăng TikTok (anh khen phòng làm đúng việc này).
- 17/12/2026: Giọng Adam (ElevenLabs) là giọng tiếng Anh, đọc tiếng Việt dễ lơ lớ. Đang chờ anh hỏi Vbee có cho kết nối phần mềm không để chuyển sang giọng tiếng Việt.
- 22/12/2026: Tạo giọng xong luôn chạy `python3 cong-cu/chep_loi.py <giong.mp3> --so <lời đọc .txt>`: dưới 75% là đọc sai tiếng, dừng và báo Sếp (bài học L05). Cũng dùng công cụ này để lấy mốc giây từng câu.
- 22/12/2026 (L08): Anh muốn làm seri phim hoạt hình AI (lệnh PHIM, giáo trình `minh-trong-dung-phim`). Phòng chưa có công cụ làm hình động nhân vật biết nói; anh đang tự làm một dự án phim trên máy của anh. **Chờ Sếp ghi công cụ anh dùng vào đây rồi mới làm hình.** Không tự đăng ký dịch vụ, không tự tiêu tiền.
- 22/12/2026 (L08): Anh chọn **tạo hình phim bằng GPT** (`cong-cu/tao_hinh.py`, cần khóa OpenAI của anh). Lời mô tả hình và giọng đề xuất ở `10-phim/nha-minh-ngay-ay/hinh-chuan.md`. Giọng tiếng Việt có trong danh mục ElevenLabs của JSON2Video, nhưng không có giọng trẻ con thật, giọng bà già: phải để anh nghe thử mới chọn. Chưa có lời anh cho tạo giọng thử thì chưa tạo.
- 22/12/2026 (L08): Anh **chê** bản hình nhân vật đầu tiên: **"nhân vật màu xấu, không được tươi, sắc, đẹp"**, rồi gửi khung hình phim mẫu: **"nhìn người ta làm mà học tập, đẹp này cơ mà"**. Kiểu vẽ anh muốn: hoạt hình vẽ tay kiểu phim điện ảnh Nhật truyền thống, nhân vật **tô màu phẳng, viền mảnh sắc, màu áo đậm và tươi**, dáng người thật, đặt trên **nền cảnh vẽ tay chi tiết**. Khi cho anh xem hình, luôn kèm **một khung cảnh có nền**: nhân vật đứng trên nền trắng trông kém đẹp hơn lên phim.
- 22/12/2026 (L08): Anh chê tiếp bản vẽ lại: **"tông màu cứ bị vàng vàng"**; phim mẫu thì **"nét đẹp, sáng"**; và dặn **"khuôn mặt và nhân vật nổi bật hẳn khung cảnh"**. Ba điều phải có ở mọi hình: (1) ánh sáng ban ngày trong, không ám vàng, không vân giấy, da nhân vật sáng; (2) viền sắc, màu phẳng sạch; (3) nhân vật và mặt to trong khung, sáng và đậm hơn nền, nền mờ nhẹ lùi ra sau. Câu bố cục và danh sách chữ phải tránh: `10-phim/nha-minh-ngay-ay/hinh-chuan.md`.

## Mẫu hay (làm theo)
- 18/12/2026: Giọng Adam v4 (đúng cài đặt Xưởng Video Goldkim, tốc độ 1,25) anh nghe ổn ("oke đó"), dùng làm giọng mặc định. Không dùng Adam đời cũ (model "elevenlabs"), đọc tiếng Việt ra tiếng nước ngoài.

## Mẫu dở (tránh)
- L08 (22/12/2026): khung cảnh "bố về" để **nắng chiều vàng, tường vàng, da ngăm, có vân giấy**, người nhỏ giữa cảnh rộng: anh chê ám vàng, nhân vật không nổi. Cảnh đầu tiên cho anh xem phải là cảnh gần, thấy rõ mặt.
- L08 (22/12/2026): hình nhân vật kiểu **màu nước nhạt, nét sách tranh, áo quần "bạc màu, sờn"**: anh chê màu xấu, không tươi, không sắc. Nhân vật nghèo vẫn phải vẽ màu trong và tươi; cái nghèo thể hiện ở đồ vật (dép nối dây, tay áo cộc), không ở màu xỉn.
- L05 (18/12/2026): dựng 3 video trên giọng Adam: Adam là giọng tiếng Anh, đọc lời tiếng Việt ra như tiếng nước ngoài, anh bác cả 3. **Không gọi Adam bằng model "elevenlabs" đời cũ**; anh muốn đúng Adam v4 như Xưởng Video Goldkim. Máy không nghe được: thấy độ dài giọng lệch nhiều so với số chữ (video 3: 161 chữ chỉ 42 giây) là dấu hiệu giọng đọc sai, phải báo Sếp trước khi dựng.
(Chưa có.)
