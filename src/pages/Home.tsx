import type { Chapter } from "../types";
import { Badge } from "../components/Badge";
import { Icon } from "../components/Icon";
import { Landscape } from "../components/Landscape";
import { eyebrow, field, panel, primary } from "../ui";
import { money } from "../utils";

export default function Home({
  chapters,
  owned,
  openChapter,
  sort,
  setSort,
}: {
  chapters: Chapter[];
  owned: Set<number>;
  openChapter: (c: Chapter) => void;
  sort: string;
  setSort: (s: "asc" | "desc") => void;
}) {
  return (
    <>
      <section className="relative isolate overflow-hidden border-b border-line @min-[600px]:min-h-[403px]">
        <Landscape className="absolute inset-x-0 top-0 -z-20 h-[280px] w-full @min-[600px]:h-full" />
        <div className="absolute inset-0 -z-10 bg-[linear-gradient(0deg,#101010_6%,#101010_32%,transparent_78%)] @min-[600px]:bg-[linear-gradient(90deg,#100d0e_0%,#100d0eeb_23%,#100d0e8c_48%,transparent_79%)]" />
        <div className="px-5 pt-[178px] pb-7 @min-[600px]:max-w-[600px] @min-[600px]:px-8 @min-[600px]:pt-[58px] @min-[600px]:pb-10">
          <div className={`${eyebrow} flex items-center gap-2`}>
            <span className="h-px w-5 bg-amber" />
            TRUYỆN TRANH
          </div>
          <h2 className="mt-2.5 font-editorial text-[46px] leading-[1.03] font-bold tracking-[-.048em] text-[#fff3de] @min-[600px]:text-[clamp(54px,8.2cqw,118px)]">
            SEEDS - Hạt giống
          </h2>
          <div className="mt-4 flex flex-wrap items-center gap-1.5">
            <Badge accent>Hành động</Badge>
            <Badge>Phiêu lưu</Badge>
            <Badge>Manga</Badge>
          </div>
          <p className="mt-4 max-w-[410px] text-sm leading-relaxed text-[#ded1c3] @min-[600px]:text-[15px] @min-[600px]:leading-7">
            Cùng theo chân Eipon Ed trong hành trình đi tìm lại những người bạn
            bị chia cắt khỏi mình sau cuộc chiến làm chấn động thế giới
          </p>
          <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-2">
            <button
              className={primary}
              onClick={() => {
                const first = chapters.find((c) => c.id === 1) ?? chapters[0];
                if (first) openChapter(first);
              }}
            >
              <Icon name="book" size={17} />
              Đọc từ đầu
              <Icon name="arrow" size={16} />
            </button>
            <span className="text-sm text-[#ded1c3]">
              {chapters.filter((c) => !c.price).length} chương miễn phí
            </span>
          </div>
        </div>
        <span className="absolute right-6 bottom-5 hidden rounded border border-[#9e6e4c] bg-[#241916] px-2 py-1 text-xs tracking-widest text-[#ffcc9c] @min-[740px]:block">
          MINH HỌA · 01
        </span>
      </section>
      <section className="px-4 pt-6 pb-8 @min-[600px]:px-8 @min-[600px]:pt-7">
        <div className="mb-4 flex flex-wrap items-end justify-between gap-2">
          <div>
            <div className={`${eyebrow} flex items-center gap-2`}>
              <Icon name="list" size={16} /> MỤC LỤC
            </div>
            <h2 className="mt-1 font-editorial text-[29px] font-bold @min-[600px]:text-[34px]">
              Danh sách chương
            </h2>
            <p className="mt-1 text-sm text-quiet">
              {chapters.length} chương · Đang phát hành
            </p>
          </div>
          <label className="shrink-0">
            <span className="sr-only">Sắp xếp chương</span>
            <select
              className={`${field} w-auto`}
              value={sort}
              onChange={(e) =>
                setSort(e.target.value === "asc" ? "asc" : "desc")
              }
            >
              <option value="asc">Cũ nhất</option>
              <option value="desc">Mới nhất</option>
            </select>
          </label>
        </div>
        <div className={`${panel} overflow-hidden`}>
          <div className="hidden grid-cols-[100px_1fr_135px_105px_22px] gap-3 bg-[#211e1b] px-4 py-3 text-sm font-semibold text-quiet @min-[660px]:grid">
            <span>Chương</span>
            <span>Tiêu đề</span>
            <span>Ngày đăng</span>
            <span>Trạng thái</span>
            <span />
          </div>
          {chapters.map((c) => (
            <button
              key={c.id}
              onClick={() => openChapter(c)}
              className="grid min-h-14 w-full grid-cols-[40px_1fr_auto] items-center gap-2 border-t border-line px-3 py-2.5 text-left hover:bg-[#24201b] @min-[660px]:grid-cols-[100px_1fr_135px_105px_22px] @min-[660px]:gap-3 @min-[660px]:px-4"
            >
              <span className="text-sm font-semibold text-amber">
                <span className="hidden @min-[660px]:inline">Ch. </span>
                {String(c.id).padStart(2, "0")}
              </span>
              <span className="text-sm leading-snug font-semibold">
                {c.title}
              </span>
              <span className="hidden text-sm text-quiet @min-[660px]:block">
                {c.date}
              </span>
              <span>
                {owned.has(c.id) ? (
                  <Badge accent>Đã mua</Badge>
                ) : c.price ? (
                  <Badge accent>
                    <Icon name="lock" size={13} />
                    {money(c.price)}
                  </Badge>
                ) : (
                  <Badge>Miễn phí</Badge>
                )}
              </span>
              <span className="hidden text-quiet @min-[660px]:block">
                <Icon name="arrow" size={15} />
              </span>
            </button>
          ))}
        </div>
      </section>
    </>
  );
}
