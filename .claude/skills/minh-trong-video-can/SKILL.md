---
name: minh-trong-video-can
description: Giáo trình của Minh Trọng (Edit) để làm video bằng giọng đọc AI (mặc định giọng Adam v4 như trợ lý Xưởng Video Goldkim, qua tài khoản JSON2Video của anh; hoặc file giọng nhân bản anh tự tạo trên Vbee) - video giới thiệu căn ghép clip, ảnh thật của căn; và video kênh khi anh chưa quay, dạng chữ động trên nền. Thêm chữ động, phụ đề, nhãn Giọng đọc AI. Dùng cho phần video của lệnh CĂN MỚI và lệnh LÀM khi anh chưa quay.
---

# Video giới thiệu căn bằng giọng AI (Minh Trọng)

## Đầu vào
- Clip hoặc ảnh **thật** của căn (anh gửi).
- Lời đọc `.txt` đã qua Hana, và file `.md` cùng tên (thứ tự cảnh, mô tả) của Ngọc Anh.

## Các bước
1. **Đọc lời**: `python3 cong-cu/giong_json2video.py --file <loi-doc.txt> --ra <tạm>/giong.mp3` (mặc định Adam v4 như Xưởng Video Goldkim: model elevenlabs-v4, tốc độ 1.25; chỉ chạy cho bản đã qua Hana). **Không gọi Adam bằng model "elevenlabs" đời cũ** (đọc ra tiếng nước ngoài). Máy không nghe được: lần đầu dùng một giọng, gửi Sếp file để anh nghe xác nhận trước khi dựng; độ dài lệch nhiều so với số chữ là dấu hiệu đọc sai. Báo lỗi khóa thì **dừng**, báo Sếp, không thay bằng giọng khác. Lấy mốc từng chữ như bước 1 của mục video kênh.
2. **Nghe lại**: chỗ nào đọc sai số, tên riêng thì báo Ngọc Anh sửa lời đọc (viết thành chữ), không tự sửa lời.
3. **Ghép cảnh**: `python3 cong-cu/ghep_video_can.py --giong <giong.mp3> --canh <cảnh 1> <cảnh 2> ... --ra <tạm>/ghep.mp4`, cảnh theo đúng thứ tự lời đọc. Cảnh đẹp nhất (thường là phòng khách rộng hoặc view) đặt ở 3 giây đầu.
4. **Chữ động, phụ đề**: skill `edit-video-bds-kinetic` trên `ghep.mp4`; bỏ bước cắt khoảng lặng; dùng mốc từng chữ đã lấy ở bước 1.
5. Góc dưới có chữ nhỏ "Giọng đọc AI".
6. Chỉ dùng clip, ảnh anh gửi. Không ảnh mạng, không ảnh AI làm cảnh căn. Không nhạc nền nếu anh không gửi nhạc có bản quyền.

## Video kênh khi anh chưa quay (chữ động, không có mặt anh)
Đầu vào: lời đọc `.txt` và file `.md` (chữ trên màn hình theo từng câu) của Ngọc Anh, đã qua Hana.
1. Giọng: mặc định **Adam v4 qua JSON2Video** (như Xưởng Video Goldkim) (`cong-cu/giong_json2video.py`, lời đọc bản `-giong-ai`). Anh gửi file giọng nhân bản của anh trên Vbee thì dùng file đó với lời đọc bản `-giong-anh`; phòng không tự tạo, không nhân bản giọng anh. Tiếng JSON2Video ra nhỏ: chuẩn hóa âm lượng khi dựng. Không có `words.json`: lấy mốc từng chữ bằng bước `transcribe` của skill `edit-video-bds-kinetic` với `--script <lời đọc .txt>` (máy chưa có nhận diện giọng nói thì skill căn chữ theo nhịp đọc; lệch nhiều thì xin anh tải thêm file phụ đề từ Vbee nếu có). Lời đọc xưng "tôi" (bản `-giong-anh`) chỉ được đọc bằng giọng của anh, không bao giờ bằng giọng có sẵn. Nghe lại như bước 2.
2. **Hình**: nền màu trơn hoặc chuyển màu nhẹ, chữ động lớn ở giữa khung theo đúng câu đang đọc (dùng mốc từng chữ trong `words.json`). Có clip, ảnh thật Ocean Park anh gửi thì làm nền mờ phía sau chữ. Không dùng ảnh AI làm cảnh căn hay dự án.
3. Phụ đề từng chữ ở nửa dưới, tránh mép dưới và mép phải (nút của TikTok, Reels che).
4. Chữ nhỏ cố định "Giọng đọc AI" ở góc trên.
5. Khung dọc 9:16, 1080×1920. Ba video cùng một bộ màu, cùng kiểu chữ để kênh nhìn đồng bộ.

## Ghi ra `04-video/<mã lệnh>-<mã căn hoặc tên video>.md`
Tên file, độ dài, danh sách cảnh đã dùng, chỗ cần anh gửi thêm cảnh (thiếu bếp, thiếu view...).
