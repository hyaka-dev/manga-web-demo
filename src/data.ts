import type { IconName } from "./components/Icon";
import type { Chapter, Role, View } from "./types";
import { dateAt } from "./utils";

export const SITE_NAME = "READ SEEDS";
export const SITE_TAGLINE = "VietNamese Comic";

/** Mỗi mục menu: ai được thấy. Thêm trang mới = thêm 1 dòng ở đây + 1 dòng trong App.tsx */
export const views: {
  id: View;
  label: string;
  icon: IconName;
  roles: Role[];
}[] = [
  {
    id: "home",
    label: "Trang chủ",
    icon: "moon",
    roles: ["guest", "user", "admin"],
  },
  {
    id: "reader",
    label: "Đọc truyện",
    icon: "book",
    roles: ["guest", "user", "admin"],
  },
  {
    id: "auth",
    label: "Tài khoản",
    icon: "user",
    roles: ["guest", "user", "admin"],
  },
  {
    id: "checkout",
    label: "Thanh toán",
    icon: "card",
    roles: ["user", "admin"],
  },
  { id: "profile", label: "Cá nhân", icon: "list", roles: ["user", "admin"] },
  { id: "admin", label: "Quản trị", icon: "grid", roles: ["admin"] },
];

export const canView = (view: View, role: Role) =>
  views.find((v) => v.id === view)?.roles.includes(role) ?? false;

/**
 * TODO: phân quyền thật sẽ do server trả về sau khi đăng nhập.
 * Hiện tại (demo): chưa đăng nhập = guest, email nằm trong ADMIN_EMAILS = admin, còn lại = user.
 */
const ADMIN_EMAILS = ["admin@example.com"];
export const getRole = (email: string): Role =>
  !email
    ? "guest"
    : ADMIN_EMAILS.includes(email.toLowerCase())
      ? "admin"
      : "user";

export const seedChapters: Chapter[] = [
  "Tiếng chuông trong sương",
  "Người gác cổng",
  "Dưới bóng nguyệt",
  "Vết mực trên giấy trắng",
  "Đèn lồng không lửa",
  "Lời hẹn bên sông",
  "Đêm không tiếng gió",
  "Dấu chân trên tro",
  "Đi qua đèo Mây",
  "Hồi chuông thứ mười",
  "Kẻ kể chuyện trong đêm",
  "Vầng trăng đỏ",
  "Thành phố bên kia",
  "Lối về phía sáng",
].map((title, i) => ({
  id: i + 1,
  title,
  price: i < 10 ? 0 : 5000,
  date: dateAt((13 - i) * 7),
  kind: i % 2 ? "text" : "comic",
}));
export const prose = [
  "Tiếng chuông ngân lên từ phía đèo Mây, dù ngôi miếu ấy đã bỏ hoang từ nhiều năm trước. An dừng bước. Sương dày đến nỗi ánh đèn lồng chỉ còn là một vệt sáng mỏng trên tay.",
  "Bà ngoại từng dặn, nếu nghe tiếng chuông vào giờ này, đừng ngoảnh lại. Nhưng điều khiến An quay đầu không phải tiếng chuông. Đó là tiếng ai đó khẽ gọi tên mình.",
  "Bên kia màn sương, một người đứng dưới mái cổng. Chiếc áo đen lay nhẹ, còn con đường phía sau như chìm xuống dưới ánh trăng.",
];
