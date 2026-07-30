import { fabrics as staticFabrics } from "@/data/customMadeSuits";
import FabricCard from "./FabricCard";
import { Container, Section } from "@/components/layout/page";

interface FabricItem {
  title: string;
  subtitle: string;
  image: string;
}

interface FabricCollectionProps {
  // CMS fabrics; falls back to the bundled list when omitted/empty.
  fabrics?: FabricItem[];
}

const FabricCollection = ({ fabrics }: FabricCollectionProps) => {
  const list =
    fabrics && fabrics.length > 0 ? fabrics : (staticFabrics as FabricItem[]);
  return (
    <Section className="bg-white mb-24">
      <Container>
        <div className="mb-14 text-center ">
          <div className="flex flex-col items-center">
            <h2 className="font-bebas text-3xl lg:text-[36px] uppercase">
              Premium Fabric Collection
            </h2>

            <span className="mt-3 h-[2px] w-[90px] bg-gold rounded-full" />
          </div>
        </div>

        <div className="grid grid-cols-2 gap-5 md:grid-cols-3 lg:grid-cols-5">
          {list.map((fabric, i) => (
            <FabricCard key={i} {...fabric} />
          ))}
        </div>
      </Container>
    </Section>
  );
};

export default FabricCollection;
