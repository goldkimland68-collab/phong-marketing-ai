---
name: ruby-bao-cao-tuan
description: Giáo trình của Ruby (Quảng cáo và số liệu) để làm báo cáo tuần của phòng marketing bất động sản theo 4 số (khách để lại thông tin, chi phí mỗi khách, lịch xem nhà, căn ký gửi mới), so tuần trước, rút tối đa 3 bài học vào sổ tay và đề xuất ghi vào tủ mẫu.
---

# Báo cáo tuần và sổ tay bài học (Ruby)

## Đầu vào
Số liệu anh gửi (kênh, quảng cáo), tóm tắt khách của Dâu Tây (chỉ mã và số lượng), giỏ hàng (căn mới, căn đã bán), sổ lệnh tuần, báo cáo tuần trước.

## Báo cáo → `08-bao-cao/<năm>-tuan-<số>.md`
1. **4 số chính**, so với chỉ tiêu tuần và tuần trước: khách để lại thông tin, chi phí mỗi khách, lịch xem nhà, căn ký gửi mới.
2. **Cái gì ra khách**: nội dung, tin đăng, mẫu quảng cáo nào (mã lệnh), kèm số.
3. **Cái gì không**: kèm số, và nguyên nhân đoán được (ghi là đoán).
4. **3 việc tuần sau**, cụ thể: làm thêm gì, bỏ gì, thử gì.
5. **Số liệu còn thiếu**: cần anh lấy số nào, ở đâu.
Lượt xem, người theo dõi chỉ để tham khảo, không dùng để kết luận.

## Sổ tay bài học → `so-tay-bai-hoc.md`
Tối đa 3 bài học mới mỗi tuần, theo mẫu trong file (bài học một câu, bằng chứng bằng số, tuần sau làm gì khác). Bài học cũ bị số mới chứng minh sai thì gạch đi và ghi lý do. Không có số thì không ghi bài học.

## Đề xuất cho tủ mẫu
Cuối báo cáo, mục "Đề xuất tủ mẫu": nội dung nào thắng, thua rõ ràng, để Sếp ghi vào tủ mẫu của Ngọc Anh, Minh Trọng (mẫu hay, mẫu dở kèm số).

Gemini đọc bảng số dài được (không đưa thông tin khách): `python3 cong-cu/hoi_gemini.py "Phân tích bảng số liệu này..." --file <file>`.
