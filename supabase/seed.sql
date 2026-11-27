-- =====================================================================
-- Nội dung portfolio (sinh tự động từ src/lib/data/sample.ts).
-- Chạy SAU schema.sql. Chạy lại sẽ XOÁ và nạp lại kỹ năng, dự án, liên kết.
-- =====================================================================
begin;

update public.profile set
  full_name = 'Quang Tiến',
  role = 'AI / Embedded Engineer',
  headline = 'Tôi đưa *AI* từ mô hình xuống ==thiết bị thật==',
  intro = 'Sinh viên Kỹ thuật Điều khiển và Tự động hoá, Trường Đại học Quốc tế – ĐHQG TP.HCM. Tôi huấn luyện và nén model, viết firmware cho ESP32, rồi nối kết quả lên dashboard web.',
  bio = 'Tôi thích những hệ thống mà AI không chỉ nằm trong notebook, mà chạy được trên **ESP32, Raspberry Pi** và tạo ra phản ứng ở thế giới thật.

Gần đây tôi nén một mô hình nhận diện viêm phổi xuống 630 KB để chạy ngay trên ESP32, và xây hệ thống phát hiện té ngã nhiều người bằng YOLOv8-Pose kết hợp BiLSTM, có còi báo tại chỗ, ảnh gửi qua Telegram và dashboard theo dõi realtime.

Ngoài phần nhúng, tôi cũng làm web: một hệ thống ERP nội bộ và website doanh nghiệp có hero 3D, dùng React, Next.js, Firebase và Supabase.',
  avatar_url = '/images/quang-tien.webp',
  location = 'TP.HCM',
  cv_url = null,
  open_to_work = true,
  hero_stats = '[{"value":"630KB","label":"model AI chạy trên ESP32"},{"value":"346ms","label":"suy luận 1 ảnh X-quang"},{"value":"98.5%","label":"recall viêm phổi"},{"value":"16","label":"phân hệ ERP đã xây"}]'::jsonb,
  facts = '[{"label":"Trường","value":"ĐH Quốc tế – ĐHQG TP.HCM"},{"label":"Chuyên ngành","value":"Kỹ thuật Điều khiển & Tự động hoá"},{"label":"Định hướng","value":"AI / Embedded"}]'::jsonb
where id = 1;

delete from public.skills;
delete from public.skill_groups;
delete from public.projects;
delete from public.social_links;

insert into public.skill_groups (id, name, description, icon, sort_order) values ('57fa8ccf-555c-4dc5-94fd-aa7035b68613', 'Embedded', 'Firmware cho vi điều khiển và phần cứng cảnh báo tại chỗ.', 'cpu', 0);
insert into public.skills (group_id, name, detail, sort_order) values ('57fa8ccf-555c-4dc5-94fd-aa7035b68613', 'C/C++ · ESP32', 'Firmware có web server và WiFi riêng, quản lý RAM để chạy model AI trên chip.', 0);
insert into public.skills (group_id, name, detail, sort_order) values ('57fa8ccf-555c-4dc5-94fd-aa7035b68613', 'PlatformIO', 'Build, nạp, đọc Serial và tự động đánh giá model qua cổng USB.', 1);
insert into public.skills (group_id, name, detail, sort_order) values ('57fa8ccf-555c-4dc5-94fd-aa7035b68613', 'Ngoại vi', 'Còi, LED, màn hình TFT ST7735 cho hộp cảnh báo té ngã.', 2);
insert into public.skills (group_id, name, detail, sort_order) values ('57fa8ccf-555c-4dc5-94fd-aa7035b68613', 'Raspberry Pi · Linux', 'Chạy nhận diện realtime với camera, Flask và agent tự khởi động bằng systemd.', 3);
insert into public.skill_groups (id, name, description, icon, sort_order) values ('3d1e1511-e3bf-4fcd-bbee-a5654be9dba6', 'Edge AI', 'Đưa model từ notebook xuống thiết bị có vài trăm KB RAM.', 'brain', 1);
insert into public.skills (group_id, name, detail, sort_order) values ('3d1e1511-e3bf-4fcd-bbee-a5654be9dba6', 'TensorFlow / Keras', 'Train MobileNetV2 phân loại ảnh X-quang 64×64.', 0);
insert into public.skills (group_id, name, detail, sort_order) values ('3d1e1511-e3bf-4fcd-bbee-a5654be9dba6', 'Quantization int8', 'Nén model còn 630 KB, chọn ngưỡng trên tập val, 99.2% khớp nhãn với laptop.', 1);
insert into public.skills (group_id, name, detail, sort_order) values ('3d1e1511-e3bf-4fcd-bbee-a5654be9dba6', 'TFLite Micro', 'Suy luận trên ESP32-WROOM khoảng 346 ms/ảnh, chia RAM tĩnh và heap.', 2);
insert into public.skills (group_id, name, detail, sort_order) values ('3d1e1511-e3bf-4fcd-bbee-a5654be9dba6', 'PyTorch', 'Huấn luyện BiLSTM (FallNet) phân loại chuỗi tư thế.', 3);
insert into public.skill_groups (id, name, description, icon, sort_order) values ('03f05ded-19fa-43f9-9352-4b0ee080e658', 'Computer Vision', 'Hiểu chuyển động của con người từ video theo thời gian thực.', 'eye', 2);
insert into public.skills (group_id, name, detail, sort_order) values ('03f05ded-19fa-43f9-9352-4b0ee080e658', 'YOLOv8-Pose', 'Trích khung xương cho nhiều người cùng lúc từ camera.', 0);
insert into public.skills (group_id, name, detail, sort_order) values ('03f05ded-19fa-43f9-9352-4b0ee080e658', 'Pose tracking', 'Theo dõi từng người độc lập, 66 đặc trưng mỗi bước thời gian.', 1);
insert into public.skills (group_id, name, detail, sort_order) values ('03f05ded-19fa-43f9-9352-4b0ee080e658', 'BiLSTM', 'Phân loại 4 trạng thái từ cửa sổ 2 giây, chia tập tránh rò rỉ dữ liệu.', 2);
insert into public.skills (group_id, name, detail, sort_order) values ('03f05ded-19fa-43f9-9352-4b0ee080e658', 'OpenCV · Python', 'Đọc camera và video, vẽ kết quả, chụp ảnh hiện trường gửi Telegram.', 3);
insert into public.skill_groups (id, name, description, icon, sort_order) values ('6a863de5-1d73-4f2f-90e3-3640d520c613', 'Web & Cloud', 'Dashboard và web app để đưa dữ liệu thiết bị tới người dùng.', 'cloud', 3);
insert into public.skills (group_id, name, detail, sort_order) values ('6a863de5-1d73-4f2f-90e3-3640d520c613', 'React · Next.js · TypeScript', 'Dashboard giám sát té ngã, ERP 16 phân hệ và chính portfolio này.', 0);
insert into public.skills (group_id, name, detail, sort_order) values ('6a863de5-1d73-4f2f-90e3-3640d520c613', 'Supabase', 'Postgres, Auth, Storage, RLS cho dashboard thiết bị và portfolio.', 1);
insert into public.skills (group_id, name, detail, sort_order) values ('6a863de5-1d73-4f2f-90e3-3640d520c613', 'Firebase', 'Auth và Firestore với security rules cho hệ thống ERP.', 2);
insert into public.skills (group_id, name, detail, sort_order) values ('6a863de5-1d73-4f2f-90e3-3640d520c613', 'Vercel', 'Deploy web app và serverless functions.', 3);

insert into public.projects
  (slug, title, summary, content, cover_url, category, status, tags, specs, metrics, flow,
   repo_url, demo_url, featured, published, sort_order, started_at, ended_at)
values (
  'fall-detection-system', 'Fall Detection System', 'Phát hiện té ngã cho nhiều người cùng lúc bằng YOLOv8-Pose và BiLSTM. Cảnh báo tại chỗ qua ESP32, gửi ảnh hiện trường qua Telegram và theo dõi trên dashboard realtime.',
  '## Bài toán

Người cao tuổi hoặc bệnh nhân có thể bị ngã khi ở một mình. Hệ thống cần nhận ra ca ngã ngay lập tức, phân biệt được với việc ngồi hay nằm bình thường, và báo cho người thân kèm bằng chứng.

## Cách hoạt động

- **YOLOv8n-Pose** trích xuất khung xương cho **nhiều người cùng lúc**, mỗi người được theo dõi độc lập.
- Mỗi người có một cửa sổ **2 giây** chuỗi tư thế, biến thành **66 đặc trưng** mỗi bước.
- Mạng **BiLSTM (FallNet)** phân loại 4 trạng thái: `normal`, `sit`, `lie`, `fall`.
- Dữ liệu train gộp nhiều nguồn (FallVision, GMDCSA24, CCTV, video tự quay) và chia tập để **không rò rỉ dữ liệu**.

## Cảnh báo 2 tầng

1. **Ngay lập tức:** gửi lệnh tới **ESP32** để bật còi, đèn LED đỏ và hiển thị trên màn hình TFT.
2. **Sau 10 giây:** nếu người ngã vẫn bất động, hệ thống chụp ảnh hiện trường và gửi kèm thời điểm ngã qua **Telegram Bot**.

## Dashboard

Một agent chạy trên Raspberry Pi đẩy heartbeat, ca ngã và ảnh lên **Supabase**. Website quản trị (React + Vite) hiển thị camera trực tiếp, xác suất 4 tư thế theo thời gian thực, lịch sử ca ngã, thống kê và trạng thái thiết bị. Khi mất mạng, ca ngã được lưu tạm và gửi bù khi có mạng lại.',
  null, 'Computer Vision · AIoT', 'done', array['Computer Vision', 'Edge AI', 'ESP32', 'Raspberry Pi']::text[],
  '[{"label":"Loại","value":"Hệ thống giám sát · AIoT"},{"label":"Mô hình","value":"YOLOv8n-Pose + BiLSTM (FallNet)"},{"label":"Phần cứng","value":"Raspberry Pi · camera · ESP32 (còi, LED, TFT)"},{"label":"Phần mềm","value":"Python · Flask · React + Supabase"}]'::jsonb,
  '[{"value":"4","label":"trạng thái tư thế"},{"value":"2 s","label":"cửa sổ chuỗi pose"},{"value":"10 s","label":"gửi ảnh qua Telegram"}]'::jsonb,
  array['Camera', 'YOLOv8-Pose · khung xương', 'BiLSTM · 4 trạng thái', 'ESP32 · còi + LED', 'Telegram + Dashboard']::text[],
  null, null, true, true, 0,
  null, null
);
insert into public.projects
  (slug, title, summary, content, cover_url, category, status, tags, specs, metrics, flow,
   repo_url, demo_url, featured, published, sort_order, started_at, ended_at)
values (
  'pneumonia-detection-esp32', 'Pneumonia Detection on ESP32', 'Mô hình MobileNetV2 int8 chỉ 630 KB chạy trực tiếp trên ESP32. Điện thoại kết nối WiFi của chip, chụp ảnh X-quang và nhận kết quả sau khoảng 350 ms.',
  '## Ý tưởng

Một thiết bị sàng lọc viêm phổi giá rẻ, không cần internet: toàn bộ AI chạy trên một con **ESP32-WROOM-32D**. ESP32 tự phát WiFi, điện thoại vào trang web của chip, chụp phim X-quang và nhận kết quả **Bình thường**, **Không chắc chắn** hoặc **Nghi viêm phổi**.

## Pipeline

1. Chia dữ liệu theo bệnh nhân thành train / val / test.
2. Thu ảnh về 64×64, train **MobileNetV2**.
3. Lượng tử hoá **int8**, chọn ngưỡng và vùng "không chắc chắn" trên tập val.
4. Xuất model và giao diện web thành file `.h` cho firmware (PlatformIO + TFLite Micro).
5. Gửi 624 ảnh test xuống ESP32 thật qua USB để so với kết quả trên laptop.

## Thách thức kỹ thuật

- **Bộ nhớ:** model cần khoảng 125 KB RAM nhưng ESP32 không có vùng liền mạch đủ lớn, nên tách thành 66 KB RAM tĩnh và khoảng 72 KB lấy từ heap.
- **Chuẩn hoá nằm trong model:** ESP32 chỉ đưa pixel thô vào, không cần xử lý ảnh trên chip.
- **Tự kiểm tra khi khởi động:** chạy 2 ảnh mẫu và so với kết quả trên laptop.

## Kết quả (624 ảnh test)

| Chỉ số | Giá trị |
|---|---|
| Accuracy | 0.846 |
| AUC | 0.950 |
| Recall viêm phổi | 0.985 |
| Recall bình thường | 0.615 |
| ESP32 khớp nhãn với laptop | 99.2% |
| Thời gian chạy | ~346 ms / ảnh |',
  null, 'TinyML · Medical AI', 'done', array['TinyML', 'Edge AI', 'ESP32']::text[],
  '[{"label":"Loại","value":"TinyML · Y tế"},{"label":"Mô hình","value":"MobileNetV2 int8 · 630 KB"},{"label":"Phần cứng","value":"ESP32-WROOM-32D (4 MB Flash)"},{"label":"Dữ liệu","value":"Chest X-Ray (Kaggle, CC BY 4.0)"}]'::jsonb,
  '[{"value":"346 ms","label":"suy luận / ảnh trên ESP32"},{"value":"0.950","label":"AUC trên tập test"},{"value":"98.5%","label":"recall viêm phổi"}]'::jsonb,
  array['Điện thoại chụp X-quang', 'Ảnh xám 64×64', 'ESP32 · MobileNetV2 int8', 'Kết quả trên trang web']::text[],
  'https://github.com/QUAGTIEN/pneumonia-cv', null, false, true, 1,
  '2026-10-29', '2026-11-10'
);
insert into public.projects
  (slug, title, summary, content, cover_url, category, status, tags, specs, metrics, flow,
   repo_url, demo_url, featured, published, sort_order, started_at, ended_at)
values (
  'sunflower-erp', 'Sunflower ERP', 'Hệ thống ERP nội bộ cho doanh nghiệp tem nhãn, chạy trọn quy trình từ CRM, đơn hàng, thiết kế, mua hàng, kho, sản xuất đến giao hàng và kế toán.',
  '## Tổng quan

ERP nội bộ cho quy trình kinh doanh và sản xuất tem nhãn của Sunflower:

**CRM → đơn hàng (PO) → thiết kế / mua hàng / kho / sản xuất → giao hàng → kế toán.**

## Các phân hệ

CRM, bán hàng, quản lý bán hàng, thiết kế, mua hàng, kho, sản xuất, giao hàng, kế toán, chấm công, lịch làm việc, chat nội bộ, bản đồ thương mại, danh mục, dashboard và quản trị.

## Kỹ thuật

- SPA **React 19 + TypeScript + Vite**, tổ chức theo từng phân hệ nghiệp vụ.
- **Firebase Auth + Firestore** với security rules, **Vercel Functions** cho các nghiệp vụ ghi sổ cần transaction.
- Test bằng `node:test`, phân quyền màn hình theo vai trò.',
  null, 'Web App · ERP', 'live', array['Web App', 'React', 'Firebase']::text[],
  '[{"label":"Loại","value":"Web app nội bộ (ERP)"},{"label":"Frontend","value":"React 19 · TypeScript · Vite"},{"label":"Backend","value":"Firebase Auth + Firestore · Vercel Functions"},{"label":"Thời gian","value":"08 — 11/2026"}]'::jsonb,
  '[{"value":"16","label":"phân hệ nghiệp vụ"},{"value":"React 19","label":"+ TypeScript"},{"value":"Live","label":"trên Vercel"}]'::jsonb,
  array['CRM', 'Đơn hàng (PO)', 'Thiết kế · Mua hàng · Kho', 'Sản xuất · Giao hàng', 'Kế toán']::text[],
  'https://github.com/QUAGTIEN/sunflower-erp', 'https://sunflower-erp-alpha.vercel.app', false, true, 2,
  '2026-08-08', null
);
insert into public.projects
  (slug, title, summary, content, cover_url, category, status, tags, specs, metrics, flow,
   repo_url, demo_url, featured, published, sort_order, started_at, ended_at)
values (
  'sunflower-corporate-website', 'Sunflower Corporate Website', 'Website doanh nghiệp B2B cho công ty tem nhãn, có hero 3D cuộn tem nhãn chuyển động theo thao tác cuộn trang.',
  '## Tổng quan

Website giới thiệu doanh nghiệp in tem nhãn và bao bì tại Hà Nội, mục tiêu tạo niềm tin, giới thiệu sản phẩm, năng lực và nhận yêu cầu báo giá.

## Thiết kế

- Phong cách **Refined Industrial Minimalism**: tông ngà, be, xám ấm và than chì, gọn và rõ.
- **Hero 3D**: một cuộn tem nhãn chân thực trong không gian studio, camera và các lớp vật liệu tách ra theo thao tác cuộn trang.
- 7 trang: Trang chủ, Giới thiệu, Sản phẩm, Giải pháp, Năng lực, Dự án, Liên hệ & báo giá.

## Kỹ thuật

**Next.js 15**, **React Three Fiber** + Drei cho 3D, **GSAP ScrollTrigger** cho chuyển động, Tailwind CSS cho giao diện.',
  null, 'Web · 3D', 'live', array['Web App', 'Next.js', 'Three.js']::text[],
  '[{"label":"Loại","value":"Website doanh nghiệp B2B"},{"label":"Stack","value":"Next.js 15 · TypeScript · Tailwind"},{"label":"3D & motion","value":"React Three Fiber · GSAP ScrollTrigger"},{"label":"Thời gian","value":"10/2026"}]'::jsonb,
  '[{"value":"7","label":"trang chính"},{"value":"3D","label":"hero theo thao tác cuộn"},{"value":"Live","label":"trên Vercel"}]'::jsonb,
  array['Người xem cuộn trang', 'GSAP ScrollTrigger', 'Camera 3D di chuyển', 'Tách lớp vật liệu tem nhãn']::text[],
  'https://github.com/QUAGTIEN/landing-page-sunflower', 'https://landing-page-sunflower.vercel.app', false, true, 3,
  '2026-10-26', null
);

insert into public.social_links (platform, label, url, sort_order) values ('github', 'GitHub', 'https://github.com/QUAGTIEN', 0);
insert into public.social_links (platform, label, url, sort_order) values ('email', 'Email', 'mailto:quangtienpham4705@gmail.com', 1);

commit;
