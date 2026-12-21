import { useRef, useState } from "react";
import type { FormEvent } from "react";
import type { Chapter, Order } from "../types";
import { FormattedText } from "../components/FormattedText";
import { Icon } from "../components/Icon";
import { OrderList } from "../components/OrderList";
import { ViewTitle } from "../components/ViewTitle";
import { field, outline, panel, primary } from "../ui";
import { dateAt, money } from "../utils";

function TextEditor() {
  const box = useRef<HTMLTextAreaElement>(null);
  const [text, setText] = useState("");
  const [preview, setPreview] = useState(false);
  function wrap(mark: string, fallback: string) {
    if (!box.current) return;
    const { selectionStart: start, selectionEnd: end } = box.current;
    const content = text.slice(start, end) || fallback;
    setText(text.slice(0, start) + mark + content + mark + text.slice(end));
    window.requestAnimationFrame(() => {
      box.current?.focus();
      box.current?.setSelectionRange(
        start + mark.length,
        start + mark.length + content.length,
      );
    });
  }
  return (
    <div className="grid gap-2 text-sm">
      <p className="font-medium">Định dạng văn bản</p>
      <div className="flex flex-wrap gap-1">
        <button
          type="button"
          aria-label="In đậm đoạn đã chọn"
          className={outline}
          onClick={() => wrap("**", "Chữ đậm")}
        >
          <strong>Đậm</strong>
        </button>
        <button
          type="button"
          aria-label="In nghiêng đoạn đã chọn"
          className={outline}
          onClick={() => wrap("*", "Chữ nghiêng")}
        >
          <em>Nghiêng</em>
        </button>
        <button
          type="button"
          aria-pressed={preview}
          className={`${outline} ${preview ? "border-amber text-amber" : ""}`}
          onClick={() => setPreview(!preview)}
        >
          Xem trước
        </button>
      </div>
      <textarea
        ref={box}
        aria-label="Nội dung chương"
        className={field}
        name="text"
        rows={6}
        required
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Nhập nội dung, mỗi đoạn một dòng…"
      />
      {preview && (
        <div className={`${panel} p-3`}>
          <FormattedText
            paragraphs={
              text.trim()
                ? text.split("\n").filter(Boolean)
                : ["Chưa có nội dung."]
            }
          />
        </div>
      )}
    </div>
  );
}
export default function Admin({
  chapters,
  orders,
  save,
  notice,
}: {
  chapters: Chapter[];
  orders: Order[];
  save: (c: Chapter) => void;
  notice: string;
}) {
  const [kind, setKind] = useState<"comic" | "text">("comic");
  const [locked, setLocked] = useState(false);
  const [files, setFiles] = useState<File[]>([]);
  const [error, setError] = useState("");
  const [editorVersion, setEditorVersion] = useState(0);
  const paid = orders.filter((o) => o.paid);
  const stats = [
    {
      label: "Doanh thu",
      value: money(paid.reduce((total, o) => total + o.amount, 0)),
      icon: "card",
    },
    { label: "Đơn hàng", value: orders.length, icon: "list" },
    {
      label: "Lượt mở khóa",
      value: new Set(paid.map((o) => o.chapter)).size,
      icon: "lock",
    },
  ] as const;
  function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const id = Number(data.get("number"));
    const title = String(data.get("title")).trim();
    if (!title) {
      setError("Hãy nhập tiêu đề chương.");
      return;
    }
    if (chapters.some((c) => c.id === id)) {
      setError("Số chương này đã có. Hãy chọn số khác.");
      return;
    }
    if (kind === "comic" && !files.length) {
      setError("Hãy chọn ít nhất một ảnh.");
      return;
    }
    const text = String(data.get("text") ?? "").trim();
    if (kind === "text" && !text) {
      setError("Hãy nhập nội dung chương.");
      return;
    }
    save({
      id,
      title,
      price: locked ? Number(data.get("price")) : 0,
      kind,
      date: dateAt(0),
      text,
      images: kind === "comic" ? files.map((f) => URL.createObjectURL(f)) : [],
    });
    e.currentTarget.reset();
    setFiles([]);
    setLocked(false);
    setError("");
    setEditorVersion((v) => v + 1);
  }
  return (
    <section className="mx-auto max-w-[1040px] p-4 @min-[600px]:p-8">
      <ViewTitle
        kicker="KHU VỰC BIÊN TẬP"
        title="Quản trị"
        description="Quản lý phát hành và theo dõi đơn hàng trong phiên xem thử."
      />
      <div className="mb-6 grid gap-2 @min-[530px]:grid-cols-3">
        {stats.map((s) => (
          <div
            key={s.label}
            className={`${panel} flex flex-wrap items-center gap-3 p-3`}
          >
            <span className="grid size-9 shrink-0 place-items-center rounded-md bg-[#34281c] text-amber">
              <Icon name={s.icon} size={17} />
            </span>
            <div>
              <p className="text-sm text-quiet">{s.label}</p>
              <p className="mt-0.5 text-lg font-bold">{s.value}</p>
            </div>
          </div>
        ))}
      </div>
      <form className={`${panel} mb-6 grid gap-4 p-4`} onSubmit={submit}>
        <h2 className="font-editorial text-[25px] font-bold">
          Đăng chương mới
        </h2>
        <div className="grid gap-3 @min-[530px]:grid-cols-[.5fr_1.5fr]">
          <label className="grid gap-1.5 text-sm">
            Số chương
            <input
              className={field}
              type="number"
              min={11}
              placeholder={String(Math.max(...chapters.map((c) => c.id)) + 1)}
              name="number"
              required
            />
          </label>
          <label className="grid gap-1.5 text-sm">
            Tiêu đề
            <input
              className={field}
              name="title"
              required
              placeholder="Nhập tiêu đề chương"
            />
          </label>
        </div>
        <div className="grid gap-3 @min-[530px]:grid-cols-2">
          <label className="grid gap-1.5 text-sm">
            Định dạng
            <select
              value={kind}
              onChange={(e) =>
                setKind(e.target.value === "text" ? "text" : "comic")
              }
              className={field}
            >
              <option value="comic">Truyện tranh</option>
              <option value="text">Tiểu thuyết</option>
            </select>
          </label>
          <div className="grid gap-1">
            <label className="flex min-h-11 items-center gap-2 text-sm">
              <input
                className="size-4 accent-amber"
                type="checkbox"
                checked={locked}
                onChange={(e) => setLocked(e.target.checked)}
              />
              Khóa chương (trả phí)
            </label>
            {locked && (
              <label className="grid gap-1.5 text-sm">
                Giá (₫)
                <input
                  className={field}
                  type="number"
                  name="price"
                  min={1}
                  defaultValue={5000}
                  required
                />
              </label>
            )}
          </div>
        </div>
        {kind === "comic" ? (
          <label className="grid gap-2 rounded-lg border border-dashed border-[#685640] p-3 text-sm">
            <span className="flex items-center gap-2 text-amber">
              <Icon name="upload" size={16} />
              Tải ảnh trang truyện
            </span>
            <input
              className={`${field} file:mr-2 file:text-amber`}
              type="file"
              accept="image/*"
              multiple
              onChange={(e) => setFiles(Array.from(e.target.files ?? []))}
            />
            <span className="text-quiet">
              {files.length
                ? `${files.length} ảnh đã chọn`
                : "Bạn có thể chọn nhiều ảnh."}
            </span>
          </label>
        ) : (
          <TextEditor key={editorVersion} />
        )}
        <div className="flex flex-wrap items-center gap-3">
          <button className={primary}>
            Lưu chương
            <Icon name="check" size={16} />
          </button>
          <p role="status" className="text-sm text-amber empty:hidden">
            {error || notice}
          </p>
        </div>
      </form>
      <h2 className="mb-3 font-editorial text-[25px] font-bold">
        Đơn hàng gần đây
      </h2>
      <OrderList orders={orders} />
    </section>
  );
}
