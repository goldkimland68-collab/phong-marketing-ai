Lệnh: L05 · Người làm: Minh Trọng · Ngày: 18/12/2026 · Giọng: Adam v4 (bản dựng lại 18/12)

# L05: 3 video chữ động giọng AI, khổ dọc, không có mặt anh

> Bản hiện hành: dựng lại 18/12 trên giọng **Adam v4** (xem mục "Dựng lại trên giọng Adam v4 18/12" ở cuối). Các mục trên mô tả bản đầu dùng giọng Adam đời cũ, anh đã bác; độ dài, LUFS, mốc phụ đề và khung hình ở các mục đó không còn đúng.

Video không đưa lên GitHub (nằm trong thư mục tạm của phiên, Sếp gửi file cho anh). Giọng dùng nguyên 3 file đã duyệt `04-video/L05/giong-video-1..3.mp3`, không tạo lại giọng.

## Chung cho cả 3 video
- Khổ 1080×1920 (9:16), 30 khung/giây, H.264 + AAC.
- Âm lượng: giọng gốc ra khoảng -30 dB (mean -32,2 / -31,6 / -29,5 dB). Chuẩn hóa loudnorm 2 lượt về -14 LUFS (đo sau: -14,2 / -14,1 / -14,0 LUFS), đỉnh -1 dBTP.
- Bộ màu: nền chuyển màu xanh navy (#0B1B38 lên #17407A) có quầng sáng vàng rất nhẹ thở chậm; chữ trắng và vàng (#FFC83D). **Video 3 nền tông ấm** (tím than đậm xuống nâu #4E2C1C) theo ghi chú của Ngọc Anh, cùng chữ, cùng màu vàng.
- Kiểu chữ: Inter Black cho chữ lớn (giữa khung, nhảy ra theo câu), gạch vàng ngắn phía trên; từ khóa bình luận cỡ rất lớn màu vàng ở lời kêu gọi. Phụ đề từng chữ Inter ExtraBold, viền tối, ở khoảng 72% chiều cao khung (nửa dưới, cách mép dưới hơn 400 px, lệch trái mép phải khoảng 180 px); chữ đang đọc màu vàng, từ khóa **GIÁ / THUÊ / CĂN TỐT** và **GOLDKIM** viết hoa màu vàng.
- Chữ nhỏ "GIỌNG ĐỌC AI" cố định ở trên, suốt video. "goldkimland.com" nhỏ từ câu kêu gọi đến hết.
- Chữ trên màn hình chỉ lấy đúng bảng trong file `.md` (xuống dòng để vừa khung, không thêm chữ). Không nhạc nền, không ảnh.
- Mốc từng chữ: chạy bước `transcribe` của skill `edit-video-bds-kinetic` với `--script` là file `.txt` (máy không có nhận diện giọng nói nên bước này chỉ chia chữ theo nhịp). Bản chia thô lệch tới 2,4 giây so với giọng thật, nên em làm thêm một lượt căn lại: dùng các quãng lặng thật trong tiếng, khớp với dấu câu của lời đọc, kiểm tra tốc độ đọc từng đoạn (đều 15 đến 22 ký tự/giây). Khung hình kiểm tra nằm ở thư mục bên dưới.

## Video 1: Căn rẻ hơn thị trường? 3 bước kiểm tra
- File: `04-video/L05/L05-video-1.mp4` · 54,25 giây · 1080×1920 · -14,2 LUFS · bộ màu navy.
- Từ khóa: **GIÁ**.
- Phụ đề lệch: không thấy chỗ lệch rõ. Mốc từng chữ là ước lượng trong từng cụm giữa hai quãng lặng, sai số mỗi chữ cỡ ±0,15 giây.
- Khung hình đã xem (cuối, giữa, đoạn từ khóa): `/tmp/claude-0/s/394409414763/scratchpad/L05-khung/v1-*.png` (7 khung).

## Video 2: Cho thuê 7 triệu có bỏ túi 7 triệu?
- File: `04-video/L05/L05-video-2.mp4` · 47,25 giây · 1080×1920 · -14,1 LUFS · bộ màu navy.
- Từ khóa: **THUÊ**. "VÍ DỤ MINH HỌA" nằm sát dưới "7 TRIỆU/THÁNG" từ câu 1 đến hết câu 3. Câu 13 đến 15 hiện lại 5 khoản xếp chồng cỡ nhỏ.
- Phụ đề lệch: một chỗ chưa chắc, ở câu 16 "Anh chị tự tính trên | số thật của căn đang định mua" (khoảng 38,2 đến 41,1 giây). Giọng có quãng nghỉ 0,4 giây giữa câu, máy xếp ở sau chữ "trên"; chữ có thể lệch tới khoảng 0,3 giây quanh quãng nghỉ đó.
- Khung hình: `/tmp/claude-0/s/394409414763/scratchpad/L05-khung/v2-*.png` (8 khung).

## Video 3: Vì sao chủ chịu bán thấp hơn mặt bằng
- File: `04-video/L05/L05-video-3.mp4` · 42,23 giây · 1080×1920 · -14,0 LUFS · nền tông ấm.
- Từ khóa: **CĂN TỐT**. Dòng nhỏ "10 NĂM TRONG NGHỀ" hiện dưới "3 LÝ DO BÁN GẤP" (câu 3). Không có "VÍ DỤ MINH HỌA" vì video không có số ví dụ.
- Phụ đề (video đọc nhanh nhất): đã soát kỹ. Máy chia thô lệch tới 1,7 giây, bản căn lại đều nhịp 11 đến 22 ký tự/giây. Chỗ có thể lệch nhẹ (dưới 0,3 giây): các mốc "Một:", "Hai:", "Ba:" vì quãng nghỉ rất ngắn sau chữ số, và cụm "Chuyển việc, thêm con, cần tiền gấp".
- Khung hình: `/tmp/claude-0/s/394409414763/scratchpad/L05-khung/v3-*.png` (8 khung).

## Kết quả tự xem khung hình (3 video, 23 khung)
Không thấy chữ tràn khung, chữ đè nhau, lỗi dấu tiếng Việt hay chữ sai. Lần xem đầu có dấu mũ của "CĂN TỐT" và "GIÁ" chạm dòng "NHẮN TIN:" / "BÌNH LUẬN:" phía trên; em đã giãn dòng và dựng lại. Phụ đề viết GOLDKIM, GIÁ, THUÊ, CĂN TỐT đúng. Chưa nghe lại bằng tai (máy không nghe được): anh nghe lần cuối khi duyệt.

## Cần anh gửi thêm
- Clip hoặc ảnh thật Ocean Park (mặt tiền, tiện ích, hành lang, view) nếu anh muốn có nền hình mờ phía sau chữ cho 3 giây đầu. Hiện nền màu trơn.
- Anh xác nhận chữ "10 NĂM TRONG NGHỀ" (video 3) và câu "mười năm trong nghề" (video 1, 3) còn dùng, vì video không có mặt anh (đã ghi trong phiếu của Ngọc Anh).
- Khi đăng: bật nhãn nội dung AI trên TikTok, Facebook, YouTube; mô tả có dòng "Giọng đọc AI".

## Sửa theo Hana 18/12
- Hai dòng chữ lớn đã giãn xa hơn (tính cả dấu tiếng Việt viết hoa), áp dụng cho mọi khung của cả 3 video, không chỉ 7 khung Hana nêu.
- Chữ lớn thu lại tối đa 800 px bề rộng, căn giữa, nên cách mép phải ít nhất 140 px (trước đó 88 đến 106 px). Phụ đề giữ nguyên.
- Dựng lại cả 3 video bằng đúng 3 file giọng cũ, tên file giữ nguyên, độ dài và âm lượng không đổi (54,25 / 47,25 / 42,23 giây).
- 7 khung đã xem lại bằng mắt: `/tmp/claude-0/s/394409414763/scratchpad/L05-khung-sua/` (v3 1,5 giây; v3 38 giây; v2 40; v2 14; v2 7; v1 10,5; v3 11). Dấu chồng không còn chạm dòng trên, "NHẮN TIN:" và "CĂN TỐT" đọc rõ.

## Dựng lại trên giọng Adam v4 18/12
Giọng: Adam v4 (đúng cài đặt trợ lý Xưởng Video Goldkim, tốc độ 1,25), 3 file cũ tên cũ trong `04-video/L05/`, không tạo lại giọng. Anh nghe video 2 và 3 "oke"; video 1 chưa nghe riêng, dựng luôn vì cùng giọng. Kiểu dựng giữ nguyên bản Hana đã duyệt (1080×1920, 30 khung/giây, navy; video 3 tông ấm; chữ lớn tối đa 800 px, cách mép phải ít nhất 140 px; dòng chữ lớn đã giãn). Chữ không đổi. Âm lượng: giọng ra khoảng -18 LUFS, tăng về -14 LUFS, đỉnh khoảng -3 dBFS (dưới -1 dBTP).

| Video | File | Độ dài | LUFS |
|---|---|---|---|
| 1 | `04-video/L05/L05-video-1.mp4` | 39,40 giây | -14,0 |
| 2 | `04-video/L05/L05-video-2.mp4` | 38,66 giây | -14,0 |
| 3 | `04-video/L05/L05-video-3.mp4` | 39,25 giây | -14,1 |

Mốc từng chữ làm lại từ đầu (transcribe `--script`, rồi căn lại theo quãng lặng thật và dấu câu). Giọng v4 đọc nhanh hơn (trung bình khoảng 23 ký tự/giây, bản cũ khoảng 17), nên sai số mỗi chữ cỡ ±0,1 giây. Chỗ phụ đề có thể lệch nhẹ (tới khoảng 0,2 giây), vì đoạn rất ngắn hoặc tốc độ chữ lệch so với hai đoạn bên cạnh:
- Video 1: "Tổng giám đốc Gold Kim, | mười năm trong nghề" (7,1 đến 9,0 giây); "hướng không đẹp, hoặc chưa có nội thất" (20,9 đến 22,3 giây, đọc nhanh).
- Video 2: các nhịp liệt kê ngắn "Một:", "Hai:", "Ba:", "Bốn:", "Năm:" (quãng nghỉ sau số rất ngắn, đoạn "Ba:" 14,9 đến 15,2 giây rõ nhất); "Điều hòa, máy giặt, sơn tường" (16,7 đến 18,4 giây); "không phải giá thuê thật" (6,2 đến 7,0 giây, đọc nhanh).
- Video 3: "Một:", "Hai:", "Ba:" (đặc biệt "Ba:" 18,8 đến 19,1 giây); "Chuyển việc, thêm con" (20,6 đến 21,7 giây).
Chưa nghe lại bằng tai (máy không nghe được).

Khung hình đã xem (8 + 8 + 7 khung: mở, đoạn chữ dày, đoạn từ khóa, cuối): `/tmp/claude-0/s/394409414763/scratchpad/L05-khung-v4/` (`v1-*.png`, `v2-*.png`, `v3-*.png`). Không thấy chữ tràn khung, chữ đè nhau, dấu chạm dòng trên, lỗi dấu tiếng Việt hay chữ sai; GOLDKIM, GIÁ, THUÊ, CĂN TỐT đúng.
