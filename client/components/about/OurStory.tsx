import Image from "next/image";

interface OurStoryProps {
  story?: string;
}

const DEFAULT_STORY =
  "At Ace Custom Tailors, we believe every garment tells a story. From simple repairs to custom suits and men and women alterations, we take the time to understand your needs and ensure the perfect result. If a task isn't within our expertise, we'll refer you to someone who can. Our focus is delivering honest, high-quality, and personalized service with care.";

export default function OurStory({ story }: OurStoryProps) {
  return (
    <section className="overflow-hidden bg-white py-16 lg:py-24 sm:py-[90px] selection:bg-sand">
      <div className="mx-auto flex max-w-[1220px] flex-col items-start justify-between gap-10 px-4 sm:px-6 lg:flex-row lg:gap-8 xl:px-0">
        {/* Left Content */}
        <div className="w-full pt-0 lg:w-full lg:pt-14">
          <h2 className="font-bebas text-[34px] uppercase leading-none tracking-tighter scale-y-110 text-[#171412]  sm:text-[38px] lg:text-[42px]">
            OUR STORY
          </h2>

          <p className="mt-6 max-w-full whitespace-pre-line font-roboto text-[16px] leading-[1.7] text-[#666666] sm:mt-8 sm:text-[18px] lg:text-[20px]">
            {story || DEFAULT_STORY}
          </p>
        </div>

        {/* Right Images */}
        <div className="flex w-full justify-center lg:w-[80%] lg:justify-end">
          <div className="relative w-full max-w-[520px] aspect-[520/470]">
            {/* Main Image */}
            <div className="absolute left-0 top-0 h-[72%] w-[68%] overflow-hidden rounded-sm">
              <Image
                src="/images/about/story (1).png"
                alt="Tailor cutting fabric"
                fill
                className="object-cover"
                priority
              />
            </div>

            {/* Floating Image */}
            <div className="absolute bottom-0 right-0 h-[60%] w-[58%] overflow-hidden rounded-sm shadow-2xl">
              <Image
                src="/images/about/story (2).png"
                alt="Ace Custom Tailors Store"
                fill
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}



// import Image from "next/image";

// /**
//  * The story field arrives from the CMS as JSON, and its shape depends on how
//  * the field is typed in Strapi / how an editor pasted the copy:
//  *   richtext / text -> markdown string, blank line = paragraph break
//  *   blocks          -> [{ type: "paragraph", children: [{ text: "..." }] }]
//  *   json            -> ["para", "para"] | { paragraphs: [...] } | { text: "..." }
//  * The component accepts any of them and normalizes to a paragraph array.
//  */
// type CmsRichText = unknown;

// interface OurStoryProps {
//   story?: CmsRichText;
// }

// const MARKDOWN_NOISE: [RegExp, string][] = [
//   [/!\[[^\]]*\]\([^)]*\)/g, ""], // images
//   [/\[([^\]]*)\]\([^)]*\)/g, "$1"], // links -> label text
//   [/^\s{0,3}#{1,6}\s+/gm, ""], // headings
//   [/^\s{0,3}>\s?/gm, ""], // blockquotes
//   [/(\*\*|__|\*|_|`)/g, ""], // bold / italic / inline code
// ];

// function stripMarkdown(value: string): string {
//   return MARKDOWN_NOISE.reduce(
//     (acc, [pattern, replacement]) => acc.replace(pattern, replacement),
//     value
//   ).trim();
// }

// function toParagraphs(value: CmsRichText): string[] {
//   if (value == null) return [];

//   // Blocks editor output, or a plain JSON array of paragraphs.
//   if (Array.isArray(value)) return value.flatMap(toParagraphs);

//   if (typeof value === "object") {
//     const node = value as Record<string, unknown>;
//     // Blocks node: { type, children: [{ text }] } — join children into one line.
//     if (Array.isArray(node.children)) {
//       const text = node.children
//         .map((child) =>
//           typeof (child as { text?: unknown })?.text === "string"
//             ? (child as { text: string }).text
//             : toParagraphs(child).join(" ")
//         )
//         .join("");
//       return toParagraphs(text);
//     }
//     // Loose JSON wrappers.
//     const inner = node.paragraphs ?? node.body ?? node.text ?? node.content;
//     return inner != null ? toParagraphs(inner) : [];
//   }

//   if (typeof value !== "string") return [];

//   return value
//     .split(/\r?\n\s*\r?\n/) // blank line = paragraph break
//     .map((block) => stripMarkdown(block.replace(/\s*\r?\n\s*/g, " ")))
//     .filter(Boolean);
// }

// const DEFAULT_STORY = `For over 25 years, Ace Custom Tailors has been Louisville's trusted destination for exceptional tailoring, custom clothing, and timeless craftsmanship. As a locally owned small business, we have built our reputation one client at a time through dedication, precision, and an unwavering commitment to quality.

// We believe that perfectly tailored clothing does more than improve appearance—it inspires confidence. Whether it's a custom-made suit, a wedding tuxedo, business attire, or expert alterations, every garment is carefully crafted to fit not only your measurements but also your lifestyle and personality.

// Our philosophy is simple: exceptional craftsmanship, honest service, and lasting relationships. In an era of fast fashion and mass production, we remain committed to the traditional art of tailoring, where every stitch matters and every client receives personal attention. Many of our customers have been with us for decades, and we're proud to serve multiple generations of Louisville families.

// At Ace Custom Tailors, every fitting is a collaboration. We take the time to understand your needs, guide you through fabric and style selections, and ensure that every detail reflects your vision. From subtle alterations to fully bespoke garments, our goal is to create clothing that looks impeccable, feels comfortable, and stands the test of time.

// For more than two decades, our passion has remained unchanged: delivering superior craftsmanship with genuine hospitality. We are honored to be part of Louisville's community and grateful for the trust our clients place in us for life's most important moments—from weddings and career milestones to everyday confidence.

// When you choose Ace Custom Tailors, you're choosing experience, tradition, and personalized service from a local business that has proudly served Louisville for over 25 years. We look forward to helping you look your best for many years to come.`;

// const STATS = [
//   { value: "25+", label: "Years in Louisville" },
//   { value: "Local", label: "Family-owned business" },
//   { value: "Bespoke", label: "Suits, tuxedos & alterations" },
// ];

// export default function OurStory({ story }: OurStoryProps) {
//   // CMS copy wins; fall back to the static story when the field is empty or
//   // arrives in a shape we can't read.
//   const fromCms = toParagraphs(story);
//   const paragraphs = fromCms.length ? fromCms : toParagraphs(DEFAULT_STORY);

//   const [intro, ...rest] = paragraphs;
//   const asideParagraphs = rest.slice(0, 1); // sits beside the images
//   const bodyParagraphs = rest.slice(1); // flows below in two columns

//   return (
//     <section className="overflow-hidden bg-white py-16 sm:py-[90px] lg:py-24 selection:bg-sand">
//       <div className="mx-auto max-w-[1220px] px-4 sm:px-6 xl:px-0">
//         {/* Header + intro */}
//         <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
//           <div className="lg:max-w-[46%]">
//             <span className="font-roboto text-[12px] font-medium uppercase tracking-[0.28em] text-gold-bright">
//               Serving Louisville since day one
//             </span>
//             <h2 className="mt-3 font-bebas text-[34px] uppercase leading-none tracking-tighter scale-y-110 text-[#171412] sm:text-[38px] lg:text-[42px]">
//               Our Story
//             </h2>
//             <span className="mt-5 block h-px w-16 bg-gold" />
//           </div>

//           {intro && (
//             <p className="font-roboto text-[18px] leading-[1.65] text-[#171412] sm:text-[20px] lg:max-w-[50%] lg:text-[22px]">
//               {intro}
//             </p>
//           )}
//         </div>

//         {/* Images + supporting copy */}
//         <div className="mt-12 flex flex-col items-start gap-10 sm:mt-14 lg:flex-row lg:gap-16">
//           <div className="flex w-full justify-center lg:w-[54%] lg:justify-start">
//             <div className="relative aspect-[520/470] w-full max-w-[520px]">
//               {/* Warm plate behind the collage */}
//               <div className="absolute right-[6%] top-[8%] h-[70%] w-[62%] rounded-sm bg-cream" />

//               {/* Main Image */}
//               <div className="absolute left-0 top-0 h-[72%] w-[68%] overflow-hidden rounded-sm">
//                 <Image
//                   src="/images/about/story (1).png"
//                   alt="Tailor cutting fabric"
//                   fill
//                   className="object-cover"
//                   priority
//                 />
//               </div>

//               {/* Floating Image */}
//               <div className="absolute bottom-0 right-0 h-[60%] w-[58%] overflow-hidden rounded-sm shadow-2xl ring-4 ring-white">
//                 <Image
//                   src="/images/about/story (2).png"
//                   alt="Ace Custom Tailors Store"
//                   fill
//                   className="object-cover"
//                 />
//               </div>
//             </div>
//           </div>

//           <div className="w-full lg:w-[46%]">
//             {asideParagraphs.map((p, i) => (
//               <p
//                 key={i}
//                 className="font-roboto text-[16px] leading-[1.8] text-[#666666] sm:text-[18px]"
//               >
//                 {p}
//               </p>
//             ))}

//             {/* Stats */}
//             <dl className="mt-10 grid grid-cols-3 gap-4 border-t border-[#e7e2d8] pt-8">
//               {STATS.map((stat) => (
//                 <div key={stat.label}>
//                   <dt className="font-bebas text-[26px] uppercase leading-none tracking-tight text-gold sm:text-[30px]">
//                     {stat.value}
//                   </dt>
//                   <dd className="mt-2 font-roboto text-[12px] uppercase leading-snug tracking-[0.14em] text-[#8a8378] sm:text-[13px]">
//                     {stat.label}
//                   </dd>
//                 </div>
//               ))}
//             </dl>
//           </div>
//         </div>

//         {/* Pull quote */}
//         <blockquote className="mt-14 border-l-2 border-gold bg-cream/60 px-6 py-8 sm:mt-16 sm:px-10 sm:py-10">
//           <p className="font-bebas text-[24px] uppercase leading-tight tracking-tight text-[#171412] sm:text-[30px] lg:text-[34px]">
//             Exceptional craftsmanship. Honest service. Lasting relationships.
//           </p>
//         </blockquote>

//         {/* Remaining copy */}
//         {bodyParagraphs.length > 0 && (
//           <div className="mt-12 gap-x-16 gap-y-6 sm:mt-14 lg:columns-2">
//             {bodyParagraphs.map((p, i) => (
//               <p
//                 key={i}
//                 className="mb-6 break-inside-avoid font-roboto text-[16px] leading-[1.8] text-[#666666] sm:text-[18px]"
//               >
//                 {p}
//               </p>
//             ))}
//           </div>
//         )}
//       </div>
//     </section>
//   );
// }

