# Gia phả Phái Nhì – Tộc Nguyễn Đăng

Trang web xem và cập nhật gia phả. Ai có link đều xem được, không cần đăng nhập. Muốn thêm hoặc sửa người thì phải nhập mật khẩu.

## Cấu trúc
- `public/index.html`: trang sơ đồ cây (tìm tên, phóng to/thu nhỏ, + Thêm người, sửa, xóa)
- `netlify/functions/people.mjs`: API lưu dữ liệu (Netlify Blobs), kiểm tra mật khẩu
- `netlify/functions/seed.json`: dữ liệu ban đầu, 81 người (Đời 11–17), được nạp vào ở lần mở trang đầu tiên

## Đưa lên Netlify từ GitHub
1. Netlify → Add new project → Import an existing project → GitHub → chọn repo này.
2. Giữ nguyên cài đặt (thư mục publish là `public`, đã khai báo trong `netlify.toml`) → Deploy.
3. Project configuration → Environment variables → thêm biến `EDIT_PASSWORD`, giá trị là mật khẩu chỉnh sửa.
4. Deploys → Trigger deploy → Deploy site, để trang dùng mật khẩu mới.

Từ đó, mỗi lần sửa file trên GitHub, Netlify sẽ tự đưa trang lên lại.
