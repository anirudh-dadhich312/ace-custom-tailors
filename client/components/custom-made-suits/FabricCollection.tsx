import { fabrics } from "@/data/customMadeSuits";
import FabricCard from "./FabricCard";
import { Container, Section } from "@/components/layout/page";

const FabricCollection = () => {
  return (
    <Section className="bg-white mb-24">
      <Container>
        <div className="mb-14 text-center ">
          <div className="flex flex-col items-center">
            <h2 className="font-bebas text-3xl lg:text-[36px] font-medium uppercase">
              Premium Fabric Collection
            </h2>

            <span className="mt-3 h-[2px] w-[90px] bg-gold rounded-full" />
          </div>
        </div>

        <div className="grid grid-cols-2 gap-5 md:grid-cols-3 lg:grid-cols-5">
          {fabrics.map((fabric) => (
            <FabricCard key={fabric.id} {...fabric} />
          ))}
        </div>
      </Container>
    </Section>
  );
};

export default FabricCollection;
