export type AITool = "chatgpt" | "claude" | "gemini" | "midjourney" | "stable-diffusion" | "all";

export type Category =
  | "writing"
  | "coding"
  | "analysis"
  | "image"
  | "business"
  | "marketing"
  | "learning"
  | "creative";

export type Difficulty = "beginner" | "intermediate" | "advanced";

export interface Prompt {
  id: string;
  title: string;
  description: string;
  prompt: string;
  category: Category;
  tools: AITool[];
  difficulty: Difficulty;
  tags: string[];
  example?: string;
  tips?: string;
  copyCount?: number;
}

export const CATEGORY_META: Record<Category, { label: string; icon: string; description: string }> = {
  writing: { label: "文章作成", icon: "Pen", description: "ブログ記事・メール・レポートなどの文章生成" },
  coding: { label: "コーディング", icon: "Code", description: "プログラミング・デバッグ・コードレビュー" },
  analysis: { label: "分析・要約", icon: "BarChart3", description: "データ分析・要約・リサーチ" },
  image: { label: "画像生成", icon: "Image", description: "AIイラスト・写真・デザイン素材の生成" },
  business: { label: "ビジネス", icon: "Briefcase", description: "企画書・提案書・事業計画" },
  marketing: { label: "マーケティング", icon: "Megaphone", description: "SNS投稿・広告文・SEO対策" },
  learning: { label: "学習・教育", icon: "GraduationCap", description: "学習計画・解説・教材作成" },
  creative: { label: "クリエイティブ", icon: "Sparkles", description: "アイデア出し・ブレスト・ストーリー作成" },
};

export const TOOL_META: Record<string, { label: string; color: string }> = {
  chatgpt: { label: "ChatGPT", color: "bg-green-100 text-green-800" },
  claude: { label: "Claude", color: "bg-orange-100 text-orange-800" },
  gemini: { label: "Gemini", color: "bg-blue-100 text-blue-800" },
  midjourney: { label: "Midjourney", color: "bg-purple-100 text-purple-800" },
  "stable-diffusion": { label: "Stable Diffusion", color: "bg-pink-100 text-pink-800" },
  all: { label: "全ツール", color: "bg-neutral-100 text-neutral-800" },
};

export const DIFFICULTY_META: Record<Difficulty, { label: string; color: string }> = {
  beginner: { label: "初級", color: "bg-emerald-100 text-emerald-700" },
  intermediate: { label: "中級", color: "bg-amber-100 text-amber-700" },
  advanced: { label: "上級", color: "bg-red-100 text-red-700" },
};
