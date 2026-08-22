import Hero from "@/components/common/Hero";
import WomenCategories from "@/components/womenhub/Categories";
import RentalCard from "@/components/rental-suit/Rental-Collection";
import Image from "next/image";
import Link from "next/link";
import { featuredCollection } from "@/data/womenhub";
import FeatureShowcase from "@/components/common/FeatureShowcase";
import SplitBanner from "@/components/common/SplitBanner";
import FaqAccordion from "@/components/common/FaqAccordion";
import { womenFaqs } from "@/data/page-faqs";
export default function WomenHub() {


  const steps = [
    {
      title: "Consultation",
      description: "Discuss your wedding style and tailoring requirements.",
      image: "/images/rental-suit/fitting.png",
    },
    {
      title: "Measurements",
      description: "Professional measurements for the perfect fit..",
      image: "/images/rental-suit/measurement.png",
    },
    {
      title: "Tailoring",
      description:
        "Expert craftsmanship with precision and attention to detail.",
      image: "/images/wedding/classic/tailoring.png",
    },
    {
      title: "Final Fitting",
      description: "Final adjustments ensure a flawless fit.",
      image: "/images/rental-suit/return.png",
    },
    {
      title: "Delivery",
      description:
        "Receive your custom suit, perfectly prepared for your wedding day.",
      image: "/images/wedding/classic/delivery.png",
    },
  ];

  const TRUST_BADGES = [
    {
      title: "Premium Fabrics",
      body: "Luxury fabrics carefully sourced for exceptional quality, comfort, and durability.",
      icon: "/images/rental-suit/icons/Diamond.svg",
    },
    {
      title: "Perfect Fit",
      body: "Every garment is individually tailored to complement your unique body shape.",
      icon: "/images/rental-suit/icons/suit.svg",
    },
    {
      title: "Made to Measure",
      body: "Every piece is created exclusively for you, delivering a personalized luxury experience.",
        icon: "/images/about/measure.svg",
    },
    {
      title: "Personalized Styling",
      body: "Receive expert guidance to create an outfit that reflects your personality and style.",
      icon: "/images/rental-suit/icons/Clock.svg",
    },
  ] as const;   



  
  const customizationFeatures = [
    {
      title: "Fabric Selection",
      description:"",
    },
    {
      title: "Fit & Silhouette",
        description:"",
   
    },
    {
      title: "Sleeve Style",
        description:"",
      
    },
    {
      title: "Collar & Neckline",
        description:"",
    },
    {
      title: "Button Selection",
        description:"",
    
    },
    {
      title: "Monogram",
        description:"",
  
    },
  ];

  // Wedding-occasion inspiration tiles (US-market occasions). Images use the
  // existing women's-wear photos and can be swapped by the client via the CMS.
  // Each tile books a women's-tailoring consultation for that occasion.
  const rentalCategories = [
    {
      id: "1",
      title: "Bridal",
      image: "/images/womenhub/ivory-tailored-dress.png",
      href: "/book-appointment?service=Women's Tailoring",
    },
    {
      id: "2",
      title: "Reception",
      image: "/images/womenhub/dress-black.png",
      href: "/book-appointment?service=Women's Tailoring",
    },
    {
      id: "3",
      title: "Engagement",
      image: "/images/womenhub/dress-white.png",
      href: "/book-appointment?service=Women's Tailoring",
    },
    {
      id: "4",
      title: "Rehearsal Dinner",
      image: "/images/womenhub/featured-collection.png",
      href: "/book-appointment?service=Women's Tailoring",
    },
    {
      id: "5",
      title: "Bridesmaids",
      image: "/images/womenhub/dresses.png",
      href: "/book-appointment?service=Women's Tailoring",
    },
  ];

  const RentalCategoryCard = ({
    category,
  }: {
    category: { title: string; image: string; href: string };
  }) => (
    <Link
      href={category.href}
      aria-label={`${category.title} — book a consultation`}
      className="group flex flex-col items-center text-center"
    >
      <div className="h-[200px] w-full relative overflow-hidden rounded-md">
        <Image
          src={category.image}
          alt={category.title}
          fill
          className="object-cover transition-transform duration-300 group-hover:scale-105"
        />
      </div>
      <h3 className="mt-3 font-roboto text-[16px] font-semibold group-hover:text-[#9B8538]">
        {category.title}
      </h3>
    </Link>
  );

  return (
    <>
      <Hero
        backgroundImage="/images/womenhub/womenbanner.png"
        title="Crafted for Confidence. Tailored for You"
        subtitle="Discover premium made-to-measure clothing, expertly crafted with luxury fabrics and personalized tailoring for the perfect fit.."
        primaryButton={{
          text: "Explore Collection",
          href: "/shop",
        }}
        textColor="text-black"
        subtitleColor="text-black"
      />

      <div id="women-categories" className="scroll-mt-24">
        <WomenCategories />
      </div>

      <section className="py-16 lg:py-20">
        <div className="mx-auto max-w-[1280px] px-4">
          {/* Heading */}
          <div className="text-center">
            <h2 className="font-bebas text-[30px] leading-none text-[#171717] lg:text-[48px]">
              FEATURED COLLECTION
            </h2>

            <div className="mx-auto mt-3 h-[2px] w-[150px] bg-[#9B8538]" />
          </div>

          {/* Cards */}
          <div className="mt-8 grid grid-cols-1 justify-items-center gap-5 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5">
            {featuredCollection.map((item) => (
              <RentalCard key={item.id} item={item} />
            ))}
          </div>
        </div>
      </section>

      <section className="py-8 mt-10">
        <div className="mx-auto w-[92%] max-w-[1280px]">
          <h2 className="text-center font-bebas text-[30px] leading-none text-[#171717] sm:text-[36px] lg:text-[48px]">
         Why Choose ACE Custom Tailors?
          </h2>
          <div className="rounded-[4px] bg-[#24211E] px-4 py-8 sm:px-6 sm:py-10 lg:px-0 mt-10">
            <div className="grid grid-cols-2 gap-y-8 md:grid-cols-4 md:gap-y-0">
              {TRUST_BADGES.map((badge, index) => (
                <div
                  key={badge.title}
                  className={`relative flex flex-col items-center px-3 text-center sm:px-5 lg:px-10 ${
                    index !== TRUST_BADGES.length - 1
                      ? "md:after:absolute md:after:right-0 md:after:top-1/2 md:after:h-[80px] md:after:-translate-y-1/2 md:after:border-r md:after:border-dashed md:after:border-[#B6A772] lg:after:h-[110px]"
                      : ""
                  }`}
                >
                  <Image
                    src={badge.icon}
                    alt={badge.title}
                    width={42}
                    height={42}
                    className="mb-4 h-8 w-8 sm:h-10 sm:w-10 lg:mb-5 lg:h-[42px] lg:w-[42px]"
                  />

                  <h3 className="font-roboto text-[13px] font-semibold uppercase leading-tight text-white sm:text-[15px] lg:text-[16px]">
                    {badge.title}
                  </h3>

                  <p className="mt-2 max-w-[180px] font-roboto text-[12px] leading-5 text-[#D4D4D4] sm:mt-3 sm:text-[13px] sm:leading-6 lg:text-[14px] lg:leading-[22px]">
                    {badge.body}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>







        <FeatureShowcase
              image="/images/womenhub/featured-collection.png"
              title="Create a Look That's Uniquely Yours"
              subtitle="Design every detail of your custom garment with premium fabrics, personalized styling, and expert craftsmanship."
              features={customizationFeatures}
              buttonText="Book Free Consultation"
              buttonHref="/book-appointment?service=Women's Tailoring"
            />


             <section className="py-12 sm:py-16 lg:py-20 bg-[#F6F6F6]">
                <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-0">
                  {/* Heading */}
                  <div className="text-center">
                    <h2 className="font-bebas text-[30px] leading-none text-[#171717] sm:text-[36px] lg:text-[48px]">
                      Our Made-to-Measure Process
                    </h2>
        
                    <div className="mx-auto mt-3 h-[2px] w-[90px] bg-[#9B8538] sm:w-[120px]" />
                  </div>
        
                  {/* Content */}
                  <div className="mt-8 rounded-[4px] px-5 py-8 sm:mt-10 sm:px-8 sm:py-10 lg:px-12 lg:py-12">
                    <div className="grid grid-cols-2 gap-x-6 gap-y-10 sm:grid-cols-3 sm:gap-y-12 lg:grid-cols-5 lg:gap-8">
                      {steps.map((step) => (
                        <div
                          key={step.title}
                          className="flex flex-col items-center text-center"
                        >
                          {/* Circle Image */}
                          <div className="relative h-[72px] w-[72px] overflow-hidden rounded-full sm:h-[82px] sm:w-[82px] lg:w-[100px] lg:h-[98px]">
                            <Image
                              src={step.image}
                              alt={step.title}
                              fill
                              className="object-cover"
                            />
                          </div>
        
                          {/* Title */}
                          <h3 className="mt-4 font-roboto text-[15px] font-semibold text-[#171717] sm:mt-5 sm:text-[16px]">
                            {step.title}
                          </h3>
        
                          {/* Divider */}
                          <div className="mt-3 flex items-center gap-[6px]">
                            <span className="h-[5px] w-[5px] rounded-full bg-[#9B8538]" />
                            <div className="h-[2px] w-[36px] bg-[#9B8538] sm:w-[42px]" />
                            <span className="h-[5px] w-[5px] rounded-full bg-[#9B8538]" />
                          </div>
        
                          {/* Description */}
                          <p className="mt-3 max-w-[170px] font-roboto text-[13px] leading-6 text-[#7B7B7B] sm:mt-4 sm:max-w-[180px] sm:text-[14px] sm:leading-[24px]">
                            {step.description}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </section>

                 <section className="py-20">
        <div className="mx-auto max-w-[1280px] px-4 lg:px-0">
          <h2 className="text-center font-bebas text-[30px] uppercase text-[#171717]">
            Wedding Inspiration
          </h2>

          <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-5">
            {rentalCategories.map((category) => (
              <RentalCategoryCard key={category.id} category={category} />
            ))}
          </div>
        </div>
      </section>


   <section className="">
        <SplitBanner
          backgroundImage="/images/womencustom/measureBanner.png"
          contentPosition="right"
          title={
            <h2 className="font-bebas uppercase leading-none">
              <span className="text-[34px] lg:text-[52px]  text-black">
              Ready to Create Your Perfect Outfit?
              </span>

          
            </h2>
          }
          paragraphs={[
            "Book a complimentary consultation with our tailoring specialists and experience premium made-to-measure fashion designed exclusively for you.",
           
          ]}
          buttonLabel="Book Consultation"
          buttonHref="/book-appointment?service=Women's Tailoring"
        />
      </section>



      <FaqAccordion faqs={womenFaqs}/>

        
    </>
  );
}
