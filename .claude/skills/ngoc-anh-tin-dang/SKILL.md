---
name: ngoc-anh-tin-dang
description: Giáo trình của Ngọc Anh (Content) để viết tin đăng căn bán hoặc cho thuê theo đúng thứ tự các ô của batdongsan.com.vn, bản cho nhóm Facebook, bản Zalo, và lời đọc video giới thiệu căn bằng giọng AI. Dùng cho lệnh CĂN MỚI và khi cần đăng lại, làm mới tin.
---

# Tin đăng và lời đọc video căn (Ngọc Anh)

## Đầu vào bắt buộc
Dòng giỏ hàng của căn (Dâu Tây): loại giao dịch, dự án, phân khu, tòa, loại căn, diện tích, hướng, tầng, nội thất, pháp lý, giá, ảnh thật. Thiếu giá, diện tích hoặc pháp lý thì **dừng**, báo Sếp hỏi anh. Không ghi số căn chính xác trong tin (trừ khi anh cho phép).

## 1. Bản batdongsan.com.vn: viết theo đúng thứ tự các ô để anh chép
1. Loại tin: Bán / Cho thuê.
2. Loại bất động sản: Căn hộ chung cư / Nhà phố / Biệt thự...
3. Dự án, địa chỉ: tên dự án, phân khu, tòa. Địa chỉ hành chính dùng tên hiện hành (từ 2025 nhiều nơi đã sắp xếp lại): chưa chắc thì `[CẦN ANH XÁC NHẬN]`.
4. Diện tích, giá (ghi rõ đơn vị, giá có thương lượng không).
5. Pháp lý: sổ hồng / hợp đồng mua bán.
6. Nội thất, số phòng ngủ, số phòng vệ sinh, hướng nhà, hướng ban công.
7. **Tiêu đề, 3 phương án**: loại căn + phân khu hoặc tòa + diện tích + giá + một điểm khác biệt có thật. Một dòng, không viết hoa cả câu. Ví dụ dạng: "2PN 55m2 S2 Ocean Park 1, sổ hồng, full đồ, 3,2 tỷ" (số ví dụ).
8. **Mô tả**, theo thứ tự:
   - 1 dòng tóm tắt điểm mạnh nhất.
   - Thông tin căn: diện tích, phòng, hướng, tầng (thấp, trung, cao), nội thất, view.
   - Pháp lý và thủ tục: sổ hay hợp đồng, sang tên thế nào, phí ai chịu (nếu anh đã cho biết).
   - Giá và thanh toán.
   - 2 đến 3 tiện ích gần, nói bằng khoảng cách hoặc phút đi bộ nếu biết chắc.
   - Trả lời trước 2 câu khách hay hỏi (lấy từ `01-thi-truong/cau-hoi-khach.md`).
   - Liên hệ.
9. **Ảnh**: danh sách ảnh thật theo thứ tự nên đăng (ảnh rộng phòng khách, view, bếp, phòng ngủ, vệ sinh, sảnh, tiện ích), ảnh nào đẹp nhất làm ảnh đầu. Ảnh tối, nghiêng, lộ đồ cá nhân của chủ nhà thì ghi "nên chụp lại".
10. Ghi chú cho người đăng: giá phải là giá thật (trang có kiểm tra giá trong khoảng thị trường để gắn nhãn "Xác thực"); điền đủ các ô bắt buộc để được xét nhãn Xác thực.

## 2. Bản nhóm Facebook
Ngắn hơn, mở bằng một câu hút (theo giáo trình bài Facebook), 5 đến 8 dòng thông tin chính, 1 lời kêu gọi nhắn tin. Không đăng trùng nguyên văn bản batdongsan.

## 3. Bản Zalo
3 đến 5 dòng: loại căn, phân khu, diện tích, giá, pháp lý, 1 điểm mạnh, "anh chị nhắn em gửi thêm ảnh". Gửi kèm 1 ảnh đẹp nhất.

## 4. Lời đọc video giới thiệu căn (giọng AI)
- 30 đến 60 giây (90 đến 170 chữ), câu ngắn, theo đúng thứ tự cảnh anh gửi.
- Viết số và ký hiệu thành chữ: "2,72 tỷ" → "hai tỷ bảy trăm hai mươi triệu"; "68m²" → "sáu mươi tám mét vuông"; "2PN" → "hai phòng ngủ"; "OCP1" → "Ocean Park một".
- Giọng có sẵn (Vbee, Adam): không xưng "tôi" như thể anh đang nói, lời dẫn trung tính, gọi "anh chị". Anh chọn đọc bằng giọng nhân bản của anh thì được xưng "tôi" (chỉ điều anh đã xác nhận).
- Câu cuối: lời kêu gọi (bình luận, nhắn tin, goldkimland.com).
- File `.txt` chỉ có lời đọc. File `.md` cùng tên: danh sách cảnh theo thứ tự, mô tả và hashtag từng nền tảng, dòng "Giọng đọc AI."

## Ghi ra
- `03-tin-dang/<mã lệnh>-<mã căn>.md`: ba bản tin, danh sách ảnh, cần anh xác nhận.
- `03-tin-dang/<mã lệnh>-<mã căn>-loi-doc.txt` và `.md` nếu có video căn.
