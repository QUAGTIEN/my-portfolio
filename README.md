# Portfolio · AIoT Engineer

Website portfolio cá nhân định hướng **AIoT Engineer**, gồm trang public cho khách xem và trang admin để tự cập nhật nội dung.

- **Public:** About me · Kỹ năng · Dự án · Thông tin liên hệ
- **Admin:** đăng nhập, rồi sửa hồ sơ, kỹ năng, dự án và các đường dẫn mạng xã hội
- **Phong cách:** editorial, nền sáng, cam · trắng · đen (mockup trong [`mockups/v2`](mockups/v2))

## Công nghệ

Next.js 16 (App Router) · React 19 · TypeScript · Tailwind CSS v4 · Supabase (Postgres, Auth, Storage) · Vercel

Chi tiết ở [`docs/PLAN.md`](docs/PLAN.md), cấu trúc thư mục ở [`docs/STRUCTURE.md`](docs/STRUCTURE.md).

## Chạy trên máy

Yêu cầu: Node.js 20 trở lên (đang dùng Node 24).

```bash
npm install
cp .env.example .env.local   # Windows PowerShell: Copy-Item .env.example .env.local
npm run dev                  # http://localhost:3000
```

Trong Giai đoạn 1, giao diện chạy bằng dữ liệu mẫu nên chưa cần Supabase.

## Cài đặt Supabase (từ Giai đoạn 2)

1. Tạo project tại [supabase.com](https://supabase.com).
2. Mở **SQL Editor**, dán và chạy nội dung `supabase/schema.sql`.
3. Thay email trong dòng `insert into public.app_admin …` ở cuối file bằng email admin của bạn.
4. **Authentication → Users → Add user** để tạo tài khoản admin với đúng email đó.
5. **Authentication → Sign In / Providers**: tắt "Allow new users to sign up".
6. **Project Settings → API**: copy `Project URL` và `Publishable key` (hoặc `anon` key) vào `.env.local`.

## Scripts

| Lệnh | Mô tả |
|---|---|
| `npm run dev` | Chạy dev server |
| `npm run build` | Build production |
| `npm run start` | Chạy bản đã build |
| `npm run lint` | Kiểm tra lint |

## Deploy

Import repo vào [Vercel](https://vercel.com), thêm các biến trong `.env.example` ở mục **Settings → Environment Variables**, rồi deploy.

## Tiến độ

Xem mục **Lộ trình** trong [`docs/PLAN.md`](docs/PLAN.md).
