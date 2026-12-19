import { useId, useRef, useState } from "react";
import type { FormEvent, ReactNode } from "react";

type View = "home" | "reader" | "auth" | "checkout" | "profile" | "admin";
type Chapter = {
  id: number;
  title: string;
  price: number;
  date: string;
  kind?: "comic" | "text";
  text?: string;
  images?: string[];
};
type Order = {
  code: string;
  chapter: number;
  amount: number;
  date: string;
  paid: boolean;
};
type IconName =
  | "moon"
  | "book"
  | "arrow"
  | "back"
  | "lock"
  | "user"
  | "list"
  | "screen"
  | "phone"
  | "settings"
  | "check"
  | "copy"
  | "grid"
  | "close"
  | "upload"
  | "card"
  | "menu";
const paths: Record<IconName, ReactNode> = {
  moon: <path d="M20.5 15A8.5 8.5 0 0 1 9 3.5 8.5 8.5 0 1 0 20.5 15Z" />,
  book: (
    <>
      <path d="M12 6v14M3 5c4-1 6 0 9 2 3-2 5-3 9-2v13c-4-1-6 0-9 2-3-2-5-3-9-2z" />
    </>
  ),
  arrow: <path d="M4 12h15m-6-6 6 6-6 6" />,
  back: <path d="M20 12H5m6 6-6-6 6-6" />,
  lock: (
    <>
      <rect x="5" y="10" width="14" height="11" rx="2" />
      <path d="M8 10V7a4 4 0 1 1 8 0v3m-4 4v3" />
    </>
  ),
  user: (
    <>
      <circle cx="12" cy="8" r="3.5" />
      <path d="M5 21v-2a7 7 0 0 1 14 0v2" />
    </>
  ),
  list: <path d="M8 6h13M8 12h13M8 18h13M3 6h1m-1 6h1m-1 6h1" />,
  screen: (
    <>
      <rect x="3" y="4" width="18" height="13" rx="2" />
      <path d="M8 21h8m-4-4v4" />
    </>
  ),
  phone: (
    <>
      <rect x="7" y="2" width="10" height="20" rx="2" />
      <path d="M11 18h2" />
    </>
  ),
  settings: (
    <>
      <path d="M4 6h16M4 12h16M4 18h16" />
      <circle cx="8" cy="6" r="2" fill="currentColor" />
      <circle cx="15" cy="12" r="2" fill="currentColor" />
      <circle cx="10" cy="18" r="2" fill="currentColor" />
    </>
  ),
  check: <path d="m5 12 4 4L19 6" />,
  copy: (
    <>
      <rect x="8" y="8" width="12" height="12" rx="2" />
      <path d="M16 8V5a1 1 0 0 0-1-1H5a1 1 0 0 0-1 1v10a1 1 0 0 0 1 1h3" />
    </>
  ),
  grid: (
    <>
      <rect x="4" y="4" width="6" height="6" rx="1" />
      <rect x="14" y="4" width="6" height="6" rx="1" />
      <rect x="4" y="14" width="6" height="6" rx="1" />
      <rect x="14" y="14" width="6" height="6" rx="1" />
    </>
  ),
  close: <path d="m6 6 12 12M18 6 6 18" />,
  upload: <path d="M12 16V4m-5 5 5-5 5 5M4 16v4h16v-4" />,
  card: (
    <>
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="M3 10h18m-14 5h4" />
    </>
  ),
  menu: <path d="M4 6h16M4 12h16M4 18h16" />,
};
function Icon({ name, size = 18 }: { name: IconName; size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.65"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className="shrink-0"
    >
      {paths[name]}
    </svg>
  );
}
const views: { id: View; label: string; icon: IconName }[] = [
  { id: "home", label: "Trang chủ", icon: "moon" },
  { id: "reader", label: "Đọc truyện", icon: "book" },
  { id: "auth", label: "Tài khoản", icon: "user" },
  { id: "checkout", label: "Thanh toán", icon: "card" },
  { id: "profile", label: "Cá nhân", icon: "list" },
  { id: "admin", label: "Quản trị", icon: "grid" },
];
const dateAt = (days: number) => {
  const date = new Date();
  date.setDate(date.getDate() - days);
  return date.toLocaleDateString("vi-VN");
};
const money = (n: number) => `${n.toLocaleString("vi-VN")} ₫`;
const seedChapters: Chapter[] = [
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
const button =
  "inline-flex min-h-11 items-center justify-center gap-2 rounded-md px-4 text-sm font-semibold disabled:cursor-not-allowed disabled:text-quiet disabled:opacity-70";
const primary = `${button} bg-amber text-[#211608] hover:bg-[#ffd08a]`;
const outline = `${button} border border-line bg-panel text-paper hover:border-quiet`;
const field =
  "min-h-11 w-full rounded-md border border-line bg-ink px-3 py-2.5 text-sm text-paper placeholder:text-quiet";
const panel = "rounded-xl border border-line bg-panel";
const eyebrow = "text-sm font-semibold tracking-[.16em] text-amber";
const prose = [
  "Tiếng chuông ngân lên từ phía đèo Mây, dù ngôi miếu ấy đã bỏ hoang từ nhiều năm trước. An dừng bước. Sương dày đến nỗi ánh đèn lồng chỉ còn là một vệt sáng mỏng trên tay.",
  "Bà ngoại từng dặn, nếu nghe tiếng chuông vào giờ này, đừng ngoảnh lại. Nhưng điều khiến An quay đầu không phải tiếng chuông. Đó là tiếng ai đó khẽ gọi tên mình.",
  "Bên kia màn sương, một người đứng dưới mái cổng. Chiếc áo đen lay nhẹ, còn con đường phía sau như chìm xuống dưới ánh trăng.",
];

function noise(n: number) {
  const x = Math.sin(n * 91.73 + 1.6) * 43758.5453;
  return x - Math.floor(x);
}
function Landscape({
  variant = 0,
  className = "",
}: {
  variant?: number;
  className?: string;
}) {
  const uid = useId();
  const id = (name: string) => `${uid}-${name}`;
  const url = (name: string) => `url(#${id(name)})`;
  const moonX = variant === 1 ? 450 : 676;
  return (
    <svg
      className={className}
      viewBox="0 0 1000 475"
      preserveAspectRatio="xMidYMid slice"
      role="img"
      aria-label="Minh họa cổng cổ giữa rừng dưới vầng trăng đỏ"
    >
      <defs>
        <linearGradient
          id={id("sky")}
          x2=".15"
          y2="1"
          gradientUnits="objectBoundingBox"
        >
          <stop stopColor="#140c13" />
          <stop offset=".53" stopColor="#52241e" />
          <stop offset="1" stopColor="#82422b" />
        </linearGradient>
        <radialGradient id={id("moon")} cx=".42" cy=".32" r=".75">
          <stop stopColor="#ffd18c" />
          <stop offset=".48" stopColor="#ed9857" />
          <stop offset="1" stopColor="#af4630" />
        </radialGradient>
        <radialGradient id={id("glow")}>
          <stop stopColor="#e47d4f" stopOpacity=".37" />
          <stop offset="1" stopColor="#b85838" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={id("ground")} x2="0" y2="1">
          <stop stopColor="#2d201e" />
          <stop offset="1" stopColor="#0d0b0e" />
        </linearGradient>
        <clipPath id={id("clip")}>
          <circle cx={moonX} cy="156" r="127" />
        </clipPath>
        <filter id={id("grain")}>
          <feTurbulence
            type="fractalNoise"
            baseFrequency=".52"
            numOctaves="3"
            seed="12"
            stitchTiles="stitch"
          />
        </filter>
      </defs>
      <path fill={url("sky")} d="M0 0h1000v475H0z" />
      <ellipse cx={moonX} cy="171" rx="400" ry="290" fill={url("glow")} />
      <circle cx={moonX} cy="156" r="127" fill={url("moon")} />
      <g clipPath={url("clip")}>
        {Array.from({ length: 125 }, (_, i) => (
          <ellipse
            key={i}
            cx={moonX - 129 + noise(i + 20) * 258}
            cy={25 + noise(i + 300) * 263}
            rx={2 + noise(i + 900) * 36}
            ry={1 + noise(i + 70) * 9}
            fill={i % 3 ? "#78372e" : "#ffdc9a"}
            opacity={0.04 + noise(i + 90) * 0.14}
          />
        ))}
      </g>
      {[0, 1, 2, 3].map((i) => (
        <path
          key={i}
          d={`M0 ${180 + i * 44} ${Array.from({ length: 46 }, (_, j) => `L${j * 23} ${224 + i * 36 + Math.sin(j * 0.21 + i) * 34 + noise(j + i * 85) * 23}`).join(" ")} V475H0Z`}
          fill={["#512a29", "#462725", "#342021", "#24191c"][i]}
          opacity=".89"
        />
      ))}
      {Array.from({ length: 72 }, (_, i) => {
        const x = i * 14 + noise(i + 19) * 17,
          h = 13 + noise(i + 100) * 77,
          y = 308 + Math.sin(i * 0.15) * 22 + noise(i + 50) * 48;
        return (
          <path
            key={i}
            d={`M${x} ${y - h}l-4 ${h * 0.34} 2 -1 -7 ${h * 0.33} 3 -1 -9 ${h * 0.34} 13 -2v12h3v-12l12 2 -9 ${-h * 0.34} 4 1 -8 ${-h * 0.35} 3 1Z`}
            fill={i % 3 === 0 ? "#271b1d" : "#342121"}
            opacity=".86"
          />
        );
      })}
      <path
        d="M0 336Q158 302 293 360T543 371Q661 334 782 369T1000 330V475H0Z"
        fill={url("ground")}
      />
      <path
        d="M588 475q73-73 129-103-27 37 26 103z"
        fill="#765144"
        opacity=".52"
      />
      <path
        d="M616 475q43-46 87-85m-35 85q13-40 45-82m-3 82q-12-35 4-67"
        fill="none"
        stroke="#c68c60"
        opacity=".28"
        strokeWidth="3"
      />
      <g fill="#201317" stroke="#201317" strokeLinejoin="round">
        <path d="M566 258Q624 268 667 238L689 225l21 13q44 28 112 18l-14 13q-112 17-230 1Z" />
        <path d="M593 267h199v12H593zm18 11h15l-5 111h-12zm150 0h15l4 112h-13zm-136 8h139v9H625z" />
        <path d="M665 270h44v35h-44zM625 295h11l-11 18zm129 0h11v18z" />
        <path d="M628 272v44m130-44v44" strokeWidth="2" />
        <path d="M619 306h13v16h-13zm133 0h13v16h-13z" fill="#c47e48" />
        <path
          d="M584 266q117 15 222-1"
          stroke="#b5754d"
          strokeWidth="1.5"
          fill="none"
        />
      </g>
      {[0, 1, 2, 3, 4, 5, 6, 7, 8].map((i) => {
        const x = [10, 82, 139, 248, 330, 848, 905, 965, 998][i],
          top = [-42, 71, -15, 153, 191, 125, 13, -43, 52][i];
        return (
          <g
            key={i}
            stroke={i === 4 || i === 5 ? "#211719" : "#141014"}
            strokeLinecap="round"
            fill="none"
          >
            <path
              d={`M${x - 15} 480Q${x + 8} 247 ${x} ${top}`}
              strokeWidth={i % 2 ? 8 : 16}
            />
            {[0, 1, 2, 3, 4].map((j) => {
              const y = top + 47 + j * 33,
                d = (j % 2 ? 1 : -1) * (37 + j * 7);
              return (
                <path
                  key={j}
                  strokeWidth={Math.max(1, 5 - j * 0.55)}
                  d={`M${x} ${y + 43}q${d * 0.53} -27 ${d} -51m${-d * 0.42} 22 ${d * 0.12} -31m${d * 0.12} 48 ${-d * 0.68} -16`}
                />
              );
            })}
          </g>
        );
      })}
      <g fill="#120e12">
        <circle cx="690" cy="394" r="9" />
        <path d="M678 402q12-10 24 0l12 36-11 4-7-8 3 23h-6l-5-18-5 18h-6l3-23-8 7-7-4z" />
        <path d="m670 397 20-12 21 12z" />
      </g>
      <path d="M688 404q-16 13-36 7 19 16 38-1" fill="#a74c39" />
      {Array.from({ length: 48 }, (_, i) => (
        <circle
          key={i}
          cx={noise(i + 700) * 1000}
          cy={noise(i + 910) * 418}
          r={0.45 + noise(i + 111) * 1.5}
          fill="#ffb66e"
          opacity={0.25 + noise(i + 500) * 0.65}
        />
      ))}
      <path
        d="M0 0h1000v475H0z"
        filter={url("grain")}
        opacity=".2"
        style={{ mixBlendMode: "soft-light" }}
      />
    </svg>
  );
}

function Brand({ onClick }: { onClick?: () => void }) {
  return (
    <button
      onClick={onClick}
      className="inline-flex min-h-11 shrink-0 items-center gap-2.5 text-left"
      aria-label="Mực Đêm — Trang chủ"
    >
      <span className="grid size-8 place-items-center rounded-md bg-amber text-[#211608]">
        <Icon name="moon" size={19} />
      </span>
      <span className="font-editorial text-[23px] leading-none font-bold tracking-[-.04em]">
        Mực Đêm<span className="text-amber">.</span>
      </span>
    </button>
  );
}
function Badge({
  children,
  accent = false,
}: {
  children: ReactNode;
  accent?: boolean;
}) {
  return (
    <span
      className={`inline-flex shrink-0 items-center gap-1 rounded border px-2 py-1 text-xs font-medium ${accent ? "border-[#6a4b29] bg-[#322519] text-amber" : "border-[#474039] bg-[#282420] text-paper"}`}
    >
      {children}
    </span>
  );
}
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
  const frameRefs = useRef<(HTMLDivElement | null)[]>([]);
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
  function visit(next: View) {
    setView(next);
    setNotice("");
    frameRefs.current.forEach((frame) => frame?.scrollTo({ top: 0 }));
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
  function renderFrame(mobile: boolean, index: number) {
    return (
      <div
        className={`${mobile ? "w-full min-[1120px]:w-[min(390px,28vw)]" : "min-w-0 flex-1"} block`}
      >
        <div className="mb-3 flex items-center justify-between gap-2 px-0.5 text-sm text-[#c3b9ad]">
          <div className="flex items-center gap-2 font-semibold text-paper">
            <Icon name={mobile ? "phone" : "screen"} size={17} />
            {mobile ? "Mobile" : "Desktop"}
          </div>
          <span className="rounded border border-line px-2 py-0.5 font-mono text-xs">
            {mobile ? "390 PX" : "1440 PX"}
          </span>
        </div>
        <div
          ref={(node) => {
            frameRefs.current[index] = node;
          }}
          className={`@container relative h-[min(900px,calc(100dvh-182px))] min-h-[520px] overflow-y-auto rounded-xl border border-[#423a32] bg-ink [scrollbar-width:thin] [scrollbar-color:#534638_#101010] ${mobile ? "mx-auto w-full max-w-[390px]" : "max-w-[1440px]"}`}
        >
          {view !== "reader" && (
            <Header view={view} email={email} visit={visit} />
          )}
          {view === "home" && (
            <Home
              chapters={sort === "asc" ? sorted : [...sorted].reverse()}
              owned={owned}
              openChapter={openChapter}
              sort={sort}
              setSort={setSort}
            />
          )}
          {view === "reader" && (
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
          {view === "auth" && (
            <Auth
              mode={auth}
              setMode={setAuth}
              onSubmit={(value) => {
                setEmail(value);
                visit("profile");
              }}
            />
          )}
          {view === "checkout" && (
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
          {view === "profile" && (
            <Profile
              email={email}
              chapters={sorted.filter((c) => owned.has(c.id))}
              orders={orders}
              openChapter={openChapter}
              logout={() => {
                setEmail("");
                visit("auth");
              }}
            />
          )}
          {view === "admin" && (
            <Admin
              chapters={sorted}
              orders={orders}
              save={saveChapter}
              notice={notice}
            />
          )}
        </div>
      </div>
    );
  }
  return (
    <main className="mx-auto max-w-[1930px] px-4 pt-5 pb-6 sm:px-8 sm:pt-6">
      <header className="mb-5 flex flex-wrap items-center justify-between gap-x-10 gap-y-3 border-b border-line pb-4">
        <div className="flex items-center gap-3">
          <span className="grid size-10 shrink-0 place-items-center rounded-lg border border-[#604729] bg-[#302418] text-amber">
            <Icon name="grid" size={18} />
          </span>
          <div>
            <h1 className="text-[17px] font-bold leading-tight">
              Bộ giao diện Mực Đêm
            </h1>
            <p className="mt-1 text-sm text-quiet">
              Nền tảng xuất bản truyện độc lập
            </p>
          </div>
        </div>
        <nav
          aria-label="Chuyển màn hình xem thử"
          className="flex flex-wrap gap-1"
        >
          <span className="sr-only">Màn hình</span>
          {views.map((v) => (
            <button
              key={v.id}
              aria-pressed={view === v.id}
              className={`inline-flex min-h-11 items-center gap-1.5 rounded-md border px-2.5 text-sm font-medium xl:px-3 ${view === v.id ? "border-[#6a4b29] bg-[#36291d] text-amber" : "border-transparent text-quiet hover:bg-panel hover:text-paper"}`}
              onClick={() => visit(v.id)}
            >
              <Icon name={v.icon} size={15} />
              {v.label}
            </button>
          ))}
        </nav>
      </header>
      <div className="flex items-start gap-5">{renderFrame(false, 0)}</div>
      <p className="mt-4 flex items-center gap-2 text-sm text-quiet">
        <span className="size-1.5 rounded-full bg-amber" />
        Bản xem thử tương tác · Dữ liệu chỉ dùng trong phiên này
      </p>
    </main>
  );
}

function Header({
  view,
  email,
  visit,
}: {
  view: View;
  email: string;
  visit: (view: View) => void;
}) {
  return (
    <div className="flex min-h-[66px] items-center justify-between gap-2 border-b border-line bg-[#121110] px-4 @min-[660px]:px-8">
      <Brand onClick={() => visit("home")} />
      <nav
        className="hidden items-center gap-5 @min-[600px]:flex"
        aria-label="Điều hướng chính"
      >
        <button
          className={`min-h-11 text-sm ${view === "home" ? "text-amber" : "text-quiet hover:text-paper"}`}
          onClick={() => visit("home")}
        >
          Trang chủ
        </button>
        <button
          className={`min-h-11 text-sm ${view === "reader" ? "text-amber" : "text-quiet hover:text-paper"}`}
          onClick={() => visit("reader")}
        >
          Đọc truyện
        </button>
        <button
          className={`min-h-11 text-sm ${view === "profile" ? "text-amber" : "text-quiet hover:text-paper"}`}
          onClick={() => visit("profile")}
        >
          Thư viện
        </button>
      </nav>
      <button
        className={`${outline} px-3`}
        onClick={() => visit(email ? "profile" : "auth")}
      >
        <Icon name="user" size={16} />
        {email ? "Cá nhân" : "Đăng nhập"}
      </button>
    </div>
  );
}
function Home({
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
        <div className="px-5 pt-[178px] pb-7 @min-[600px]:max-w-[540px] @min-[600px]:px-8 @min-[600px]:pt-[58px] @min-[600px]:pb-10">
          <div className={`${eyebrow} flex items-center gap-2`}>
            <span className="h-px w-5 bg-amber" />
            TÁC PHẨM NỔI BẬT
          </div>
          <h2 className="mt-2.5 font-editorial text-[46px] leading-[1.03] font-bold tracking-[-.048em] text-[#fff3de] @min-[600px]:text-[clamp(54px,8.2cqw,118px)]">
            Dạ Hành Ký
          </h2>
          <div className="mt-4 flex flex-wrap items-center gap-1.5">
            <Badge accent>Huyền huyễn</Badge>
            <Badge>Phiêu lưu</Badge>
            <Badge>Manga</Badge>
          </div>
          <p className="mt-4 max-w-[410px] text-sm leading-relaxed text-[#ded1c3] @min-[600px]:text-[15px] @min-[600px]:leading-7">
            Khi vầng trăng nhuộm đỏ núi rừng, một lữ khách mang lời nguyền cổ
            bước qua cánh cổng bị lãng quên. Có những bí mật chỉ thức giấc sau
            nửa đêm.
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

function Reader({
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
      <div className="sticky top-0 z-10 border-b border-line bg-[#151311] px-3 py-2 text-paper">
        <div className="flex items-center justify-between gap-2">
          <button
            className={`${outline} px-3`}
            aria-label="Về trang chủ"
            onClick={goHome}
          >
            <Icon name="back" />
            <span className="hidden @min-[510px]:inline">Trang chủ</span>
          </button>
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
          <button
            ref={settingsButton}
            aria-expanded={settings}
            aria-controls={settings ? settingsId : undefined}
            aria-label="Cài đặt đọc"
            className={`${outline} px-3`}
            onClick={() => setSettings(!settings)}
          >
            <Icon name={settings ? "close" : "settings"} />
            <span className="hidden @min-[510px]:inline">Cài đặt</span>
          </button>
        </div>
        {settings && (
          <section
            id={settingsId}
            className={`${panel} absolute top-[calc(100%+8px)] right-3 left-3 space-y-3 p-4 @min-[530px]:left-auto @min-[530px]:w-80`}
            aria-label="Cài đặt đọc"
            onKeyDown={(e) => {
              if (e.key === "Escape") {
                setSettings(false);
                settingsButton.current?.focus();
              }
            }}
          >
            <h2 className="font-semibold">Tùy chỉnh trang đọc</h2>
            <label className="flex min-h-11 flex-wrap items-center justify-between gap-2 text-sm">
              Cỡ chữ: {fontSize}px
              <input
                type="range"
                className="h-11 max-w-[48%] accent-amber"
                min="14"
                max="28"
                value={fontSize}
                onChange={(e) => setFontSize(+e.target.value)}
              />
            </label>
            <label className="flex min-h-11 flex-wrap items-center justify-between gap-2 text-sm">
              Giãn dòng: {line.toFixed(1)}
              <input
                type="range"
                className="h-11 max-w-[48%] accent-amber"
                min="1.3"
                max="2.5"
                step=".1"
                value={line}
                onChange={(e) => setLine(+e.target.value)}
              />
            </label>
            <div className="flex flex-wrap gap-1">
              {(["light", "sepia", "dark"] as const).map((t) => (
                <button
                  key={t}
                  className={`${outline} px-3 ${theme === t ? "border-amber text-amber" : ""}`}
                  aria-pressed={theme === t}
                  onClick={() => setTheme(t)}
                >
                  {{ light: "Sáng", sepia: "Sepia", dark: "Tối" }[t]}
                </button>
              ))}
            </div>
          </section>
        )}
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
      <div className="sticky bottom-0 flex justify-between gap-2 border-t border-line bg-[#151311] p-3 text-paper">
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
function FormattedText({ paragraphs }: { paragraphs: string[] }) {
  return (
    <>
      {paragraphs.map((p, i) => (
        <p className="mb-4 break-words last:mb-0" key={i}>
          {p
            .split(/(\*\*[^*]+\*\*|\*[^*]+\*)/g)
            .map((part, j) =>
              part.startsWith("**") && part.endsWith("**") ? (
                <strong key={j}>{part.slice(2, -2)}</strong>
              ) : part.startsWith("*") &&
                part.endsWith("*") &&
                part.length > 2 ? (
                <em key={j}>{part.slice(1, -1)}</em>
              ) : (
                part
              ),
            )}
        </p>
      ))}
    </>
  );
}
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
function ViewTitle({
  kicker,
  title,
  description,
}: {
  kicker: string;
  title: string;
  description?: string;
}) {
  return (
    <div className="mb-5">
      <p className={eyebrow}>{kicker}</p>
      <h1 className="mt-2 font-editorial text-[34px] leading-tight font-bold @min-[600px]:text-[44px]">
        {title}
      </h1>
      {description && (
        <p className="mt-2 text-sm leading-relaxed text-quiet">{description}</p>
      )}
    </div>
  );
}
function Auth({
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

function DemoQr({ memo, provider }: { memo: string; provider: string }) {
  const seed = [...(memo + provider)].reduce((s, c) => s + c.charCodeAt(0), 0);
  return (
    <svg
      viewBox="-3 -3 35 35"
      className="size-[151px] rounded-md bg-white"
      role="img"
      aria-label="Hình minh họa mã VietQR, không thể dùng để chuyển tiền"
    >
      {[
        [0, 0],
        [22, 0],
        [0, 22],
      ].map(([x, y]) => (
        <g key={`${x}-${y}`}>
          <rect x={x} y={y} width="7" height="7" fill="#141414" />
          <rect x={x + 1} y={y + 1} width="5" height="5" fill="white" />
          <rect x={x + 2} y={y + 2} width="3" height="3" fill="#141414" />
        </g>
      ))}
      {Array.from({ length: 29 * 29 }, (_, i) => {
        const x = i % 29,
          y = Math.floor(i / 29);
        return (x < 8 && y < 8) ||
          (x > 20 && y < 8) ||
          (x < 8 && y > 20) ||
          noise(i + seed) < 0.54 ? null : (
          <rect key={i} x={x} y={y} width="1" height="1" fill="#141414" />
        );
      })}
    </svg>
  );
}
function Checkout({
  chapter,
  paid,
  memo,
  provider,
  setProvider,
  copy,
  pay,
  notice,
  open,
}: {
  chapter: Chapter;
  paid: boolean;
  memo: string;
  provider: string;
  setProvider: (p: string) => void;
  copy: () => void;
  pay: () => void;
  notice: string;
  open: () => void;
}) {
  return (
    <section className="mx-auto max-w-[620px] p-4 @min-[600px]:p-8">
      <ViewTitle
        kicker="MỞ KHÓA CHƯƠNG"
        title="Thanh toán"
        description="Trải nghiệm quy trình mở khóa bằng chuyển khoản."
      />
      <div className={`${panel} overflow-hidden`}>
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-line p-4">
          <div>
            <p className="text-sm text-quiet">
              Dạ Hành Ký · Chương {chapter.id}
            </p>
            <h2 className="mt-1 text-base font-bold">{chapter.title}</h2>
          </div>
          <span className="text-lg font-bold text-amber">
            {money(chapter.price)}
          </span>
        </div>
        <div className="grid gap-4 p-4 @min-[580px]:grid-cols-[165px_1fr]">
          <div className="flex flex-col items-center gap-2">
            <DemoQr memo={memo} provider={provider} />
            <Badge accent>VietQR · Mô phỏng</Badge>
          </div>
          <div className="grid content-start gap-3">
            <label className="grid gap-1.5 text-sm font-medium">
              Cổng thanh toán
              <select
                value={provider}
                className={field}
                onChange={(e) => setProvider(e.target.value)}
              >
                {["SePay", "PayOS", "Casso", "MoMo", "VNPay"].map((p) => (
                  <option key={p}>{p}</option>
                ))}
              </select>
            </label>
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-sm text-quiet">
                Mã đơn: <strong className="text-paper">{memo}</strong>
              </span>
              <Badge accent={paid}>
                <span className="size-1.5 rounded-full bg-current" />
                {paid ? "Đã thanh toán" : "Chờ thanh toán"}
              </Badge>
            </div>
            <div className="flex flex-wrap items-center justify-between gap-1 rounded-md border border-line bg-ink px-3">
              <div className="py-2 text-sm">
                <div className="text-quiet">Nội dung chuyển khoản</div>
                <strong className="font-mono">{memo}</strong>
              </div>
              <button
                className={`${button} px-2 text-amber`}
                aria-label="Sao chép nội dung chuyển khoản"
                onClick={copy}
              >
                <Icon name="copy" size={17} />
              </button>
            </div>
          </div>
        </div>
        <div className="grid gap-3 border-t border-line p-4">
          <p className="text-sm text-quiet">
            Mã QR chỉ để minh họa. Không quét hoặc chuyển tiền.
          </p>
          <button className={primary} onClick={paid ? open : pay}>
            {paid ? "Đọc ngay" : "Xác nhận thanh toán thử"}
            <Icon name={paid ? "arrow" : "check"} size={16} />
          </button>
          <p className="text-sm text-amber empty:hidden" role="status">
            {notice}
          </p>
        </div>
      </div>
    </section>
  );
}

function OrderList({ orders }: { orders: Order[] }) {
  return (
    <div className={`${panel} overflow-hidden`}>
      <div className="hidden grid-cols-[1fr_1fr_1fr_1fr] gap-2 border-b border-line bg-[#211e1b] px-4 py-3 text-sm font-semibold text-quiet @min-[540px]:grid">
        <span>Mã đơn</span>
        <span>Ngày</span>
        <span>Số tiền</span>
        <span>Trạng thái</span>
      </div>
      {orders.length ? (
        orders.map((o) => (
          <div
            key={o.code}
            className="grid grid-cols-2 items-center gap-2 border-b border-line px-4 py-3 text-sm last:border-0 @min-[540px]:grid-cols-4"
          >
            <strong>{o.code}</strong>
            <span className="text-quiet">{o.date}</span>
            <span>{money(o.amount)}</span>
            <div>
              <Badge accent={o.paid}>
                {o.paid ? "Đã thanh toán" : "Đang chờ"}
              </Badge>
            </div>
          </div>
        ))
      ) : (
        <p className="p-4 text-sm text-quiet">Chưa có giao dịch.</p>
      )}
    </div>
  );
}
function Profile({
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

function Admin({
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

export default App;
