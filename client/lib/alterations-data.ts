import type {
  StatItem,
  ServiceHighlight,
  ProcessStep,
  RequestedServiceGroup,
  GalleryImage,
  Testimonial,
} from "@/components/alterations/types";

export const heroContent = {
  eyebrowLine: "FROM ORDINARY",
  headline: "TO EXTRAORDINARY",
  subtitle: "Masterful Alterations for a Flawless Fit",
  ctaLabel: "Schedule Your Fitting Today",
  images: {
    background: "/images/alterations/alt-hero.jpg",
    tools: "/images/alterations/alt-tools.png",
    suit: "/images/alterations/alt-suit.png",
  },
};

export const whyChooseUs = {
  eyebrow: "ALTERATIONS",
  heading: "WHY CHOOSE ACE FOR YOUR ALTERATIONS?",
  paragraph:
    `At Ace Custom Tailors, we specialize in men and women alterations that others shy away from. Whether it's resizing, reshaping, or repairing, our experienced tailors ensure every stitch is perfect.`,
 image: "/images/alterations/Rectangle 2747.png",
  stats: [
    { value: "10K+", label: "Happy Customers" },
    { value: "23K+", label: "Product Delivered" },
  ] satisfies StatItem[],
};

export const serviceHighlights: ServiceHighlight[] = [
  {
    id: "specialty",
    image: "/images/alterations/Rectangle 3051.png",
    title: "Specialty Alterations",
    description:
      "We don't just alter garments, we enhance them. Need a zipper replaced, or a complete garment reconstruction? Our team is equipped to handle it all with precision and care.",
  },
  {
    id: "tailored",
    image: "/images/alterations/Rectangle 3055.png",
    title: "Tailored to Perfection for Men & Women",
    description:
      "From wedding dresses and prom gowns to leather jackets, suits, and shirt alterations, we offer a full range of alteration services. No garment is too complex for our skilled team.",
  },
  {
    id: "quick",
    image: "/images/alterations/Rectangle 3056.png",
    title: "Quick & Reliable Service",
    description:
      "Most alterations are completed within two weeks. Our consultants will provide you with a specific timeline based on your garment's needs, ensuring you're never left waiting.",
  },
];

export const processIntro = {
  heading: "OUR EXPERT ALTERATION PROCESS IN ACTION",
  paragraph:
    "Watch as our skilled tailors meticulously transform your garment, step by step, ensuring every detail is perfected for a flawless fit and finish that will exceed your expectations. Whether you need same day alterations or a scheduled fitting, from initial consultation to the final stitch, we bring your vision to life.",
};

export const processSteps: ProcessStep[] = [
  {
    id: "consultation",
    image: "/images/alterations/Group 1750.png",
  },
  {
    id: "tailoring",
   image: "/images/alterations/Group 1751.png",
  },
  {
    id: "fitting",
   image: "/images/alterations/Group 1752.png",
  },
];

export const requestedServices: RequestedServiceGroup[] = [
  {
    id: "men",
       image: "/images/alterations/Rectangle 3061.png",
    imageAlt: "Tailor fitting a suit jacket on a male client",
    title: "Our Most Requested Services for Man",
    description:
      "Discover our most popular tailoring services designed to meet the needs of every gentleman. From custom suits to expert alterations, our services are crafted to ensure you look and feel your best.",
    items: [
      "Jacket Tailoring",
      "Pants Tapering",
      "Waistband Adjustment",
      "Shirt Resizing",
      "Cuff & Hem Alterations",
      "Tuxedo Alterations",
    ],
  },
  {
    id: "women",
       image: "/images/alterations/Rectangle 3063.png",
    imageAlt: "Tailors fitting a gown on a female client",
    title: "Our Most Requested Services for Women",
    description:
      "Explore our top-requested services tailored specifically for women. Whether it's bespoke dresses or precise alterations, we provide personalized solutions to enhance your style and fit perfectly.",
    items: [
      "Wedding Dresses",
      "Prom Formals",
      "Skirts & Blouses",
      "Bridesmaid Dresses",
      "Evening Gowns",
      "Knit Garments",
    ],
  },
];

export const fitCta = {
  heading1: "LET'S PERFECT",
  heading2: "YOUR FIT!",
  paragraph:
    "Transform your favorite garments, contact us for a flawless fit today.",
  ctaLabel: "Schedule Your Fitting Today",
   image: "/images/alterations/image 328.png",
};

export const smileyShelf = {
  image: "/images/alterations/Group 1799.png",
};

export const testimonialsContent = {
  eyebrow: "TESTIMONIALS",
  heading: "OUR HAPPY CUSTOMER'S LOVABLE WORDS",
  items: [
    {
      id: "t1",
      quote:
        "They did a beautiful job on my jumpsuit, it was too long in the legs and the waist, they fixed that and helped me keep it from gapping open as well with a hook and eye in the front. I look about a week and cost $80.",
      name: "Sarah Johnson",
      location: "Louisville, KY",
      avatar:
        "",
    },
    {
      id: "t2",
      quote:
        "I've been using Harry and Ace for 25 years! He's always pleasant, efficient and most importantly does a great job. I needed a quick turn for my son's High School baseball pants before his season started and to save me time.",
      name: "Michael Carter",
      location: "Louisville, KY",
      avatar:
        "",
    },
    {
      id: "t3",
      quote:
        "This place is awesome! The place is quaint and hospitable. Also, it has been in business for over 40 years! The quality of work was amazing (more than I expected to say the least) I highly recommend this place!",
      name: "Elena Ruiz",
      location: "Louisville, KY",
      avatar:
        "",
    },
    {
      id: "t4",
      quote:
        "First suit I have made for me and I am very satisfied. Harry made the process easy and understandable. Quite fair pricing as I can tell but keep in mind the quality of material dictates the price.",
      name: "David Lin",
      location: "Louisville, KY",
      avatar:
        "",
    },
  ] satisfies Testimonial[],
};



export const alterationFaqs = [
  {
    q: "Who provides the best clothing alterations in Louisville, KY, USA?",
    a: "Ace Custom Tailors is known for expert clothing alterations in Louisville, offering precise tailoring for men's, women's, and formal garments with exceptional craftsmanship and personalized service.",
  },
  {
    q: "Where can I get tailoring alterations in Louisville, KY, USA?",
    a: "You can visit Ace Custom Tailors for professional tailoring alterations, including suit adjustments, dress alterations, hemming, resizing, repairs, and custom garment modifications.",
  },
  {
    q: "Are there affordable alteration services in Louisville, KY, USA?",
    a: "Yes. Ace Custom Tailors provides high-quality alteration services at competitive prices while maintaining exceptional attention to detail and customer satisfaction.",
  },
  {
    q: "Who offers top-rated tailor alterations in Louisville, KY, USA?",
    a: "Ace Custom Tailors is a top-rated tailoring shop trusted for expert alterations, quick turnaround times, and decades of experience serving customers throughout Louisville.",
  },
  {
    q: "Where can I find affordable garment alterations?",
    a: "Ace Custom Tailors offers affordable garment alterations for suits, dresses, jackets, pants, shirts, wedding gowns, and other clothing without compromising on quality.",
  },
  {
    q: "Do you offer same-day or rush alteration services?",
    a: "Yes. Same-day and rush alteration services are available for select garments based on the type of alteration and our current workload. Contact us to check availability.",
  },
];