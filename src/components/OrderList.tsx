import type { Order } from "../types";
import { panel } from "../ui";
import { money } from "../utils";
import { Badge } from "./Badge";

export function OrderList({ orders }: { orders: Order[] }) {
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
