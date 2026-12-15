-- =====================================================================
-- Nội dung portfolio (đồng bộ với src/lib/data/sample.ts).
-- Chạy SAU schema.sql. Chạy lại sẽ XOÁ và nạp lại kỹ năng, dự án, liên kết.
-- =====================================================================
begin;

update public.profile set
  full_name = 'Quang Tiến',
  role = 'AI / Embedded Engineer',
  headline = 'Tôi đưa *AI* từ mô hình xuống ==thiết bị thật==',
  intro = 'Sinh viên Kỹ thuật Điều khiển và Tự động hoá, Trường Đại học Quốc tế – ĐHQG TP.HCM. Tôi huấn luyện và nén model, viết firmware cho ESP32, rồi nối kết quả lên dashboard web.',
  bio = 'Tôi thích những hệ thống mà AI không chỉ nằm trong notebook, mà chạy được trên **ESP32, Raspberry Pi** và tạo ra phản ứng ở thế giới thật.

Gần đây tôi nén một mô hình nhận diện viêm phổi xuống 630 KB để chạy ngay trên ESP32, xây hệ thống phát hiện té ngã nhiều người bằng YOLOv8-Pose kết hợp BiLSTM và chế tạo xe robot FPV dò line dùng ESP32-CAM.

Ngoài phần nhúng, tôi cũng xây dựng web app thực tế: hệ thống ERP nội bộ 16 phân hệ và website doanh nghiệp có hero 3D bằng React, Next.js, Firebase và Supabase.',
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

insert into public.skill_groups (id, name, description, icon, sort_order) values ('57fa8ccf-555c-4dc5-94fd-aa7035b68613', 'Embedded', 'Lập trình thiết bị chạy được ngoài đời thật.', 'cpu', 0);
insert into public.skills (group_id, name, detail, sort_order) values ('57fa8ccf-555c-4dc5-94fd-aa7035b68613', 'C/C++ · ESP32', 'Firmware và web server trên chip', 0);
insert into public.skills (group_id, name, detail, sort_order) values ('57fa8ccf-555c-4dc5-94fd-aa7035b68613', 'PlatformIO', 'Build, nạp và kiểm thử tự động', 1);
insert into public.skills (group_id, name, detail, sort_order) values ('57fa8ccf-555c-4dc5-94fd-aa7035b68613', 'Ngoại vi', 'Cảm biến, màn hình, còi, động cơ', 2);
insert into public.skills (group_id, name, detail, sort_order) values ('57fa8ccf-555c-4dc5-94fd-aa7035b68613', 'Raspberry Pi · Linux', 'Chạy AI với camera, tự khởi động', 3);
insert into public.skill_groups (id, name, description, icon, sort_order) values ('3d1e1511-e3bf-4fcd-bbee-a5654be9dba6', 'Edge AI', 'Đưa AI vào con chip nhỏ, không cần máy chủ.', 'brain', 1);
insert into public.skills (group_id, name, detail, sort_order) values ('3d1e1511-e3bf-4fcd-bbee-a5654be9dba6', 'TensorFlow / Keras', 'Huấn luyện MobileNetV2', 0);
insert into public.skills (group_id, name, detail, sort_order) values ('3d1e1511-e3bf-4fcd-bbee-a5654be9dba6', 'Quantization int8', 'Nén model còn 630 KB', 1);
insert into public.skills (group_id, name, detail, sort_order) values ('3d1e1511-e3bf-4fcd-bbee-a5654be9dba6', 'TFLite Micro', 'Chạy trên ESP32, 346 ms mỗi ảnh', 2);
insert into public.skills (group_id, name, detail, sort_order) values ('3d1e1511-e3bf-4fcd-bbee-a5654be9dba6', 'PyTorch', 'Huấn luyện BiLSTM chuỗi tư thế', 3);
insert into public.skill_groups (id, name, description, icon, sort_order) values ('03f05ded-19fa-43f9-9352-4b0ee080e658', 'Computer Vision', 'Giúp máy hiểu chuyển động của con người.', 'eye', 2);
insert into public.skills (group_id, name, detail, sort_order) values ('03f05ded-19fa-43f9-9352-4b0ee080e658', 'YOLOv8-Pose', 'Trích khung xương nhiều người', 0);
insert into public.skills (group_id, name, detail, sort_order) values ('03f05ded-19fa-43f9-9352-4b0ee080e658', 'Pose tracking', 'Theo dõi riêng từng người', 1);
insert into public.skills (group_id, name, detail, sort_order) values ('03f05ded-19fa-43f9-9352-4b0ee080e658', 'BiLSTM', 'Phân loại 4 trạng thái tư thế', 2);
insert into public.skills (group_id, name, detail, sort_order) values ('03f05ded-19fa-43f9-9352-4b0ee080e658', 'OpenCV · Python', 'Xử lý camera và video', 3);
insert into public.skill_groups (id, name, description, icon, sort_order) values ('6a863de5-1d73-4f2f-90e3-3640d520c613', 'Web & Cloud', 'Đưa dữ liệu thiết bị lên web cho người dùng.', 'cloud', 3);
insert into public.skills (group_id, name, detail, sort_order) values ('6a863de5-1d73-4f2f-90e3-3640d520c613', 'React · Next.js · TypeScript', 'Dashboard, ERP và web 3D', 0);
insert into public.skills (group_id, name, detail, sort_order) values ('6a863de5-1d73-4f2f-90e3-3640d520c613', 'Supabase', 'Dữ liệu, đăng nhập, phân quyền', 1);
insert into public.skills (group_id, name, detail, sort_order) values ('6a863de5-1d73-4f2f-90e3-3640d520c613', 'Firebase', 'Dữ liệu và bảo mật cho ERP', 2);
insert into public.skills (group_id, name, detail, sort_order) values ('6a863de5-1d73-4f2f-90e3-3640d520c613', 'Vercel', 'Triển khai web và API', 3);

insert into public.projects
  (slug, title, summary, content, cover_url, gallery, category, status, tags, specs, metrics, flow,
   repo_url, demo_url, featured, published, sort_order, started_at, ended_at)
values (
  'fall-detection-system', 'Fall Detection System', 'Camera nhận ra người bị ngã, bật còi tại chỗ và gửi ảnh cho người thân qua Telegram.',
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
  '/images/projects/fall-detection.webp', array['/images/projects/fall-dashboard.webp', '/images/projects/fall-mobile.webp']::text[], 'Computer Vision · AIoT', 'done', array['Computer Vision', 'Edge AI', 'ESP32', 'Raspberry Pi']::text[],
  '[{"label":"Loại","value":"Hệ thống giám sát · AIoT"},{"label":"Mô hình","value":"YOLOv8n-Pose + BiLSTM (FallNet)"},{"label":"Phần cứng","value":"Raspberry Pi · camera · ESP32 (còi, LED, TFT)"},{"label":"Phần mềm","value":"Python · Flask · React + Supabase"}]'::jsonb,
  '[{"value":"4","label":"trạng thái tư thế"},{"value":"2 s","label":"cửa sổ chuỗi pose"},{"value":"10 s","label":"gửi ảnh qua Telegram"}]'::jsonb,
  array['Camera', 'YOLOv8-Pose · khung xương', 'BiLSTM · 4 trạng thái', 'ESP32 · còi + LED', 'Telegram + Dashboard']::text[],
  null, null, true, true, 0,
  null, null
);

insert into public.projects
  (slug, title, summary, content, cover_url, gallery, category, status, tags, specs, metrics, flow,
   repo_url, demo_url, featured, published, sort_order, started_at, ended_at)
values (
  'pneumonia-detection-esp32', 'Pneumonia Detection on ESP32', 'Chip ESP32 tự phân tích ảnh X-quang phổi trong khoảng 350 ms, không cần Internet.',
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
  '/images/projects/pneumonia-esp32.webp', array['/images/projects/pneumonia-xray.webp', '/images/projects/pneumonia-confusion.webp', '/images/projects/pneumonia-training.webp']::text[], 'TinyML · Medical AI', 'done', array['TinyML', 'Edge AI', 'ESP32']::text[],
  '[{"label":"Loại","value":"TinyML · Y tế"},{"label":"Mô hình","value":"MobileNetV2 int8 · 630 KB"},{"label":"Phần cứng","value":"ESP32-WROOM-32D (4 MB Flash)"},{"label":"Dữ liệu","value":"Chest X-Ray (Kaggle, CC BY 4.0)"}]'::jsonb,
  '[{"value":"346 ms","label":"suy luận / ảnh trên ESP32"},{"value":"0.950","label":"AUC trên tập test"},{"value":"98.5%","label":"recall viêm phổi"}]'::jsonb,
  array['Điện thoại chụp X-quang', 'Ảnh xám 64×64', 'ESP32 · MobileNetV2 int8', 'Kết quả trên trang web']::text[],
  'https://github.com/QUAGTIEN/pneumonia-cv', null, false, true, 1,
  '2026-10-29', '2026-11-10'
);

insert into public.projects
  (slug, title, summary, content, cover_url, gallery, category, status, tags, specs, metrics, flow,
   repo_url, demo_url, featured, published, sort_order, started_at, ended_at)
values (
  'fpv-line-following-robot', 'FPV Line-Following Robot', 'Xe robot truyền hình trực tiếp, lái bằng điện thoại hoặc tự chạy theo vạch.',
  '## Tổng quan

Xe robot 4 bánh tự thiết kế và lắp ráp phần cứng hoàn chỉnh, kết hợp **ESP32-CAM** truyền hình ảnh góc nhìn thứ nhất (FPV) về giao diện web điều khiển trên điện thoại theo thời gian thực.

## Phần cứng & Cảm biến

- **Khối xử lý & truyền hình ảnh:** ESP32 gắn trên mạch mở rộng terminal làm bộ điều khiển trung tâm, kết hợp **ESP32-CAM** gắn trục đứng phía trước để thu hình góc rộng.
- **Nhận thức môi trường:** Cảm biến siêu âm **HC-SR04** đo khoảng cách chướng ngại vật phía trước (hiển thị trực tiếp trên khung camera, vd `D: 92.5 cm`) và cụm **5 mắt hồng ngoại** bám vạch đen.
- **Động lực & Nguồn:** Mạch cầu H **L298N** điều khiển 4 động cơ DC cấp nguồn từ cụm pin **18650**, kèm hệ thống đèn LED gầm và màn hình LCD báo trạng thái.

## Giao diện điều khiển Web (FPV)

- Hiển thị luồng camera trực tiếp kèm **lưới căn đường (Guide overlay)** có thể bật/tắt và tinh chỉnh vị trí (`W-`, `W+`, `B-`, `B+`, `UP/DOWN`, `RESET`, `LED`).
- Chuyển tức thì giữa 2 chế độ **MANUAL** (cụm phím điều hướng + nút dừng khẩn `STOP`) và **LINE** (tự động bám line).
- Hai thanh trượt chỉnh tốc độ độc lập cho từng chế độ (**Manual speed** và **Line speed**).',
  '/images/projects/fpv-robot-cover.webp', array['/images/projects/fpv-robot-cover.webp', '/images/projects/fpv-robot-led.webp', '/images/projects/fpv-robot-ui.webp']::text[], 'Robotics · Embedded', 'done', array['Robotics', 'ESP32', 'Embedded']::text[],
  '[{"label":"Loại","value":"Xe robot tự hành & điều khiển FPV"},{"label":"Vi điều khiển","value":"ESP32 + ESP32-CAM"},{"label":"Cảm biến","value":"Siêu âm HC-SR04 · Dò line IR 5 mắt"},{"label":"Truyền động","value":"L298N · 4 động cơ DC · Pin 18650"}]'::jsonb,
  '[{"value":"2 chế độ","label":"Manual & tự dò line"},{"value":"FPV","label":"stream camera + vạch căn"},{"value":"HC-SR04","label":"đo khoảng cách realtime"}]'::jsonb,
  array['ESP32-CAM · FPV', 'HC-SR04 + IR 5 mắt', 'ESP32 · điều khiển', 'L298N · 4 động cơ', 'Web UI · Manual / Line']::text[],
  null, null, false, true, 2,
  null, null
);

insert into public.projects
  (slug, title, summary, content, cover_url, gallery, category, status, tags, specs, metrics, flow,
   repo_url, demo_url, featured, published, sort_order, started_at, ended_at)
values (
  'sunflower-erp', 'Sunflower ERP', 'Phần mềm quản lý trọn quy trình sản xuất tem nhãn, từ khách hàng đến kế toán.',
  '## Tổng quan

ERP nội bộ cho quy trình kinh doanh và sản xuất tem nhãn của Sunflower:

**CRM → đơn hàng (PO) → thiết kế / mua hàng / kho / sản xuất → giao hàng → kế toán.**

## Các phân hệ nổi bật

- **Dashboard Tổng quan:** Theo dõi hồ sơ dữ liệu thô, lead tiềm năng, khách hàng hợp tác, biểu đồ doanh thu 6 tháng và hàng đợi xử lý đơn hàng theo từng bộ phận.
- **Bản đồ thương mại toàn quốc:** Trực quan hoá mật độ khách hàng, lead và địa bàn phụ trách theo từng tỉnh/thành trên bản đồ Việt Nam, hỗ trợ lọc theo lớp dữ liệu và nhân viên sale.
- **Phân loại 61 tiêu chí khách hàng:** Chuẩn hoá hồ sơ khách theo 8 nhóm (tiến độ mẫu, giá, tương tác, quy mô, ngành nghề…) giúp đội ngũ kinh doanh chăm sóc chính xác.
- **Đầy đủ 16 phân hệ:** CRM, bán hàng, quản lý bán hàng, thiết kế, mua hàng, kho, sản xuất, giao hàng, kế toán, chấm công, lịch làm việc, chat nội bộ, bản đồ thương mại, danh mục, dashboard và quản trị.

## Kỹ thuật

- SPA **React 19 + TypeScript + Vite**, tổ chức theo từng phân hệ nghiệp vụ.
- **Firebase Auth + Firestore** với security rules, **Vercel Functions** cho các nghiệp vụ ghi sổ cần transaction.
- Test bằng `node:test`, phân quyền màn hình theo vai trò.',
  '/images/projects/sunflower-erp-dashboard.webp', array['/images/projects/sunflower-erp-dashboard.webp', '/images/projects/sunflower-erp-map.webp', '/images/projects/sunflower-erp-customer-form.webp', '/images/projects/sunflower-erp-classification.webp']::text[], 'Web App · ERP', 'live', array['Web App', 'React', 'Firebase']::text[],
  '[{"label":"Loại","value":"Web app nội bộ (ERP)"},{"label":"Frontend","value":"React 19 · TypeScript · Vite"},{"label":"Backend","value":"Firebase Auth + Firestore · Vercel Functions"},{"label":"Thời gian","value":"08 — 11/2026"}]'::jsonb,
  '[{"value":"16","label":"phân hệ nghiệp vụ"},{"value":"61","label":"tiêu chí phân loại khách"},{"value":"Live","label":"trên Vercel"}]'::jsonb,
  array['CRM', 'Đơn hàng (PO)', 'Thiết kế · Mua hàng · Kho', 'Sản xuất · Giao hàng', 'Kế toán']::text[],
  'https://github.com/QUAGTIEN/sunflower-erp', 'https://sunflower-erp-alpha.vercel.app', false, true, 3,
  '2026-08-08', null
);

insert into public.projects
  (slug, title, summary, content, cover_url, gallery, category, status, tags, specs, metrics, flow,
   repo_url, demo_url, featured, published, sort_order, started_at, ended_at)
values (
  'sunflower-corporate-website', 'Sunflower Corporate Website', 'Website công ty tem nhãn với cuộn tem 3D chuyển động theo thao tác cuộn trang.',
  '## Tổng quan

Website giới thiệu doanh nghiệp in tem nhãn và bao bì tại Hà Nội, mục tiêu tạo niềm tin, giới thiệu sản phẩm, năng lực và nhận yêu cầu báo giá.

## Thiết kế

- Phong cách **Refined Industrial Minimalism**: tông ngà, be, xám ấm và than chì, gọn và rõ.
- **Hero 3D**: một cuộn tem nhãn chân thực trong không gian studio, camera và các lớp vật liệu tách ra theo thao tác cuộn trang.
- 7 trang: Trang chủ, Giới thiệu, Sản phẩm, Giải pháp, Năng lực, Dự án, Liên hệ & báo giá.

## Kỹ thuật

**Next.js 15**, **React Three Fiber** + Drei cho 3D, **GSAP ScrollTrigger** cho chuyển động, Tailwind CSS cho giao diện.',
  null, array[]::text[], 'Web · 3D', 'live', array['Web App', 'Next.js', 'Three.js']::text[],
  '[{"label":"Loại","value":"Website doanh nghiệp B2B"},{"label":"Stack","value":"Next.js 15 · TypeScript · Tailwind"},{"label":"3D & motion","value":"React Three Fiber · GSAP ScrollTrigger"},{"label":"Thời gian","value":"10/2026"}]'::jsonb,
  '[{"value":"7","label":"trang chính"},{"value":"3D","label":"hero theo thao tác cuộn"},{"value":"Live","label":"trên Vercel"}]'::jsonb,
  array['Người xem cuộn trang', 'GSAP ScrollTrigger', 'Camera 3D di chuyển', 'Tách lớp vật liệu tem nhãn']::text[],
  'https://github.com/QUAGTIEN/landing-page-sunflower', 'https://landing-page-sunflower.vercel.app/', false, true, 4,
  '2026-10-26', null
);

insert into public.projects
  (slug, title, summary, content, cover_url, gallery, category, status, tags, specs, metrics, flow,
   repo_url, demo_url, featured, published, sort_order, started_at, ended_at)
values (
  'robot-phan-loai-rac', 'Robot phân loại rác', 'Robot sáu bánh có pin mặt trời, dùng chổi quét và băng chuyền để gom rác vào thùng phân loại.',
  '## Tổng quan

Robot di động sáu bánh dùng để gom rác trên mặt đất. Chổi quét ở đầu xe đưa rác lên băng chuyền, băng chuyền chuyển rác về thùng chứa phía sau. Tấm pin mặt trời đặt trên nóc xe.

## Cơ khí

- Hệ treo **rocker-bogie** giúp sáu bánh bám đất khi địa hình không phẳng.
- Toàn bộ khung, hệ treo, băng chuyền và cụm chổi được dựng mô hình 3D trước khi lắp.

## Điều khiển

- **Arduino Mega** điều khiển 6 động cơ qua 3 mạch L298N và 4 servo lái.
- Firmware tính góc lái và tốc độ từng bánh để đi thẳng, rẽ và xoay tại chỗ.
- Nhận lệnh từ **Raspberry Pi** qua USB hoặc từ điện thoại qua Bluetooth HC-05.
- Có nút dừng khẩn, đo pin và cảm biến vật cản phía trước.

## Đang phát triển

Phần nhận diện và phân loại rác bằng camera trên Raspberry Pi.',
  '/images/projects/trash-robot.webp', array['/images/projects/trash-robot.webp', '/images/projects/trash-robot-3d.webp']::text[], 'Robotics · Embedded', 'building', array['Robotics', 'Embedded', 'Raspberry Pi']::text[],
  '[{"label":"Loại","value":"Robot di động gom rác"},{"label":"Khung gầm","value":"6 bánh · hệ treo rocker-bogie"},{"label":"Điều khiển","value":"Arduino Mega · Raspberry Pi"},{"label":"Truyền động","value":"6 động cơ · 3 L298N · 4 servo lái MG996R"}]'::jsonb,
  '[{"value":"6","label":"bánh dẫn động"},{"value":"4","label":"servo lái"},{"value":"2","label":"kênh nhận lệnh: Pi và điện thoại"}]'::jsonb,
  array['Chổi quét', 'Băng chuyền', 'Thùng phân loại']::text[],
  null, null, false, true, 5,
  null, null
);

insert into public.social_links (platform, label, url, sort_order) values ('github', 'GitHub', 'https://github.com/QUAGTIEN', 0);
insert into public.social_links (platform, label, url, sort_order) values ('email', 'Email', 'mailto:quangtienpham4705@gmail.com', 1);

commit;
