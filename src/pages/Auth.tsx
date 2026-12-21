import type { FormEvent } from "react";
import { Icon } from "../components/Icon";
import { Landscape } from "../components/Landscape";
import { ViewTitle } from "../components/ViewTitle";
import { button, field, panel, primary } from "../ui";

export default function Auth({
  mode,
  setMode,
  onSubmit,
}: {
  mode: "login" | "register";
  setMode: (m: "login" | "register") => void;
  onSubmit: (s: string) => void;
}) {
  function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    onSubmit(String(new FormData(e.currentTarget).get("email")));
  }
  return (
    <div className="relative isolate grid min-h-[560px] place-items-center overflow-hidden px-4 py-8">
      <Landscape className="absolute inset-0 -z-20 h-full w-full opacity-35" />
      <div className="absolute inset-0 -z-10 bg-ink/50" />
      <div className={`${panel} w-full max-w-[425px] p-5 @min-[600px]:p-8`}>
        <ViewTitle
          kicker="TÀI KHOẢN"
          title={mode === "login" ? "Chào mừng trở lại" : "Bắt đầu hành trình"}
          description="Dùng email và mật khẩu thử. Không tạo tài khoản thật."
        />
        <div
          className="mb-5 flex gap-1 rounded-lg bg-ink p-1"
          aria-label="Chọn hình thức"
        >
          {(
            [
              ["login", "Đăng nhập"],
              ["register", "Đăng ký"],
            ] as const
          ).map(([id, label]) => (
            <button
              key={id}
              aria-pressed={mode === id}
              className={`${button} flex-1 px-2 ${mode === id ? "bg-[#36291d] text-amber" : "text-quiet"}`}
              onClick={() => setMode(id)}
            >
              {label}
            </button>
          ))}
        </div>
        <form key={mode} onSubmit={submit} className="grid gap-4">
          <label className="grid gap-2 text-sm font-medium">
            Email
            <input
              required
              name="email"
              type="email"
              autoComplete="email"
              className={field}
              placeholder="ban@example.com"
            />
          </label>
          <label className="grid gap-2 text-sm font-medium">
            Mật khẩu
            <input
              required
              minLength={6}
              name="password"
              type="password"
              autoComplete={
                mode === "login" ? "current-password" : "new-password"
              }
              className={field}
              placeholder="Tối thiểu 6 ký tự"
            />
          </label>
          <button className={primary}>
            {mode === "login" ? "Đăng nhập" : "Đăng ký"}
            <Icon name="arrow" size={16} />
          </button>
        </form>
      </div>
    </div>
  );
}
