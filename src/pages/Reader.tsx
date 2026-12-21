import { useEffect, useRef, useState } from "react";
import type { Chapter } from "../types";
import { FormattedText } from "../components/FormattedText";
import { Icon } from "../components/Icon";
import { Landscape } from "../components/Landscape";
import { prose } from "../data";
import { field, outline, panel, primary } from "../ui";

export default function Reader({
  chapter,
  chapters,
  owned,
  openChapter,
  theme,
  fontSize,
  line,
}: {
  chapter: Chapter;
  chapters: Chapter[];
  owned: Set<number>;
  openChapter: (c: Chapter) => void;
  theme: "light" | "sepia" | "dark";
  fontSize: number;
  line: number;
}) {
  const [format, setFormat] = useState<"comic" | "text" | null>(null);
  const [visible, setVisible] = useState(true);
  const [progress, setProgress] = useState(0);
  const rootRef = useRef<HTMLDivElement | null>(null);

  const index = chapters.findIndex((c) => c.id === chapter.id);
  const comic = (format ?? chapter.kind) === "comic";

  const move = (c: Chapter) => {
    setFormat(null);
    setVisible(true);
    setProgress(0);
    openChapter(c);
  };

  const scrollToTop = () => {
    rootRef.current?.parentElement?.scrollTo({ top: 0, behavior: "smooth" });
  };

  useEffect(() => {
    const scroller = rootRef.current?.parentElement;
    if (!scroller) return;

    let lastY = scroller.scrollTop;

    const onScroll = () => {
      const y = scroller.scrollTop;
      const maxScroll = scroller.scrollHeight - scroller.clientHeight;
      const diff = y - lastY;

      // Tính phần trăm tiến trình đọc
      setProgress(
        maxScroll > 0 ? Math.min(100, Math.max(0, (y / maxScroll) * 100)) : 0,
      );

      // Luôn hiện ở sát đầu hoặc cuối chương; ẩn khi cuộn xuống > 8px, hiện khi cuộn lên > 8px
      if (y <= 24 || maxScroll - y <= 24) {
        setVisible(true);
      } else if (diff > 8) {
        setVisible(false);
      } else if (diff < -8) {
        setVisible(true);
      }

      lastY = y;
    };

    scroller.addEventListener("scroll", onScroll, { passive: true });
    return () => scroller.removeEventListener("scroll", onScroll);
  }, [chapter.id]);

  return (
    <div
      ref={rootRef}
      className={`min-h-full ${theme === "light" ? "bg-[#fff9ef] text-[#1f1a15]" : theme === "sepia" ? "bg-[#e8d5b2] text-[#372518]" : "bg-ink text-paper"}`}
    >
      <article className="mx-auto max-w-[610px] px-4 pt-8 pb-24 @min-[600px]:pt-12">
        <div className="text-center">
          <p className="text-sm font-semibold tracking-[.14em]">
            DẠ HÀNH KÝ · CHƯƠNG {chapter.id}
          </p>
          <h1 className="mt-3 font-editorial text-3xl font-bold @min-[600px]:text-5xl">
            {chapter.title}
          </h1>
          <div className="mt-4 flex justify-center gap-2">
            {(
              [
                ["comic", "Truyện tranh"],
                ["text", "Tiểu thuyết"],
              ] as const
            ).map(([value, label]) => (
              <button
                key={value}
                className={`${(comic ? "comic" : "text") === value ? primary : outline} px-3`}
                aria-pressed={(comic ? "comic" : "text") === value}
                onClick={() => setFormat(value)}
              >
                {label}
              </button>
            ))}
          </div>
        </div>

        {comic ? (
          <div className="mt-7 grid gap-2">
            {chapter.images?.length ? (
              chapter.images.map((src, i) => (
                <ReaderImage key={src} src={src} index={i} />
              ))
            ) : (
              <>
                <Landscape className="h-56 w-full @min-[600px]:h-[330px]" />
                <div className="relative">
                  <Landscape
                    variant={1}
                    className="h-64 w-full @min-[600px]:h-[350px]"
                  />
                  <span className="absolute right-4 bottom-4 rounded bg-[#130f0e] px-3 py-2 text-sm text-paper">
                    Đừng ngoảnh lại.
                  </span>
                </div>
              </>
            )}
          </div>
        ) : (
          <div
            className="mt-7 font-editorial"
            style={{ fontSize, lineHeight: line }}
          >
            <FormattedText
              paragraphs={
                chapter.text ? chapter.text.split("\n").filter(Boolean) : prose
              }
            />
          </div>
        )}
      </article>

      {/* Thanh điều hướng nổi Smart Hide-on-Scroll */}
      <div
        className={`sticky bottom-4 z-20 mx-auto w-fit max-w-[95%] px-2 transition-all duration-300 ${
          visible
            ? "translate-y-0 opacity-100"
            : "translate-y-[140%] opacity-0 pointer-events-none"
        }`}
      >
        <div className="relative overflow-hidden rounded-xl border border-[#423a32] bg-[#161311]/95 p-1.5 text-paper shadow-2xl backdrop-blur-md">
          {/* Thanh tiến trình đọc */}
          <div
            className="absolute top-0 left-0 h-[2px] bg-amber transition-all duration-150"
            style={{ width: `${progress}%` }}
          />

          <div className="flex items-center gap-1.5">
            <button
              className={`${outline} px-2.5`}
              disabled={index <= 0}
              onClick={() => move(chapters[index - 1])}
              title="Chương trước"
            >
              <Icon name="back" size={15} />
              <span className="hidden @min-[480px]:inline">Chap trước</span>
            </button>

            <label className="min-w-0">
              <span className="sr-only">Chọn chương</span>
              <select
                value={chapter.id}
                onChange={(e) => {
                  const found = chapters.find((c) => c.id === +e.target.value);
                  if (found) move(found);
                }}
                className={`${field} max-w-[38cqw]`}
              >
                {chapters.map((c) => (
                  <option key={c.id} value={c.id}>
                    Chap {c.id}
                    {c.price && !owned.has(c.id) ? " · Khóa" : ""}
                  </option>
                ))}
              </select>
            </label>

            <button
              className={`${primary} px-3`}
              disabled={index >= chapters.length - 1}
              onClick={() => move(chapters[index + 1])}
              title="Chương sau"
            >
              <span className="hidden @min-[480px]:inline">Chap tiếp</span>
              <Icon name="arrow" size={15} />
            </button>

            <button
              type="button"
              onClick={scrollToTop}
              className={`${outline} px-2.5`}
              title="Lên đầu trang"
              aria-label="Lên đầu trang"
            >
              ↑
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

function ReaderImage({ src, index }: { src: string; index: number }) {
  const [failed, setFailed] = useState(false);
  return failed ? (
    <div
      className={`${panel} grid min-h-36 place-items-center p-4 text-center text-paper`}
    >
      Không tải được trang {index + 1}.
    </div>
  ) : (
    <img
      src={src}
      alt={`Trang truyện ${index + 1}`}
      onError={() => setFailed(true)}
      className="w-full"
    />
  );
}
