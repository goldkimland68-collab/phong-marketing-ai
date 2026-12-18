---
name: minh-trong-goi-dang
description: Giáo trình của Minh Trọng (Edit) để chuẩn bị gói đăng một video lên TikTok, YouTube Shorts, Facebook Reels, Instagram Reels, Facebook cá nhân - tải từ link Google Drive, kiểm tra kỹ thuật, ảnh bìa, tiêu đề, caption, hashtag, giờ đăng. Dùng cho lệnh ĐĂNG.
---

# Gói đăng (Minh Trọng)

Anh mở gói đăng ra là chép và bấm đăng được ngay cho từng kênh, không phải nghĩ thêm.

## 1. Lấy video
- File trong phiên, hoặc link Google Drive anh để chế độ "ai có link đều xem được":
  `pip install -q gdown && gdown --fuzzy "<link>" -O <tạm>/`
- Tải không được (mạng chặn, link chưa mở quyền): **dừng**, báo Sếp lý do chính xác. Không đoán nội dung video.

## 2. Kiểm tra kỹ thuật (`ffprobe`)
Bảng: khổ (dọc 9:16?), độ phân giải, độ dài, có tiếng không, dung lượng. Kênh nào không hợp (video ngang, quá dài cho Shorts...) thì ghi rõ và cách sửa.

## 3. Hiểu video
Có kịch bản thì đọc kịch bản. Không có thì trích 5 đến 8 khung hình (`ffmpeg -ss <giây> -frames:v 1`) để biết video nói gì. Không đoán lời anh nói nếu không có kịch bản hay phụ đề: ghi "caption viết theo hình, anh xem lại ý".

## 4. Ảnh bìa
Chọn 1 khung hình rõ mặt anh hoặc cảnh đẹp nhất của căn. Có thể thêm 3 đến 5 chữ lớn (lấy câu mở). Lưu `<tạm>/<mã lệnh>-bia.jpg`.

## 5. Viết cho từng kênh anh chọn
| Kênh | Viết gì |
|---|---|
| TikTok | Caption 1 đến 3 câu, 4 đến 6 hashtag. Có giọng hoặc hình AI: ghi "bật nhãn nội dung AI khi đăng". |
| YouTube Shorts | Tiêu đề dưới 100 ký tự, có từ khóa người ta tìm; mô tả 2 đến 4 câu; hashtag. |
| Facebook Reels (page) | Caption dài hơn, liệt kê ý chính; hashtag. |
| Instagram Reels | Caption ngắn, hashtag cuối. |
| Facebook cá nhân | Giọng gần gũi như anh kể với bạn bè, ít hashtag. |

- Có kịch bản của Ngọc Anh: dùng mô tả trong kịch bản, chỉ chỉnh cho đúng kênh.
- Mọi mô tả: lời kêu gọi khớp với video, dòng liên hệ, "Kênh chia sẻ kinh nghiệm cá nhân, không phải kênh chính thức của chủ đầu tư.", "Giọng đọc AI." nếu có.
- Giờ đăng gợi ý: theo `so-tay-bai-hoc.md` nếu đã có bài học về giờ; chưa có thì 19:00 đến 21:00 và ghi "gợi ý, chưa có số".

## 6. Tự soát theo `tu-soat.md`, ghi kết quả.

## Ghi ra `04-video/<mã lệnh>-goi-dang.md`
Bảng kỹ thuật · từng kênh một khối để chép · tên file ảnh bìa · tự soát · "Anh làm: ...".
