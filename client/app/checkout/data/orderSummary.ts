// app/checkout/data/orderSummary.ts
import { calculateTotals } from "@/utils/utils";
import { OrderItem } from "../type";

export const ORDER_ITEMS: OrderItem[] = [
  {
    id: "midnight-black-tuxedo",
    name: "Midnight Black Tuxedo",
    fabric: "Italian Wool",
    size: "40",
    qty: 1,
    price: 180,
    image: "/images/shop/order1.png",
  },
  {
    id: "navy-blue-suit",
    name: "Navy Blue Suit",
    fabric: "Super 120's Wool",
    size: "40",
    qty: 1,
    price: 125,
    image: "/images/shop/order2.png",
  },
  {
    id: "beige-wedding-suit",
    name: "Beige Wedding Suit",
    fabric: "Italian Wool",
    size: "40",
    qty: 1,
    price: 178,
    image: "/images/shop/order3.png",
  },
];

export const ORDER_TOTALS = calculateTotals({
  items: ORDER_ITEMS,
  discount: 89,
  shipping: 0,
  taxRate: 0.08,
});