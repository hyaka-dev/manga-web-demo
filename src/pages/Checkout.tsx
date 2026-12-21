import type { Chapter } from "../types";
import { Badge } from "../components/Badge";
import { Icon } from "../components/Icon";
import { ViewTitle } from "../components/ViewTitle";
import { button, field, panel, primary } from "../ui";
import { money, noise } from "../utils";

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

export default function Checkout({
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
