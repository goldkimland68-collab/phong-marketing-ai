---
name: minh-trong-dung-video
description: Giáo trình của Minh Trọng (Edit) để dựng video thô Tổng giám đốc quay trước camera thành clip dọc 9:16 có chữ động, phụ đề từng chữ, cắt vấp, theo kịch bản. Dùng cho lệnh DỰNG.
---

# Dựng video anh quay (Minh Trọng)

## Đầu vào
- Video thô (file trong phiên, hoặc link Drive: tải theo giáo trình gói đăng).
- Kịch bản tương ứng trong `03-kich-ban/` (chữ trên màn hình, từ khóa cần nhấn).

## Các bước
1. **Xem trước**: `ffprobe` lấy khổ, độ dài, có tiếng không. Video ngang thì báo Sếp (hỏi anh có muốn cắt khung dọc không, vì có thể mất mặt anh ở mép).
2. **Dựng bằng skill `edit-video-bds-kinetic`** (chữ 3D, phụ đề từng chữ, popup, zoom, whoosh). Chưa có skill trong phiên thì báo Sếp, không tự làm kiểu khác.
3. **Cắt**: chỗ vấp, nói lại, khoảng lặng dài. **Không cắt làm đổi ý anh nói**, không thêm lời anh không nói.
4. **Chữ trên màn hình**: đúng các dòng trong kịch bản, đúng lúc anh nói tới. Chữ không nằm ở mép dưới và mép phải (nơi nút bấm của TikTok, Reels che mất).
5. **Phụ đề**: kiểm tra chính tả tên riêng (Ocean Park, GOLDKIM, tên phân khu), con số.
6. **Xuất**: dọc 9:16, 1080×1920 nếu nguồn cho phép.
7. **Xem lại cả video một lượt** (trích vài khung hình bằng `ffmpeg -ss <giây> -frames:v 1`): chữ có che mặt anh không, phụ đề khớp lời không.

## Ghi ra `04-video/<mã lệnh>-<tên-ngắn>.md`
Tên file, độ dài, kịch bản gốc, chỗ đã cắt, **chỗ anh nên quay lại** (nói vấp nhiều, ánh sáng, tiếng ồn) và lý do.
