import Image from "next/image";
import { smileyShelf } from "@/lib/alterations-data";

export default function SmileyShelf() {
  return (
    <section className="bg-white py-10 md:py-16">
      <div className="mx-auto max-w-[1240px] px-4 sm:px-6">
        <Image
          src={smileyShelf.image}
          alt="Smiley Shelf"
          width={1240}
          height={700} // replace with your image's actual dimensions
          priority
          className="h-auto w-full object-contain"
        />
      </div>
    </section>
  );
}