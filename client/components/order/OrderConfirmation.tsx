"use client";
import Image from "next/image";
import Link from "next/link";
import { Suspense, useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import {
  Check,
  Calendar,
  Truck,
  Mail,
  Ruler,
  CircleCheckBig,
  Scissors,
  ShieldCheck,
  PackageCheck,
  House,
} from "lucide-react";
import { The_Nautigal, Sahitya, Bebas_Neue } from "next/font/google";
const theNautigal = The_Nautigal({
  subsets: ["latin"],
  weight: ["400", "700"],
});
const bebasNeue = Bebas_Neue({
  subsets: ["latin"],
  weight: "400",
});
const sahitya = Sahitya({
  subsets: ["latin"],
  weight: ["400", "700"],
});
type OrderProduct = {
  id: number | string;
  name: string;
  size: number | string;
  qty: number;
  price: number;
  image: string;
};

type StoredOrder = {
  orderNumber: string;
  email: string;
  items: OrderProduct[];
  subtotal: number;
  discount: number;
  shipping: number;
  tax: number;
  total: number;
};

// Static presentation defaults (dates/tailor/timeline). Real order data
// (number, email, items, totals) is merged in from the checkout snapshot.
const order = {
  orderNumber: "ACE1979876",
  orderDate: "",
  deliveryDate: "",
  tailor: "Custom Tailored",
  email: "your email",
  subtotal: 483,
  discount: 89,
  shipping: 0,
  tax: 12.34,
  total: 406,
  products: [
    {
      id: 1,
      name: "Midnight Black Tuxedo",
      size: 40,
      qty: 1,
      price: 180,
      image: "/images/shop/Rectangle 2843.png",
    },
    {
      id: 2,
      name: "Navy Blue Suit",
      size: 40,
      qty: 1,
      price: 125,
      image: "/images/shop/Rectangle 2849.png",
    },
    {
      id: 3,
      name: "Beige Wedding Suit",
      size: 40,
      qty: 1,
      price: 178,
      image: "/images/shop/Rectangle 2855.png",
    },
  ],
  timeline: [
    {
      title: "ORDER CONFIRMED",
      desc: "Your order has been successfully placed.",
    },
    {
      title: "TAILORING PROCESS",
      desc: "Our artisans will start crafting your outfit.",
    },
    {
      title: "QUALITY CHECK",
      desc: "Every detail will be inspected for perfection.",
    },
    {
      title: "READY TO SHIP",
      desc: "Your order will be carefully packed and shipped.",
    },
    {
      title: "DELIVERED",
      desc: "Your custom outfit will be delivered to your doorstep.",
    },
  ],
};
export default function OrderConfirmation() {
  return (
    <Suspense fallback={null}>
      <OrderConfirmationInner />
    </Suspense>
  );
}

function OrderConfirmationInner() {
  const searchParams = useSearchParams();
  const [real, setReal] = useState<StoredOrder | null>(null);
  // Computed on the client after mount (avoids SSR/CSR date mismatch).
  const [dates, setDates] = useState({ orderDate: "", deliveryDate: "" });

  useEffect(() => {
    const num = searchParams.get("order");
    if (num) {
      try {
        const stored = sessionStorage.getItem(`ace_order_${num}`);
        if (stored) setReal(JSON.parse(stored));
      } catch {
        /* ignore */
      }
    }
    // Real order date (today) + an estimated 7–10 business-day delivery window.
    const fmt = (d: Date) =>
      d.toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
        year: "numeric",
      });
    const now = new Date();
    const from = new Date(now);
    from.setDate(from.getDate() + 7);
    const to = new Date(now);
    to.setDate(to.getDate() + 10);
    setDates({
      orderDate: fmt(now),
      deliveryDate: `${fmt(from)} - ${fmt(to)}`,
    });
  }, [searchParams]);

  // Merge real order data over the static presentation defaults.
  const view = real
    ? {
        ...order,
        orderNumber: real.orderNumber,
        orderDate: dates.orderDate,
        deliveryDate: dates.deliveryDate,
        email: real.email || order.email,
        subtotal: real.subtotal,
        discount: real.discount,
        shipping: real.shipping,
        tax: real.tax,
        total: real.total,
        products:
          real.items && real.items.length > 0 ? real.items : order.products,
      }
    : {
        ...order,
        orderDate: dates.orderDate,
        deliveryDate: dates.deliveryDate,
        // No snapshot (e.g. direct visit / refresh): at least show the real
        // order number from the URL instead of a fabricated one.
        orderNumber: searchParams.get("order") || order.orderNumber,
      };

  return (
    <div className="bg-[#f7f7f7] min-h-screen py-12">
      <div className="container-site mx-auto px-5">
        {/* ==============================
              SUCCESS HEADER
        =============================== */}
        <div className="text-center">
          <div className="w-36 h-36 rounded-full bg-[#7D702B] flex items-center justify-center mx-auto">
            <Check
              className="text-white"
              size={72}
              strokeWidth={3}
            />
          </div>
         <h3 className={`${theNautigal.className} mt-8 text-6xl md:text-7xl text-black leading-none`}>
            Thank You!!
        </h3>
          <h1 className={`${sahitya.className} mt-4 text-4xl md:text-5xl lg:text-6xl font-bold text-black leading-tight`} >
            Your Order Is Confirmed
        </h1>
          <p className="text-[#2C2C2C] mt-6 leading-8">
            We've received your order and it's now being processed.
            <br />
            You will receive a confirmation email shortly with all the details.
          </p>
          <p className="uppercase tracking-widest text-lg text-[#7D702B] mt-8 font-semibold">
            Order Number
          </p>
          <h2 className="text-[32px] text-[#2c2c2c] font-bold mt-2">
            #{view.orderNumber}
          </h2>
        </div>
                {/* ==============================
                ORDER INFORMATION
        =============================== */}
        <div className="bg-white rounded-lg shadow-sm mt-14">
          <div className="grid md:grid-cols-2 lg:grid-cols-4">
            <div className="text-center p-8 border-b lg:border-b-0 lg:border-r">
              <Calendar
                className="mx-auto mb-3"
                size={24}
              />
              <p className="font-medium  text-[#141414] uppercase text-md">
                Order Date
              </p>
              <p className="text-[#141414] mt-2 text-xs">
                {view.orderDate}
              </p>
            </div>
            <div className="text-center p-8 border-b lg:border-b-0 lg:border-r">
              <Truck
                className="mx-auto mb-3"
                size={24}
              />
              <p className="font-medium  text-[#141414] uppercase text-md">
                Estimated Delivery
              </p>
              <p className="text-[#141414] mt-2 text-xs">
                {view.deliveryDate}
              </p>
            </div>
            <div className="text-center p-8 border-b lg:border-b-0 lg:border-r">
              <Ruler
                className="mx-auto mb-3"
                size={24}
              />
              <p className="font-medium  text-[#141414] uppercase text-md">
                Made To Measure
              </p>
              <p className="text-[#141414] mt-2 text-xs">
                {view.tailor}
              </p>
            </div>
            <div className="text-center p-8">
              <Mail
                className="mx-auto mb-3"
                size={24}
              />
              <p className="font-medium  text-[#141414] uppercase text-md">
                Confirmation Sent To
              </p>
              <p className="text-[#141414] mt-2 text-xs break-all">
                {view.email}
              </p>
            </div>
          </div>
        </div>
                {/* ==============================
                MAIN ORDER CARD
        =============================== */}
        <div className="bg-white rounded-lg shadow-lg mt-10 overflow-hidden">
          <div className="grid lg:grid-cols-2">
            {/* ======================
                    LEFT TIMELINE
            ======================= */}
            <div className="p-8 border-r">
              {view.timeline.map((item, index) => {
                const icons = [
                  <CircleCheckBig key={index} size={20} />,
                  <Scissors key={index} size={20} />,
                  <ShieldCheck key={index} size={20} />,
                  <PackageCheck key={index} size={20} />,
                  <House key={index} size={20} />,
                ];
                return (
                  <div
                    key={index}
                    className="flex gap-5 relative pb-10 last:pb-0"
                  >
                    {/* Vertical Line */}
                    {index !== view.timeline.length - 1 && (
                      <div className="absolute left-[18px] top-10 h-full border-l border-dashed border-gray-300"></div>
                    )}
                    {/* Icon */}
                    <div className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center text-black flex-shrink-0 z-10">
                      {icons[index]}
                    </div>
                    {/* Text */}
                    <div>
                      <h4 className="font-bold uppercase text-md text-[#2C2C2C]">
                        {item.title}
                      </h4>
                      <p className="text-[#2C2C2C] mt-2 text-sm leading-6">
                        {item.desc}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
            {/* ======================
                    ORDER SUMMARY
            ======================= */}
            <div className="p-8">
              {/* Products */}
              <div className="space-y-6">
                {view.products.map((product, i) => (
                  <div
                    key={`${product.id}-${product.size ?? ""}-${i}`}
                    className="flex justify-between items-start"
                  >
                    <div className="flex gap-4">
                      <Image
                        src={product.image}
                        alt={product.name}
                        width={75}
                        height={90}
                        className="rounded-md object-cover border"
                      />
                      <div>
                        <h3 className="font-semibold">
                          {product.name}
                        </h3>
                        <p className="text-sm text-gray-500 mt-2">
                          Size : {product.size}
                          <span className="mx-3">|</span>
                          Qty : {product.qty}
                        </p>
                      </div>
                    </div>
                    <h3 className="font-bold text-xl">
                      ${product.price.toFixed(2)}
                    </h3>
                  </div>
                ))}
              </div>
              {/* Divider */}
              <div className="border-t my-8"></div>
              {/* Price Summary */}
              <div className="space-y-4">
                <div className="flex justify-between">
                  <span className="text-gray-600">
                    Subtotal
                  </span>
                  <span>
                    ${view.subtotal.toFixed(2)}
                  </span>
                </div>
                {view.discount > 0 && (
                  <div className="flex justify-between">
                    <span className="text-gray-600">
                      Discount
                    </span>
                    <span className="text-green-600 font-semibold">
                      -${view.discount.toFixed(2)}
                    </span>
                  </div>
                )}
                <div className="flex justify-between">
                  <span className="text-gray-600">
                    Shipping
                  </span>
                  <span className="text-green-600 font-semibold">
                    FREE
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">
                    Tax (8%)
                  </span>
                  <span>
                    ${view.tax.toFixed(2)}
                  </span>
                </div>
                <div className="border-t pt-5 mt-5">
                  <div className="flex justify-between">
                    <h2 className="text-2xl font-bold">
                      Total
                    </h2>
                    <h2 className="text-2xl font-bold">
                      ${view.total.toFixed(2)}
                    </h2>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
                {/* ==============================
                THANK YOU BANNER
        =============================== */}
        <div className="mt-10 rounded-xl overflow-hidden relative">
          {/* Background Image */}
          <div className="relative h-[320px] md:h-[380px]">
            <Image
              src="/images/shop/order-confirm-banner.png"
              alt="Thank You"
              fill
              priority
              className="object-cover"
            />
            {/* Content */}
            <div className="absolute inset-0 lg:left-[46%] flex items-center">
              <div className="max-w-2xl px-8 md:px-14 text-white">
                <h2 className={`${bebasNeue.className} mt-4 text-3xl md:text-3xl lg:text-4xl leading-none text-white`}>
                  We Appreciate Your Trust
                </h2>
                <p className="mt-6 text-gray-200 leading-7">
                  Each piece is crafted with precision, passion, and care. We can't wait for you to experience it.
                </p>
                <div className="flex flex-row  items-center justify-between mt-6">
                <p className="mt-6 text-[#DDA905] font-medium leading-7">
                  Team Ace Custom
                </p>
                 <Link
                  href="/shop"
                  className="inline-flex items-center justify-center text-[#2C2C2C] mt-8 bg-[#fff] hover:bg-[#77661d] transition-colors px-8 py-4 rounded-md font-semibold"
                >
                  Continue Shopping 
                </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}