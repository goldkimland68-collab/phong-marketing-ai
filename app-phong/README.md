# App Phòng Marketing

Link (chỉ anh xem): https://claude.ai/artifact/JMZnSCfh9fakKEB88C2uQJ

- `index.html`, `app.js`: giao diện và cách chạy lệnh (Sếp chia bước → từng người làm → Hana soát → anh duyệt).
- `phong3d.js`: phòng 3D (Three.js r128 để sẵn trong `lib/`, tải tại chỗ; không được mới thử cdnjs, jsdelivr). Ai đang làm thì có vòng sáng, gõ phím, nhãn hiện chữ đang viết; việc chuyển người thì tờ giấy bay giữa hai bàn; việc chờ anh thì giấy bay về bàn cam của anh.
- Bảng "Nhân sự và kỹ năng" ngay dưới phòng (trong `app.js`, hàm `veKN`): mỗi người tên, vị trí, trạng thái và đủ kỹ năng; kỹ năng đang dùng sáng màu; bấm một kỹ năng là mở khung giao thẳng việc cho người đó với kỹ năng ấy.
- `phong2d.js`: sơ đồ vẽ nổi (SVG), cùng bố trí và trạng thái như bản 3D. Máy không chạy được 3D thì app tự hiện sơ đồ này. Nút "3D / Sơ đồ / Danh sách" lưu lựa chọn trên máy.
- Mỗi lần mở, app ghi máy đó vẽ được kiểu nào và có gọi được nhân viên không vào `may/<mã máy>` trong dữ liệu app (kiểu vẽ, lý do, `nhanVien`, cỡ màn hình, trình duyệt), để phòng biết mà sửa.
- Việc chạy ngay trên máy đang mở app (điện thoại cũng được, không cần bật máy tính). Khi phòng đang làm, app xin giữ màn hình sáng nếu máy cho phép; tắt màn hình hoặc chuyển ứng dụng thì việc dừng, mở lại bấm "Chạy tiếp", bước đã xong được giữ.
- `kien-thuc/`: bản chép hồ sơ việc, giáo trình, tủ mẫu, hồ sơ công ty, giỏ hàng, sổ lệnh; từ 22/12 thêm `chung/phim-mau.md` (phim mẫu đã mổ xẻ) và `chung/phim-seri.md` (hồ sơ seri, khung tháng, tập mới nhất của từng seri trong `10-phim/`) cho lệnh PHIM. Không đưa lên GitHub; tạo lại bằng `python3 cong-cu/dong_bo_app.py`.
- Cập nhật app: chạy lệnh đồng bộ, rồi đưa `index.html`, `app.js`, `phong3d.js`, `phong2d.js`, `lib/` và các file `kien-thuc/` lên lại trang có mã `8c8a6fa2-e3b6-4406-8602-5c2245781b8f`.
- Dữ liệu lệnh nằm trong app (`lenh/`, `kq/`, `dan/`), không nằm trong kho. Cách phòng máy đọc và trả kết quả: xem mục "App Phòng Marketing" trong `CLAUDE.md`.
