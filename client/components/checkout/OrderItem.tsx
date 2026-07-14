import Image from "next/image";
import { OrderItem as OrderItemType } from "../../app/checkout/type";
import { formatCurrency } from "@/utils/utils";
// import { formatCurrency } from "../../utils";

interface OrderItemProps {
  item: OrderItemType;
}

export default function OrderItem({ item }: OrderItemProps) {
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
          <p className="mt-0.5 text-xs text-[#7A7568]">
            Fabric : {item.fabric}
          </p>
          <p className="text-xs text-[#7A7568]">Size : {item.size}</p>
          <p className="text-xs text-[#7A7568]">Qty : {item.qty}</p>
        </div>

        <p className="whitespace-nowrap text-sm font-semibold text-[#1A1A1A]">
          {formatCurrency(item.price)}
        </p>
      </div>
    </div>
  );
}
