import { useRef, useState } from "react";
import type { Chapter, Order, View } from "./types";
import {
  SITE_NAME,
  SITE_TAGLINE,
  canView,
  getRole,
  seedChapters,
  views,
} from "./data";
import { dateAt } from "./utils";
import { Icon } from "./components/Icon";
import Home from "./pages/Home";
import Reader from "./pages/Reader";
import Auth from "./pages/Auth";
import Checkout from "./pages/Checkout";
import Profile from "./pages/Profile";
import Admin from "./pages/Admin";

function App() {
  const [view, setView] = useState<View>("home");
  const [chapters, setChapters] = useState(seedChapters);
  const [reading, setReading] = useState(1);
  const [selected, setSelected] = useState(12);
  const [orders, setOrders] = useState<Order[]>([
    { code: "MD-0011", chapter: 11, amount: 5000, date: dateAt(2), paid: true },
  ]);
  const [email, setEmail] = useState("");
  const [auth, setAuth] = useState<"login" | "register">("login");
  const [sort, setSort] = useState<"asc" | "desc">("asc");
  const [theme, setTheme] = useState<"dark" | "sepia" | "light">("dark");
  const [fontSize, setFontSize] = useState(18);
  const [line, setLine] = useState(1.8);
  const [provider, setProvider] = useState("SePay");
  const [notice, setNotice] = useState("");
  const frameRef = useRef<HTMLDivElement | null>(null);

  const role = getRole(email);
  // Nếu trang hiện tại không còn được phép xem (ví dụ vừa đăng xuất) thì quay về trang Tài khoản
  const current: View = canView(view, role) ? view : "auth";
  const menu = views.filter((v) => v.roles.includes(role));

  const owned = new Set(orders.filter((o) => o.paid).map((o) => o.chapter));
  const sorted = [...chapters].sort((a, b) => a.id - b.id);
  const readChapter = sorted.find((c) => c.id === reading) ?? sorted[0];
  const checkout =
    sorted.find((c) => c.id === selected) ??
    sorted.find((c) => c.price > 0) ??
    sorted[0];
  const currentOrder = orders.find((o) => o.chapter === checkout.id);
  const memo =
    currentOrder?.code ?? `MD-${String(checkout.id).padStart(4, "0")}`;

  /** Chuyển trang không kiểm tra quyền (dùng ngay sau đăng nhập/đăng xuất) */
  function go(next: View) {
    setView(next);
    setNotice("");
    frameRef.current?.scrollTo({ top: 0 });
  }
  /** Chuyển trang có kiểm tra quyền: không đủ quyền thì đưa về trang Tài khoản */
  function visit(next: View) {
    go(canView(next, role) ? next : "auth");
  }
  function openChapter(c: Chapter) {
    if (c.price && !owned.has(c.id)) {
      setSelected(c.id);
      visit("checkout");
    } else {
      setReading(c.id);
      visit("reader");
    }
  }
  function pay() {
    if (!checkout.price || owned.has(checkout.id)) return;
    setOrders((prior) => [
      {
        code: memo,
        chapter: checkout.id,
        amount: checkout.price,
        date: dateAt(0),
        paid: true,
      },
      ...prior,
    ]);
    setNotice("Đã xác nhận thanh toán mô phỏng.");
  }
  async function copy() {
    try {
      await navigator.clipboard.writeText(memo);
      setNotice("Đã sao chép nội dung chuyển khoản.");
    } catch {
      setNotice(`Sao chép thủ công mã: ${memo}`);
    }
  }
  function saveChapter(chapter: Chapter) {
    setChapters((prior) => [
      ...prior.filter((c) => c.id !== chapter.id),
      chapter,
    ]);
    setNotice(`Đã lưu Chương ${chapter.id} trong phiên xem thử.`);
  }

  return (
    <main className="mx-auto max-w-[1930px] px-4 pt-5 pb-6 sm:px-8 sm:pt-6">
      <header className=" flex flex-wrap items-center justify-between gap-x-10 gap-y-3 pb-2">
        <div className="flex items-center gap-3">
          <span className="grid size-10 shrink-0 place-items-center rounded-lg border border-[#604729] bg-[#302418] text-amber">
            <Icon name="grid" size={18} />
          </span>
          <div>
            <h1 className="text-[17px] font-bold leading-tight">{SITE_NAME}</h1>
            <p className="mt-1 text-sm text-quiet">{SITE_TAGLINE}</p>
          </div>
        </div>
        <nav aria-label="Điều hướng chính" className="flex flex-wrap gap-1">
          {menu.map((v) => (
            <button
              key={v.id}
              aria-pressed={current === v.id}
              className={`inline-flex min-h-11 items-center gap-1.5 rounded-md border px-2.5 text-sm font-medium xl:px-3 ${current === v.id ? "border-[#6a4b29] bg-[#36291d] text-amber" : "border-transparent text-quiet hover:bg-panel hover:text-paper"}`}
              onClick={() => visit(v.id)}
            >
              <Icon name={v.icon} size={15} />
              {v.label}
            </button>
          ))}
        </nav>
      </header>

      <div
        ref={frameRef}
        className="@container relative h-[min(900px,calc(100dvh-182px))] min-h-[650px] overflow-y-auto rounded-xl border border-[#423a32] bg-ink [scrollbar-width:thin] [scrollbar-color:#534638_#101010]"
      >
        {current === "home" && (
          <Home
            chapters={sort === "asc" ? sorted : [...sorted].reverse()}
            owned={owned}
            openChapter={openChapter}
            sort={sort}
            setSort={setSort}
          />
        )}
        {current === "reader" && (
          <Reader
            chapter={readChapter}
            chapters={sorted}
            owned={owned}
            openChapter={openChapter}
            goHome={() => visit("home")}
            theme={theme}
            setTheme={setTheme}
            fontSize={fontSize}
            setFontSize={setFontSize}
            line={line}
            setLine={setLine}
          />
        )}
        {current === "auth" && (
          <Auth
            mode={auth}
            setMode={setAuth}
            onSubmit={(value) => {
              setEmail(value);
              go("profile");
            }}
          />
        )}
        {current === "checkout" && (
          <Checkout
            chapter={checkout}
            paid={owned.has(checkout.id)}
            memo={memo}
            provider={provider}
            setProvider={setProvider}
            copy={copy}
            pay={pay}
            notice={notice}
            open={() => openChapter(checkout)}
          />
        )}
        {current === "profile" && (
          <Profile
            email={email}
            chapters={sorted.filter((c) => owned.has(c.id))}
            orders={orders}
            openChapter={openChapter}
            logout={() => {
              setEmail("");
              go("auth");
            }}
          />
        )}
        {current === "admin" && (
          <Admin
            chapters={sorted}
            orders={orders}
            save={saveChapter}
            notice={notice}
          />
        )}
      </div>
    </main>
  );
}

export default App;
