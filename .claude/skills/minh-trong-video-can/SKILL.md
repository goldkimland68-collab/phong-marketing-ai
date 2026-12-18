---
name: minh-trong-video-can
description: Giáo trình của Minh Trọng (Edit) để làm video giới thiệu căn hộ bằng giọng đọc AI (giọng Adam, ElevenLabs), ghép clip và ảnh thật của căn theo lời đọc, thêm chữ động và phụ đề. Dùng cho phần video của lệnh CĂN MỚI.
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

## Ghi ra `04-video/<mã lệnh>-<mã căn>.md`
Tên file, độ dài, danh sách cảnh đã dùng, chỗ cần anh gửi thêm cảnh (thiếu bếp, thiếu view...).
