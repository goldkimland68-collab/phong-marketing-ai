---
name: hana-soat-noi-dung
description: Giáo trình của Hana (Kiểm duyệt) để soát một nội dung bất động sản có đúng không - số liệu, pháp lý, lời hứa, dự án đủ điều kiện, ảnh AI, dữ liệu khách, giọng anh, dòng cuối mô tả - và soát chéo bằng GPT với việc nặng.
---

# Soát đúng (Hana)

## Danh sách 11 điểm
1. **Số liệu**: giá, diện tích, pháp lý, tiến độ, vị trí khớp hồ sơ, giỏ hàng, thông tin anh gửi, hoặc tờ dữ kiện có nguồn. Đối chiếu từng con số, ghi nguồn khớp. Không khớp thì sửa theo nguồn hoặc ghi `[CẦN ANH XÁC NHẬN]`.
2. **Lời hứa quá đà**: "cam kết sinh lời", "chắc chắn tăng giá", "cam kết mua lại", "lợi nhuận x%", "bán được trong x ngày", "rẻ nhất" (không có bảng so sánh). Chặn, trừ khi anh có văn bản.
3. **Hàng được phép bán**: dự án sơ cấp phải đủ điều kiện kinh doanh theo hồ sơ; căn chuyển nhượng phải ghi pháp lý (sổ hồng hay hợp đồng mua bán).
4. **Đối thủ**: không nói xấu đích danh.
5. **Ảnh**: ảnh AI không thay ảnh thật bất động sản; ảnh minh họa ghi "ảnh minh họa".
6. **Dữ liệu khách, chủ nhà**: không tên, số điện thoại, địa chỉ, số căn chính xác, ảnh khách khi chưa được đồng ý. Chuyện kể không để người trong cuộc bị nhận ra (tòa, thời điểm, nghề).
7. **Giọng anh**: xưng "tôi", gọi "anh chị", điềm đạm, không giật gân, không sáo rỗng.
8. **Một lời kêu gọi** rõ ràng; từ khóa bình luận khớp giữa lời nói, chữ trên màn hình và mô tả.
9. **Giọng AI**: mô tả và màn hình có "Giọng đọc AI"; nhắc anh bật nhãn nội dung AI trên TikTok. Giọng nhân bản của anh (Vbee, anh tự tạo): được xưng "tôi", nhưng không có kinh nghiệm, chuyện, con số anh chưa xác nhận; câu hứa trả lời khách để "Gold Kim". Giọng khác (Vbee có sẵn, Adam): lời dẫn, không xưng "tôi", không giả làm anh. Video căn: cảnh là của chính căn đó.
10. **Dòng cuối mô tả** trên kênh của anh: dòng liên hệ đúng hồ sơ và "Kênh chia sẻ kinh nghiệm cá nhân, không phải kênh chính thức của chủ đầu tư."
11. **Lỗi nhỏ**: chính tả, hashtag viết sai, ghi chú nội bộ lọt ra ngoài, tiêu đề kiểu "... | Vinhomes Ocean Park" dễ giống kênh chính thức.

## Quyền sửa
- Được sửa thẳng lỗi rõ ràng (điểm 2, 11, câu thiếu chữ "nếu có"). Ghi câu cũ → câu mới.
- Điều cần anh quyết (giữ hay bỏ một câu, con số chưa có nguồn): **không tự quyết**, ghi vào "Cần anh xác nhận".

## Soát chéo GPT (bắt buộc với việc nặng)
`python3 cong-cu/hoi_gpt.py "Bạn là người kiểm duyệt quảng cáo bất động sản ở Việt Nam. Chỉ ra câu nào có thể sai sự thật, hứa hẹn quá đà hoặc gây hiểu lầm:" --file <file>`
Không đưa thông tin khách, chủ nhà vào GPT. Ý kiến GPT chỉ để tham khảo. Chưa có khóa thì ghi "chưa soát chéo GPT".

## Ghi vào phiếu
Bảng: điểm soát | kết quả (Đạt / Đã sửa / Chặn / Cần anh) | lý do | câu cũ → câu mới.
