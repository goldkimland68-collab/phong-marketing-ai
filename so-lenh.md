# Sổ lệnh

Mỗi việc anh giao là một lệnh, có mã (L01, L02...). Anh hỏi "L05 tới đâu rồi" hoặc "Tình hình lệnh" là Trưởng phòng trả lời theo sổ này.

- **Mức**: Nhẹ (1 người, tự soát) · Vừa (người làm + Kiểm duyệt) · Nặng (Săn tin + người làm + Kiểm duyệt + GPT soát chéo).
- **Trạng thái**: Mới · Đang làm · Chờ anh (ghi anh cần làm gì) · Xong · Hủy.
- **Kết quả**: đường dẫn file, để trong dấu \`...\`. Không ghi tên, số điện thoại khách, chỉ mã khách.
- Lệnh mới thêm xuống cuối bảng. Ngày ghi đủ ngày/tháng/năm.

| Mã | Ngày giao | Lệnh | Mức | Các bước | Trạng thái | Kết quả |
|---|---|---|---|---|---|---|
| L01 | 17/12/2026 | HỌP TUẦN 51: 3 kịch bản video cho anh quay | Nặng | Săn tin ✓ → Kế hoạch kênh ✓ → Nội dung ✓ → Kiểm duyệt 2 lượt ✓ → **Anh quay** | Đổi sang L05: anh tạm chưa quay, dùng giọng Adam (18/12) | `02-kenh-tgd/2026-tuan-51.md`, `03-kich-ban/2026-tuan-51-video-1.md`, `03-kich-ban/2026-tuan-51-video-2.md`, `03-kich-ban/2026-tuan-51-video-3.md`, `05-da-duyet/2026-tuan-51-kiem-duyet.md` |
| L02 | 17/12/2026 | LÀM: bài Facebook về tín dụng, hạn mức | Nặng | Săn tin ✓ → Nội dung ✓ → Kiểm duyệt ✓ (chưa soát chéo GPT) → **Anh duyệt** | Chờ anh: duyệt bài | `01-thi-truong/2026-tuan-51-tin-dung.md`, `03-kich-ban/2026-tuan-51-bai-tin-dung.md`, `05-da-duyet/2026-tuan-51-kiem-duyet-bai-tin-dung.md` |
| L03 | 17/12/2026 | Sắp lại phòng: 6 vị trí và Kiểm duyệt, bảng lệnh, sổ lệnh, bỏ phòng 3D | Nhẹ | Trưởng phòng ✓ | Xong | `CLAUDE.md`, `so-lenh.md`, `tu-soat.md` |
| L04 | 18/12/2026 | Đặt tên 7 người, mỗi người kỹ năng riêng không chồng chéo; viết 22 giáo trình kỹ năng; lập tủ mẫu huấn luyện, giỏ hàng, ngân hàng câu hỏi khách | Nhẹ | Sếp Thành Vic ✓ | Xong | `CLAUDE.md`, `tu-mau/README.md`, `gio-hang/README.md`, `01-thi-truong/cau-hoi-khach.md` |
| L05 | 18/12/2026 | LÀM: 3 video tuần 51 bằng giọng AI Adam v4 (như Xưởng Video Goldkim, qua JSON2Video của anh), anh tạm chưa quay (video chữ động, không có mặt anh) | Vừa | Ngọc Anh lời đọc ✓ → Hana ✓ (19, 18, 18/25) → Giọng Adam ✓ → Dựng ✓ → Hana ✓ → **Anh bác: Adam đọc ra tiếng nước ngoài** → Thử giọng Việt Nam Minh → Anh chọn Adam v4 như trợ lý edit ✓ → Tạo giọng Adam v4 ✓ → Anh nghe giọng ✓ (video 2, 3 ổn) → Minh Trọng dựng lại ✓ → Hana ✓ → Anh duyệt ✓ (18/12) → Gói đăng ✓ → **Anh bấm đăng** (video 1 18/12, video 2 21/12, video 3 24/12, 20:00) | Chờ anh: bấm đăng video 1 tối 18/12 | `03-kich-ban/L05-video-1-giong-ai.md`, `03-kich-ban/L05-video-2-giong-ai.md`, `03-kich-ban/L05-video-3-giong-ai.md`, `05-da-duyet/L05-kiem-duyet.md`, `04-video/L05-dung-video.md`, `04-video/L05-goi-dang.md` |
| L06 | 19/12/2026 | App Phòng Marketing: anh giao việc cho từng người trong app, nhân viên làm ngay trong app (bằng Claude trên tài khoản của anh), anh xem họ làm, duyệt hoặc sửa | Vừa | Sếp thiết kế ✓ → Dựng app ✓ → Thử trọn một lệnh (giả lập) ✓ → Phòng 3D trong app (anh giao 19/12) ✓ → Sơ đồ dự phòng cho máy không chạy 3D, thư viện 3D để tại chỗ ✓ → Bảng nhân sự và kỹ năng dưới phòng ✓ → Rê chuột vào tên, kỹ năng hiện thẻ giải thích ✓ → **Anh dùng thử** | Chờ anh: mở app, giao lệnh đầu tiên. Từ L07 lệnh giao trong app được ghi trong app | `app-phong/`, link: https://claude.ai/artifact/JMZnSCfh9fakKEB88C2uQJ |
| L07 | 19/12/2026 | LÀM (giao trong app): bài "Đời người qua 3 lần giác ngộ" cho page công ty, xưng tôi, bài thuần | Vừa | Anh trả lời câu hỏi ✓ → Ngọc Anh viết ✓ → Hana trả về 14/25 ✓ → Viết lại ✓ → Hana trả về 18/25 ✓ → Viết lại ✓ → Hana 18/25 ✓ → **Anh duyệt** | Chờ anh: gửi chuyện thật hoặc chốt bản hiện tại, trả lời 7 câu trong phiếu, bấm Duyệt | Trong app, lệnh L07 |
