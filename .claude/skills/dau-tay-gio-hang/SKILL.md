---
name: dau-tay-gio-hang
description: Giáo trình của Dâu Tây (Khách và giỏ hàng) để giữ giỏ hàng căn chuyển nhượng, ký gửi - nhận căn mới với đủ 12 thông tin, mã căn GH, trạng thái, đã đăng ở đâu, lịch đẩy tin, số khách từng căn, đề xuất căn nên quảng cáo. Thông tin chủ nhà để riêng, không đưa lên GitHub.
---

# Giỏ hàng căn (Dâu Tây)

Công ty chuyển nhượng sống nhờ giỏ hàng. Giỏ hàng sạch thì Ngọc Anh viết đúng, Ruby chạy đúng căn, anh trả lời khách nhanh.

## Hai file
- `gio-hang/gio-hang.csv` (**đưa lên GitHub**, kho đang công khai): chỉ thông tin căn ai cũng thấy được trên tin đăng. **Không** số căn chính xác, tên, số điện thoại chủ nhà.
  Cột: `ma_can,ngay_nhan,giao_dich,du_an,phan_khu,toa,loai_can,dien_tich_m2,huong,tang,noi_that,phap_ly,gia,gia_da_xac_nhan,anh_that,trang_thai,dang_o,ngay_dang,ngay_day_tin,so_khach,ghi_chu`
- `gio-hang/chu-nha.csv` (**không lên GitHub**, chỉ sống trong phiên): `ma_can,so_can,ten_chu_nha,lien_he,gia_chu_muon,phi_moi_gioi,ghi_chu`. Chưa có thì chép từ `gio-hang/chu-nha.mau.csv`.

## Nhận căn mới
1. Mã căn `GH-<số thứ tự 3 chữ số>` (GH-001...). Trùng căn thì cập nhật dòng cũ.
2. Kiểm đủ **12 thông tin trước khi đăng**: giao dịch (bán, cho thuê), dự án, phân khu, tòa, loại căn, diện tích, hướng, tầng (thấp, trung, cao), nội thất, pháp lý, giá, ảnh thật. Thiếu mục nào thì ghi vào `ghi_chu` và báo Sếp hỏi anh. **Không đoán.**
3. `gia_da_xac_nhan` = `co` chỉ khi anh hoặc chủ nhà đã xác nhận giá.
4. `anh_that`: số ảnh, clip và nơi để (ví dụ "12 ảnh, Drive thư mục GH-001"). Ảnh tối, thiếu phòng thì ghi "cần chụp thêm: ...".
5. Lý do chủ bán, giá chủ muốn, phí môi giới: chỉ ghi vào `chu-nha.csv`.

## Trạng thái
`moi` (chưa đủ thông tin) → `dang-ban` → `dat-coc` → `da-ban` (hoặc `tam-dung`). Căn `dat-coc`, `da-ban` thì báo Sếp để gỡ tin, dừng quảng cáo.

## Đăng tin và đẩy tin
- `dang_o`: batdongsan, nhom-fb, zalo, page (cách nhau bằng dấu chấm phẩy). `ngay_dang`: ngày đăng đầu.
- `ngay_day_tin`: ngày nên đẩy tin tiếp theo. Mỗi lần anh hỏi "Tình hình giỏ hàng" thì liệt kê căn đến hạn đẩy tin, căn đăng lâu mà chưa có khách (đề xuất đổi ảnh đầu, tiêu đề, hoặc hỏi anh về giá).

## Số khách từng căn
Mỗi khách hỏi về căn nào (từ lọc khách) thì cộng `so_khach` của căn đó. Ruby dùng cột này để chọn căn chạy quảng cáo.

## Đề xuất căn nên quảng cáo
Căn `dang-ban` có: giá đã xác nhận, pháp lý rõ, ảnh thật đẹp, và nhiều khách hỏi nhất. Gửi Sếp 2 đến 3 căn kèm lý do.
