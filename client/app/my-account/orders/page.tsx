"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { PageShell } from "@/components/layout/page";
import AccountSidebar from "@/components/my-account/AccountSidebar";
import Pagination from "@/components/shop/Pagination";
import { useAuth } from "@/context/AuthContext";
import { getOrdersByEmail, type CustomerOrder } from "@/lib/strapi";
import { SlidersHorizontal, X } from "lucide-react";

const STATUS_STYLES: Record<string, string> = {
  placed: "bg-blue-50 text-blue-700",
  confirmed: "bg-indigo-50 text-indigo-700",
  "in-production": "bg-amber-50 text-amber-700",
  shipped: "bg-purple-50 text-purple-700",
  delivered: "bg-green-50 text-green-700",
  cancelled: "bg-red-50 text-red-600",
};

const PAGE_SIZE = 10;

export default function OrdersPage() {
  const { user, token, isAuthenticated, hydrated } = useAuth();
  const router = useRouter();
  const [orders, setOrders] = useState<CustomerOrder[]>([]);
  const [loading, setLoading] = useState(true);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);

  useEffect(() => {
    // Wait until the stored session has been read before deciding anything.
    if (!hydrated) return;
    if (!isAuthenticated) {
      router.replace("/sign-in");
      return;
    }
    if (!user?.email) return;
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
  }, [hydrated, user, token, isAuthenticated, router]);

  const totalPages = Math.max(1, Math.ceil(orders.length / PAGE_SIZE));
  const page = Math.min(currentPage, totalPages);
  useEffect(() => {
    if (currentPage > totalPages) setCurrentPage(totalPages);
  }, [currentPage, totalPages]);
  const paginatedOrders = orders.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  return (
    <main className="bg-[#F8F8F8] py-10">
      <PageShell>
        <div className="mb-6 flex items-center justify-between lg:hidden">
          <button
            onClick={() => setIsSidebarOpen(true)}
            className="flex items-center gap-2 rounded-md border bg-white px-4 py-2"
          >
            <SlidersHorizontal className="h-4 w-4" />
            My Account
          </button>
        </div>

        {isSidebarOpen && (
          <>
            <div
              className="fixed inset-0 z-40 bg-black/40"
              onClick={() => setIsSidebarOpen(false)}
            />
            <div className="fixed left-0 top-0 z-50 h-full w-[300px] bg-white shadow-xl">
              <div className="flex items-center justify-between border-b p-5">
                <h2 className="text-lg font-semibold">My Account</h2>
                <button onClick={() => setIsSidebarOpen(false)}>
                  <X />
                </button>
              </div>
              <div className="p-5">
                <AccountSidebar />
              </div>
            </div>
          </>
        )}

        <div className="mt-2 flex flex-col gap-6 lg:flex-row">
          <aside className="hidden w-[250px] shrink-0 lg:block">
            <AccountSidebar />
          </aside>

          <div className="flex-1">
            <div className="border border-[#E6E6E6] bg-white p-6">
              <h1 className="font-roboto text-[24px] font-medium text-[#1E1E1E]">
                My Orders
              </h1>

              {loading ? (
                <p className="mt-8 text-sm text-neutral-500">Loading your orders…</p>
              ) : orders.length === 0 ? (
                <div className="mt-8 flex flex-col items-center rounded-lg border border-dashed border-neutral-300 bg-[#FAFAFA] px-6 py-14 text-center">
                  <p className="text-lg font-semibold text-neutral-800">
                    No orders yet
                  </p>
                  <p className="mt-2 max-w-sm text-sm text-neutral-500">
                    When you place an order it will appear here.
                  </p>
                  <Link
                    href="/shop"
                    className="mt-6 rounded-md bg-[#7C6B29] px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#665824]"
                  >
                    Start Shopping
                  </Link>
                </div>
              ) : (
                <div className="mt-6 overflow-x-auto">
                  <table className="w-full min-w-[640px] text-left text-sm">
                    <thead>
                      <tr className="border-b border-neutral-200 text-xs uppercase tracking-wide text-neutral-500">
                        <th className="py-3 pr-4">Order</th>
                        <th className="py-3 pr-4">Date</th>
                        <th className="py-3 pr-4">Items</th>
                        <th className="py-3 pr-4">Total</th>
                        <th className="py-3 pr-4">Status</th>
                      </tr>
                    </thead>
                    <tbody>
                      {paginatedOrders.map((o) => (
                        <tr
                          key={o.id}
                          className="border-b border-neutral-100 last:border-0"
                        >
                          <td className="py-4 pr-4 font-medium text-neutral-900">
                            {o.orderNumber}
                          </td>
                          <td className="py-4 pr-4 text-neutral-600">
                            {o.createdAt
                              ? new Date(o.createdAt).toLocaleDateString()
                              : "—"}
                          </td>
                          <td className="py-4 pr-4 text-neutral-600">
                            {Array.isArray(o.items) ? o.items.length : 0}
                          </td>
                          <td className="py-4 pr-4 font-semibold text-neutral-900">
                            ${o.total.toFixed(2)}
                          </td>
                          <td className="py-4 pr-4">
                            <span
                              className={`inline-block rounded-full px-3 py-1 text-xs font-medium capitalize ${
                                STATUS_STYLES[o.orderStatus] ??
                                "bg-neutral-100 text-neutral-600"
                              }`}
                            >
                              {o.orderStatus.replace("-", " ")}
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>

                  {totalPages > 1 && (
                    <Pagination
                      currentPage={page}
                      totalPages={totalPages}
                      onPageChange={setCurrentPage}
                    />
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      </PageShell>
    </main>
  );
}
