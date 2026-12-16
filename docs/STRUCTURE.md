# Cấu trúc dự án

```
porfolio/
├── AGENTS.md                  # Quy tắc cho AI agent (Claude, Copilot, Cursor…) làm việc trong repo
├── CLAUDE.md                  # Trỏ tới AGENTS.md
├── README.md                  # Giới thiệu và hướng dẫn chạy
├── .env.example               # Mẫu biến môi trường (copy thành .env.local)
├── next.config.ts             # cacheComponents, Turbopack + Tailwind
├── docs/
│   ├── PLAN.md                # Kế hoạch, công nghệ, lộ trình, câu hỏi còn mở
│   └── STRUCTURE.md           # File này
├── mockups/                   # Bản thiết kế HTML tĩnh (không thuộc app)
│   └── v2/                    # Mockup editorial cam + screenshots/ của 5 bảng màu
├── public/                    # File tĩnh (favicon, og-image…)
├── supabase/
│   └── schema.sql             # Bảng, RLS, storage bucket. Chạy trong Supabase SQL Editor
└── src/
    ├── app/
    │   ├── layout.tsx         # Root layout: font, metadata, <html lang="vi">
    │   ├── globals.css        # Tailwind + design token (bảng màu)
    │   ├── not-found.tsx      # Trang 404
    │   ├── (site)/            # Nhóm route public (không ảnh hưởng URL)
    │   │   ├── layout.tsx     # Header + Footer
    │   │   ├── page.tsx       # "/": Hero, Featured, About, Skills, Projects, Contact
    │   │   └── projects/
    │   │       ├── page.tsx           # "/projects"
    │   │       └── [slug]/page.tsx    # "/projects/:slug"
    │   └── admin/
    │       ├── login/page.tsx         # "/admin/login" (không dùng layout dashboard)
    │       └── (dashboard)/           # Nhóm route cần đăng nhập
    │           ├── layout.tsx         # Sidebar admin
    │           ├── page.tsx           # "/admin"
    │           ├── profile/page.tsx   # "/admin/profile"
    │           ├── skills/page.tsx    # "/admin/skills"
    │           ├── links/page.tsx     # "/admin/links"
    │           └── projects/
    │               ├── page.tsx           # "/admin/projects"
    │               ├── new/page.tsx       # "/admin/projects/new"
    │               └── [id]/page.tsx      # "/admin/projects/:id"
    ├── components/
    │   ├── site/              # Header (HeaderShell, NavPills, SocialIcon), Hero (ProfileCard), FeaturedProject,
    │   │                      # Skills, ProjectCard, HeroCurve (đường cong dưới hero), MistPanel (nền xanh sương), ProjectGrid (lọc), ProjectCover (ảnh lồng nhau), ProjectMedia, DeviceScreen, ProjectFlow,
    │   │                      # PersonJsonLd, Footer (kiêm #contact), CursorGlow
    │   ├── admin/             # Component admin (Sidebar, forms…)
    │   └── ui/                # Button, StatusPill/LiveDot, Emphasis, Markdown, Reveal, Tilt
    │       └── Placeholder.tsx  # Khung tạm cho trang admin chưa làm, xoá dần theo tiến độ
    ├── lib/
    │   ├── supabase/
    │   │   ├── public.ts      # Client không cookie: dùng trong 'use cache' cho dữ liệu public
    │   │   ├── server.ts      # Client có cookie: Server Component / Server Action của admin
    │   │   └── client.ts      # Client trình duyệt: form đăng nhập, upload
    │   ├── data/              # Hàm đọc dữ liệu (có 'use cache' + cacheTag); sample.ts = dữ liệu mẫu
    │   ├── labels.ts          # Nhãn tiếng Việt cho enum (trạng thái dự án…)
    │   ├── nav.ts             # Các mục menu (dùng chung header + footer)
    │   ├── actions/           # Server Actions ghi dữ liệu (gọi updateTag)
    │   ├── env.ts             # Đọc biến môi trường Supabase, báo lỗi nếu thiếu
    │   ├── types.ts           # Kiểu dữ liệu khớp với schema.sql
    │   └── utils.ts           # Hàm tiện ích (cn, formatDate…)
    └── proxy.ts               # (Giai đoạn 3) Làm mới session + chặn /admin khi chưa đăng nhập
```

## Quy ước

- **Server Component mặc định.** Chỉ thêm `'use client'` cho phần cần tương tác (form, bộ lọc, menu mobile).
- **Đọc dữ liệu** chỉ qua `src/lib/data/*`, không gọi Supabase trực tiếp trong component.
- **Ghi dữ liệu** chỉ qua `src/lib/actions/*` (Server Actions). Action nào cũng phải kiểm tra admin trước khi ghi, rồi gọi `updateTag`.
- **Cache tag:** `profile`, `skills`, `projects`, `project:<slug>`, `links`.
- **Tên file:** component `PascalCase.tsx`, còn lại `kebab-case.ts`.
- **Màu và font** lấy từ token (`bg-bg`, `text-ink`, `text-accent`, `bg-highlight`, `font-mono`…). Không viết mã hex trong component.
