"use client";

import Image from "next/image";
import { Minus, Plus, Trash2 } from "lucide-react";
import { OrderItem as OrderItemType } from "../../app/checkout/type";
import { formatCurrency } from "@/utils/utils";

interface OrderItemProps {
  item: OrderItemType;
  editable?: boolean;
  onIncrease?: () => void;
  onDecrease?: () => void;
  onRemove?: () => void;
}

export default function OrderItem({
  item,
  editable = false,
  onIncrease,
  onDecrease,
  onRemove,
}: OrderItemProps) {
  return (
    <div className="flex items-start gap-4">
      <div className="relative h-24 w-20 shrink-0 overflow-hidden rounded-md bg-[#E7E2D5]">
        <Image
          src={item.image}
          alt={item.name}
          width={100}
          height={500}
          className="object-cover"
        />
      </div>

      <div className="flex flex-1 items-start justify-between gap-3">
        <div>
          <p className="text-sm font-semibold text-[#1A1A1A]">{item.name}</p>
          {item.fabric && (
            <p className="mt-0.5 text-xs text-[#7A7568]">
              Fabric : {item.fabric}
            </p>
          )}
          <p className="text-xs text-[#7A7568]">Size : {item.size}</p>

          {editable ? (
            <div className="mt-2 flex items-center gap-3">
              {/* Quantity stepper */}
              <div className="flex items-center rounded-md border border-[#C9C2AE] bg-white">
                <button
                  type="button"
                  onClick={onDecrease}
                  aria-label="Decrease quantity"
                  className="px-2 py-1 text-[#7A7568] hover:text-[#1A1A1A]"
                >
                  <Minus className="h-3.5 w-3.5" />
                </button>
                <span className="min-w-6 text-center text-xs font-medium">
                  {item.qty}
                </span>
                <button
                  type="button"
                  onClick={onIncrease}
                  aria-label="Increase quantity"
                  className="px-2 py-1 text-[#7A7568] hover:text-[#1A1A1A]"
                >
                  <Plus className="h-3.5 w-3.5" />
                </button>
              </div>

              {/* Remove */}
              <button
                type="button"
                onClick={onRemove}
                aria-label="Remove item"
                className="text-[#B0A98F] transition-colors hover:text-red-500"
              >
                <Trash2 className="h-4 w-4" />
              </button>
            </div>
          ) : (
            <p className="text-xs text-[#7A7568]">Qty : {item.qty}</p>
          )}
        </div>

        <p className="whitespace-nowrap text-sm font-semibold text-[#1A1A1A]">
          {formatCurrency(item.price * item.qty)}
        </p>
      </div>
    </div>
  );
}
