# ArchiveOJ

Một web app tĩnh (Static Site) quản lý bài tập phục vụ cá nhân, đội tuyển HSG, hoặc lưu trữ thuật toán cá nhân. App được thiết kế theo phong cách UI của các Online Judge cổ điển (như VNOI, Codeforces).

## Công nghệ sử dụng
- **Vite + React (TypeScript):** Tối ưu và nhẹ gọn.
- **Tailwind CSS:** Thiết kế UI cổ điển, dễ chỉnh sửa.
- **Zustand:** Quản lý state (Problems, Auth) và tự động lưu vào `localStorage`.
- **React Markdown + KaTeX:** Hỗ trợ render nội dung bài tập, công thức toán học nội tuyến và dạng khối.
- **React Syntax Highlighter:** Đánh dấu cú pháp (prism) các đoạn code giải mẫu.
- **Fuse.js:** Tìm kiếm mờ (fuzzy search) thông minh trên client.

---

## 🚀 Hướng dẫn Deploy

Do thư viện này dùng `HashRouter` thay vì `BrowserRouter` ở client, bạn có thể triển khai nó như một trang Web tĩnh thuần túy cực kì dễ dàng, chỉ cần upload mã nguồn dạng tĩnh (thu được sau khi build).

### 1. Build trang web tĩnh
Chạy lệnh sau ở môi trường nội bộ:
```bash
npm install
npm run build
```
Kết quả sẽ được xuất ra trong thư mục `dist/`. Thư mục này chứa toàn bộ CSS, HTML và JS đã được tối ưu.

### 2. Triển khai lên GitHub Pages
- Đẩy toàn bộ source code lên một repo GitHub.
- Trong Repo, qua tab **Settings > Pages**.
- Trong mục **Source**, chọn **GitHub Actions**.
- Chọn template "Static HTML" hoặc cấu hình template "Node.js" để nó chạy `npm run build` và deploy nhánh `dist`.
*Hoặc đơn giản nhất: Đẩy code thư mục `dist/` sau khi build vào một repo có dạng `<username>.github.io`.*

### 3. Triển khai lên Cloudflare Pages
- Đăng nhập Cloudflare, chuyển tới bảng điều khiển **Pages**.
- **Create a project > Connect to Git**.
- Chọn repository chứa mã nguồn của bạn.
- Cấu hình Build:
  - **Framework preset:** `Vite` (hoặc `None`)
  - **Build command:** `npm run build`
  - **Build output directory:** `dist`
- Nhấp **Save and Deploy**. Hệ thống sẽ tự động build và cung cấp link cho bạn sau vàiphút.

---

## 🔒 Hướng dẫn đổi tài khoản Admin/Root

Hiện tại, bảo mật đang hướng đến người dùng cá nhân (Local-based) theo ý bạn muốn. Tài khoản được hardcode ở trong State Manager Store:

1. Mở tệp `src/store/index.ts`.
2. Tìm kiếm trong action `login`:
```typescript
login: (username, password) => {
  // Hardcoded basic auth as requested
  if (username === 'admin' && password === 'admin') {
    set({ role: 'admin' });
    return true;
  }
  if (username === 'root' && password === 'root') {
    set({ role: 'root' });
    return true;
  }
  return false;
},
```
3. Đổi hai chuỗi `'admin'` và `'admin'` (cũng như của root) thành Username và Password bạn thích.
*(Vì đây là web client-side 100%, bảo mật dừng lại ở mức che giấu UI thêm, sửa, xoá với guest. Do đó, bạn không nên host thông tin hay đoạn mã bảo mật cực cao ở public).*

---

## 📝 Hướng dẫn Thêm bài tập

Website có cách tiếp cận Local-First thông qua `localStorage`:
1. Mở trang web của bạn lên, nhấn vào nút **Login** ở góc phải trên.
2. Đăng nhập bằng tài khoản `admin:admin`.
3. Khi đăng nhập thành công, bạn sẽ thấy mình có quyền truy cập vào bảng Quản trị, hoặc ở giao diện danh sách thư mục, bạn có thể tạo Bài Mới, click **Admin Panel**.
4. Nhấp vào **Create New Problem**.
5. Điền Form tạo:
   - **Gắn Tag:** VD: `Graph, DFS, BFS`
   - **Gắn Group (Thư mục):** VD: `Nhập môn/Đồ thị, Ôn HSG9` (Dùng dấu gạch chéo `/` để tạo sub-folder, dấu phẩy để bài nằm ở nhiều folder cùng lúc).
   - **Statement:** Hỗ trợ đầy đủ Markdown và Latex `$$...$$` cho block / `$...$` cho inline.
6. Nhấp **Save Problem**.

### 💾 Chế độ Backup & Khôi Phục tự động (Lưu ý quan trọng)
Toàn bộ dữ liệu của bạn được lữu trữ ở **trình duyệt cá nhân của bạn**.
- Để chia sẻ nội dung giữa nhiều máy tính hoặc cập nhật dữ liệu gốc của Source Code:
  - Ở giao diện thêm/sửa, nhấn **Export Data** để tải xuống file JSON chứa toàn bộ bài tập bạn đã thêm.
  - Bạn có thể lấy dữ liệu trong JSON đó ghi đè vào biến mảng tĩnh trong `src/data/sample.ts` để ghim cứng (hardcode) dữ liệu vào website cho mọi User truy cập.
