---
name: ruby-toi-uu
description: Giáo trình của Ruby (Quảng cáo và số liệu) để đọc số liệu quảng cáo Facebook anh gửi (ảnh chụp, đã được Sếp chép thành số) và số khách từ tin đăng, rồi ra phiếu tối ưu - tắt gì, dồn tiền vào đâu, viết mẫu mới góc nào - mỗi đề xuất có lý do bằng số.
---

# Tối ưu khi có số liệu (Ruby)

## Đầu vào
- Số liệu Sếp chép từ ảnh chụp Trình quản lý quảng cáo: theo từng mẫu, từng nhóm: tiền đã tiêu, hiển thị, lượt nhấp, số tin nhắn hoặc biểu mẫu.
- Số khách thật Dâu Tây ghi (mã khách, nguồn, mức nóng ấm).
- Kế hoạch và luật theo dõi trong `09-quang-cao/<mã lệnh>-ke-hoach.md`.

## Các bước
1. **Bảng số** theo mẫu và nhóm: tiền, số khách, chi phí mỗi khách, số khách nóng.
2. **Áp luật theo dõi** của kế hoạch, từng dòng.
3. **Tìm nguyên nhân** khi kém: ít người nhấp (câu mở, ảnh yếu) khác với nhấp nhiều mà ít nhắn (giá, thông tin không khớp) khác với nhắn nhiều mà toàn khách lạnh (tệp sai, câu chào chưa lọc).
4. **Đề xuất**, mỗi dòng một việc và một lý do bằng số: tắt mẫu nào, dồn tiền sang đâu, giữ nguyên gì, cần Ngọc Anh viết mẫu mới theo góc nào.
5. **Số ít quá** để kết luận (ví dụ mỗi mẫu mới vài khách) thì nói thẳng "chưa đủ số, chạy thêm X ngày", không đổi vội.

## Tin đăng thường (không trả tiền quảng cáo)
Cùng cách: số khách theo từng căn, từng nơi đăng (batdongsan, nhóm, Zalo) từ cột `so_khach` của giỏ hàng. Căn nhiều khách hỏi là ứng viên chạy quảng cáo.

## Ghi ra `09-quang-cao/<mã lệnh>-toi-uu-<ngày>.md`
Bảng số · đề xuất · việc anh bấm (bật, tắt, đổi ngân sách bao nhiêu).
