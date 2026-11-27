-- =====================================================================
-- Dữ liệu mẫu (sinh tự động từ src/lib/data/sample.ts).
-- Chạy SAU schema.sql. Chạy lại sẽ XOÁ và nạp lại kỹ năng, dự án, liên kết.
-- =====================================================================
begin;

update public.profile set
  full_name = 'Quang Tiến',
  role = 'AIoT Engineer',
  headline = 'Thiết bị tôi thiết kế, lập trình và *đưa vào* ==vận hành==',
  intro = 'Tôi xây hệ thống nhúng có trí tuệ nhân tạo: chọn cảm biến, viết firmware, nén model xuống vi điều khiển và nối tất cả lên cloud.',
  bio = 'Tôi thích đưa model deep learning xuống những con chip chỉ có **vài trăm KB RAM**, để thiết bị tự ra quyết định mà không cần internet.

Bắt đầu từ việc nháy một con LED với Arduino năm 2023, giờ tôi làm cả chuỗi: thiết kế mạch, viết firmware, huấn luyện và lượng tử hoá model, dựng hạ tầng MQTT cho hàng trăm node.

Hiện tại tôi tập trung vào TinyML trên ESP32-S3 và computer vision trên Jetson.',
  avatar_url = null,
  location = 'TP.HCM',
  cv_url = null,
  open_to_work = true,
  hero_stats = '[{"value":"12+","label":"thiết bị đã build"},{"value":"200+","label":"node đang vận hành"},{"value":"18KB","label":"model nhỏ nhất"},{"value":"12ms","label":"suy luận trên MCU"}]'::jsonb,
  facts = '[{"label":"Học vấn","value":"Đại học XYZ"},{"label":"Chuyên ngành","value":"Kỹ thuật máy tính"},{"label":"Ngôn ngữ","value":"Việt · Anh"}]'::jsonb
where id = 1;

delete from public.skills;
delete from public.skill_groups;
delete from public.projects;
delete from public.social_links;

insert into public.skill_groups (id, name, description, icon, sort_order) values ('3705038d-dfc7-4e36-ac05-ea6e9a444acd', 'Embedded', 'Firmware thời gian thực, tiết kiệm năng lượng, cập nhật OTA.', 'cpu', 0);
insert into public.skills (group_id, name, sort_order) values ('3705038d-dfc7-4e36-ac05-ea6e9a444acd', 'C/C++', 0);
insert into public.skills (group_id, name, sort_order) values ('3705038d-dfc7-4e36-ac05-ea6e9a444acd', 'FreeRTOS', 1);
insert into public.skills (group_id, name, sort_order) values ('3705038d-dfc7-4e36-ac05-ea6e9a444acd', 'ESP-IDF', 2);
insert into public.skills (group_id, name, sort_order) values ('3705038d-dfc7-4e36-ac05-ea6e9a444acd', 'STM32', 3);
insert into public.skill_groups (id, name, description, icon, sort_order) values ('cac61882-7974-49c5-8a9e-1b556ccfaecb', 'Edge AI', 'Huấn luyện, lượng tử hoá và triển khai model nhỏ gọn.', 'brain', 1);
insert into public.skills (group_id, name, sort_order) values ('cac61882-7974-49c5-8a9e-1b556ccfaecb', 'PyTorch', 0);
insert into public.skills (group_id, name, sort_order) values ('cac61882-7974-49c5-8a9e-1b556ccfaecb', 'TFLite Micro', 1);
insert into public.skills (group_id, name, sort_order) values ('cac61882-7974-49c5-8a9e-1b556ccfaecb', 'TensorRT', 2);
insert into public.skills (group_id, name, sort_order) values ('cac61882-7974-49c5-8a9e-1b556ccfaecb', 'YOLO', 3);
insert into public.skill_groups (id, name, description, icon, sort_order) values ('6f96f2f7-5e37-4f9f-adf2-035be66d1944', 'Kết nối', 'Giao thức không dây và truyền thông giữa các thiết bị.', 'wifi', 2);
insert into public.skills (group_id, name, sort_order) values ('6f96f2f7-5e37-4f9f-adf2-035be66d1944', 'MQTT', 0);
insert into public.skills (group_id, name, sort_order) values ('6f96f2f7-5e37-4f9f-adf2-035be66d1944', 'LoRa', 1);
insert into public.skills (group_id, name, sort_order) values ('6f96f2f7-5e37-4f9f-adf2-035be66d1944', 'BLE', 2);
insert into public.skills (group_id, name, sort_order) values ('6f96f2f7-5e37-4f9f-adf2-035be66d1944', 'Modbus', 3);
insert into public.skill_groups (id, name, description, icon, sort_order) values ('eeb34b48-a340-4982-8376-b1aac2298edb', 'Cloud & Web', 'Thu thập, lưu trữ và trực quan hoá dữ liệu.', 'cloud', 3);
insert into public.skills (group_id, name, sort_order) values ('eeb34b48-a340-4982-8376-b1aac2298edb', 'Supabase', 0);
insert into public.skills (group_id, name, sort_order) values ('eeb34b48-a340-4982-8376-b1aac2298edb', 'Docker', 1);
insert into public.skills (group_id, name, sort_order) values ('eeb34b48-a340-4982-8376-b1aac2298edb', 'Grafana', 2);
insert into public.skills (group_id, name, sort_order) values ('eeb34b48-a340-4982-8376-b1aac2298edb', 'Next.js', 3);

insert into public.projects
  (slug, title, summary, content, cover_url, category, status, tags, specs, metrics,
   repo_url, demo_url, featured, published, sort_order, started_at, ended_at)
values (
  'fall-detection-wearable', 'Fall Detection Wearable', 'Vòng đeo tay phát hiện té ngã cho người cao tuổi. Model 1D-CNN chạy ngay trên ESP32-S3, gửi cảnh báo qua BLE và MQTT tới app người thân.',
  '## Bài toán

Người cao tuổi sống một mình có thể bị té ngã mà không ai biết. Các thiết bị thương mại đắt và phụ thuộc vào cloud.

## Giải pháp

- Vòng đeo tay dùng **IMU 6 trục** lấy mẫu 100 Hz.
- Model **1D-CNN** lượng tử hoá INT8, chạy trực tiếp trên ESP32-S3 với thư viện ESP-NN.
- Khi phát hiện té ngã, thiết bị rung, gửi cảnh báo qua BLE tới điện thoại và qua MQTT tới dashboard.

## Kết quả

| Chỉ số | Giá trị |
|---|---|
| Recall | 97% |
| Thời gian suy luận | 12 ms |
| Kích thước model | 18 KB |
| Thời lượng pin | ~5 ngày |

## Bài học

Lượng tử hoá INT8 làm giảm độ chính xác 1.2% nhưng tăng tốc gấp 3 lần. Dữ liệu thật từ người cao tuổi khác nhiều so với dữ liệu mô phỏng.',
  null, 'Wearable · TinyML', 'testing', array['TinyML', 'ESP32', 'BLE']::text[],
  '[{"label":"Loại","value":"Thiết bị đeo · TinyML"},{"label":"Vai trò","value":"Phần cứng, firmware, model"},{"label":"Phần cứng","value":"ESP32-S3 · IMU 6 trục · pin 300 mAh"},{"label":"Thời gian","value":"Tháng 9 — 11/2026"}]'::jsonb,
  '[{"value":"12 ms","label":"inference"},{"value":"97%","label":"recall"},{"value":"18 KB","label":"model"}]'::jsonb,
  'https://github.com/username', null, true, true, 0,
  '2026-09-01', null
);
insert into public.projects
  (slug, title, summary, content, cover_url, category, status, tags, specs, metrics,
   repo_url, demo_url, featured, published, sort_order, started_at, ended_at)
values (
  'smart-farm-monitor', 'Smart Farm Monitor', 'Mạng cảm biến LoRa cho nhà kính, dự đoán thời điểm tưới bằng LSTM.',
  '## Tổng quan

16 node cảm biến độ ẩm đất, nhiệt độ và ánh sáng gửi dữ liệu qua LoRa về gateway Raspberry Pi. Gateway chạy model LSTM dự đoán độ ẩm 6 giờ tới để quyết định thời điểm tưới.

## Điểm nổi bật

- Node ngủ sâu giữa các lần đo, chạy **6 tháng** với 2 pin AA.
- Dashboard Grafana cho nông dân theo dõi trên điện thoại.
- Giải Nhất hội nghị nghiên cứu khoa học sinh viên.',
  null, 'Agritech · LoRa', 'live', array['IoT Network', 'LoRa', 'LSTM']::text[],
  '[{"label":"Loại","value":"Mạng cảm biến · Agritech"},{"label":"Vai trò","value":"Trưởng nhóm, firmware, gateway"},{"label":"Phần cứng","value":"ESP32 · SX1276 · Raspberry Pi 4"},{"label":"Thời gian","value":"2025"}]'::jsonb,
  '[{"value":"94%","label":"accuracy"},{"value":"6 tháng","label":"pin / node"},{"value":"2 km","label":"range"}]'::jsonb,
  'https://github.com/username', null, false, true, 1,
  '2025-02-01', '2025-08-01'
);
insert into public.projects
  (slug, title, summary, content, cover_url, category, status, tags, specs, metrics,
   repo_url, demo_url, featured, published, sort_order, started_at, ended_at)
values (
  'vision-qc-line', 'Vision QC Line', 'Phát hiện lỗi sản phẩm trên băng chuyền với YOLOv8 + TensorRT trên Jetson.',
  '## Tổng quan

Camera chụp sản phẩm trên băng chuyền, YOLOv8n đã tối ưu bằng **TensorRT INT8** phát hiện trầy xước và móp méo, rồi điều khiển cơ cấu gạt sản phẩm lỗi.

## Tối ưu

- Từ 9 FPS (PyTorch FP32) lên **31 FPS** (TensorRT INT8).
- Tự gán nhãn bán tự động để giảm thời gian chuẩn bị dữ liệu.',
  null, 'Vision · Jetson', 'testing', array['Computer Vision', 'Jetson', 'YOLO']::text[],
  '[{"label":"Loại","value":"Kiểm tra chất lượng · Computer Vision"},{"label":"Vai trò","value":"Huấn luyện model, tối ưu, triển khai"},{"label":"Phần cứng","value":"Jetson Orin Nano · camera công nghiệp"},{"label":"Thời gian","value":"2026"}]'::jsonb,
  '[{"value":"31 FPS","label":"realtime"},{"value":"0.89","label":"mAP50"},{"value":"10 W","label":"power"}]'::jsonb,
  'https://github.com/username', null, false, true, 2,
  '2026-03-01', null
);
insert into public.projects
  (slug, title, summary, content, cover_url, category, status, tags, specs, metrics,
   repo_url, demo_url, featured, published, sort_order, started_at, ended_at)
values (
  'offline-voice-control', 'Offline Voice Control', 'Nhận diện 8 từ khoá tiếng Việt offline, đồng bộ trạng thái với Home Assistant.',
  '## Tổng quan

Thiết bị nhận lệnh như "bật đèn", "tắt quạt" hoàn toàn offline. Model keyword spotting dùng đặc trưng MFCC, chạy trên ESP32-S3, gửi lệnh qua MQTT tới Home Assistant.

## Dữ liệu

Tự thu hơn 3.000 mẫu giọng nói từ 20 người, thêm nhiễu nền để model chạy ổn trong nhà thật.',
  null, 'Smart home · KWS', 'done', array['TinyML', 'Smart Home', 'MQTT']::text[],
  '[{"label":"Loại","value":"Nhận diện giọng nói · Smart home"},{"label":"Vai trò","value":"Thu dữ liệu, model, firmware"},{"label":"Phần cứng","value":"ESP32-S3 · micro I2S INMP441"},{"label":"Thời gian","value":"2025"}]'::jsonb,
  '[{"value":"<150 ms","label":"phản hồi"},{"value":"8","label":"từ khoá"},{"value":"0","label":"cloud call"}]'::jsonb,
  'https://github.com/username', null, false, true, 3,
  '2025-09-01', '2025-12-01'
);
insert into public.projects
  (slug, title, summary, content, cover_url, category, status, tags, specs, metrics,
   repo_url, demo_url, featured, published, sort_order, started_at, ended_at)
values (
  'air-quality-node', 'Air Quality Node', 'Trạm đo bụi mịn PM2.5 và CO₂ chạy năng lượng mặt trời, dự báo chất lượng không khí.',
  '## Tổng quan

Trạm quan trắc nhỏ gọn đặt ngoài trời, tự cấp nguồn bằng pin mặt trời. Dữ liệu gửi lên Supabase để vẽ bản đồ chất lượng không khí theo khu vực.

## Đang làm

- Thiết kế PCB phiên bản 2 trên KiCad.
- Thử model dự báo PM2.5 trước 3 giờ.',
  null, 'Environment · Solar', 'building', array['IoT Network', 'Solar', 'Forecasting']::text[],
  '[{"label":"Loại","value":"Trạm quan trắc môi trường"},{"label":"Vai trò","value":"Thiết kế PCB, firmware"},{"label":"Phần cứng","value":"ESP32-C6 · PMS7003 · SCD40 · pin mặt trời 6 W"},{"label":"Thời gian","value":"2026 — nay"}]'::jsonb,
  '[{"value":"PM2.5","label":"· CO₂ · nhiệt độ"},{"value":"6 W","label":"solar"},{"value":"5 phút","label":"chu kỳ đo"}]'::jsonb,
  'https://github.com/username', null, false, true, 4,
  '2026-10-01', null
);

insert into public.social_links (platform, label, url, sort_order) values ('github', 'GitHub', 'https://github.com/username', 0);
insert into public.social_links (platform, label, url, sort_order) values ('linkedin', 'LinkedIn', 'https://linkedin.com/in/username', 1);
insert into public.social_links (platform, label, url, sort_order) values ('facebook', 'Facebook', 'https://facebook.com/username', 2);
insert into public.social_links (platform, label, url, sort_order) values ('email', 'Email', 'mailto:you@example.com', 3);

commit;
