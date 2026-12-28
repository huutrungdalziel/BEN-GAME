<img src="assets/logo.svg" alt="What you say is what they do" width="360">

# What you say is what they do

Game học tiếng Anh cho người Việt: bạn nói hoặc gõ một câu tiếng Anh, nhân vật Ben làm theo.

- 1.000 nhiệm vụ, chia đều cho 5 cấp độ A1, A2, B1, B2, C1
- Mỗi nhiệm vụ có 6 chặng: đọc hiểu, nói lại, xếp từ, dịch, từ vựng, ra lệnh
- Ôn từ ngắt quãng, XP, sao và thành tích
- Phần chơi tự do với 1.000 hoạt động

![Ảnh game](assets/thumb.jpg)

## Đưa lên GitHub Pages

1. Giải nén file zip.
2. Tạo repository mới trên GitHub, chọn **Public**.
3. Chọn **Add file → Upload files**, rồi kéo **toàn bộ nội dung bên trong** thư mục `ben-game-github` vào. File `index.html` phải nằm ngay ở gốc repository.
4. Bấm **Commit changes**.
5. Vào **Settings → Pages**. Ở **Source** chọn **Deploy from a branch**, chọn nhánh `main` và thư mục `/ (root)`, rồi bấm **Save**.
6. Chờ vài phút. Game chạy ở địa chỉ `https://<tên-tài-khoản>.github.io/<tên-repository>/`.

## Chạy thử trên máy

Mở `index.html` bằng trình duyệt là chơi được. Nên chạy qua một máy chủ nhỏ để micro không hỏi quyền nhiều lần:

```
python3 -m http.server 8000
```

rồi mở `http://localhost:8000`.

## Micro và dữ liệu

- Micro dùng bộ nhận diện giọng nói của trình duyệt (Chrome, Edge, Safari), nên có thể cần mạng. Tùy trình duyệt, giọng nói có thể được gửi tới dịch vụ của hãng để nhận diện. Game không lưu âm thanh.
- Trình duyệt không hỗ trợ thì người chơi gõ câu trả lời.
- Tiến độ lưu trong trình duyệt (`localStorage`). Đổi máy, đổi trình duyệt hoặc xóa dữ liệu trang thì tiến độ không đi theo.

## Cấu trúc

| Đường dẫn | Nội dung |
| --- | --- |
| `index.html` | Khung trang |
| `css/style.css` | Giao diện |
| `js/missions.js` | 1.000 nhiệm vụ, từ điển, 1.000 hoạt động |
| `js/icons.js` | Bộ icon |
| `js/web.js` | Nhận diện giọng nói của trình duyệt |
| `js/game.js` | Phần chạy game |
| `assets/` | Logo, ảnh bìa, font |

## Giấy phép

Icon và font bên thứ ba: xem `THIRD-PARTY-LICENSES.txt`. Repository chưa có giấy phép cho phần còn lại; hãy thêm file `LICENSE` nếu bạn muốn người khác được dùng lại.
