export type ThemeId =
  | "lavender"
  | "ocean"
  | "matcha"
  | "coffee"
  | "midnight"
  | "minimal";

export interface ThemeMeta {
  id: ThemeId;
  name: string;
  description: string;
  swatches: [string, string, string];
  isDarkDefault?: boolean;
}

export const THEMES: ThemeMeta[] = [
  {
    id: "lavender",
    name: "Lavender Dream",
    description: "Tím oải hương dịu nhẹ, hiện đại & sáng tạo",
    swatches: ["#6366F1", "#8B5CF6", "#38BDF8"],
  },
  {
    id: "ocean",
    name: "Ocean Blue",
    description: "Xanh biển mát mắt, tập trung sâu",
    swatches: ["#0EA5E9", "#3B82F6", "#14B8A6"],
  },
  {
    id: "matcha",
    name: "Matcha Green",
    description: "Xanh trà thư giãn, giảm mỏi mắt khi đọc lâu",
    swatches: ["#2E9D5B", "#1E966C", "#84CC16"],
  },
  {
    id: "coffee",
    name: "Warm Coffee",
    description: "Tông cà phê ấm áp kiểu Study Café",
    swatches: ["#C5641F", "#BC7B1E", "#DF5A35"],
  },
  {
    id: "midnight",
    name: "Midnight Dark",
    description: "Ban đêm sang trọng, dịu mắt cho cú đêm",
    swatches: ["#0F172A", "#6366F1", "#38BDF8"],
    isDarkDefault: true,
  },
  {
    id: "minimal",
    name: "Minimal White",
    description: "Tối giản tuyệt đối kiểu Notion / Apple",
    swatches: ["#18181B", "#52525B", "#6366F1"],
  },
];
