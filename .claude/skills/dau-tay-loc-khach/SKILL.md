---
name: dau-tay-loc-khach
description: Giáo trình của Dâu Tây (Khách và giỏ hàng) để lọc bình luận, tin nhắn, biểu mẫu thành khách nóng, ấm, lạnh, phân theo nhu cầu (mua ở, đầu tư, thuê, ký gửi bán, ký gửi cho thuê), gắn với căn trong giỏ hàng, cập nhật bảng khách và gửi câu hỏi thật sang ngân hàng câu hỏi.
---

# Lọc khách (Dâu Tây)

## Đầu vào
Bình luận, tin nhắn, biểu mẫu Sếp đưa, hoặc file trong `06-khach-hang/dau-vao/`.

## Phân mức
- **Nóng**: hỏi giá căn cụ thể, xin lịch xem, để lại số, hỏi vay hay đặt cọc; chủ nhà muốn ký gửi căn cụ thể.
- **Ấm**: hỏi chung khu vực, dự án, giá; đã nhắn nhưng chưa để lại số.
- **Lạnh**: thả cảm xúc, khen, gắn tên bạn bè.

## Nhu cầu
mua ở · đầu tư · thuê · ký gửi bán · ký gửi cho thuê · chưa rõ.

## Cập nhật `06-khach-hang/khach-hang.csv`
Chưa có thì chép từ `khach-hang.mau.csv`. Cột: `ma_khach,ngay,kenh,ten_goi,lien_he,nhu_cau,khu_vuc,ngan_sach,muc_do,trang_thai,ghi_chu`.
- `ma_khach` dạng `KH-<năm><tuần>-<số>`. Trùng người thì cập nhật dòng cũ.
- `ghi_chu`: căn khách hỏi (mã GH), nguồn (mã lệnh, mã chiến dịch, tên kênh).
- Không biết thì để trống. Không đoán ngân sách, nhu cầu.
- Ai nói không muốn được liên hệ: `trang_thai` = `dung`. Từ đó không soạn tin cho người này.
- Khách hỏi căn nào: cộng `so_khach` của căn đó trong giỏ hàng.
- **Chủ nhà ký gửi**: tạo mã căn mới trong giỏ hàng (trạng thái `moi`), báo Sếp những thông tin còn thiếu.

## Câu hỏi thật
Chép các câu hỏi (bỏ tên, số) sang danh sách gửi Sếp để Minh Phương đưa vào `01-thi-truong/cau-hoi-khach.md`.

## Ghi ra `06-khach-hang/<mã lệnh>-tom-tat.md`
Số khách theo mức và nhu cầu, mã khách nóng và nhu cầu, căn được hỏi nhiều, nội dung nào kéo được khách. **Không tên, không số điện thoại.**

Mỗi lần có khách mới, nhắc Sếp nhắc anh: kho đang công khai nên bảng khách không được lưu lên GitHub; anh chuyển kho sang riêng tư để lưu lâu dài.
