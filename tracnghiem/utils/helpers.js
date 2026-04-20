//định dạng ngày
export function formatDate(dateStr) {
  const d = new Date(dateStr);
  return d.toLocaleDateString("vi-VN");
}

// Hàm so sánh 2 mảng
export const arraysEqual = (arr1, arr2) => {
  if (arr1.length !== arr2.length) return false
  const sorted1 = [...arr1].sort()
  const sorted2 = [...arr2].sort()
  return sorted1.every((v, i) => v === sorted2[i])
}

// Tìm &, < , >  thay thế bằng htmlentities tương ứng, để hiện code html
export const escapehtml = (str) => {
  return str.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}
