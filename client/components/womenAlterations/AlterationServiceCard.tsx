import Image from "next/image";
export interface AlterationService {
  id: string;
  label: string;
  image: string;
}
 
interface AlterationServiceCardProps {
  service: AlterationService;
}

export default function AlterationServiceCard({
  service,
}: AlterationServiceCardProps) {
  return (
    <div className="overflow-hidden rounded-md border border-neutral-200 bg-white shadow-sm transition-shadow hover:shadow-md">
      <div className="relative w-full bg-neutral-100">
        <Image
          src={service.image}
          alt={service.label}
          width={1600}
          height={1600}
          // sizes="(min-width: 1024px) 20vw, (min-width: 640px) 33vw, 50vw"
          className="object-cover"
        />
      </div>
      <div className="px-3 py-4 text-center">
        <p className="text-lg font-semibold text-black">
          {service.label}
        </p>
      </div>
    </div>
  );
}
