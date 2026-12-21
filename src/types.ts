export type Role = "guest" | "user" | "admin";
export type View = "home" | "reader" | "auth" | "checkout" | "profile" | "admin";
export type Chapter = {
  id: number;
  title: string;
  price: number;
  date: string;
  kind?: "comic" | "text";
  text?: string;
  images?: string[];
};
export type Order = {
  code: string;
  chapter: number;
  amount: number;
  date: string;
  paid: boolean;
};
