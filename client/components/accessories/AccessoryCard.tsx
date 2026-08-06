// import Image from "next/image";
// import Link from "next/link";

// export interface AccessoryItem {
//   id: number;
//   slug: string;
//   title: string;
//   image: string;
//   price: string;
// }

// interface AccessoryCardProps {
//   item: AccessoryItem;
// }

// export default function AccessoryCard({
//   item,
// }: AccessoryCardProps) {
//   return (
//     <article className="overflow-hidden rounded-[3px] border border-[#E7E7E7] bg-white transition hover:shadow-md">
//       {/* Image */}
//       <div className="relative h-[180px] bg-[#F8F8F8]">
//         <Image
//           src={item.image}
//           alt={item.title}
//           fill
//           className="object-contain p-4"
//         />
//       </div>

//       {/* Content */}
//       <div className="border-t border-[#ECECEC] p-3">
//         <h3 className="line-clamp-2 text-[13px] font-medium text-[#171717]">
//           {item.title}
//         </h3>

//         <div className="mt-3 flex items-center justify-between">
//           <span className="text-[16px] font-semibold text-[#171717]">
//             ${item.price}
//           </span>

//           <Link
//             href={`/accessories/${item.slug}`}
//             className="rounded border border-[#D8D8D8] px-4 py-1.5 text-[11px] font-medium transition hover:bg-[#171717] hover:text-white"
//           >
//             Buy Now
//           </Link>
//         </div>
//       </div>
//     </article>
//   );
// }