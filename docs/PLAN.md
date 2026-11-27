# Kế hoạch dự án — Portfolio AIoT Engineer

> Tài liệu sống: cập nhật mỗi khi đổi quyết định hoặc xong một giai đoạn.
> Cập nhật lần cuối: 27/11/2026

## 1. Mục tiêu

Website portfolio cá nhân cho định hướng **AIoT Engineer**:

- **Khách** (nhà tuyển dụng, bạn bè) xem thông tin: About me, Kỹ năng, Dự án, Thông tin liên hệ.
- **Admin** (chủ website) đăng nhập để thêm, sửa, xoá toàn bộ nội dung mà không cần sửa code.
- Phong cách: editorial, nền sáng, màu chủ đạo **cam · trắng · đen**, bám theo bố cục của
  [abdulkadersafi.com/work](https://abdulkadersafi.com/work). Mockup tham khảo nằm trong `mockups/v2/`.

## 2. Công nghệ

| Lớp | Lựa chọn | Ghi chú |
|---|---|---|
| Framework | **Next.js 16 (App Router)** + React 19 + TypeScript | Bật `cacheComponents`. Xem lưu ý Next 16 trong `AGENTS.md` |
| Giao diện | **Tailwind CSS v4** | Design token khai báo trong `src/app/globals.css` (`@theme`) |
| Font | **Be Vietnam Pro** (tiêu đề và nội dung), **JetBrains Mono** (số liệu, nhãn) | Funnel Display của trang mẫu thiếu dấu tiếng Việt nên không dùng |
| Icon | `lucide-react` | |
| Database | **Supabase Postgres** | Bảng mô tả ở mục 5, SQL trong `supabase/schema.sql` |
| Đăng nhập | **Supabase Auth** (email + mật khẩu) | Tắt đăng ký công khai, chỉ có 1 tài khoản admin |
| Lưu file | **Supabase Storage**, bucket `media` (public read) | Avatar, ảnh dự án, CV PDF |
| Supabase SDK | `@supabase/supabase-js`, `@supabase/ssr` | |
| Form và validate | `react-hook-form` + `zod` + `@hookform/resolvers` | |
| Nội dung dự án | Markdown → `react-markdown` | |
| Deploy | **Vercel** | Biến môi trường ở mục 7 |

## 3. Bảng màu: **Safety Orange** (đã chốt 27/11/2026)

Ảnh tham chiếu: `mockups/v2/screenshots/4-safety-orange.png`. Token nằm trong `src/app/globals.css`.

| Token | Giá trị | Dùng cho |
|---|---|---|
| `--color-bg` | `#ededeb` | Nền trang |
| `--color-surface` | `#ffffff` | Thẻ, menu |
| `--color-ink` | `#0a0a0a` | Chữ chính, nút đen, khối liên hệ |
| `--color-muted` | `#5c5c5c` | Chữ phụ |
| `--color-line` | `#dadad6` | Đường kẻ |
| `--color-accent` | `#b83f00` | Chữ nhỏ màu cam (nhãn section, trạng thái): tương phản 4.78:1 |
| `--color-accent-display` | `#e65400` | Chữ lớn màu cam (tiêu đề, số liệu): tương phản 3.18:1 |
| `--color-highlight` | `#ff5f00` | Nền pill, khối highlight, menu đang chọn, trang trí |
| `--color-on-highlight` | `#ffffff` | Chữ trên nền highlight |
| `--color-tint` | `#e2e2df` | Nền khung ảnh dự án |
| `--color-screen` | `#0f0f0f` | Màn hình dashboard minh hoạ |

## 4. Sơ đồ trang

### Public

| Route | Nội dung |
|---|---|
| `/` | Trang chủ dạng một trang: Hero → Dự án nổi bật → **About me** → **Kỹ năng** → **Dự án** → **Thông tin** |
| `/projects` | Toàn bộ dự án, lọc theo tag |
| `/projects/[slug]` | Chi tiết dự án: ảnh, mô tả markdown, bảng thông số, số liệu, link |
| `not-found` | Trang 404 |

### Admin (bảo vệ bằng `src/proxy.ts` và kiểm tra lại ở server)

| Route | Nội dung |
|---|---|
| `/admin/login` | Đăng nhập |
| `/admin` | Tổng quan: số dự án, lần sửa gần nhất, lối tắt |
| `/admin/profile` | About me: tên, chức danh, tiểu sử, avatar, CV, trạng thái tìm việc, số liệu hero |
| `/admin/skills` | Nhóm kỹ năng và kỹ năng, sắp xếp thứ tự |
| `/admin/projects` | Danh sách dự án |
| `/admin/projects/new` | Tạo dự án |
| `/admin/projects/[id]` | Sửa dự án: ảnh bìa, markdown, thông số, số liệu, tag, nổi bật, công khai |
| `/admin/links` | GitHub, LinkedIn, Facebook, Email… |

## 5. Dữ liệu (Supabase)

| Bảng | Cột chính |
|---|---|
| `profile` (1 dòng) | `full_name, role, headline, intro, bio, avatar_url, location, cv_url, open_to_work, hero_stats jsonb, facts jsonb` |
| `skill_groups` | `id, name, description, icon, sort_order` |
| `skills` | `id, group_id → skill_groups, name, detail, sort_order` |
| `projects` | `id, slug (unique), title, summary, content (md), cover_url, category, status, tags text[], specs jsonb, metrics jsonb, repo_url, demo_url, featured, published, sort_order, started_at, ended_at, created_at, updated_at` |
| `social_links` | `id, platform, label, url, sort_order` |

**RLS (Row Level Security):**
- Ai cũng `select` được. Riêng `projects` thì khách chỉ thấy dòng có `published = true`.
- `insert / update / delete` chỉ cho người dùng đã đăng nhập **và** có email trong `private.app_admin`
  (hàm `private.is_admin()` trong `schema.sql`; schema `private` không được expose qua REST API).
- Bucket `media` public: xem ảnh qua URL công khai; chỉ admin được list/upload/sửa/xoá.

## 6. Chiến lược cache

- Phần đọc dữ liệu public nằm trong `src/lib/data/*.ts`, dùng `'use cache'` + `cacheTag('profile' | 'skills' | 'projects' | 'links')`
  với một Supabase client **không dùng cookie** (`src/lib/supabase/public.ts`).
- Server Action trong admin gọi `updateTag(tag)` sau khi ghi, để trang public cập nhật ngay.
- Phần đọc session của admin đặt sau `<Suspense>`, theo hướng dẫn "Authentication with Cache Components" của Next 16.

## 7. Biến môi trường

| Tên | Dùng ở |
|---|---|
| `NEXT_PUBLIC_SUPABASE_URL` | client + server |
| `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` | client + server (key `sb_publishable_…` hoặc anon key) |
| `NEXT_PUBLIC_SITE_URL` | metadata, sitemap |

Mẫu nằm trong `.env.example`. **Không commit `.env.local`.**

## 8. Lộ trình

- [x] **Giai đoạn 0: Khởi tạo.** Next.js, Tailwind, thư viện, tài liệu, khung thư mục, `schema.sql`
- [x] **Giai đoạn 1: Giao diện public (dữ liệu mẫu).** Design token, font, Header/Footer, các section trang chủ, `/projects`, `/projects/[slug]`, responsive
  - Dữ liệu mẫu: `src/lib/data/sample.ts`. Hàm đọc (`'use cache'` + `cacheTag`): `src/lib/data/{profile,skills,projects,links}.ts`
  - Tiêu đề hero hỗ trợ cú pháp `*chữ*` (màu nhấn) và `==chữ==` (khối highlight)
  - Dự án chưa có ảnh bìa sẽ tự vẽ màn hình dashboard từ `metrics` và `specs`
- [x] **Giai đoạn 2: Kết nối Supabase.** Tạo project, chạy `schema.sql`, seed, chuyển `src/lib/data` sang đọc DB, tạo bucket `media`
  - Project `my-portfolio` (ref `hejoczffggzxwmgmewjp`, ap-southeast-1, gói Free)
  - Kiểm tra quyền admin nằm ở schema `private` (`private.is_admin()`, `private.app_admin`), không lộ qua API
  - Policy ghi tách riêng insert/update/delete cho `authenticated`. Advisor: không còn cảnh báo WARN
  - `src/lib/data/*` đọc Supabase; nếu thiếu biến môi trường thì tự dùng `sample.ts`
  - **Còn lại:** thêm email admin vào `private.app_admin` (làm ở Giai đoạn 5)

> **Thứ tự mới (27/11/2026):** hoàn thiện website public trước, phần admin làm sau cùng.
> Trong lúc chưa có admin, nội dung được sửa trực tiếp trong Supabase → Table Editor.

- [ ] **Giai đoạn 3: Nội dung thật.** Thay dữ liệu mẫu bằng thông tin thật: hồ sơ, ảnh chân dung, CV, dự án, ảnh dự án, link mạng xã hội
- [x] **Giai đoạn 4: Hoàn thiện website + deploy.** SEO (metadata, OG image, sitemap, robots), favicon, 404, kiểm tra Lighthouse và accessibility, deploy Vercel
  - Live: https://quangtienpham.vercel.app (Vercel tự deploy khi push lên `main`)
  - Metadata + canonical + Open Graph/Twitter cho mọi trang; JSON-LD `Person` ở trang chủ
  - Ảnh chia sẻ sinh bằng `next/og` (`src/app/opengraph-image.tsx`, ảnh riêng cho mỗi dự án), font Be Vietnam Pro trong `src/assets/fonts`
  - `sitemap.xml`, `robots.txt` (chặn `/admin`), `icon.svg`, `apple-icon`
  - Cache dữ liệu `cacheLife("hours")`: sửa trong Supabase sẽ lên web trong khoảng 1 giờ (trước khi có admin + `updateTag`)
  - Lighthouse (mobile): Performance 91–93 · Accessibility 96 · Best practices 100 · SEO 100
  - Còn lại: tên miền riêng (tuỳ chọn); pill chữ trắng trên `#ff5f00` chỉ đạt 3.04:1 (giữ theo thiết kế)
- [x] **Tinh chỉnh giao diện (theo file góp ý 1.docx, 27/11/2026)**
  - Hero giới thiệu bản thân: tên + chức danh lớn, thẻ hồ sơ có ảnh tròn viền cam (chưa có ảnh → chữ cái đầu), địa điểm, nhãn, nút CV
  - Menu nổi: chữ mono in hoa, gạch chân cam trượt theo phần đang xem, icon GitHub/Email/LinkedIn/Facebook, nút CV
  - Kỹ năng dạng danh sách: mỗi kỹ năng 1 câu "đã làm gì" (cột `skills.detail`)
  - Chiều sâu: lưới chấm nền, nét mạch điện, thẻ có viền + bóng mềm, hover nổi lên
- [x] **Motion + gộp About vào hero (27/11/2026)** — thư viện `motion`
  - Header: logo ô đen, menu đánh số 01–04 với nền trượt theo chuột, chấm cam mục đang xem, trạng thái "Sẵn sàng nhận việc · giờ TP.HCM", thanh tiến độ cuộn
  - About gộp vào hero (`#about`): tên + chức danh trồi lên từng dòng, thẻ hồ sơ nghiêng 3D theo chuột, số liệu đếm tăng
  - Nền hero: đường mạch có "tín hiệu" chạy dọc dây (SVG animateMotion)
  - Hover: dòng kỹ năng, số liệu, biểu đồ trong thẻ dự án quét lại, chấm dữ liệu "live"
  - Trang dự án: sơ đồ luồng hệ thống (`projects.flow`) vẽ dần theo thao tác cuộn
  - Mọi hiệu ứng tắt khi bật prefers-reduced-motion. Lighthouse: Perf 87–90 · A11y 100 · BP 100 · SEO 100
- [x] **Bản v3 (27/11/2026)** — mockup: `mockups/v3/`
  - Menu "nhôm" (B2): rãnh xám lõm, mục đang xem là phím trắng nổi (trượt bằng motion), đèn LED cam; nút Liên hệ có LED xanh
  - Hero bỏ dòng "Xin chào" và hàng số liệu
  - Chân trang tối kiêm phần Liên hệ (`#contact`): lời mời + email, cột Điều hướng / Dự án / Kết nối, giờ TP.HCM, nút lên đầu trang
  - Hiệu ứng chuột "máy đo" toàn trang (`CursorProbe`): lưới chấm sáng cam quanh con trỏ, vòng ngắm + toạ độ, phóng to khi rê vào link; tắt trên cảm ứng và reduced-motion
- [ ] **Giai đoạn 5: Admin.** Đăng nhập (`/admin/login`, `src/proxy.ts`), CRUD Profile / Skills / Projects (upload ảnh, markdown preview) / Links, `updateTag` để trang public cập nhật ngay

## 9. Câu hỏi còn mở

1. ~~Bảng màu~~: đã chốt Safety Orange.
2. Có cần song ngữ Việt/Anh không? Nếu có, cần thêm cột `*_en` trước Giai đoạn 2.
3. Ảnh chân dung và nội dung thật của About me / Dự án.
4. Tên miền dự định dùng.
