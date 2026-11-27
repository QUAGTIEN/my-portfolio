// Dữ liệu mẫu cho Giai đoạn 1. Giai đoạn 2 sẽ thay bằng dữ liệu đọc từ Supabase.
// Toàn bộ nội dung dưới đây là MẪU, cần thay bằng thông tin thật.
import type { Profile, Project, SkillGroupWithSkills, SocialLink } from "@/lib/types";

const NOW = "2026-11-27T00:00:00.000Z";

export const SAMPLE_PROFILE: Profile = {
  id: 1,
  full_name: "Quang Tiến",
  role: "AIoT Engineer",
  headline: "Thiết bị tôi thiết kế, lập trình và *đưa vào* ==vận hành==",
  intro:
    "Tôi xây hệ thống nhúng có trí tuệ nhân tạo: chọn cảm biến, viết firmware, nén model xuống vi điều khiển và nối tất cả lên cloud.",
  bio: [
    "Tôi thích đưa model deep learning xuống những con chip chỉ có **vài trăm KB RAM**, để thiết bị tự ra quyết định mà không cần internet.",
    "Bắt đầu từ việc nháy một con LED với Arduino năm 2023, giờ tôi làm cả chuỗi: thiết kế mạch, viết firmware, huấn luyện và lượng tử hoá model, dựng hạ tầng MQTT cho hàng trăm node.",
    "Hiện tại tôi tập trung vào TinyML trên ESP32-S3 và computer vision trên Jetson.",
  ].join("\n\n"),
  avatar_url: null,
  location: "TP.HCM",
  cv_url: null,
  open_to_work: true,
  hero_stats: [
    { value: "12+", label: "thiết bị đã build" },
    { value: "200+", label: "node đang vận hành" },
    { value: "18KB", label: "model nhỏ nhất" },
    { value: "12ms", label: "suy luận trên MCU" },
  ],
  facts: [
    { label: "Học vấn", value: "Đại học XYZ" },
    { label: "Chuyên ngành", value: "Kỹ thuật máy tính" },
    { label: "Ngôn ngữ", value: "Việt · Anh" },
  ],
  updated_at: NOW,
};

export const SAMPLE_SKILL_GROUPS: SkillGroupWithSkills[] = [
  {
    id: "sg-embedded",
    name: "Embedded",
    description: "Firmware thời gian thực, tiết kiệm năng lượng, cập nhật OTA.",
    icon: "cpu",
    sort_order: 0,
    updated_at: NOW,
    skills: ["C/C++", "FreeRTOS", "ESP-IDF", "STM32"].map((name, i) => ({
      id: `s-emb-${i}`,
      group_id: "sg-embedded",
      name,
      sort_order: i,
    })),
  },
  {
    id: "sg-edge-ai",
    name: "Edge AI",
    description: "Huấn luyện, lượng tử hoá và triển khai model nhỏ gọn.",
    icon: "brain",
    sort_order: 1,
    updated_at: NOW,
    skills: ["PyTorch", "TFLite Micro", "TensorRT", "YOLO"].map((name, i) => ({
      id: `s-ai-${i}`,
      group_id: "sg-edge-ai",
      name,
      sort_order: i,
    })),
  },
  {
    id: "sg-connectivity",
    name: "Kết nối",
    description: "Giao thức không dây và truyền thông giữa các thiết bị.",
    icon: "wifi",
    sort_order: 2,
    updated_at: NOW,
    skills: ["MQTT", "LoRa", "BLE", "Modbus"].map((name, i) => ({
      id: `s-con-${i}`,
      group_id: "sg-connectivity",
      name,
      sort_order: i,
    })),
  },
  {
    id: "sg-cloud",
    name: "Cloud & Web",
    description: "Thu thập, lưu trữ và trực quan hoá dữ liệu.",
    icon: "cloud",
    sort_order: 3,
    updated_at: NOW,
    skills: ["Supabase", "Docker", "Grafana", "Next.js"].map((name, i) => ({
      id: `s-cl-${i}`,
      group_id: "sg-cloud",
      name,
      sort_order: i,
    })),
  },
];

const base = {
  cover_url: null,
  repo_url: "https://github.com/username",
  demo_url: null,
  published: true,
  created_at: NOW,
  updated_at: NOW,
} satisfies Partial<Project>;

export const SAMPLE_PROJECTS: Project[] = [
  {
    ...base,
    id: "p-fall",
    slug: "fall-detection-wearable",
    title: "Fall Detection Wearable",
    summary:
      "Vòng đeo tay phát hiện té ngã cho người cao tuổi. Model 1D-CNN chạy ngay trên ESP32-S3, gửi cảnh báo qua BLE và MQTT tới app người thân.",
    category: "Wearable · TinyML",
    status: "testing",
    tags: ["TinyML", "ESP32", "BLE"],
    specs: [
      { label: "Loại", value: "Thiết bị đeo · TinyML" },
      { label: "Vai trò", value: "Phần cứng, firmware, model" },
      { label: "Phần cứng", value: "ESP32-S3 · IMU 6 trục · pin 300 mAh" },
      { label: "Thời gian", value: "Tháng 9 — 11/2026" },
    ],
    metrics: [
      { value: "12 ms", label: "inference" },
      { value: "97%", label: "recall" },
      { value: "18 KB", label: "model" },
    ],
    featured: true,
    sort_order: 0,
    started_at: "2026-09-01",
    ended_at: null,
    content: `## Bài toán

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

Lượng tử hoá INT8 làm giảm độ chính xác 1.2% nhưng tăng tốc gấp 3 lần. Dữ liệu thật từ người cao tuổi khác nhiều so với dữ liệu mô phỏng.`,
  },
  {
    ...base,
    id: "p-farm",
    slug: "smart-farm-monitor",
    title: "Smart Farm Monitor",
    summary: "Mạng cảm biến LoRa cho nhà kính, dự đoán thời điểm tưới bằng LSTM.",
    category: "Agritech · LoRa",
    status: "live",
    tags: ["IoT Network", "LoRa", "LSTM"],
    specs: [
      { label: "Loại", value: "Mạng cảm biến · Agritech" },
      { label: "Vai trò", value: "Trưởng nhóm, firmware, gateway" },
      { label: "Phần cứng", value: "ESP32 · SX1276 · Raspberry Pi 4" },
      { label: "Thời gian", value: "2025" },
    ],
    metrics: [
      { value: "94%", label: "accuracy" },
      { value: "6 tháng", label: "pin / node" },
      { value: "2 km", label: "range" },
    ],
    featured: false,
    sort_order: 1,
    started_at: "2025-02-01",
    ended_at: "2025-08-01",
    content: `## Tổng quan

16 node cảm biến độ ẩm đất, nhiệt độ và ánh sáng gửi dữ liệu qua LoRa về gateway Raspberry Pi. Gateway chạy model LSTM dự đoán độ ẩm 6 giờ tới để quyết định thời điểm tưới.

## Điểm nổi bật

- Node ngủ sâu giữa các lần đo, chạy **6 tháng** với 2 pin AA.
- Dashboard Grafana cho nông dân theo dõi trên điện thoại.
- Giải Nhất hội nghị nghiên cứu khoa học sinh viên.`,
  },
  {
    ...base,
    id: "p-vision",
    slug: "vision-qc-line",
    title: "Vision QC Line",
    summary: "Phát hiện lỗi sản phẩm trên băng chuyền với YOLOv8 + TensorRT trên Jetson.",
    category: "Vision · Jetson",
    status: "testing",
    tags: ["Computer Vision", "Jetson", "YOLO"],
    specs: [
      { label: "Loại", value: "Kiểm tra chất lượng · Computer Vision" },
      { label: "Vai trò", value: "Huấn luyện model, tối ưu, triển khai" },
      { label: "Phần cứng", value: "Jetson Orin Nano · camera công nghiệp" },
      { label: "Thời gian", value: "2026" },
    ],
    metrics: [
      { value: "31 FPS", label: "realtime" },
      { value: "0.89", label: "mAP50" },
      { value: "10 W", label: "power" },
    ],
    featured: false,
    sort_order: 2,
    started_at: "2026-03-01",
    ended_at: null,
    content: `## Tổng quan

Camera chụp sản phẩm trên băng chuyền, YOLOv8n đã tối ưu bằng **TensorRT INT8** phát hiện trầy xước và móp méo, rồi điều khiển cơ cấu gạt sản phẩm lỗi.

## Tối ưu

- Từ 9 FPS (PyTorch FP32) lên **31 FPS** (TensorRT INT8).
- Tự gán nhãn bán tự động để giảm thời gian chuẩn bị dữ liệu.`,
  },
  {
    ...base,
    id: "p-voice",
    slug: "offline-voice-control",
    title: "Offline Voice Control",
    summary: "Nhận diện 8 từ khoá tiếng Việt offline, đồng bộ trạng thái với Home Assistant.",
    category: "Smart home · KWS",
    status: "done",
    tags: ["TinyML", "Smart Home", "MQTT"],
    specs: [
      { label: "Loại", value: "Nhận diện giọng nói · Smart home" },
      { label: "Vai trò", value: "Thu dữ liệu, model, firmware" },
      { label: "Phần cứng", value: "ESP32-S3 · micro I2S INMP441" },
      { label: "Thời gian", value: "2025" },
    ],
    metrics: [
      { value: "<150 ms", label: "phản hồi" },
      { value: "8", label: "từ khoá" },
      { value: "0", label: "cloud call" },
    ],
    featured: false,
    sort_order: 3,
    started_at: "2025-09-01",
    ended_at: "2025-12-01",
    content: `## Tổng quan

Thiết bị nhận lệnh như "bật đèn", "tắt quạt" hoàn toàn offline. Model keyword spotting dùng đặc trưng MFCC, chạy trên ESP32-S3, gửi lệnh qua MQTT tới Home Assistant.

## Dữ liệu

Tự thu hơn 3.000 mẫu giọng nói từ 20 người, thêm nhiễu nền để model chạy ổn trong nhà thật.`,
  },
  {
    ...base,
    id: "p-air",
    slug: "air-quality-node",
    title: "Air Quality Node",
    summary: "Trạm đo bụi mịn PM2.5 và CO₂ chạy năng lượng mặt trời, dự báo chất lượng không khí.",
    category: "Environment · Solar",
    status: "building",
    tags: ["IoT Network", "Solar", "Forecasting"],
    specs: [
      { label: "Loại", value: "Trạm quan trắc môi trường" },
      { label: "Vai trò", value: "Thiết kế PCB, firmware" },
      { label: "Phần cứng", value: "ESP32-C6 · PMS7003 · SCD40 · pin mặt trời 6 W" },
      { label: "Thời gian", value: "2026 — nay" },
    ],
    metrics: [
      { value: "PM2.5", label: "· CO₂ · nhiệt độ" },
      { value: "6 W", label: "solar" },
      { value: "5 phút", label: "chu kỳ đo" },
    ],
    featured: false,
    sort_order: 4,
    started_at: "2026-10-01",
    ended_at: null,
    content: `## Tổng quan

Trạm quan trắc nhỏ gọn đặt ngoài trời, tự cấp nguồn bằng pin mặt trời. Dữ liệu gửi lên Supabase để vẽ bản đồ chất lượng không khí theo khu vực.

## Đang làm

- Thiết kế PCB phiên bản 2 trên KiCad.
- Thử model dự báo PM2.5 trước 3 giờ.`,
  },
];

export const SAMPLE_LINKS: SocialLink[] = [
  { id: "l-gh", platform: "github", label: "GitHub", url: "https://github.com/username", sort_order: 0 },
  { id: "l-in", platform: "linkedin", label: "LinkedIn", url: "https://linkedin.com/in/username", sort_order: 1 },
  { id: "l-fb", platform: "facebook", label: "Facebook", url: "https://facebook.com/username", sort_order: 2 },
  { id: "l-mail", platform: "email", label: "Email", url: "mailto:you@example.com", sort_order: 3 },
];
