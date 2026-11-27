// Kiểu dữ liệu khớp với supabase/schema.sql. Sửa schema thì sửa cả file này.

export type Stat = { value: string; label: string };
export type Spec = { label: string; value: string };

export type Profile = {
  id: 1;
  full_name: string;
  /** Chức danh ngắn, vd "AIoT Engineer". */
  role: string;
  /** Dòng tiêu đề hero. `*chữ*` → màu nhấn, `==chữ==` → khối highlight. */
  headline: string;
  /** Đoạn giới thiệu ngắn cạnh tiêu đề hero. */
  intro: string;
  /** Markdown cho phần About me. Đoạn đầu tiên hiển thị cỡ lớn. */
  bio: string;
  avatar_url: string | null;
  location: string | null;
  cv_url: string | null;
  open_to_work: boolean;
  hero_stats: Stat[];
  facts: Spec[];
  updated_at: string;
};

export type SkillGroup = {
  id: string;
  name: string;
  description: string;
  icon: string | null;
  sort_order: number;
  updated_at: string;
};

export type Skill = {
  id: string;
  group_id: string;
  name: string;
  /** Một câu ngắn: đã dùng kỹ năng này để làm gì. */
  detail: string;
  sort_order: number;
};

export type SkillGroupWithSkills = SkillGroup & { skills: Skill[] };

export type ProjectStatus = "building" | "testing" | "live" | "done";

export type Project = {
  id: string;
  slug: string;
  title: string;
  summary: string;
  content: string;
  cover_url: string | null;
  /** Danh sách ảnh bổ sung hiển thị trong thư viện ảnh ở trang chi tiết. */
  gallery?: string[];
  category: string;
  status: ProjectStatus;
  tags: string[];
  specs: Spec[];
  metrics: Stat[];
  /** Các bước của hệ thống (vd: Camera → YOLOv8-Pose → BiLSTM → ESP32). */
  flow: string[];
  repo_url: string | null;
  demo_url: string | null;
  featured: boolean;
  published: boolean;
  sort_order: number;
  started_at: string | null;
  ended_at: string | null;
  created_at: string;
  updated_at: string;
};

export type SocialPlatform = "github" | "linkedin" | "facebook" | "email" | "other";

export type SocialLink = {
  id: string;
  platform: SocialPlatform;
  label: string;
  url: string;
  sort_order: number;
};
