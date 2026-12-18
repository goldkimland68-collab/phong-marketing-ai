---
name: minh-trong-video-can
description: Giáo trình của Minh Trọng (Edit) để làm video bằng giọng đọc AI (video kênh: giọng nhân bản của anh trên Vbee, anh tự tạo file; video căn: giọng Vbee miền Bắc có sẵn; dự phòng giọng Adam của ElevenLabs) - video giới thiệu căn ghép clip, ảnh thật của căn; và video kênh khi anh chưa quay, dạng chữ động trên nền. Thêm chữ động, phụ đề, nhãn Giọng đọc AI. Dùng cho phần video của lệnh CĂN MỚI và lệnh LÀM khi anh chưa quay.
---

# Video giới thiệu căn bằng giọng AI (Minh Trọng)

## Đầu vào
- Clip hoặc ảnh **thật** của căn (anh gửi).
- Lời đọc `.txt` đã qua Hana, và file `.md` cùng tên (thứ tự cảnh, mô tả) của Ngọc Anh.

## Các bước
1. **Đọc lời**: `python3 cong-cu/doc_giong.py --file <loi-doc.txt> --ra <tạm>/giong.mp3 --moc <tạm>/words.json`. Thiếu khóa giọng đọc thì **dừng**, báo Sếp, không thay bằng giọng khác.
2. **Nghe lại**: chỗ nào đọc sai số, tên riêng thì báo Ngọc Anh sửa lời đọc (viết thành chữ), không tự sửa lời.
3. **Ghép cảnh**: `python3 cong-cu/ghep_video_can.py --giong <giong.mp3> --canh <cảnh 1> <cảnh 2> ... --ra <tạm>/ghep.mp4`, cảnh theo đúng thứ tự lời đọc. Cảnh đẹp nhất (thường là phòng khách rộng hoặc view) đặt ở 3 giây đầu.
4. **Chữ động, phụ đề**: skill `edit-video-bds-kinetic` trên `ghep.mp4`; bỏ bước cắt khoảng lặng; dùng `words.json` thay bước nhận diện lời.
5. Góc dưới có chữ nhỏ "Giọng đọc AI".
6. Chỉ dùng clip, ảnh anh gửi. Không ảnh mạng, không ảnh AI làm cảnh căn. Không nhạc nền nếu anh không gửi nhạc có bản quyền.

## Video kênh khi anh chưa quay (chữ động, không có mặt anh)
Đầu vào: lời đọc `.txt` và file `.md` (chữ trên màn hình theo từng câu) của Ngọc Anh, đã qua Hana.
1. Giọng: file giọng **nhân bản của anh trên Vbee** do anh tự tạo và gửi. Phòng không tự tạo, không nhân bản giọng anh. Khi đó không có `words.json`: lấy mốc từng chữ bằng bước `transcribe` của skill `edit-video-bds-kinetic` với `--script <lời đọc .txt>` (máy chưa có nhận diện giọng nói thì skill căn chữ theo nhịp đọc; lệch nhiều thì xin anh tải thêm file phụ đề từ Vbee nếu có). Chưa có file của anh thì **chờ**, không tự đọc bằng giọng khác: lời đọc xưng "tôi" chỉ được dùng với giọng của anh (đổi giọng thì Ngọc Anh phải viết lại thành lời dẫn). Nghe lại như bước 2.
2. **Hình**: nền màu trơn hoặc chuyển màu nhẹ, chữ động lớn ở giữa khung theo đúng câu đang đọc (dùng mốc từng chữ trong `words.json`). Có clip, ảnh thật Ocean Park anh gửi thì làm nền mờ phía sau chữ. Không dùng ảnh AI làm cảnh căn hay dự án.
3. Phụ đề từng chữ ở nửa dưới, tránh mép dưới và mép phải (nút của TikTok, Reels che).
4. Chữ nhỏ cố định "Giọng đọc AI" ở góc trên.
5. Khung dọc 9:16, 1080×1920. Ba video cùng một bộ màu, cùng kiểu chữ để kênh nhìn đồng bộ.

## Ghi ra `04-video/<mã lệnh>-<mã căn hoặc tên video>.md`
Tên file, độ dài, danh sách cảnh đã dùng, chỗ cần anh gửi thêm cảnh (thiếu bếp, thiếu view...).
