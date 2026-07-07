// import Image from "next/image";
// import { Container, Section } from "@/components/layout/page";
// import { whyChooseFeatures } from "@/data/customMadeSuits";
// import FeatureCard from "./FeatureCard";

// const WhyChooseUs = () => {
//   return (
//     <Section className="relative py-16 lg:py-24">
//       <Container>
//         <div className="absolute inset-0">
//           <Image
//             src="/images/custom-made/Rectangle 2764.png"
//             fill
//             alt=""
//             priority
//             sizes="100vw"
//             className=" object-center"
//             quality={90}
//           />
//         </div>

//         <div className="relative mx-auto ">
//           <div className="mb-16 text-center">
//             <div className="flex flex-col items-center">
//               <p className="font-roboto text-[20px] font-medium uppercase text-white">
//                 WHY CHOOSE US?
//               </p>

//               <span className="mt-3 h-[2px] w-[90px] bg-gold rounded-full" />
//             </div>
//             {/* <div className="mx-auto mt-3 h-[2px] w-24 bg-primary" /> */}

//             <h2 className="font-bebas mt-6 text-white font-normal text-3xl lg:text-[36px]">
//               Craftsmanship That Defines True Luxury
//             </h2>
//           </div>

//           <div className="grid grid-cols-1 gap-10 lg:grid-cols-3 lg:gap-0 ">
//             {whyChooseFeatures.map((item) => (
//               <div
//                 key={item.id}
//                 // className="lg:px-8 first:pl-0 last:pr-0 "
//                     className="
//                 relative
//                 lg:px-8
//                 first:pl-0
//                 last:pr-0
//                 after:absolute
//                 after:right-0
//                 after:top-0
//                 after:h-[220px]
//                 after:w-px
//                 after:bg-[#8A7532]
//                 last:after:hidden
//                 "
//               >
//                 <FeatureCard {...item} />
//               </div>
//             ))}
//           </div>
//         </div>
//       </Container>
//     </Section>
//   );
// };

// export default WhyChooseUs;

import Image from "next/image";
import { Container, Section } from "@/components/layout/page";
import FeatureCard from "./FeatureCard";

interface Feature {
  id: number | string;
  image: string;
  title: string;
  description: string;
}

interface WhyChooseUsProps {
  backgroundImage: string;
  eyebrow: string;
  title: string;
  features: Feature[];
}

const WhyChooseUs = ({
  backgroundImage,
  eyebrow,
  title,
  features,
}: WhyChooseUsProps) => {
  return (
    <Section className="relative py-16 lg:py-24">
      <Container>
        {/* Background */}
        <div className="absolute inset-0">
          <Image
            src={backgroundImage}
            fill
            alt=""
            priority
            sizes="100vw"
            className="object-cover object-center"
            quality={90}
          />
        </div>

        <div className="relative mx-auto">
          {/* Heading */}
          <div className="mb-16 text-center">
            <div className="flex flex-col items-center">
              <p className="font-roboto text-[20px] font-medium uppercase text-white">
                {eyebrow}
              </p>

              <span className="mt-3 h-[2px] w-[90px] rounded-full bg-gold" />
            </div>

            <h2 className="mt-6 font-bebas text-3xl font-normal uppercase text-white lg:text-[36px]">
              {title}
            </h2>
          </div>

          {/* Features */}
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-3 lg:gap-0">
            {features.map((item) => (
              <div
                key={item.id}
                className="
                  relative
                  lg:px-8
                  first:pl-0
                  last:pr-0
                  after:absolute
                  after:right-0
                  after:top-0
                  after:h-[220px]
                  after:w-px
                  after:bg-[#8A7532]
                  last:after:hidden
                "
              >
                <FeatureCard {...item} />
              </div>
            ))}
          </div>
        </div>
      </Container>
    </Section>
  );
};

export default WhyChooseUs;