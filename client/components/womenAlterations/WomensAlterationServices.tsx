import { womensAlterationServices } from "@/data/womenAlterations";
import AlterationServiceCard from "./AlterationServiceCard";

export default function WomensAlterationServices() {
  return (
    <section className="bg-[#F7F7F5] py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h2 className="font-[Oswald,sans-serif] text-3xl font-bold uppercase tracking-wide text-neutral-900 sm:text-4xl">
            Our Women&apos;s Alteration Services
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-base text-neutral-600">
            Masterful tailoring to enhance your style and ensure the perfect
            fit for every garment.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-2 gap-6 sm:grid-cols-3 lg:grid-cols-5">
          {womensAlterationServices.map((service) => (
            <AlterationServiceCard key={service.id} service={service} />
          ))}
        </div>
      </div>
    </section>
  );
}
