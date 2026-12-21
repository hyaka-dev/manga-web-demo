export const dateAt = (days: number) => {
  const date = new Date();
  date.setDate(date.getDate() - days);
  return date.toLocaleDateString("vi-VN");
};
export const money = (n: number) => `${n.toLocaleString("vi-VN")} ₫`;

export function noise(n: number) {
  const x = Math.sin(n * 91.73 + 1.6) * 43758.5453;
  return x - Math.floor(x);
}
