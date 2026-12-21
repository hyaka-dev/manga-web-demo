import { useId, useRef, useState } from "react";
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
  goHome,
  theme,
  setTheme,
  fontSize,
  setFontSize,
  line,
  setLine,
}: {
  chapter: Chapter;
  chapters: Chapter[];
  owned: Set<number>;
  openChapter: (c: Chapter) => void;
  goHome: () => void;
  theme: "light" | "sepia" | "dark";
  setTheme: (t: "light" | "sepia" | "dark") => void;
  fontSize: number;
  setFontSize: (s: number) => void;
  line: number;
  setLine: (s: number) => void;
}) {
  const [settings, setSettings] = useState(false);
  const [format, setFormat] = useState<"comic" | "text" | null>(null);
  const settingsButton = useRef<HTMLButtonElement>(null);
  const settingsId = useId();
  const index = chapters.findIndex((c) => c.id === chapter.id);
  const comic = (format ?? chapter.kind) === "comic";
  const move = (c: Chapter) => {
    setFormat(null);
    openChapter(c);
  };
  return (
    <div
      className={`min-h-full ${theme === "light" ? "bg-[#fff9ef] text-[#1f1a15]" : theme === "sepia" ? "bg-[#e8d5b2] text-[#372518]" : "bg-ink text-paper"}`}
    >
      <div className="sticky top-0 z-10 px-3 py-2 text-paper">
        <div className="flex items-center">
          <label className="min-w-0">
            <span className="sr-only">Chọn chương</span>
            <select
              value={chapter.id}
              onChange={(e) => {
                const found = chapters.find((c) => c.id === +e.target.value);
                if (found) move(found);
              }}
              className={`${field} max-w-[46cqw]`}
            >
              {chapters.map((c) => (
                <option key={c.id} value={c.id}>
                  Chương {c.id}
                  {c.price && !owned.has(c.id) ? " · Khóa" : ""}
                </option>
              ))}
            </select>
          </label>
        </div>
      </div>
      <article className="mx-auto max-w-[610px] px-4 py-8 @min-[600px]:py-12">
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
      <div className="sticky bottom-0 flex justify-between gap-2 p-3 text-paper">
        <button
          className={`${outline} px-3`}
          disabled={index <= 0}
          onClick={() => move(chapters[index - 1])}
        >
          <Icon name="back" size={15} />
          Chương trước
        </button>
        <button
          className={`${primary} px-3`}
          disabled={index >= chapters.length - 1}
          onClick={() => move(chapters[index + 1])}
        >
          Chương sau
          <Icon name="arrow" size={15} />
        </button>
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
