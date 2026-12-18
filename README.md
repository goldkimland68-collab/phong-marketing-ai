# Phòng Marketing AI

Phòng marketing của GOLDKIM (môi giới, chủ yếu căn chuyển nhượng ở Vinhomes Ocean Park): 7 người: Sếp Thành Vic (trưởng phòng), Minh Phương, Ngọc Anh, Minh Trọng, Ruby, Dâu Tây, Hana. Anh **ra lệnh**, phòng làm theo quy trình cố định của lệnh, anh nhận **phiếu kết quả** đối chiếu từng ý anh giao. Mọi lệnh ghi trong `so-lenh.md`.

Phòng làm 4 việc: nguồn hàng (chủ nhà ký gửi), nội dung và kênh của anh, quảng cáo, khách. Bốn số nhìn mỗi tuần: khách để lại thông tin, chi phí mỗi khách, lịch xem nhà, căn ký gửi mới.

## Mở phòng ở bất kỳ máy nào

1. Vào **claude.ai/code** (hoặc app Claude, mục Code), đăng nhập cùng tài khoản.
2. Tạo phiên mới, chọn kho **phong-marketing-ai** và môi trường **phong-marketing-ai**.
3. Nhắn cho Trưởng phòng, ví dụ "Họp đầu tuần".

Không cần cài gì trên máy. Mọi thứ nằm trong kho này. Cuối mỗi lần làm việc, Trưởng phòng tự lưu (commit và push) lên GitHub.

## Lệnh

| Anh nhắn | Mức | Ai làm | Anh nhận, anh làm |
|---|---|---|---|
| Đăng video [link Drive] lên TikTok, Shorts, Reels, FB cá nhân | Nhẹ | Minh Trọng: tải, kiểm tra, gói đăng từng kênh | Gói đăng, ảnh bìa; anh bấm đăng |
| Tìm cho anh chủ đề mới về ... | Nhẹ | Minh Phương: 5 chủ đề có nguồn, chấm điểm ra khách | Anh chọn số |
| Làm video (bài, tin đăng) về chủ đề số ... | Vừa / Nặng | Minh Phương (số liệu) → Ngọc Anh (3 góc) → **anh chọn góc** → Ngọc Anh viết → Hana soát, chấm điểm | Bản hoàn chỉnh; anh "Duyệt Lxx" hoặc sửa |
| Dựng video này / Anh quay xong rồi | Vừa | Minh Trọng → Hana | Video thành phẩm; anh duyệt rồi sang lệnh Đăng |
| Có căn ký gửi / căn mới: ... | Vừa | Dâu Tây (giỏ hàng) → Ngọc Anh (tin đăng, lời đọc) → Hana → Minh Trọng (video căn) → Hana | Tin đăng và video; anh đăng |
| Chạy quảng cáo căn ..., ngân sách ... | Nặng | Ruby (kế hoạch) → Ngọc Anh (3 góc) → **anh chọn góc** → Ngọc Anh (3 bản) → Hana | Bảng điền sẵn để tạo chiến dịch; anh duyệt số tiền và bấm tạo |
| Có khách mới: ... / Khách hỏi ..., trả lời sao? | Nhẹ / Vừa | Dâu Tây → Hana | Tin soạn sẵn; anh tự gửi |
| Tình hình giỏ hàng | Nhẹ | Dâu Tây | Căn thiếu thông tin, đến hạn đẩy tin, nên chạy quảng cáo |
| Lên chiến lược kênh tháng ... | Nặng | Sếp Thành Vic | Định vị, mảng nội dung, lịch, chỉ tiêu |
| Số liệu tuần: ... (hoặc ảnh chụp thống kê) | Nhẹ | Ruby | Báo cáo tuần, bài học |
| Họp đầu tuần | | Minh Phương → Sếp → Ngọc Anh → Hana | Kịch bản để anh quay |
| Tình hình lệnh / Báo cáo | | Sếp Thành Vic | Lệnh xong, đang làm, chờ anh; gửi Telegram |
| Duyệt Lxx / Sửa ... | | Sếp ghi quyết định | |
| "Ngọc Anh, bài này dở vì ..." (khen, chê, dặn) | | Sếp ghi vào tủ mẫu của người đó | Lần sau người đó làm khác đi |
| Cập nhật hồ sơ: ... | | Sửa `ho-so-cong-ty.md` | |

Ba mức việc: **nhẹ** (1 người, tự soát theo `tu-soat.md`), **vừa** (người làm và Hana), **nặng** (thêm Minh Phương và GPT soát chéo).

## Nhân viên

| Người | Vị trí | Kỹ năng |
|---|---|---|
| Sếp Thành Vic (phiên chat chính) | Trưởng phòng | Đặt hàng, giao việc, huấn luyện · chiến lược kênh |
| Minh Phương | Săn tin | Săn chủ đề · tra cứu, tờ dữ kiện · soi đối thủ · ngân hàng câu hỏi khách |
| Ngọc Anh | Content | Kịch bản video · bài Facebook · tin đăng, lời đọc · mẫu quảng cáo |
| Minh Trọng | Edit video và đăng | Dựng video · video giới thiệu căn · gói đăng, ảnh bìa |
| Ruby | Quảng cáo và số liệu | Lên chiến dịch · tối ưu · báo cáo tuần, sổ tay |
| Dâu Tây | Khách và giỏ hàng | Giỏ hàng căn · lọc khách · tin trả lời, lịch xem nhà |
| Hana | Kiểm duyệt | Soát đúng · soát luật quảng cáo · chấm điểm hay hay nhạt |

Huấn luyện ở đâu: xem `tu-mau/README.md`. Hồ sơ việc ở `.claude/agents/`, giáo trình kỹ năng ở `.claude/skills/`, tủ mẫu ở `tu-mau/`.

## Hai việc chỉ anh làm

- **Quay video.** Kênh là của anh.
- **Duyệt và đăng.** Phòng không bao giờ tự đăng bài, tự nhắn cho khách, tự bấm chạy quảng cáo hay tự tiêu tiền.

Facebook không cho phần mềm đăng lên trang cá nhân. Page Facebook và Instagram đăng tự động được sau khi anh kết nối page. TikTok, YouTube chỉ cho phần mềm đăng ở chế độ riêng tư cho tới khi ứng dụng được nền tảng duyệt.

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
| `so-lenh.md` | Sổ lệnh: mọi việc anh giao, ai làm, tới đâu |
| `gio-hang/` | Giỏ hàng căn (thông tin chủ nhà không lưu lên GitHub) |
| `tu-mau/` | Tủ mẫu từng người: anh dặn, mẫu hay, mẫu dở |
| `tu-soat.md` | 8 điểm tự soát cho việc nhẹ |
| `01-thi-truong/` đến `09-quang-cao/` | Kết quả của từng nhân viên, tên file bắt đầu bằng mã lệnh |
| `trang-tuan/` | Trang xem trên điện thoại, máy cũ |
| `cong-cu/` | Công cụ gọi Gemini, GPT, Telegram |
| `.claude/agents/` | Hồ sơ việc từng người |
| `.claude/skills/` | Giáo trình kỹ năng từng người |

## An toàn

- Kho đang để **công khai (public)**: ai có link cũng đọc được kế hoạch, kịch bản, báo cáo. Bảng khách đã bị chặn không đưa lên. Nên chuyển sang **riêng tư**: GitHub, Settings, Danger Zone, Change visibility, Make private.
- Thông tin khách không đưa vào Gemini, GPT, Telegram.
- Không dùng danh sách số điện thoại mua ngoài.
