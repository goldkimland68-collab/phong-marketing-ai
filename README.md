# Phòng Marketing AI

Phòng marketing của công ty bất động sản, gồm 1 trưởng phòng và 9 nhân viên AI, mỗi người một việc. Hai mục tiêu:

1. Xây kênh cá nhân cho anh trong vai Tổng giám đốc.
2. Tìm khách mua, thuê bất động sản.

Sơ đồ 3D của phòng: `phong-3d/index.html`.

## Mở phòng ở bất kỳ máy nào

1. Vào **claude.ai/code** (hoặc app Claude, mục Code), đăng nhập cùng tài khoản.
2. Tạo phiên mới, chọn kho **phong-marketing-ai** và môi trường **phong-marketing-ai**.
3. Nhắn cho Trưởng phòng, ví dụ "Họp đầu tuần".

Không cần cài gì trên máy. Mọi thứ nằm trong kho này. Cuối mỗi lần làm việc, Trưởng phòng tự lưu (commit và push) lên GitHub.

## Câu lệnh hay dùng

| Anh nhắn | Phòng làm |
|---|---|
| Họp đầu tuần | Nghiên cứu, lên kế hoạch, viết kịch bản và tin đăng, gửi kịch bản cho anh |
| Anh quay xong rồi (kèm video) | Dựng video, kiểm duyệt, trình anh duyệt |
| Duyệt / Sửa ... | Ghi quyết định, chuyển bước tiếp |
| Có khách mới: ... (dán bình luận, tin nhắn) | Lọc khách, soạn tin chăm sóc |
| Làm video giới thiệu căn ... (kèm thông tin, clip hoặc ảnh thật) | Lời đọc, giọng Adam, ghép cảnh, chữ động; anh duyệt rồi tự đăng |
| Số liệu tuần: ... | Phân tích, ghi sổ tay bài học |
| Cập nhật hồ sơ: ... | Sửa `ho-so-cong-ty.md` |
| Báo cáo | Gửi tóm tắt về Telegram |

## Nhân viên

| Nhân viên | Việc | Dùng thêm |
|---|---|---|
| Trưởng phòng (phiên chat chính) | Chia việc, tổng hợp, báo cáo | Telegram |
| `nghien-cuu` | Thị trường, đối thủ | Gemini có tìm Google |
| `chien-luoc-kenh` | Chủ đề, lịch đăng cho kênh của anh | |
| `bien-kich` | Kịch bản video | GPT cho thêm phương án câu mở |
| `tin-dang` | Tin đăng, tiêu đề chuẩn từ khóa | GPT cho tiêu đề, ảnh bìa minh họa |
| `dung-video` | Dựng video có chữ động | Skill dựng video bất động sản |
| `kiem-duyet` | Soát pháp lý, thông tin, giọng văn | GPT soát chéo |
| `loc-khach` | Phân loại khách nóng, ấm, lạnh | Chỉ Claude (vì có thông tin khách) |
| `cham-soc` | Soạn tin nhắn, lịch hẹn xem nhà | |
| `phan-tich` | Đo hiệu quả, rút bài học | Gemini đọc bảng số |

## Hai việc chỉ anh làm

- **Quay video.** Kênh là của anh.
- **Duyệt trước khi đăng.** Phòng không bao giờ tự đăng bài hay tự nhắn cho khách.

## Khóa API và Telegram

Không bao giờ dán khóa vào chat hay vào file trong kho này. Cả ba khóa nhập ở **một chỗ**: phần cài đặt môi trường **phong-marketing-ai** của Claude (trong phiên, bấm tên môi trường trên thanh tiêu đề, chọn Edit, mục biến môi trường). Mỗi dòng một khóa:

```
GEMINI_API_KEY=khóa Gemini
OPENAI_API_KEY=khóa OpenAI
TELEGRAM_BOT_TOKEN=mã bot Telegram
ELEVENLABS_API_KEY=khóa ElevenLabs (giọng Adam cho video giới thiệu căn)
```

Lấy khóa ở đâu:

- **Gemini**: aistudio.google.com, bấm "Get API key". Có mức miễn phí.
- **GPT**: platform.openai.com, nạp tiền rồi tạo khóa. Nên đặt hạn mức chi tiêu mỗi tháng ở mục Limits.
- **Telegram**:
  1. Trong Telegram, nhắn cho **@BotFather**, gõ `/newbot`, đặt tên. BotFather trả về một mã bot.
  2. Tạo một nhóm Telegram, thêm bot vào nhóm, nhắn một câu bất kỳ trong nhóm.
  3. Mở phiên mới, nhắn "kiểm tra kết nối". Trưởng phòng sẽ tìm mã nhóm (`TELEGRAM_CHAT_ID`) và gửi tin thử.

Biến môi trường có hiệu lực từ **phiên mới**. Khi mở phiên mới, chọn kho **phong-marketing-ai** và môi trường **phong-marketing-ai**.

Kiểm tra tất cả: `python3 cong-cu/kiem_tra.py`

## Thư mục

| Thư mục | Nội dung |
|---|---|
| `ho-so-cong-ty.md` | Công ty, dự án, giọng anh, điều cấm. **Điền file này trước.** |
| `so-tay-bai-hoc.md` | Bài học các tuần |
| `tuan/` | Kế hoạch và tiến độ từng tuần |
| `01-thi-truong/` đến `08-bao-cao/` | Kết quả của từng nhân viên |
| `cong-cu/` | Công cụ gọi Gemini, GPT, Telegram |
| `.claude/agents/` | Mô tả việc của từng nhân viên |

## An toàn

- Kho đang để **công khai (public)**: ai có link cũng đọc được kế hoạch, kịch bản, báo cáo. Bảng khách đã bị chặn không đưa lên. Nên chuyển sang **riêng tư**: GitHub, Settings, Danger Zone, Change visibility, Make private.
- Thông tin khách không đưa vào Gemini, GPT, Telegram.
- Không dùng danh sách số điện thoại mua ngoài.
