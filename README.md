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

Điền `NEXT_PUBLIC_SUPABASE_URL` và `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` trong `.env.local` để đọc dữ liệu thật (xem mục Supabase bên dưới).

## Supabase

Project đang dùng: `my-portfolio` (ref `hejoczffggzxwmgmewjp`, Singapore). Đã chạy `schema.sql` và `seed.sql`.

Nếu chưa có `.env.local`, website **tự dùng dữ liệu mẫu** trong `src/lib/data/sample.ts`.

Dựng lại từ đầu trên một project mới:

1. Tạo project tại [supabase.com](https://supabase.com).
2. Mở **SQL Editor**, chạy `supabase/schema.sql` (sửa email admin ở cuối file trước), rồi chạy `supabase/seed.sql`.
3. **Authentication → Users → Add user** để tạo tài khoản admin với đúng email đó.
4. **Authentication → Sign In / Providers**: tắt "Allow new users to sign up".
5. **Project Settings → API**: copy `Project URL` và `Publishable key` vào `.env.local`.

## Scripts

| Lệnh | Mô tả |
|---|---|
| `npm run dev` | Chạy dev server |
| `npm run build` | Build production |
| `npm run start` | Chạy bản đã build |
| `npm run lint` | Kiểm tra lint |

## Deploy

Import repo vào [Vercel](https://vercel.com), thêm các biến trong `.env.example` ở mục **Settings → Environment Variables** (giá trị giống `.env.local`, riêng `NEXT_PUBLIC_SITE_URL` là domain thật), rồi deploy.

## Tiến độ

Xem mục **Lộ trình** trong [`docs/PLAN.md`](docs/PLAN.md).
