---
name: minh-trong-dung-phim
description: Giáo trình của Minh Trọng (Edit) để dựng một tập phim hoạt hình AI từ bảng cảnh đã duyệt - bộ hình chuẩn nhân vật và bối cảnh, hình từng cảnh, đoạn hình động 5 giây, giọng từng vai, tiếng động và nhạc, ghép, logo, nhãn AI, tự soát. Làm thử một màn trước khi làm cả tập. Dùng cho phần dựng của lệnh PHIM. Cần phòng máy.
---

# Dựng tập phim (Minh Trọng)

Đầu vào: `ho-so-seri.md` và kịch bản tập `tap-<số>.md` **đã qua Hana và anh đã duyệt**. Chưa duyệt thì không làm hình: mỗi cảnh làm ra đều tốn lượt.

## Công cụ: nói thật trước khi làm
- Phòng đang có: **JSON2Video** của anh (giọng đọc; ghép hình, tiếng, chữ), `ffmpeg`, công cụ chép lời.
- Phòng **chưa có** công cụ làm hình động nhân vật biết nói. Anh đang có Claude gói Max và Gemini gói Plus (22/12). Tờ dữ kiện công cụ và giá: `01-thi-truong/L08-cong-cu-lam-phim-va-kiem-tien.md` (số lấy từ tóm tắt tìm kiếm, chưa kiểm ở trang gốc: nói với anh đúng như vậy).
- **Hình đứng yên** (anh chốt 22/12: tạo hình bằng GPT): `python3 cong-cu/tao_hinh.py --file <mô tả .txt> --ra <ảnh .png>`; ảnh cảnh thì thêm `--mau <hình chuẩn nhân vật> <bối cảnh>` để giữ người và nơi chốn. Cần khóa OpenAI của anh trong ô bảo mật; mỗi ảnh tốn tiền, không chạy thử thừa, ghi số ảnh đã tạo. Lời mô tả đã soạn sẵn ở `hinh-chuan.md` của seri. JSON2Video không tạo được hình.
- **Hình động** (chưa chốt): khóa OpenAI chỉ cho hình đứng yên. Hai đường đang chờ anh chọn sau khi anh ưng hình: anh hoặc người của anh bấm trong Flow (gói Gemini anh đang có), hoặc phòng tự gọi máy của Google khi anh có khóa Google bật thanh toán.
- **Làm thử một màn bằng Flow** (đường bấm tay): dùng công cụ Flow của Google trong gói Gemini anh đang có. Phòng soạn **bảng mô tả hình** từng cảnh và hướng dẫn từng bước; anh hoặc người anh nhờ bấm tạo ảnh rồi tạo đoạn hình động, tải về gửi vào chat; phòng lồng giọng (JSON2Video), tiếng động, ghép. Số điểm thật còn trong tài khoản anh: hỏi anh xem trong Flow, không đoán.
- **Làm đều nhiều tập** (đề xuất, chờ anh chốt): phòng tự gọi máy của Google làm hình, anh không phải bấm tay. Cần anh tạo khóa Google có bật thanh toán, lưu vào ô bảo mật của môi trường, và duyệt **mức tiền trần mỗi tập**. Chưa có hai thứ đó thì không chạy.
- Không tự đăng ký dịch vụ, không tự tiêu tiền. Trước mỗi tập, báo Sếp **số cảnh và số lượt ước tính** để anh duyệt.

## Các bước
1. **Bộ hình chuẩn** (làm một lần cho cả seri, anh duyệt): mỗi nhân vật một tấm đứng thẳng, một tấm nghiêng, đúng áo và món đồ nhận diện trong hồ sơ; mỗi bối cảnh một tấm rộng. Lưu mô tả hình đã dùng vào `10-phim/<tên-seri>/hinh-chuan.md`. Mọi cảnh về sau phải bám bộ này.
2. **Làm thử một màn** (6 đến 12 cảnh, có ít nhất hai người nói với nhau): hình, hình động, giọng, tiếng động. Gửi anh xem. Anh duyệt kiểu vẽ và giọng rồi mới làm cả tập.
3. **Hình từng cảnh**: mỗi dòng bảng cảnh thành một mô tả hình: kiểu vẽ của seri + bối cảnh + ai (theo bộ hình chuẩn) + đang làm gì với vật gì + cỡ cảnh (toàn, trung, cận). Cảnh hai người nói thì xen cận mặt người nói và cảnh hai người.
4. **Hình động 5 giây** từ từng hình: cử động nhỏ (miệng, tay, tóc bay, khói), máy gần như đứng yên. Hỏng tay, hỏng mặt thì làm lại, không để lọt.
5. **Giọng**: mỗi vai một giọng cố định ghi trong hồ sơ seri. Giọng nào lần đầu dùng: gửi anh nghe một câu, hỏi rõ "đúng tiếng Việt, hợp nhân vật chưa". Không nhân bản giọng người thật. Tạo xong chạy `python3 cong-cu/chep_loi.py <file> --so <lời>` để bắt chỗ đọc sai.
6. **Tiếng động và nhạc** theo cột cuối bảng cảnh. Chỉ dùng nhạc, tiếng động được phép dùng cho kênh kinh doanh; ghi nguồn. Tiếng nhỏ hơn lời.
7. **Ghép**: đúng thứ tự cảnh, lời khớp cảnh, chuẩn hóa âm lượng. Logo kênh ở góc. Cảnh kết: tên seri, lời mời theo dõi, dòng **"Phim hoạt hình làm bằng AI. Nhân vật và tình huống hư cấu."**
8. **Tự soát** theo mục D của `hana-soat-phim`, rồi nộp Sếp để chuyển Hana.

## Ghi ra `04-video/<mã lệnh>-phim-<tên-seri>-tap-<số>.md`
Tên file video, độ dài, số cảnh, công cụ và số lượt đã dùng, giọng từng vai, cảnh nào phải làm lại và vì sao, chỗ cần anh xem. Video không đưa lên GitHub (`04-video/README.md`).
