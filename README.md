# Giáo Trình Firmware Camera T32/T33

Template VitePress tái tạo phong cách tài liệu của Learn Harness Engineering để bạn dùng cho khóa học, handbook hoặc tài liệu sản phẩm tiếng Việt.

## Chạy local

```bash
npm install
npm run dev
```

Mặc định site chạy ở `http://127.0.0.1:5173/vi/`.

## Build và preview

```bash
npm run build
npm run preview
```

Output tĩnh nằm trong `docs/.vitepress/dist`.

## Đổi tên site

Sửa các giá trị trong `docs/.vitepress/config.mts`:

- `title`
- `description`
- `themeConfig.siteTitle`
- `socialLinks`
- link CTA trong mảng `nav`

Logo đang là SVG data URL ở biến `brandLogo`. Bạn có thể thay bằng đường dẫn file trong `docs/public/`, ví dụ `/logo.svg`.

## Thêm bài mới

1. Tạo thư mục mới, ví dụ `docs/vi/lectures/lecture-04-bai-moi/index.md`.
2. Viết nội dung Markdown.
3. Thêm link vào `lectureItems` trong `docs/.vitepress/config.mts`.
4. Chạy `npm run build` để kiểm tra dead link.

## Đổi base path khi deploy

Nếu deploy ở domain gốc, giữ:

```ts
const docsBase = "/";
```

Nếu deploy ở GitHub Pages dạng `https://user.github.io/repo-name/`, đổi thành:

```ts
const docsBase = "/repo-name/";
```

## Cấu trúc quan trọng

```text
docs/
  .vitepress/
    config.mts
    theme/
      index.js
      style.css
  vi/
    index.md
    lectures/
    projects/
    resources/
    skills/
```

## Attribution

Theme này được dựng dựa trên source công khai MIT của `walkinglabs/learn-harness-engineering`. Nội dung mẫu trong template này là nội dung thay thế để bạn dùng cho tài liệu riêng.
