"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { useAuth } from "@/context/AuthContext";
import { getOrdersByEmail, type CustomerOrder } from "@/lib/strapi";
import Pagination from "@/components/shop/Pagination";

const STATUS_STYLES: Record<string, string> = {
  placed: "bg-[#EAF3FB] text-[#2F6FB0]",
  confirmed: "bg-[#EAF3FB] text-[#2F6FB0]",
  "in-production": "bg-[#EAF3FB] text-[#2F6FB0]",
  shipped: "bg-[#F1ECFB] text-[#6B4FBB]",
  delivered: "bg-[#EAF7EE] text-[#2E8B57]",
  cancelled: "bg-red-50 text-red-600",
};

const PAGE_SIZE = 5;

// TODO: remove once this page is gated behind real auth again — only shown
// when there's no logged-in session, so the design can be reviewed while
// /my-account is public for testing.
const DUMMY_ORDERS: CustomerOrder[] = [
  {
    id: -1,
    orderNumber: "ACE1024",
    total: 1295,
    orderStatus: "in-production",
    paymentStatus: "paid",
    createdAt: "2026-08-12",
    items: [
      {
        name: "Navy Custom Suit",
        fabric: "Navy Blue",
        size: "40R",
        fit: "Slim Fit",
        image: "/images/no_image.jpg",
      },
    ],
  },
  {
    id: -2,
    orderNumber: "ACE0987",
    total: 995,
    orderStatus: "delivered",
    paymentStatus: "paid",
    createdAt: "2026-07-28",
    items: [
      {
        name: "Black Tuxedo",
        fabric: "Black",
        size: "40R",
        fit: "Slim Fit",
        image: "/images/no_image.jpg",
      },
    ],
  },
    {
    id: -3,
    orderNumber: "ACE1024",
    total: 1295,
    orderStatus: "in-production",
    paymentStatus: "paid",
    createdAt: "2026-08-12",
    items: [
      {
        name: "Navy Custom Suit",
        fabric: "Navy Blue",
        size: "40R",
        fit: "Slim Fit",
        image: "/images/no_image.jpg",
      },
    ],
  },
  {
    id: -4,
    orderNumber: "ACE0987",
    total: 995,
    orderStatus: "delivered",
    paymentStatus: "paid",
    createdAt: "2026-07-28",
    items: [
      {
        name: "Black Tuxedo",
        fabric: "Black",
        size: "40R",
        fit: "Slim Fit",
        image: "/images/no_image.jpg",
      },
    ],
  },  {
    id: -5,
    orderNumber: "ACE0987",
    total: 995,
    orderStatus: "delivered",
    paymentStatus: "paid",
    createdAt: "2026-07-28",
    items: [
      {
        name: "Black Tuxedo",
        fabric: "Black",
        size: "40R",
        fit: "Slim Fit",
        image: "/images/no_image.jpg",
      },
    ],
  },
    {
    id: -6,
    orderNumber: "ACE0987",
    total: 995,
    orderStatus: "delivered",
    paymentStatus: "paid",
    createdAt: "2026-07-28",
    items: [
      {
        name: "Black Tuxedo",
        fabric: "Black",
        size: "40R",
        fit: "Slim Fit",
        image: "/images/no_image.jpg",
      },
    ],
  },
    {
    id: -7,
    orderNumber: "ACE0987",
    total: 995,
    orderStatus: "delivered",
    paymentStatus: "paid",
    createdAt: "2026-07-28",
    items: [
      {
        name: "Black Tuxedo",
        fabric: "Black",
        size: "40R",
        fit: "Slim Fit",
        image: "/images/no_image.jpg",
      },
    ],
  },
    {
    id: -8,
    orderNumber: "ACE0987",
    total: 995,
    orderStatus: "delivered",
    paymentStatus: "paid",
    createdAt: "2026-07-28",
    items: [
      {
        name: "Black Tuxedo",
        fabric: "Black",
        size: "40R",
        fit: "Slim Fit",
        image: "/images/no_image.jpg",
      },
    ],
  },
];

function formatDate(value?: string) {
  if (!value) return "—";
  const d = new Date(value);
  if (Number.isNaN(d.getTime())) return "—";
  return d.toLocaleDateString("en-US", { day: "numeric", month: "short", year: "numeric" });
}

export default function RecentOrders() {
  const { user, token } = useAuth();
  const [orders, setOrders] = useState<CustomerOrder[]>([]);
  const [loading, setLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);

  useEffect(() => {
    if (!user?.email) {
      setOrders(DUMMY_ORDERS);
      setLoading(false);
      return;
    }
    let active = true;
    getOrdersByEmail(user.email, token ?? undefined).then((rows) => {
      if (active) {
        setOrders(rows);
        setLoading(false);
      }
    });
    return () => {
      active = false;
    };
  }, [user, token]);

  const totalPages = Math.max(1, Math.ceil(orders.length / PAGE_SIZE));
  const page = Math.min(currentPage, totalPages);
  useEffect(() => {
    if (currentPage > totalPages) setCurrentPage(totalPages);
  }, [currentPage, totalPages]);
  const paginatedOrders = orders.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  return (
    <div className="flex-1 border border-[#E6E6E6] bg-white p-6">
      <h2 className="font-roboto text-[20px] font-medium text-[#1E1E1E]">Recent Orders</h2>

      {loading ? (
        <p className="mt-8 text-sm text-neutral-500">Loading your orders…</p>
      ) : orders.length === 0 ? (
        <div className="mt-6 flex flex-col items-center rounded-lg border border-dashed border-neutral-300 bg-[#FAFAFA] px-6 py-12 text-center">
          <p className="text-base font-semibold text-neutral-800">No orders yet</p>
          <p className="mt-2 max-w-sm text-sm text-neutral-500">
            When you place an order it will appear here.
          </p>
          <Link
            href="/shop"
            className="mt-5 rounded-md bg-[#7C6B29] px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#665824]"
          >
            Start Shopping
          </Link>
        </div>
      ) : (
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[640px] text-left text-sm">
            <thead>
              <tr className="border-b border-neutral-200 text-[11px] uppercase tracking-wide text-neutral-500">
                <th className="py-3 pr-4 font-medium">Products</th>
                <th className="py-3 pr-4 font-medium">Order #</th>
                <th className="py-3 pr-4 font-medium">Date</th>
                <th className="py-3 pr-4 font-medium">Status</th>
                <th className="py-3 pr-4 font-medium">Total</th>
                <th className="py-3 pr-4 font-medium">Action</th>
              </tr>
            </thead>
            <tbody>
              {paginatedOrders.map((o) => {
                const first = Array.isArray(o.items) ? o.items[0] : undefined;
                const extraCount = Array.isArray(o.items) ? o.items.length - 1 : 0;
                return (
                  <tr key={o.id} className="border-b border-neutral-100 last:border-0">
                    <td className="py-4 pr-4">
                      <div className="flex items-center gap-3">
                        <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded border border-neutral-200 bg-neutral-50">
                          <Image
                            src={first?.image || "/images/no_image.jpg"}
                            alt={first?.name || "Product"}
                            fill
                            className="object-cover"
                          />
                        </div>
                        <div>
                          <p className="font-medium text-neutral-900">
                            {first?.name || "Custom Order"}
                          </p>
                          <p className="text-xs text-neutral-500">
                            {[first?.fabric, first?.size, first?.fit]
                              .filter(Boolean)
                              .join(" | ")}
                            {extraCount > 0 && ` +${extraCount} more`}
                          </p>
                        </div>
                      </div>
                    </td>
                    <td className="py-4 pr-4 text-neutral-600">{o.orderNumber}</td>
                    <td className="py-4 pr-4 text-neutral-600">{formatDate(o.createdAt)}</td>
                    <td className="py-4 pr-4">
                      <span
                        className={`inline-block rounded-full px-3 py-1 text-xs font-medium capitalize ${
                          STATUS_STYLES[o.orderStatus] ?? "bg-neutral-100 text-neutral-600"
                        }`}
                      >
                        {o.orderStatus.replace("-", " ")}
                      </span>
                    </td>
                    <td className="py-4 pr-4 font-semibold text-neutral-900">
                      ${o.total.toFixed(2)}
                    </td>
                    <td className="py-4 pr-4">
                      <Link
                        href="/my-account/orders"
                        className="inline-block border border-[#9B8538] px-4 py-1.5 text-xs font-medium text-[#9B8538] transition hover:bg-[#9B8538] hover:text-white"
                      >
                        View Orders
                      </Link>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>

          {totalPages > 1 && (
            <Pagination currentPage={page} totalPages={totalPages} onPageChange={setCurrentPage} />
          )}
        </div>
      )}
    </div>
  );
}
