# Landing Page Cho Thuê Bot Forex (MVP)

Trang này là bản đơn giản để chạy nhanh trong 2 giờ, gồm:
- Báo cáo hiệu suất
- Nơi tải bot
- Form nhận lead

## Cấu trúc
- `index.html`
- `styles.css`
- `script.js`
- `downloads/BotForex-Setup-Guide.txt`

## Chạy local
Mở trực tiếp `index.html` bằng trình duyệt.

## Tuỳ chỉnh nhanh trước khi public
1. Sửa số liệu tại section `#report` trong `index.html`.
2. Sửa link Zalo trong `script.js` (`0900000000` -> số của bạn).
3. Sửa link GitHub Releases trong section `#download`.
4. Thay ảnh minh hoạ bằng ảnh báo cáo thực tế nếu cần.

## Deploy GitHub Pages
1. Tạo repo mới trên GitHub.
2. Trong thư mục này chạy:

```bash
git init
git add .
git commit -m "init forex bot landing page mvp"
git branch -M main
git remote add origin https://github.com/<username>/<repo>.git
git push -u origin main
```

3. Vào GitHub repo -> Settings -> Pages.
4. Source: `Deploy from a branch`.
5. Branch: `main` + folder `/ (root)` -> Save.
6. Đợi 1-2 phút, URL sẽ xuất hiện ở mục Pages.

## Lưu ý pháp lý
Thêm cảnh báo rủi ro rõ ràng, không dùng ngôn ngữ cam kết lợi nhuận.