// Nội dung portfolio. Dùng khi chưa cấu hình Supabase, và là nguồn để sinh supabase/seed.sql.
// Khi đã có Supabase, nội dung hiển thị được đọc từ database (sửa trong Table Editor hoặc trang admin).
import type { Profile, Project, SkillGroupWithSkills, SocialLink } from "@/lib/types";

const NOW = "2026-11-28T00:00:00.000Z";

export const SAMPLE_PROFILE: Profile = {
  id: 1,
  full_name: "Quang Tiến",
  role: "AI / Embedded Engineer",
  headline: "Tôi đưa *AI* từ mô hình xuống ==thiết bị thật==",
  intro:
    "Sinh viên Kỹ thuật Điều khiển và Tự động hoá, Trường Đại học Quốc tế – ĐHQG TP.HCM. Tôi huấn luyện và nén model, viết firmware cho ESP32, rồi nối kết quả lên dashboard web.",
  bio: [
    "Tôi thích những hệ thống mà AI không chỉ nằm trong notebook, mà chạy được trên **ESP32, Raspberry Pi** và tạo ra phản ứng ở thế giới thật.",
    "Gần đây tôi nén một mô hình nhận diện viêm phổi xuống 630 KB để chạy ngay trên ESP32, xây hệ thống phát hiện té ngã nhiều người bằng YOLOv8-Pose kết hợp BiLSTM và chế tạo xe robot FPV dò line dùng ESP32-CAM.",
    "Ngoài phần nhúng, tôi cũng xây dựng web app thực tế: hệ thống ERP nội bộ 16 phân hệ, website doanh nghiệp có hero 3D và nền tảng dữ liệu cộng đồng bằng React, Next.js, Firebase và Supabase.",
  ].join("\n\n"),
  avatar_url: "/images/quang-tien.webp",
  location: "TP.HCM",
  cv_url: null,
  open_to_work: true,
  hero_stats: [
    { value: "630KB", label: "model AI chạy trên ESP32" },
    { value: "346ms", label: "suy luận 1 ảnh X-quang" },
    { value: "98.5%", label: "recall viêm phổi" },
    { value: "16", label: "phân hệ ERP đã xây" },
  ],
  facts: [
    { label: "Trường", value: "ĐH Quốc tế – ĐHQG TP.HCM" },
    { label: "Chuyên ngành", value: "Kỹ thuật Điều khiển & Tự động hoá" },
    { label: "Định hướng", value: "AI / Embedded" },
  ],
  updated_at: NOW,
};

function group(
  id: string,
  name: string,
  description: string,
  icon: string,
  sort_order: number,
  skills: [name: string, detail: string][],
): SkillGroupWithSkills {
  return {
    id,
    name,
    description,
    icon,
    sort_order,
    updated_at: NOW,
    skills: skills.map(([s, detail], i) => ({ id: `${id}-${i}`, group_id: id, name: s, detail, sort_order: i })),
  };
}

export const SAMPLE_SKILL_GROUPS: SkillGroupWithSkills[] = [
  group("sg-embedded", "Embedded", "Firmware cho vi điều khiển và phần cứng cảnh báo tại chỗ.", "cpu", 0, [
    ["C/C++ · ESP32", "Firmware có web server và WiFi riêng, quản lý RAM để chạy model AI trên chip."],
    ["PlatformIO", "Build, nạp, đọc Serial và tự động đánh giá model qua cổng USB."],
    ["Ngoại vi", "Còi, LED, màn hình TFT ST7735, cảm biến siêu âm HC-SR04, dò line IR và mạch L298N."],
    ["Raspberry Pi · Linux", "Chạy nhận diện realtime với camera, Flask và agent tự khởi động bằng systemd."],
  ]),
  group("sg-edge-ai", "Edge AI", "Đưa model từ notebook xuống thiết bị có vài trăm KB RAM.", "brain", 1, [
    ["TensorFlow / Keras", "Train MobileNetV2 phân loại ảnh X-quang 64×64."],
    ["Quantization int8", "Nén model còn 630 KB, chọn ngưỡng trên tập val, 99.2% khớp nhãn với laptop."],
    ["TFLite Micro", "Suy luận trên ESP32-WROOM khoảng 346 ms/ảnh, chia RAM tĩnh và heap."],
    ["PyTorch", "Huấn luyện BiLSTM (FallNet) phân loại chuỗi tư thế."],
  ]),
  group("sg-vision", "Computer Vision", "Hiểu chuyển động của con người từ video theo thời gian thực.", "eye", 2, [
    ["YOLOv8-Pose", "Trích khung xương cho nhiều người cùng lúc từ camera."],
    ["Pose tracking", "Theo dõi từng người độc lập, 66 đặc trưng mỗi bước thời gian."],
    ["BiLSTM", "Phân loại 4 trạng thái từ cửa sổ 2 giây, chia tập tránh rò rỉ dữ liệu."],
    ["OpenCV · Python", "Đọc camera và video, vẽ kết quả, chụp ảnh hiện trường gửi Telegram."],
  ]),
  group("sg-web", "Web & Cloud", "Dashboard và web app để đưa dữ liệu thiết bị tới người dùng.", "cloud", 3, [
    ["React · Next.js · TypeScript", "Dashboard giám sát té ngã, ERP 16 phân hệ, web B2B 3D và portfolio này."],
    ["Supabase", "Postgres, Auth, Storage, RLS cho dashboard thiết bị và portfolio."],
    ["Firebase", "Auth và Firestore với security rules cho hệ thống ERP."],
    ["Vercel", "Deploy web app và serverless functions."],
  ]),
];

const base = {
  cover_url: null,
  gallery: [] as string[],
  demo_url: null,
  published: true,
  created_at: NOW,
  updated_at: NOW,
} satisfies Partial<Project>;

export const SAMPLE_PROJECTS: Project[] = [
  {
    ...base,
    id: "p-fall",
    slug: "fall-detection-system",
    title: "Fall Detection System",
    summary:
      "Phát hiện té ngã cho nhiều người cùng lúc bằng YOLOv8-Pose và BiLSTM. Cảnh báo tại chỗ qua ESP32, gửi ảnh hiện trường qua Telegram và theo dõi trên dashboard realtime.",
    cover_url: "/images/projects/fall-detection.webp",
    category: "Computer Vision · AIoT",
    status: "done",
    tags: ["Computer Vision", "Edge AI", "ESP32", "Raspberry Pi"],
    specs: [
      { label: "Loại", value: "Hệ thống giám sát · AIoT" },
      { label: "Mô hình", value: "YOLOv8n-Pose + BiLSTM (FallNet)" },
      { label: "Phần cứng", value: "Raspberry Pi · camera · ESP32 (còi, LED, TFT)" },
      { label: "Phần mềm", value: "Python · Flask · React + Supabase" },
    ],
    flow: ["Camera", "YOLOv8-Pose · khung xương", "BiLSTM · 4 trạng thái", "ESP32 · còi + LED", "Telegram + Dashboard"],
    metrics: [
      { value: "4", label: "trạng thái tư thế" },
      { value: "2 s", label: "cửa sổ chuỗi pose" },
      { value: "10 s", label: "gửi ảnh qua Telegram" },
    ],
    // Repo đang private: để null cho tới khi repo được public.
    repo_url: null,
    featured: true,
    sort_order: 0,
    started_at: null,
    ended_at: null,
    content: `## Bài toán

Người cao tuổi hoặc bệnh nhân có thể bị ngã khi ở một mình. Hệ thống cần nhận ra ca ngã ngay lập tức, phân biệt được với việc ngồi hay nằm bình thường, và báo cho người thân kèm bằng chứng.

## Cách hoạt động

- **YOLOv8n-Pose** trích xuất khung xương cho **nhiều người cùng lúc**, mỗi người được theo dõi độc lập.
- Mỗi người có một cửa sổ **2 giây** chuỗi tư thế, biến thành **66 đặc trưng** mỗi bước.
- Mạng **BiLSTM (FallNet)** phân loại 4 trạng thái: \`normal\`, \`sit\`, \`lie\`, \`fall\`.
- Dữ liệu train gộp nhiều nguồn (FallVision, GMDCSA24, CCTV, video tự quay) và chia tập để **không rò rỉ dữ liệu**.

## Cảnh báo 2 tầng

1. **Ngay lập tức:** gửi lệnh tới **ESP32** để bật còi, đèn LED đỏ và hiển thị trên màn hình TFT.
2. **Sau 10 giây:** nếu người ngã vẫn bất động, hệ thống chụp ảnh hiện trường và gửi kèm thời điểm ngã qua **Telegram Bot**.

## Dashboard

Một agent chạy trên Raspberry Pi đẩy heartbeat, ca ngã và ảnh lên **Supabase**. Website quản trị (React + Vite) hiển thị camera trực tiếp, xác suất 4 tư thế theo thời gian thực, lịch sử ca ngã, thống kê và trạng thái thiết bị. Khi mất mạng, ca ngã được lưu tạm và gửi bù khi có mạng lại.`,
  },
  {
    ...base,
    id: "p-pneumonia",
    slug: "pneumonia-detection-esp32",
    title: "Pneumonia Detection on ESP32",
    summary:
      "Mô hình MobileNetV2 int8 chỉ 630 KB chạy trực tiếp trên ESP32. Điện thoại kết nối WiFi của chip, chụp ảnh X-quang và nhận kết quả sau khoảng 350 ms.",
    cover_url: "/images/projects/pneumonia-esp32.webp",
    category: "TinyML · Medical AI",
    status: "done",
    tags: ["TinyML", "Edge AI", "ESP32"],
    specs: [
      { label: "Loại", value: "TinyML · Y tế" },
      { label: "Mô hình", value: "MobileNetV2 int8 · 630 KB" },
      { label: "Phần cứng", value: "ESP32-WROOM-32D (4 MB Flash)" },
      { label: "Dữ liệu", value: "Chest X-Ray (Kaggle, CC BY 4.0)" },
    ],
    flow: ["Điện thoại chụp X-quang", "Ảnh xám 64×64", "ESP32 · MobileNetV2 int8", "Kết quả trên trang web"],
    metrics: [
      { value: "346 ms", label: "suy luận / ảnh trên ESP32" },
      { value: "0.950", label: "AUC trên tập test" },
      { value: "98.5%", label: "recall viêm phổi" },
    ],
    repo_url: "https://github.com/QUAGTIEN/pneumonia-cv",
    featured: false,
    sort_order: 1,
    started_at: "2026-10-29",
    ended_at: "2026-11-10",
    content: `## Ý tưởng

Một thiết bị sàng lọc viêm phổi giá rẻ, không cần internet: toàn bộ AI chạy trên một con **ESP32-WROOM-32D**. ESP32 tự phát WiFi, điện thoại vào trang web của chip, chụp phim X-quang và nhận kết quả **Bình thường**, **Không chắc chắn** hoặc **Nghi viêm phổi**.

## Pipeline

1. Chia dữ liệu theo bệnh nhân thành train / val / test.
2. Thu ảnh về 64×64, train **MobileNetV2**.
3. Lượng tử hoá **int8**, chọn ngưỡng và vùng "không chắc chắn" trên tập val.
4. Xuất model và giao diện web thành file \`.h\` cho firmware (PlatformIO + TFLite Micro).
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
| Thời gian chạy | ~346 ms / ảnh |`,
  },
  {
    ...base,
    id: "p-fpv-robot",
    slug: "fpv-line-following-robot",
    title: "FPV Line-Following Robot",
    summary:
      "Xe robot 4 bánh tích hợp ESP32-CAM truyền hình ảnh góc nhìn thứ nhất (FPV) kèm vạch căn đường, đo khoảng cách vật cản HC-SR04 và chuyển linh hoạt giữa lái tay (Manual) với tự động dò line.",
    cover_url: "/images/projects/fpv-robot-cover.webp",
    gallery: [
      "/images/projects/fpv-robot-cover.webp",
      "/images/projects/fpv-robot-led.webp",
      "/images/projects/fpv-robot-ui.webp",
    ],
    category: "Robotics · Embedded",
    status: "done",
    tags: ["Robotics", "ESP32", "Embedded"],
    specs: [
      { label: "Loại", value: "Xe robot tự hành & điều khiển FPV" },
      { label: "Vi điều khiển", value: "ESP32 + ESP32-CAM" },
      { label: "Cảm biến", value: "Siêu âm HC-SR04 · Dò line IR 5 mắt" },
      { label: "Truyền động", value: "L298N · 4 động cơ DC · Pin 18650" },
    ],
    flow: ["ESP32-CAM · FPV", "HC-SR04 + IR 5 mắt", "ESP32 · điều khiển", "L298N · 4 động cơ", "Web UI · Manual / Line"],
    metrics: [
      { value: "2 chế độ", label: "Manual & tự dò line" },
      { value: "FPV", label: "stream camera + vạch căn" },
      { value: "HC-SR04", label: "đo khoảng cách realtime" },
    ],
    repo_url: null,
    featured: false,
    sort_order: 2,
    started_at: null,
    ended_at: null,
    content: `## Tổng quan

Xe robot 4 bánh tự thiết kế và lắp ráp phần cứng hoàn chỉnh, kết hợp **ESP32-CAM** truyền hình ảnh góc nhìn thứ nhất (FPV) về giao diện web điều khiển trên điện thoại theo thời gian thực.

## Phần cứng & Cảm biến

- **Khối xử lý & truyền hình ảnh:** ESP32 gắn trên mạch mở rộng terminal làm bộ điều khiển trung tâm, kết hợp **ESP32-CAM** gắn trục đứng phía trước để thu hình góc rộng.
- **Nhận thức môi trường:** Cảm biến siêu âm **HC-SR04** đo khoảng cách chướng ngại vật phía trước (hiển thị trực tiếp trên khung camera, vd \`D: 92.5 cm\`) và cụm **5 mắt hồng ngoại** bám vạch đen.
- **Động lực & Nguồn:** Mạch cầu H **L298N** điều khiển 4 động cơ DC cấp nguồn từ cụm pin **18650**, kèm hệ thống đèn LED gầm và màn hình LCD báo trạng thái.

## Giao diện điều khiển Web (FPV)

- Hiển thị luồng camera trực tiếp kèm **lưới căn đường (Guide overlay)** có thể bật/tắt và tinh chỉnh vị trí (\`W-\`, \`W+\`, \`B-\`, \`B+\`, \`UP/DOWN\`, \`RESET\`, \`LED\`).
- Chuyển tức thì giữa 2 chế độ **MANUAL** (cụm phím điều hướng + nút dừng khẩn \`STOP\`) và **LINE** (tự động bám line).
- Hai thanh trượt chỉnh tốc độ độc lập cho từng chế độ (**Manual speed** và **Line speed**).`,
  },
  {
    ...base,
    id: "p-erp",
    slug: "sunflower-erp",
    title: "Sunflower ERP",
    summary:
      "Hệ thống ERP nội bộ cho doanh nghiệp tem nhãn, chạy trọn quy trình từ CRM, bản đồ thương mại toàn quốc, phân loại 61 tiêu chí khách hàng, đơn hàng, thiết kế, kho, sản xuất đến kế toán.",
    cover_url: "/images/projects/sunflower-erp-dashboard.webp",
    gallery: [
      "/images/projects/sunflower-erp-dashboard.webp",
      "/images/projects/sunflower-erp-map.webp",
      "/images/projects/sunflower-erp-customer-form.webp",
      "/images/projects/sunflower-erp-classification.webp",
    ],
    category: "Web App · ERP",
    status: "live",
    tags: ["Web App", "React", "Firebase"],
    specs: [
      { label: "Loại", value: "Web app nội bộ (ERP)" },
      { label: "Frontend", value: "React 19 · TypeScript · Vite" },
      { label: "Backend", value: "Firebase Auth + Firestore · Vercel Functions" },
      { label: "Thời gian", value: "08 — 11/2026" },
    ],
    flow: ["CRM", "Đơn hàng (PO)", "Thiết kế · Mua hàng · Kho", "Sản xuất · Giao hàng", "Kế toán"],
    metrics: [
      { value: "16", label: "phân hệ nghiệp vụ" },
      { value: "61", label: "tiêu chí phân loại khách" },
      { value: "Live", label: "trên Vercel" },
    ],
    repo_url: "https://github.com/QUAGTIEN/sunflower-erp",
    demo_url: "https://sunflower-erp-alpha.vercel.app",
    featured: false,
    sort_order: 3,
    started_at: "2026-08-08",
    ended_at: null,
    content: `## Tổng quan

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
- Test bằng \`node:test\`, phân quyền màn hình theo vai trò.`,
  },
  {
    ...base,
    id: "p-landing",
    slug: "sunflower-corporate-website",
    title: "Sunflower Corporate Website",
    summary:
      "Website doanh nghiệp B2B cho công ty tem nhãn, có hero 3D cuộn tem nhãn chuyển động theo thao tác cuộn trang. Có thể lướt và trải nghiệm trực tiếp ngay bên dưới.",
    cover_url: null,
    category: "Web · 3D",
    status: "live",
    tags: ["Web App", "Next.js", "Three.js"],
    specs: [
      { label: "Loại", value: "Website doanh nghiệp B2B" },
      { label: "Stack", value: "Next.js 15 · TypeScript · Tailwind" },
      { label: "3D & motion", value: "React Three Fiber · GSAP ScrollTrigger" },
      { label: "Thời gian", value: "10/2026" },
    ],
    flow: ["Người xem cuộn trang", "GSAP ScrollTrigger", "Camera 3D di chuyển", "Tách lớp vật liệu tem nhãn"],
    metrics: [
      { value: "7", label: "trang chính" },
      { value: "3D", label: "hero theo thao tác cuộn" },
      { value: "Live", label: "trên Vercel" },
    ],
    repo_url: "https://github.com/QUAGTIEN/landing-page-sunflower",
    demo_url: "https://landing-page-sunflower.vercel.app/",
    featured: false,
    sort_order: 4,
    started_at: "2026-10-26",
    ended_at: null,
    content: `## Tổng quan

Website giới thiệu doanh nghiệp in tem nhãn và bao bì tại Hà Nội, mục tiêu tạo niềm tin, giới thiệu sản phẩm, năng lực và nhận yêu cầu báo giá.

## Thiết kế

- Phong cách **Refined Industrial Minimalism**: tông ngà, be, xám ấm và than chì, gọn và rõ.
- **Hero 3D**: một cuộn tem nhãn chân thực trong không gian studio, camera và các lớp vật liệu tách ra theo thao tác cuộn trang.
- 7 trang: Trang chủ, Giới thiệu, Sản phẩm, Giải pháp, Năng lực, Dự án, Liên hệ & báo giá.

## Kỹ thuật

**Next.js 15**, **React Three Fiber** + Drei cho 3D, **GSAP ScrollTrigger** cho chuyển động, Tailwind CSS cho giao diện.`,
  },
  {
    ...base,
    id: "p-scu",
    slug: "safer-communities-united",
    title: "Safer Communities United",
    summary:
      "Nền tảng vận động chính sách công và dữ liệu cộng đồng tại Florida, tích hợp thư viện 124 tài liệu công khai, đối chiếu bản đồ GIS, so sánh khung quy hoạch và 3 biểu mẫu tham gia trực tuyến.",
    cover_url: null,
    category: "Web · Civic Platform",
    status: "live",
    tags: ["Web App", "Next.js", "TypeScript"],
    specs: [
      { label: "Loại", value: "Nền tảng vận động & dữ liệu công khai" },
      { label: "Stack", value: "Next.js · TypeScript · Tailwind CSS" },
      { label: "Tính năng", value: "Evidence Library (124 hồ sơ) · GIS Lightbox · 3 biểu mẫu" },
      { label: "Deploy", value: "Vercel (Live)" },
    ],
    flow: ["4 vấn đề trọng tâm", "Đối chiếu bản đồ GIS", "Thư viện 124 tài liệu", "So sánh 2 quy hoạch", "Take Action · Kiến nghị"],
    metrics: [
      { value: "124", label: "tài liệu Evidence Library" },
      { value: "7+", label: "trang chuyên sâu & đối chiếu" },
      { value: "Live", label: "trên Vercel" },
    ],
    repo_url: null,
    demo_url: "https://safer-communities-united.vercel.app/",
    featured: false,
    sort_order: 5,
    started_at: null,
    ended_at: null,
    content: `## Tổng quan

Website vận động chính sách công & giáo dục cộng đồng của tổ chức phi lợi nhuận **Safer Communities United** (Hillsborough County, Florida), trình bày minh bạch các dữ liệu hạ tầng giao thông, nguồn nước/hầm tự hoại và mật độ quy hoạch dân cư.

## Tính năng chính

- **Evidence Library tương tác (124 tài liệu):** Lọc đa tiêu chí theo chủ đề, loại nguồn, cơ quan ban hành, năm, tìm kiếm từ khoá và phân trang, dẫn trực tiếp tới dữ liệu công khai từ Hillsborough County ArcGIS REST và Florida Health FLWMI.
- **Đối chiếu bản đồ GIS & So sánh quy hoạch:** Phóng to bản đồ GIS độ phân giải cao (tỷ lệ đất bảo tồn, thửa đất, hệ thống tự hoại) và bảng đối chiếu trực tiếp hai khung quy hoạch.
- **Cổng hành động cộng đồng (Take Action):** Tích hợp 3 biểu mẫu hoàn chỉnh gồm *Supporter Application*, *Share Your Story* (hỗ trợ tải ảnh/tệp) và *Community Petition*.

## Thiết kế & Kỹ thuật

- Phong cách biên tập báo chí điều tra (nền giấy ấm, màu nhấn burgundy, phối font Merriweather + Anton + Inter) nhấn mạnh sự tin cậy và khả năng đọc dữ liệu dài.
- Xây dựng bằng **Next.js**, tối ưu ảnh WebP và preload font \`next/font\`, triển khai trên **Vercel**.`,
  },
];

export const SAMPLE_LINKS: SocialLink[] = [
  { id: "l-gh", platform: "github", label: "GitHub", url: "https://github.com/QUAGTIEN", sort_order: 0 },
  { id: "l-mail", platform: "email", label: "Email", url: "mailto:quangtienpham4705@gmail.com", sort_order: 1 },
];
