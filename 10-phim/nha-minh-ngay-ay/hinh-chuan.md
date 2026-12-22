Lệnh: L08 · Người làm: Minh Trọng · Ngày: 22/12/2026 · Trạng thái: anh đã duyệt hình nhân vật bản 4 (22/12); 4 bối cảnh và 10 ảnh cảnh màn 1 đã tạo, chờ anh duyệt; hình động chưa làm

# Bộ hình chuẩn và màn 1, tập thử "Hai mươi tám Tết"

## Cách dùng (cho người bấm tạo)
1. Làm đúng thứ tự: tấm nhân vật (mục B), tấm bối cảnh (mục C), ảnh mở đầu từng cảnh (mục D), rồi đoạn hình động.
2. Mỗi khung chữ xám là một lời mô tả trọn vẹn: chép cả khung, dán vào công cụ. Chọn khổ ngang 16:9.
3. Công cụ có ô "đừng vẽ" riêng thì dán dòng "đừng vẽ" vào đó; không có thì dán vào cuối lời mô tả.
4. Công cụ cho đính kèm ảnh tham chiếu thì ở mỗi cảnh đính kèm tấm chuẩn của đúng người trong cảnh và tấm bối cảnh đã ghi.
5. Đoạn hình động: tạo từ ảnh mở đầu đã ưng, khoảng 5 giây. Công cụ tự sinh tiếng nói thì tắt hoặc bỏ tiếng; giọng lồng sau.
6. Tên nhân vật trong lời mô tả chỉ để gọi, không được hiện thành chữ trên hình.

## Hình đã tạo (phòng máy, 22/12/2026)
Tạo bằng `cong-cu/tao_hinh.py`, máy vẽ `gpt-image-2`, cỡ 1536x1024, chất lượng vừa, khóa OpenAI của anh.

**Kiểu vẽ đổi ba lần trong ngày theo lời anh (đọc kỹ để khỏi lặp lỗi):**
- Bản 1 (màu nước, nét sách tranh, áo bạc màu): anh chê **"màu xấu, không được tươi, sắc, đẹp"**.
- Bản 2 (màu rực, mặt tròn kiểu trẻ con): bỏ.
- Bản 3 (tô phẳng kiểu phim Nhật nhưng nắng chiều vàng, da ngăm, có vân giấy): anh chê **"tông màu cứ bị vàng vàng"**, gửi khung hình phim mẫu: **"nét đẹp như này mà, sáng"**, và dặn **"khuôn mặt và nhân vật nổi bật hẳn khung cảnh"**.
- **Bản 4 (đang dùng)**: nhân vật tô màu phẳng thật sạch, viền mảnh sắc, **da sáng**, mắt to có đốm sáng; **ánh sáng ban ngày trong, không ám vàng, không vân giấy, trắng ra trắng**; nhân vật và khuôn mặt **to trong khung, sáng và đậm màu hơn nền**; nền vẽ tay để mờ nhẹ, nhạt hơn, lùi ra sau. Mục A và lời mô tả B1, B3 đến B7 bên dưới đã là bản 4.

**Câu bố cục phải thêm vào mọi ảnh cảnh** (đặt sau đoạn kiểu vẽ):
```
COMPOSITION: the characters and their faces are the clear focus and stand out strongly from the scenery: they are large in the frame, brighter, sharper and more saturated than the background. The background is a softly painted, slightly blurred, lighter and less saturated hand-painted scenery with gentle depth, never competing with the characters.
```
Tránh trong lời mô tả cảnh: "golden light", "warm light", tường vàng, "tanned", "faded", "old", "watercolour", "paper". Cảnh tối (bếp lửa, bóng điện) vẫn giữ mặt nhân vật sáng rõ, không phủ vàng cả khung.

Cách giữ cả dàn cùng một nét: tạo Mít trước; năm người sau đính kèm tấm Mít làm mẫu nét vẽ. Ảnh cảnh thì đính kèm tấm chuẩn của từng người có mặt.

| Hình | File (trong `hinh-chuan/`) |
|---|---|
| Mít, áo bông hoa | `mit-ao-bong-hoa.jpg` |
| Đức | `duc.jpg` |
| Mẹ Hiền | `me-hien.jpg` |
| Bà Tằm | `ba-tam.jpg` |
| Bố Lực | `bo-luc.jpg` |
| Bác Tân | `bac-tan.jpg` |
| Cả sáu người | `tong-hop-6-nhan-vat.jpg` |
| Khung cảnh thử: mẹ và Mít ở cầu ao | `canh-thu-me-va-mit.jpg` |
| Khung cảnh thử: bố và Đức ở sân | `canh-thu-bo-va-duc.jpg` |

Đã tạo cả thảy 22 ảnh trong ngày (14 ảnh của ba bản bị bỏ; bản 4 gồm 6 tấm nhân vật và 2 khung cảnh thử). Lỗi còn thấy ở khung cảnh thử: tay áo Mít ra dài (phải cộc tới gần khuỷu), hoa trên áo to hơn tấm chuẩn: khi làm cảnh thật phải ghi rõ trong lời mô tả. Chưa tạo: Mít áo đỏ (B2), mèo Mướp (B8), 8 bối cảnh, 10 cảnh màn 1: chờ anh duyệt nét vẽ bản 4.

## A. Kiểu vẽ dùng chung

Đã gắn sẵn ở đầu mọi lời mô tả bên dưới.

```
Classic hand-drawn Japanese-style animated feature film look, traditional cel animation. CHARACTERS: crisp fine dark outlines, perfectly clean smooth flat colour fills with one simple soft shadow tone, bright, fresh, clear colours, fair clean light skin with a faint peach blush, beautiful delicate anime faces with large dark shining eyes with highlights, thin eyebrows, small nose and small mouth, smooth glossy black hair drawn as solid shapes with a few fine strands, natural slender proportions. LIGHT AND COLOUR: bright clear neutral daylight, neutral white balance, whites are pure white, greens are fresh, no yellow tint, no sepia, no warm cast, no vintage filter, no paper texture, no grain, sharp and clean. A rural village in Vietnam's northern Red River Delta, mid-1990s, days before Lunar New Year. Horizontal 16:9 frame. No text, no logo, no signature, no watermark.
```

Đừng vẽ:

```
Avoid: any text, letters or numbers; real photographs; photorealism; 3D render; extra or missing fingers; modern objects (mobile phones, new motorbikes, brightly coloured plastic goods); firecrackers.
```

## B. Nhân vật và con mèo (8 tấm)

### B1. Mít, áo bông hoa (màn 1, 2)
Em út 6 tuổi. Nhận ra bằng hai bím tóc buộc len đỏ và áo bông hoa đã cộc tay.

```
Classic hand-drawn Japanese-style animated feature film look, traditional cel animation. CHARACTERS: crisp fine dark outlines, perfectly clean smooth flat colour fills with one simple soft shadow tone, bright, fresh, clear colours, fair clean light skin with a faint peach blush, beautiful delicate anime faces with large dark shining eyes with highlights, thin eyebrows, small nose and small mouth, smooth glossy black hair drawn as solid shapes with a few fine strands, natural slender proportions. LIGHT AND COLOUR: bright clear neutral daylight, neutral white balance, whites are pure white, greens are fresh, no yellow tint, no sepia, no warm cast, no vintage filter, no paper texture, no grain, sharp and clean. A rural village in Vietnam's northern Red River Delta, mid-1990s, days before Lunar New Year. Horizontal 16:9 frame. No text, no logo, no signature, no watermark. Character reference sheet on a pure white background, no scenery. The same character drawn twice, full body, standing straight, arms relaxed: one front view on the left and one three-quarter side view on the right, same height, same clothes, gentle natural expression, whole feet visible. Mít, a 6-year-old Vietnamese village girl, small, round soft face, rosy cheeks, large dark shining eyes, glossy black hair in two short braids each tied with bright red wool yarn, short straight fringe. She wears a padded cotton winter jacket in fresh lemon-yellow with a small bright-red flower print, simple round collar and plain round buttons, sleeves grown too short, ending just below the elbows; navy-blue trousers a little short at the ankles; brown plastic sandals.
```

Phải giữ ở mọi cảnh: Hai bím tóc, hai đoạn len đỏ; không nơ, không hoa cài tóc; Áo bông hoa nền vàng kem, hoa đỏ gạch; tay áo cộc tới gần khuỷu; Quần xanh than, dép nhựa nâu; Vóc bé, đầu chỉ tới ngang ngực mẹ; Không áo len hồng, không khăn màu be (đó là bé gái của phim mẫu).

### B2. Mít, áo đỏ (từ cảnh 30, chưa dùng ở bản thử)
Vẫn là Mít, mặc áo đỏ rộng một cỡ chồng ra ngoài áo bông hoa.

```
Classic hand-drawn Japanese-style animated feature film look, traditional cel animation. CHARACTERS: crisp fine dark outlines, perfectly clean smooth flat colour fills with one simple soft shadow tone, bright, fresh, clear colours, fair clean light skin with a faint peach blush, beautiful delicate anime faces with large dark shining eyes with highlights, thin eyebrows, small nose and small mouth, smooth glossy black hair drawn as solid shapes with a few fine strands, natural slender proportions. LIGHT AND COLOUR: bright clear neutral daylight, neutral white balance, whites are pure white, greens are fresh, no yellow tint, no sepia, no warm cast, no vintage filter, no paper texture, no grain, sharp and clean. A rural village in Vietnam's northern Red River Delta, mid-1990s, days before Lunar New Year. Horizontal 16:9 frame. No text, no logo, no signature, no watermark. Character reference sheet on a plain flat cream background, no scenery. The same character drawn twice, full body, standing straight, arms relaxed: one front view on the left and one three-quarter side view on the right, same height, same clothes, neutral gentle expression, whole feet visible. Mít, the same 6-year-old girl with two short braids tied with red wool yarn and short fringe. She wears a new plain bright warm-red padded cotton jacket, one size too big, over her old floral jacket: shoulders drooping, hem down to mid-thigh, sleeves so long that they completely cover her hands; dark navy trousers; brown plastic sandals.
```

Phải giữ ở mọi cảnh: Áo đỏ trơn, không hoa, không hình; Tay áo trùm kín bàn tay, gấu dài tới giữa đùi; Vẫn hai bím len đỏ, quần xanh than, dép nâu; Không xuất hiện ở màn 1, 2.

### B3. Đức
Anh cả 10 tuổi. Nhận ra bằng đầu húi cua, áo bông xanh sờn cổ, dép phải nối dây.

```
Classic hand-drawn Japanese-style animated feature film look, traditional cel animation. CHARACTERS: crisp fine dark outlines, perfectly clean smooth flat colour fills with one simple soft shadow tone, bright, fresh, clear colours, fair clean light skin with a faint peach blush, beautiful delicate anime faces with large dark shining eyes with highlights, thin eyebrows, small nose and small mouth, smooth glossy black hair drawn as solid shapes with a few fine strands, natural slender proportions. LIGHT AND COLOUR: bright clear neutral daylight, neutral white balance, whites are pure white, greens are fresh, no yellow tint, no sepia, no warm cast, no vintage filter, no paper texture, no grain, sharp and clean. A rural village in Vietnam's northern Red River Delta, mid-1990s, days before Lunar New Year. Horizontal 16:9 frame. No text, no logo, no signature, no watermark. Character reference sheet on a pure white background, no scenery. The same character drawn twice, full body, standing straight, arms relaxed: one front view on the left and one three-quarter side view on the right, same height, same clothes, gentle natural expression, whole feet visible. Đức, a 10-year-old Vietnamese village boy, lean, a head and a half taller than a six-year-old, very short cropped black hair, thick straight eyebrows, bright serious little-grown-up look. He wears a clear sky-blue padded cotton winter jacket whose collar is a little frayed; chestnut-brown trousers; white moulded plastic sandals with a heel strap. On his own RIGHT foot the strap across the instep is broken and tied together with a piece of brown string; the left sandal is intact.
```

Phải giữ ở mọi cảnh: Đầu húi cua; Áo bông xanh bạc, cổ sờn; Quần nâu sẫm; Dép trắng ngà quai hậu; chiếc bên PHẢI của Đức có vết hàn và dây buộc nâu; Chiếc bên trái còn lành.

### B4. Chị Hiền (mẹ)
33 tuổi. Nhận ra bằng áo len tím than cũ, khăn len quàng cổ, tóc kẹp sau gáy.

```
Classic hand-drawn Japanese-style animated feature film look, traditional cel animation. CHARACTERS: crisp fine dark outlines, perfectly clean smooth flat colour fills with one simple soft shadow tone, bright, fresh, clear colours, fair clean light skin with a faint peach blush, beautiful delicate anime faces with large dark shining eyes with highlights, thin eyebrows, small nose and small mouth, smooth glossy black hair drawn as solid shapes with a few fine strands, natural slender proportions. LIGHT AND COLOUR: bright clear neutral daylight, neutral white balance, whites are pure white, greens are fresh, no yellow tint, no sepia, no warm cast, no vintage filter, no paper texture, no grain, sharp and clean. A rural village in Vietnam's northern Red River Delta, mid-1990s, days before Lunar New Year. Horizontal 16:9 frame. No text, no logo, no signature, no watermark. Character reference sheet on a pure white background, no scenery. The same character drawn twice, full body, standing straight, arms relaxed: one front view on the left and one three-quarter side view on the right, same height, same clothes, gentle natural expression, whole feet visible. Hiền, a 33-year-old Vietnamese farming mother, a beautiful gentle woman in her thirties with a mature motherly face (clearly an adult, not a teenager), slim, medium height, kind dark eyes, long glossy black hair gathered low at the nape with one plain metal clip, a few loose strands at the temples. She wears a rich plum-purple knitted wool sweater; a soft beige wool scarf wrapped once around her neck; black trousers; brown plastic sandals. No make-up, no jewellery.
```

Phải giữ ở mọi cảnh: Áo len tím than (xanh tím rất sẫm), đã xù; Khăn len nâu xám quàng cổ; Tóc kẹp gọn sau gáy; Quần đen, không trang điểm, không trang sức.

### B5. Bà Tằm
Bà nội 68 tuổi. Nhận ra bằng khăn nhung đen vấn tóc, áo bông nâu, lưng hơi còng, túi trầu bên hông.

```
Classic hand-drawn Japanese-style animated feature film look, traditional cel animation. CHARACTERS: crisp fine dark outlines, perfectly clean smooth flat colour fills with one simple soft shadow tone, bright, fresh, clear colours, fair clean light skin with a faint peach blush, beautiful delicate anime faces with large dark shining eyes with highlights, thin eyebrows, small nose and small mouth, smooth glossy black hair drawn as solid shapes with a few fine strands, natural slender proportions. LIGHT AND COLOUR: bright clear neutral daylight, neutral white balance, whites are pure white, greens are fresh, no yellow tint, no sepia, no warm cast, no vintage filter, no paper texture, no grain, sharp and clean. A rural village in Vietnam's northern Red River Delta, mid-1990s, days before Lunar New Year. Horizontal 16:9 frame. No text, no logo, no signature, no watermark. Character reference sheet on a pure white background, no scenery. The same character drawn twice, full body, standing straight, arms relaxed: one front view on the left and one three-quarter side view on the right, same height, same clothes, gentle natural expression, whole feet visible. Grandmother Tằm, a 68-year-old Vietnamese village grandmother, small, back slightly hunched, warm gently lined kind face, silver-white hair wrapped in a black velvet headband wound around the head in the traditional northern Vietnamese way. She wears a warm brick-brown padded cotton winter jacket with a simple round collar and plain round buttons; black trousers; dark plastic sandals; a small indigo-blue cloth betel pouch tied at her right hip.
```

Phải giữ ở mọi cảnh: Khăn nhung đen vấn tóc, tóc bạc; Áo bông nâu đất, cúc vải; Lưng hơi còng; Túi vải chàm đựng trầu bên hông phải; Quần đen.

### B6. Anh Lực (bố, chưa có ở màn 1)
36 tuổi. Nhận ra bằng áo bộ đội bạc màu, ba lô con cóc, dép phải buộc dây thép.

```
Classic hand-drawn Japanese-style animated feature film look, traditional cel animation. CHARACTERS: crisp fine dark outlines, perfectly clean smooth flat colour fills with one simple soft shadow tone, bright, fresh, clear colours, fair clean light skin with a faint peach blush, beautiful delicate anime faces with large dark shining eyes with highlights, thin eyebrows, small nose and small mouth, smooth glossy black hair drawn as solid shapes with a few fine strands, natural slender proportions. LIGHT AND COLOUR: bright clear neutral daylight, neutral white balance, whites are pure white, greens are fresh, no yellow tint, no sepia, no warm cast, no vintage filter, no paper texture, no grain, sharp and clean. A rural village in Vietnam's northern Red River Delta, mid-1990s, days before Lunar New Year. Horizontal 16:9 frame. No text, no logo, no signature, no watermark. Character reference sheet on a pure white background, no scenery. The same character drawn twice, full body, standing straight, arms relaxed: one front view on the left and one three-quarter side view on the right, same height, same clothes, gentle natural expression, whole feet visible. Lực, a 36-year-old Vietnamese father who works as a building labourer, a handsome mature man in his mid-thirties (clearly an adult father, not a youth), thin, wiry and strong, short black hair, slight stubble, quiet kind eyes, large working hands. He wears a fresh olive-green army-style jacket with no insignia over a white undershirt; dark brown trousers; an olive canvas army rucksack with a top flap and small buttoned side pockets on his back; brown plastic sandals, the one on his own RIGHT foot with a broken strap held together by twisted thin steel wire.
```

Phải giữ ở mọi cảnh: Áo bộ đội xanh ô liu bạc màu, không quân hàm, phù hiệu; Ba lô con cóc vải bạt, có túi cóc bên hông; Dép nâu sẫm; chiếc bên PHẢI buộc dây thép; Gầy, da sạm, tóc ngắn.

### B7. Bác Tân (chưa có ở màn 1)
Hàng xóm 50 tuổi, chạy xe thồ. Nhận ra bằng mũ lưỡi trai vải, áo khoác bông dày, xe đạp thồ.

```
Classic hand-drawn Japanese-style animated feature film look, traditional cel animation. CHARACTERS: crisp fine dark outlines, perfectly clean smooth flat colour fills with one simple soft shadow tone, bright, fresh, clear colours, fair clean light skin with a faint peach blush, beautiful delicate anime faces with large dark shining eyes with highlights, thin eyebrows, small nose and small mouth, smooth glossy black hair drawn as solid shapes with a few fine strands, natural slender proportions. LIGHT AND COLOUR: bright clear neutral daylight, neutral white balance, whites are pure white, greens are fresh, no yellow tint, no sepia, no warm cast, no vintage filter, no paper texture, no grain, sharp and clean. A rural village in Vietnam's northern Red River Delta, mid-1990s, days before Lunar New Year. Horizontal 16:9 frame. No text, no logo, no signature, no watermark. Character reference sheet on a pure white background, no scenery. The same character drawn twice, full body, standing straight, arms relaxed: one front view on the left and one three-quarter side view on the right, same height, same clothes, gentle natural expression, whole feet visible. Tân, a 50-year-old Vietnamese neighbour who carries loads on his bicycle, stocky, broad shoulders, cheerful face, thick greying eyebrows, wide warm smile. He wears a navy-blue cloth peaked cap; a thick steel-blue padded winter coat; light khaki trousers; black rubber sandals. Beside him stands his black steel cargo bicycle with a reinforced rear rack.
```

Phải giữ ở mọi cảnh: Mũ lưỡi trai vải xanh than bạc màu; Áo khoác bông xám than, dày; Xe đạp thồ đen cũ, yên sau chắc; Người đậm, vai rộng.

### B8. Mướp (mèo, chưa có ở màn 1)
Mèo mướp của nhà, hay nằm cạnh bếp.

```
Classic hand-drawn Japanese-style animated feature film look, traditional cel animation. CHARACTERS: crisp fine dark outlines, perfectly clean smooth flat colour fills with one simple soft shadow tone, bright, fresh, clear colours, fair clean light skin with a faint peach blush, beautiful delicate anime faces with large dark shining eyes with highlights, thin eyebrows, small nose and small mouth, smooth glossy black hair drawn as solid shapes with a few fine strands, natural slender proportions. LIGHT AND COLOUR: bright clear neutral daylight, neutral white balance, whites are pure white, greens are fresh, no yellow tint, no sepia, no warm cast, no vintage filter, no paper texture, no grain, sharp and clean. A rural village in Vietnam's northern Red River Delta, mid-1990s, days before Lunar New Year. Horizontal 16:9 frame. No text, no logo, no signature, no watermark. Character reference sheet on a plain flat cream background, no scenery. Mướp, a small lean adult village tabby cat, grey-brown fur with black stripes, pale muzzle, amber eyes, no collar. Show it standing in side view and curled up asleep.
```

Phải giữ ở mọi cảnh: Vằn xám nâu sọc đen; Không vòng cổ, không béo kiểu mèo cảnh.

## C. Bối cảnh (8 tấm)
Số 1 đến 5 là năm nơi trong hồ sơ. Số 6 đến 8 là góc gần của nhà, thêm vào để màn 1 giữ hình khớp nhau.

### C1. Nhà (toàn cảnh)
Nhà ba gian mái ngói cũ, sân gạch, bể nước mưa, ao và cầu ao tre, bếp mái rạ bên cạnh; chiều đông.
```
Classic hand-drawn Japanese-style animated feature film look, traditional cel animation. CHARACTERS: crisp fine dark outlines, perfectly clean smooth flat colour fills with one simple soft shadow tone, bright, fresh, clear colours, fair clean light skin with a faint peach blush, beautiful delicate anime faces with large dark shining eyes with highlights, thin eyebrows, small nose and small mouth, smooth glossy black hair drawn as solid shapes with a few fine strands, natural slender proportions. LIGHT AND COLOUR: bright clear neutral daylight, neutral white balance, whites are pure white, greens are fresh, no yellow tint, no sepia, no warm cast, no vintage filter, no paper texture, no grain, sharp and clean. A rural village in Vietnam's northern Red River Delta, mid-1990s, days before Lunar New Year. Horizontal 16:9 frame. No text, no logo, no signature, no watermark. Wide view of a poor family's home: an old single-storey three-bay house with a weathered red-brown tiled roof and peeling limewashed walls, a porch with a low bamboo bed, a brick-paved yard, a square brick rainwater tank, a small separate kitchen with a thatched straw roof beside the house, and in front a pond with a narrow bamboo washing platform. Pale overcast winter afternoon. No people.
```

### C2. Bếp
Gian bếp mái rạ sát nhà, kiềng đun rơm củi, bồ hóng, chạn bát.
```
Classic hand-drawn Japanese-style animated feature film look, traditional cel animation. CHARACTERS: crisp fine dark outlines, perfectly clean smooth flat colour fills with one simple soft shadow tone, bright, fresh, clear colours, fair clean light skin with a faint peach blush, beautiful delicate anime faces with large dark shining eyes with highlights, thin eyebrows, small nose and small mouth, smooth glossy black hair drawn as solid shapes with a few fine strands, natural slender proportions. LIGHT AND COLOUR: bright clear neutral daylight, neutral white balance, whites are pure white, greens are fresh, no yellow tint, no sepia, no warm cast, no vintage filter, no paper texture, no grain, sharp and clean. A rural village in Vietnam's northern Red River Delta, mid-1990s, days before Lunar New Year. Horizontal 16:9 frame. No text, no logo, no signature, no watermark. Wide interior of a small separate kitchen under a straw thatch roof: an earthen floor, an iron tripod hearth burning straw and firewood, a pile of straw, soot-blackened rafters, a wooden food cupboard with a slatted door, clay jars and woven bamboo trays. Warm orange firelight, cold blue dusk at the doorway. No people.
```

### C3. Ngõ và con đê
Ngõ đất, rào râm bụt, đầu ngõ nhìn lên đê có cây gạo trụi lá, không hoa.
```
Classic hand-drawn Japanese-style animated feature film look, traditional cel animation. CHARACTERS: crisp fine dark outlines, perfectly clean smooth flat colour fills with one simple soft shadow tone, bright, fresh, clear colours, fair clean light skin with a faint peach blush, beautiful delicate anime faces with large dark shining eyes with highlights, thin eyebrows, small nose and small mouth, smooth glossy black hair drawn as solid shapes with a few fine strands, natural slender proportions. LIGHT AND COLOUR: bright clear neutral daylight, neutral white balance, whites are pure white, greens are fresh, no yellow tint, no sepia, no warm cast, no vintage filter, no paper texture, no grain, sharp and clean. A rural village in Vietnam's northern Red River Delta, mid-1990s, days before Lunar New Year. Horizontal 16:9 frame. No text, no logo, no signature, no watermark. Wide view from inside a short narrow earth lane between trimmed hibiscus hedges, looking out to a long grassy river dyke in the distance; on the dyke a single tall red silk-cotton tree with completely bare branches, no leaves and no flowers. Low pale winter afternoon sun, faded colours, dry grass. No people.
```

### C4. Phố huyện
Bến xe khách nền đất và chợ phiên giáp Tết.
```
Classic hand-drawn Japanese-style animated feature film look, traditional cel animation. CHARACTERS: crisp fine dark outlines, perfectly clean smooth flat colour fills with one simple soft shadow tone, bright, fresh, clear colours, fair clean light skin with a faint peach blush, beautiful delicate anime faces with large dark shining eyes with highlights, thin eyebrows, small nose and small mouth, smooth glossy black hair drawn as solid shapes with a few fine strands, natural slender proportions. LIGHT AND COLOUR: bright clear neutral daylight, neutral white balance, whites are pure white, greens are fresh, no yellow tint, no sepia, no warm cast, no vintage filter, no paper texture, no grain, sharp and clean. A rural village in Vietnam's northern Red River Delta, mid-1990s, days before Lunar New Year. Horizontal 16:9 frame. No text, no logo, no signature, no watermark. Wide view of a small district-town bus yard on bare earth next to a market entrance marked only by two bamboo poles with no sign; one old faded bus with sacks and baskets roped on its roof; market stalls under patched tarpaulins with piles of dong leaves and a few pink peach branches; a small, soft, distant crowd. Winter afternoon.
```

### C5. Nhà bác Tân
Nhà hàng xóm khá hơn, nơi cả xóm hay sang chơi.
```
Classic hand-drawn Japanese-style animated feature film look, traditional cel animation. CHARACTERS: crisp fine dark outlines, perfectly clean smooth flat colour fills with one simple soft shadow tone, bright, fresh, clear colours, fair clean light skin with a faint peach blush, beautiful delicate anime faces with large dark shining eyes with highlights, thin eyebrows, small nose and small mouth, smooth glossy black hair drawn as solid shapes with a few fine strands, natural slender proportions. LIGHT AND COLOUR: bright clear neutral daylight, neutral white balance, whites are pure white, greens are fresh, no yellow tint, no sepia, no warm cast, no vintage filter, no paper texture, no grain, sharp and clean. A rural village in Vietnam's northern Red River Delta, mid-1990s, days before Lunar New Year. Horizontal 16:9 frame. No text, no logo, no signature, no watermark. Wide view of a neighbour's better-kept rural house: a tiled roof in good repair, freshly limewashed walls, a tidy brick yard, a wooden table with a teapot and small cups on the porch, a black cargo bicycle leaning by the wall, a hibiscus hedge. Soft winter afternoon light. No people.
```

### C6. Hiên nhà (góc dùng cho cảnh 3, 4, 5, 7, 8, 9)
Chõng tre, tường vôi bong, bậc hiên gạch nhìn ra sân.
```
Classic hand-drawn Japanese-style animated feature film look, traditional cel animation. CHARACTERS: crisp fine dark outlines, perfectly clean smooth flat colour fills with one simple soft shadow tone, bright, fresh, clear colours, fair clean light skin with a faint peach blush, beautiful delicate anime faces with large dark shining eyes with highlights, thin eyebrows, small nose and small mouth, smooth glossy black hair drawn as solid shapes with a few fine strands, natural slender proportions. LIGHT AND COLOUR: bright clear neutral daylight, neutral white balance, whites are pure white, greens are fresh, no yellow tint, no sepia, no warm cast, no vintage filter, no paper texture, no grain, sharp and clean. A rural village in Vietnam's northern Red River Delta, mid-1990s, days before Lunar New Year. Horizontal 16:9 frame. No text, no logo, no signature, no watermark. Medium-wide view of the porch of an old three-bay tiled house: peeling pale-yellow limewashed wall, dark wooden doors, a low bamboo bed to the left, two worn brick steps down to a brick yard on the right. Low slanting winter sun across the porch. No people.
```

### C7. Cầu ao (góc dùng cho cảnh 2)
Cầu ao tre, mặt ao, bờ đất.
```
Classic hand-drawn Japanese-style animated feature film look, traditional cel animation. CHARACTERS: crisp fine dark outlines, perfectly clean smooth flat colour fills with one simple soft shadow tone, bright, fresh, clear colours, fair clean light skin with a faint peach blush, beautiful delicate anime faces with large dark shining eyes with highlights, thin eyebrows, small nose and small mouth, smooth glossy black hair drawn as solid shapes with a few fine strands, natural slender proportions. LIGHT AND COLOUR: bright clear neutral daylight, neutral white balance, whites are pure white, greens are fresh, no yellow tint, no sepia, no warm cast, no vintage filter, no paper texture, no grain, sharp and clean. A rural village in Vietnam's northern Red River Delta, mid-1990s, days before Lunar New Year. Horizontal 16:9 frame. No text, no logo, no signature, no watermark. Medium view of a simple washing platform made of bamboo poles reaching from an earth bank into a still village pond, a woven bamboo basket on it, banana leaves and bamboo around the pond. Pale winter afternoon sun on the water. No people.
```

### C8. Buồng trong (góc dùng cho cảnh 6)
Buồng hơi tối, hòm thóc, nắng lọt qua khe cửa.
```
Classic hand-drawn Japanese-style animated feature film look, traditional cel animation. CHARACTERS: crisp fine dark outlines, perfectly clean smooth flat colour fills with one simple soft shadow tone, bright, fresh, clear colours, fair clean light skin with a faint peach blush, beautiful delicate anime faces with large dark shining eyes with highlights, thin eyebrows, small nose and small mouth, smooth glossy black hair drawn as solid shapes with a few fine strands, natural slender proportions. LIGHT AND COLOUR: bright clear neutral daylight, neutral white balance, whites are pure white, greens are fresh, no yellow tint, no sepia, no warm cast, no vintage filter, no paper texture, no grain, sharp and clean. A rural village in Vietnam's northern Red River Delta, mid-1990s, days before Lunar New Year. Horizontal 16:9 frame. No text, no logo, no signature, no watermark. Medium view of a small dim storeroom inside an old house: a large wooden grain chest with a flat lid, brick floor, limewashed wall, a half-open plank door with one narrow shaft of winter sunlight coming through. The electric bulb is off. No people.
```

## D. Màn 1, cảnh 1 đến 10
**22/12: 10 ảnh cảnh đã tạo theo kiểu vẽ bản 4.** Lời mô tả ảnh thật sự đã dùng nằm ở `04-video/L08-phim-nha-minh-ngay-ay-man-1.md` (khác bản dưới đây ở màu áo, ánh sáng, câu bố cục). Phần **"Chuyển động 5 giây"** dưới đây vẫn dùng cho bước hình động.

Lời thoại chép nguyên từ `tap-00-thu.md` để biết đang làm cảnh nào; không đưa lời vào công cụ vẽ. Ở cảnh 9, Hana có ghi một chỗ chờ anh đọc ("Con ngóng bố" hay "Cháu ngóng bố"); hình không đổi.

### Cảnh 1. Mít đứng đầu ngõ ngóng xe, quay vào gọi anh.
- Lời: MÍT: Anh Đức ơi! Xe khách về chưa hả anh? / ĐỨC: Chưa! Mày hỏi ba lần rồi đấy, Mít!
- Đính kèm: tấm chuẩn của Mít; bối cảnh C3.

Ảnh mở đầu cảnh:
```
Classic hand-drawn Japanese-style animated feature film look, traditional cel animation. CHARACTERS: crisp fine dark outlines, perfectly clean smooth flat colour fills with one simple soft shadow tone, bright, fresh, clear colours, fair clean light skin with a faint peach blush, beautiful delicate anime faces with large dark shining eyes with highlights, thin eyebrows, small nose and small mouth, smooth glossy black hair drawn as solid shapes with a few fine strands, natural slender proportions. LIGHT AND COLOUR: bright clear neutral daylight, neutral white balance, whites are pure white, greens are fresh, no yellow tint, no sepia, no warm cast, no vintage filter, no paper texture, no grain, sharp and clean. A rural village in Vietnam's northern Red River Delta, mid-1990s, days before Lunar New Year. Horizontal 16:9 frame. No text, no logo, no signature, no watermark. Wide shot in the earth lane between hibiscus hedges, the dyke with the bare silk-cotton tree (no leaves, no flowers) at the far end. Mít (match her reference sheet: girl of 6, two short braids tied with red wool, pale yellow-cream padded jacket with small brick-red flowers, sleeves too short, navy trousers) stands on tiptoe in the middle of the lane, seen three-quarter from behind, face in profile, looking up at the dyke. Nobody else in frame. Pale late winter afternoon sun, about 3 pm.
```
Chuyển động 5 giây:
```
Mít drops from her tiptoes, turns back towards the camera, cups both hands beside her mouth and calls out, lips moving, while the hedge leaves and her braids stir in the wind; the camera stays still.
```

### Cảnh 2. Cầu ao: Đức rửa lá, mẹ lau lá, Mít đứng trên bờ hỏi mẹ.
- Lời: MÍT: Mẹ ơi, nhỡ bố lại không về thì sao? / MẸ: Thư bố bảo hai tám Tết về. Xe chiều mới tới.
- Đính kèm: tấm chuẩn của Mít, Đức, Mẹ; bối cảnh C7.

Ảnh mở đầu cảnh:
```
Classic hand-drawn Japanese-style animated feature film look, traditional cel animation. CHARACTERS: crisp fine dark outlines, perfectly clean smooth flat colour fills with one simple soft shadow tone, bright, fresh, clear colours, fair clean light skin with a faint peach blush, beautiful delicate anime faces with large dark shining eyes with highlights, thin eyebrows, small nose and small mouth, smooth glossy black hair drawn as solid shapes with a few fine strands, natural slender proportions. LIGHT AND COLOUR: bright clear neutral daylight, neutral white balance, whites are pure white, greens are fresh, no yellow tint, no sepia, no warm cast, no vintage filter, no paper texture, no grain, sharp and clean. A rural village in Vietnam's northern Red River Delta, mid-1990s, days before Lunar New Year. Horizontal 16:9 frame. No text, no logo, no signature, no watermark. Medium shot at the bamboo washing platform on the pond. Đức (match his reference sheet: boy of 10, cropped hair, faded blue padded jacket with frayed collar, brown trousers, off-white plastic sandals, the right one tied with brown string) squats on the platform washing one large green dong leaf, both hands red from cold. Hiền, the mother (match her reference sheet: woman of 33, hair clipped at the nape, dark plum-navy sweater, grey-brown wool scarf, black trousers) sits beside him wiping leaves and stacking them in a bamboo basket. Mít (match her reference sheet: girl of 6, two short braids tied with red wool, pale yellow-cream padded jacket with small brick-red flowers, sleeves too short, navy trousers) stands on the bank just above them, facing the camera, clutching the hem of her jacket, her face clearly visible. Pale winter afternoon light on the water.
```
Chuyển động 5 giây:
```
Mít asks a worried question and then her mother answers without stopping her hands, lips moving in turn, while Đức slowly rinses the leaf and ripples spread across the pond; the camera stays still.
```

### Cảnh 3. Hiên nhà: bà đãi đỗ, mẹ bưng rổ lá đặt xuống chõng.
- Lời: BÀ: Nếp bán bớt rồi, năm nay gói sáu cái thôi Hiền ạ. / MẸ: Vâng. Còn thịt, chờ bố nó về mới có.
- Đính kèm: tấm chuẩn của Bà, Mẹ; bối cảnh C6.

Ảnh mở đầu cảnh:
```
Classic hand-drawn Japanese-style animated feature film look, traditional cel animation. CHARACTERS: crisp fine dark outlines, perfectly clean smooth flat colour fills with one simple soft shadow tone, bright, fresh, clear colours, fair clean light skin with a faint peach blush, beautiful delicate anime faces with large dark shining eyes with highlights, thin eyebrows, small nose and small mouth, smooth glossy black hair drawn as solid shapes with a few fine strands, natural slender proportions. LIGHT AND COLOUR: bright clear neutral daylight, neutral white balance, whites are pure white, greens are fresh, no yellow tint, no sepia, no warm cast, no vintage filter, no paper texture, no grain, sharp and clean. A rural village in Vietnam's northern Red River Delta, mid-1990s, days before Lunar New Year. Horizontal 16:9 frame. No text, no logo, no signature, no watermark. Medium shot on the porch. Grandmother Tằm (match her reference sheet: woman of 68, black velvet head wrap, brown padded jacket, hunched back, black trousers, indigo betel pouch at her right hip) sits on the low bamboo bed, facing three-quarter to camera, sorting green mung beans in a flat round bamboo basket. Hiền, the mother (match her reference sheet: woman of 33, hair clipped at the nape, dark plum-navy sweater, grey-brown wool scarf, black trousers) steps in from the side carrying a basket of clean dong leaves, about to set it down on the bamboo bed. Slanting winter sunlight into the porch.
```
Chuyển động 5 giây:
```
Grandmother talks while gently shaking the beans in the basket, then the mother lowers the leaf basket onto the bamboo bed and replies, lips moving in turn; the camera stays still.
```

### Cảnh 4. Mít sà vào cạnh bà, bốc đỗ xòe trên tay.
- Lời: MÍT: Sáu cái có đủ ăn không hả bà? / BÀ: Có sao ăn vậy. Ngày xưa đói, Tết bà chẳng có bánh.
- Đính kèm: tấm chuẩn của Mít, Bà; bối cảnh C6.

Ảnh mở đầu cảnh:
```
Classic hand-drawn Japanese-style animated feature film look, traditional cel animation. CHARACTERS: crisp fine dark outlines, perfectly clean smooth flat colour fills with one simple soft shadow tone, bright, fresh, clear colours, fair clean light skin with a faint peach blush, beautiful delicate anime faces with large dark shining eyes with highlights, thin eyebrows, small nose and small mouth, smooth glossy black hair drawn as solid shapes with a few fine strands, natural slender proportions. LIGHT AND COLOUR: bright clear neutral daylight, neutral white balance, whites are pure white, greens are fresh, no yellow tint, no sepia, no warm cast, no vintage filter, no paper texture, no grain, sharp and clean. A rural village in Vietnam's northern Red River Delta, mid-1990s, days before Lunar New Year. Horizontal 16:9 frame. No text, no logo, no signature, no watermark. Medium close shot on the porch bamboo bed. Mít (match her reference sheet: girl of 6, two short braids tied with red wool, pale yellow-cream padded jacket with small brick-red flowers, sleeves too short, navy trousers) has just leaned in close beside her grandmother and holds a small pinch of green mung beans in her open palm, face turned to the camera side. Grandmother Tằm (match her reference sheet: woman of 68, black velvet head wrap, brown padded jacket, hunched back, black trousers, indigo betel pouch at her right hip) keeps sorting beans, eyes down on the basket. Slanting winter sunlight.
```
Chuyển động 5 giây:
```
Mít tilts the beans in her palm and asks, then her grandmother answers without looking up while her fingers keep sorting, lips moving in turn; the camera stays still.
```

### Cảnh 5. Mít giơ tay khoe tay áo cộc; mẹ ngừng tay một nhịp.
- Lời: MÍT: Áo con cộc rồi. Bố hứa mua áo đỏ, mẹ nhỉ? / MẸ: Bố về được là có Tết rồi con ạ.
- Đính kèm: tấm chuẩn của Mít, Mẹ; bối cảnh C6.

Ảnh mở đầu cảnh:
```
Classic hand-drawn Japanese-style animated feature film look, traditional cel animation. CHARACTERS: crisp fine dark outlines, perfectly clean smooth flat colour fills with one simple soft shadow tone, bright, fresh, clear colours, fair clean light skin with a faint peach blush, beautiful delicate anime faces with large dark shining eyes with highlights, thin eyebrows, small nose and small mouth, smooth glossy black hair drawn as solid shapes with a few fine strands, natural slender proportions. LIGHT AND COLOUR: bright clear neutral daylight, neutral white balance, whites are pure white, greens are fresh, no yellow tint, no sepia, no warm cast, no vintage filter, no paper texture, no grain, sharp and clean. A rural village in Vietnam's northern Red River Delta, mid-1990s, days before Lunar New Year. Horizontal 16:9 frame. No text, no logo, no signature, no watermark. Close shot on the porch. Mít (match her reference sheet: girl of 6, two short braids tied with red wool, pale yellow-cream padded jacket with small brick-red flowers, sleeves too short, navy trousers) holds one arm out in front of her, the sleeve ending just below the elbow with her bare forearm showing, face clearly visible, hopeful. Behind her to one side, Hiền, the mother (match her reference sheet: woman of 33, hair clipped at the nape, dark plum-navy sweater, grey-brown wool scarf, black trousers), seen from chest up, has her hands on a dong leaf and her eyes lowered, not looking at the child. Soft, slightly golden winter light.
```
Chuyển động 5 giây:
```
Mít lifts her arm a little and speaks, her mother's hands pause for a beat and then go on stacking leaves as she answers with eyes lowered; the camera pushes in very slowly.
```

### Cảnh 6. Buồng trong: Đức bỏ tiền vào lợn đất, Mít ló đầu sau cửa.
- Lời: ĐỨC: Lợn đất ơi, ăn nốt tờ này. Sắp đủ mua bóng rồi. / MÍT: Mua bóng rồi cho em đá với nhá?
- Đính kèm: tấm chuẩn của Đức, Mít; bối cảnh C8.

Ảnh mở đầu cảnh:
```
Classic hand-drawn Japanese-style animated feature film look, traditional cel animation. CHARACTERS: crisp fine dark outlines, perfectly clean smooth flat colour fills with one simple soft shadow tone, bright, fresh, clear colours, fair clean light skin with a faint peach blush, beautiful delicate anime faces with large dark shining eyes with highlights, thin eyebrows, small nose and small mouth, smooth glossy black hair drawn as solid shapes with a few fine strands, natural slender proportions. LIGHT AND COLOUR: bright clear neutral daylight, neutral white balance, whites are pure white, greens are fresh, no yellow tint, no sepia, no warm cast, no vintage filter, no paper texture, no grain, sharp and clean. A rural village in Vietnam's northern Red River Delta, mid-1990s, days before Lunar New Year. Horizontal 16:9 frame. No text, no logo, no signature, no watermark. Medium shot in the dim storeroom. Đức (match his reference sheet: boy of 10, cropped hair, faded blue padded jacket with frayed collar, brown trousers, off-white plastic sandals, the right one tied with brown string) stands on tiptoe at the wooden grain chest, holding a brown-red unglazed clay piggy bank on the lid with one hand and pushing one small tightly folded paper banknote (no visible print) into the slot on its back with the other, face three-quarter to camera. Mít (match her reference sheet: girl of 6, two short braids tied with red wool, pale yellow-cream padded jacket with small brick-red flowers, sleeves too short, navy trousers) peeks round the plank door behind him, only head and shoulders. One shaft of sunlight through the door gap, no coins anywhere.
```
Chuyển động 5 giây:
```
Đức slides the folded note into the clay pig while murmuring to it, then Mít leans further round the door and asks him something, lips moving in turn; the camera stays still.
```

### Cảnh 7. Cận chân: quai dép phải của Đức bung, Đức ngồi xuống buộc.
- Lời: MÍT: Dép anh lại đứt quai rồi! Em mách mẹ nhá? / ĐỨC: Mày biết gì. Mẹ lại lo tiền mua dép.
- Đính kèm: tấm chuẩn của Đức, Mít; bối cảnh C6.

Ảnh mở đầu cảnh:
```
Classic hand-drawn Japanese-style animated feature film look, traditional cel animation. CHARACTERS: crisp fine dark outlines, perfectly clean smooth flat colour fills with one simple soft shadow tone, bright, fresh, clear colours, fair clean light skin with a faint peach blush, beautiful delicate anime faces with large dark shining eyes with highlights, thin eyebrows, small nose and small mouth, smooth glossy black hair drawn as solid shapes with a few fine strands, natural slender proportions. LIGHT AND COLOUR: bright clear neutral daylight, neutral white balance, whites are pure white, greens are fresh, no yellow tint, no sepia, no warm cast, no vintage filter, no paper texture, no grain, sharp and clean. A rural village in Vietnam's northern Red River Delta, mid-1990s, days before Lunar New Year. Horizontal 16:9 frame. No text, no logo, no signature, no watermark. Low close-up at the porch steps on the feet of Đức (match his reference sheet: boy of 10, cropped hair, faded blue padded jacket with frayed collar, brown trousers, off-white plastic sandals, the right one tied with brown string): he has just crouched, both hands holding the broken strap and the loose brown string of the sandal on his own right foot; the lumpy old weld scar is clearly visible; the left sandal is intact. A small child's pointing finger and the short floral sleeve of Mít enter the frame from one side. Đức's chin and mouth are visible at the top edge. Winter light on the brick.
```
Chuyển động 5 giây:
```
Đức's fingers wind and knot the brown string around the broken strap while the little pointing finger bobs once, Đức's lips moving as he grumbles; the camera stays still.
```

### Cảnh 8. Mẹ hỏi; Đức co chân phải giấu sau chân trái, Mít bụm miệng.
- Lời: MẸ: Đức, sao đứng co chân thế con? / ĐỨC: Gió lùa, con rét thôi mẹ ạ.
- Đính kèm: tấm chuẩn của Mẹ, Đức, Mít; bối cảnh C6.

Ảnh mở đầu cảnh:
```
Classic hand-drawn Japanese-style animated feature film look, traditional cel animation. CHARACTERS: crisp fine dark outlines, perfectly clean smooth flat colour fills with one simple soft shadow tone, bright, fresh, clear colours, fair clean light skin with a faint peach blush, beautiful delicate anime faces with large dark shining eyes with highlights, thin eyebrows, small nose and small mouth, smooth glossy black hair drawn as solid shapes with a few fine strands, natural slender proportions. LIGHT AND COLOUR: bright clear neutral daylight, neutral white balance, whites are pure white, greens are fresh, no yellow tint, no sepia, no warm cast, no vintage filter, no paper texture, no grain, sharp and clean. A rural village in Vietnam's northern Red River Delta, mid-1990s, days before Lunar New Year. Horizontal 16:9 frame. No text, no logo, no signature, no watermark. Medium shot on the porch. In the left foreground Hiền, the mother (match her reference sheet: woman of 33, hair clipped at the nape, dark plum-navy sweater, grey-brown wool scarf, black trousers) turns from her work to look at her son, her face clearly visible in three-quarter view. In the centre Đức (match his reference sheet: boy of 10, cropped hair, faded blue padded jacket with frayed collar, brown trousers, off-white plastic sandals, the right one tied with brown string) stands very straight, his RIGHT foot lifted and hidden behind his left calf, both hands clasped behind his back. Mít (match her reference sheet: girl of 6, two short braids tied with red wool, pale yellow-cream padded jacket with small brick-red flowers, sleeves too short, navy trousers) stands to the right with both hands over her mouth. Winter afternoon light.
```
Chuyển động 5 giây:
```
The mother asks with lifted eyebrows and Đức answers with a forced little smile while wobbling slightly on one leg, Mít's shoulders shaking with a silent giggle; the camera stays still.
```

### Cảnh 9. Bà giữ Mít lại ở bậc hiên, quàng khăn len cũ cho cháu.
- Lời: BÀ: Cha bố mày, lại chạy ra ngõ. Quàng khăn vào đã! / MÍT: Con ngóng bố cơ. Xe chiều sắp về rồi!
- Đính kèm: tấm chuẩn của Bà, Mít; bối cảnh C6.

Ảnh mở đầu cảnh:
```
Classic hand-drawn Japanese-style animated feature film look, traditional cel animation. CHARACTERS: crisp fine dark outlines, perfectly clean smooth flat colour fills with one simple soft shadow tone, bright, fresh, clear colours, fair clean light skin with a faint peach blush, beautiful delicate anime faces with large dark shining eyes with highlights, thin eyebrows, small nose and small mouth, smooth glossy black hair drawn as solid shapes with a few fine strands, natural slender proportions. LIGHT AND COLOUR: bright clear neutral daylight, neutral white balance, whites are pure white, greens are fresh, no yellow tint, no sepia, no warm cast, no vintage filter, no paper texture, no grain, sharp and clean. A rural village in Vietnam's northern Red River Delta, mid-1990s, days before Lunar New Year. Horizontal 16:9 frame. No text, no logo, no signature, no watermark. Medium shot at the porch steps. Grandmother Tằm (match her reference sheet: woman of 68, black velvet head wrap, brown padded jacket, hunched back, black trousers, indigo betel pouch at her right hip) sits on the top step, face clearly visible, holding Mít back with one hand and winding an old faded moss-green wool scarf around her neck with the other. Mít (match her reference sheet: girl of 6, two short braids tied with red wool, pale yellow-cream padded jacket with small brick-red flowers, sleeves too short, navy trousers) is already leaning away towards the lane, one foot forward, head turned back over her shoulder. Winter afternoon light.
```
Chuyển động 5 giây:
```
Grandmother loops the scarf around the child's neck while scolding fondly, and Mít answers over her shoulder, straining towards the lane, lips moving in turn; the camera stays still.
```

### Cảnh 10. Toàn rộng, không lời: Mít bé xíu đứng yên ở đầu ngõ.
- Lời: (không lời)
- Đính kèm: tấm chuẩn của Mít; bối cảnh C3.

Ảnh mở đầu cảnh:
```
Classic hand-drawn Japanese-style animated feature film look, traditional cel animation. CHARACTERS: crisp fine dark outlines, perfectly clean smooth flat colour fills with one simple soft shadow tone, bright, fresh, clear colours, fair clean light skin with a faint peach blush, beautiful delicate anime faces with large dark shining eyes with highlights, thin eyebrows, small nose and small mouth, smooth glossy black hair drawn as solid shapes with a few fine strands, natural slender proportions. LIGHT AND COLOUR: bright clear neutral daylight, neutral white balance, whites are pure white, greens are fresh, no yellow tint, no sepia, no warm cast, no vintage filter, no paper texture, no grain, sharp and clean. A rural village in Vietnam's northern Red River Delta, mid-1990s, days before Lunar New Year. Horizontal 16:9 frame. No text, no logo, no signature, no watermark. Very wide shot: Mít (match her reference sheet: girl of 6, two short braids tied with red wool, pale yellow-cream padded jacket with small brick-red flowers, sleeves too short, navy trousers), now with an old faded moss-green wool scarf hanging crookedly round her neck, is a tiny figure seen from behind standing still at the end of the lane, looking up at the long empty dyke with the bare silk-cotton tree (no leaves, no flowers). Not a single other person. The winter afternoon sun has turned golden.
```
Chuyển động 5 giây:
```
Nothing moves except the wind lifting one end of her scarf, her braids and the dry grass, while Mít stands perfectly still without turning her head and the camera drifts very slowly backwards.
```

## E. Soát sau khi ra hình (mỗi ảnh, mỗi đoạn)
1. Đúng người, đúng tuổi, đúng vóc so với tấm chuẩn; mặt không đổi giữa các cảnh.
2. Đúng áo, đúng màu từng món; Mít còn áo bông hoa, **chưa có áo đỏ** ở màn 1.
3. Đúng món đồ: hai bím len đỏ, khăn vấn đen, túi trầu, khăn len của mẹ.
4. Dép đứt quai của Đức đúng ở **chân phải của Đức** (hình nhìn thẳng thì nằm bên trái người xem).
5. Tay đủ năm ngón, chân không thừa, mặt không méo khi cử động.
6. Không có chữ, số, logo, dấu chìm vẽ trong hình (tiền, hòm, cửa, áo đều trơn).
7. Không đồ sai thời: điện thoại, xe máy, đồ nhựa màu chói, vòi nước, bồn inox, bếp ga, tiền xu, tiền polymer, pháo.
8. Cây gạo trụi lá, không hoa; cảnh đúng chiều đông, không nắng gắt, không cây cỏ kiểu mùa hè.
9. Khăn len của Mít: chưa có ở cảnh 1 đến 8, có từ cảnh 9, còn ở cảnh 10.
10. Đúng một động tác chính, máy gần như đứng yên, không tự đổi cảnh, không mọc thêm người (cảnh 1 và 10 chỉ có Mít).

## F. Số lượng
| Loại | Đủ bộ chuẩn và màn 1 | Tính làm lại gấp rưỡi | Tối thiểu chỉ để thử màn 1 | Tính làm lại gấp rưỡi |
|---|---|---|---|---|
| Tấm nhân vật | 8 | 12 | 4 (Mít áo hoa, Đức, mẹ, bà) | 6 |
| Tấm bối cảnh | 8 | 12 | 5 (C1, C3, C6, C7, C8) | 8 |
| Ảnh mở đầu cảnh | 10 | 15 | 10 | 15 |
| **Cộng ảnh** | **26** | **39** | **19** | **29** |
| **Đoạn hình động 5 giây** | **10** | **15** | **10** | **15** |

10 đoạn là khoảng 50 giây phim.

## Giọng đề xuất (chờ anh nghe)
**22/12: anh cho tạo giọng thử.** Phòng máy đã tạo ứng viên 1 của cả 6 vai (model `elevenlabs-v4`, tốc độ 1,0; bà Tằm 0,92), mỗi vai một câu trong bảng dưới. Máy chép lại thấy cả sáu đọc đúng chữ tiếng Việt (lệch chỉ ở số và dấu do máy chép). File: `04-video/L08/giong-thu/` (mp3 không đưa lên GitHub). Giọng hay hay dở, có ra trẻ con, ra bà cụ không: **chờ anh nghe**. Tốn khoảng 25 lượt JSON2Video.

Chưa tạo giọng nào, chưa tốn lượt. Lấy từ danh mục giọng ElevenLabs tiếng Việt của JSON2Video (187 giọng, đọc ngày 22/12/2026). Mô tả dưới đây là lời của trang danh mục, phòng chưa nghe.

| Vai | Ứng viên 1 (thử trước) | Ứng viên 2 | Câu thử (lấy từ kịch bản) |
|---|---|---|---|
| Bà Tằm, 68 | Anna Thu `P37gHF6iLTEvs2pLYhyv`: nữ trung niên, ấm, chín chắn, kể chuyện cảm xúc; không ghi giọng vùng | Trang `ArosID24mP18TEiQpNhs`: nữ trung niên, giọng Bắc, ấm, điềm | "Có sao ăn vậy. Ngày xưa đói, Tết bà chẳng có bánh." |
| Bố Lực, 36 | Anh `ywBZEqUhld86Jeajq94o`: nam trung niên, giọng Bắc, trầm, điềm, hợp người ít lời | Tung Dang `1d5Bb0SMBPB10Gx6iQeu`: nam giọng Bắc chuẩn, mô tả ghi 30 tuổi, ấm, nhẹ | "Chủ thầu khất gần hết. Bảo ra Giêng mới trả." |
| Mẹ Hiền, 33 | Thắm `0ggMuQ1r9f9jqBu50nJn`: nữ trẻ, giọng Bắc, ấm, gần gũi | Thảo `558B1EcdabtcSdleer40`: nữ trẻ, giọng Bắc mềm | "Thư bố bảo hai tám Tết về. Xe chiều mới tới." |
| Đức, 10 | Chi `5yEPTrA0uAhZsBEhHjfi`: nữ trẻ, giọng Bắc, nói tự nhiên như đời thường, cho đóng vai con trai | Anh Duy `3IFH0asSGeaS6l7GSPkp`: nam trẻ, giọng Bắc, tinh nghịch; dễ nghe ra người lớn | "Chưa! Mày hỏi ba lần rồi đấy, Mít!" |
| Mít, 6 | Yuna `aHC3XZOMg3HZuXVYK6hy`: nữ, giọng Bắc, trang ghi là giọng bé gái cho phim hoạt hình | Tam Nguyen `IovBBFnLZ6QzJhFLLroy`: nữ trẻ đọc truyện thiếu nhi (giọng người lớn đọc cho trẻ); không ghi giọng vùng | "Mẹ ơi, nhỡ bố lại không về thì sao?" |
| Bác Tân, 50 | Trung Caha `ueSxRO0nLF1bj93J2hVt`: nam trung niên, giọng Bắc, rõ, chắc, hợp người to tiếng | Quang Nguyen `KVzG2JMdZJKi6y7cwERP`: nam trung niên, giọng Bắc, trầm ấm, sôi nổi | "Chú Lực đấy phỏng? Bà Tằm ngóng chú mấy hôm rồi!" |

**Chỗ không tìm được, nói thẳng:**
- **Không có giọng bé trai** và không có giọng thiếu niên nào thấy được trong danh mục. Đức phải dùng giọng nữ trẻ đóng con trai hoặc giọng nam trẻ.
- **Không thấy giọng bà già.** Hai giọng ghi tuổi "già" đều là nam. Bà dùng giọng nữ trung niên, đọc chậm lại (thử tốc độ 0,9).
- **Giọng trẻ con thật thì không có.** Yuna chỉ là giọng được trang mô tả là bé gái. Nếu nghe không ra trẻ con: phải tìm công cụ giọng khác (phòng chưa tìm).

**Lưu ý khi thử:**
- Trang từng giọng ghi chạy được với đời Multilingual v2, Flash, v3; không nhắc v4. Tài liệu phần tử giọng nói `elevenlabs-v4` nhận thẻ diễn như `[whispering]`, `[laughing]`, nhưng chưa thử v4 với các giọng này.
- Tài liệu ghi có giọng trong danh mục không dùng được bằng khóa chung của JSON2Video (chỉ dùng được bằng khóa ElevenLabs riêng). Chưa biết có rơi vào giọng nào ở trên không.
- Theo tài liệu, tạo giọng tốn 0 lượt, chỉ tính lượt theo giây video xuất ra (1 giây 1 lượt). Công cụ của phòng xuất video để tách tiếng, nên mỗi câu thử vẫn tốn vài lượt.
- Thử ở tốc độ 1,0 (không dùng 1,25 như giọng Adam dẫn chuyện).

