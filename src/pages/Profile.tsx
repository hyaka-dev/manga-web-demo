import type { Chapter, Order } from "../types";
import { Icon } from "../components/Icon";
import { OrderList } from "../components/OrderList";
import { ViewTitle } from "../components/ViewTitle";
import { outline, panel, primary } from "../ui";

export default function Profile({
  email,
  chapters,
  orders,
  openChapter,
  logout,
}: {
  email: string;
  chapters: Chapter[];
  orders: Order[];
  openChapter: (c: Chapter) => void;
  logout: () => void;
}) {
  return (
    <section className="mx-auto max-w-[900px] p-4 @min-[600px]:p-8">
      <ViewTitle kicker="THƯ VIỆN CỦA BẠN" title="Trang cá nhân" />
      <div className={`${panel} mb-6 flex flex-wrap items-center gap-3 p-4`}>
        <span className="grid size-12 shrink-0 place-items-center rounded-full bg-[#34281c] text-amber">
          <Icon name="user" size={23} />
        </span>
        <div className="min-w-0 flex-1 basis-40">
          <h2 className="font-bold">
            {email ? "Độc giả Mực Đêm" : "Độc giả xem thử"}
          </h2>
          <p className="mt-1 text-sm break-all text-quiet">
            {email || "Hồ sơ minh họa"}
          </p>
        </div>
        {email && (
          <button onClick={logout} className={outline}>
            Đăng xuất
          </button>
        )}
      </div>
      <h2 className="mb-3 font-editorial text-[25px] font-bold">
        Chương đã mua
      </h2>
      <div className="mb-6 grid gap-2">
        {chapters.length ? (
          chapters.map((c) => (
            <div
              className={`${panel} flex flex-wrap items-center justify-between gap-3 p-4`}
              key={c.id}
            >
              <div>
                <p className="text-sm text-quiet">Dạ Hành Ký · Chương {c.id}</p>
                <p className="mt-1 font-semibold">{c.title}</p>
              </div>
              <button onClick={() => openChapter(c)} className={primary}>
                Đọc ngay
                <Icon name="arrow" size={15} />
              </button>
            </div>
          ))
        ) : (
          <p className="text-sm text-quiet">Chưa có chương đã mua.</p>
        )}
      </div>
      <h2 className="mb-3 font-editorial text-[25px] font-bold">
        Lịch sử giao dịch
      </h2>
      <OrderList orders={orders} />
    </section>
  );
}
