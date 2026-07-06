// import Image from "next/image";
// import { Container, Section } from "@/components/layout/page";
// import GalleryItem from "./GalleryItem";
// import { galleryImages } from "@/data/customMadeSuits";

import ImageSection from "../ImageSection";

// const Gallery = () => {
//   return (
//     <Section className="bg-white ">
//       <Container>

//         <div className="mx-auto">

//           <div
//             className="
//               mx-auto
//               grid
//               h-[520px]
//               max-w-[1120px]
//               grid-cols-[150px_232px_232px_90px_232px]
//               grid-rows-[165px_65px_165px]
//               gap-[14px]
//             "
//           >
//             {/* Left Image */}
//             <GalleryItem
//               {...galleryImages[0]}
//               className="col-[1] row-[2/4]"
//             />

//             {/* Large Top */}
//             <GalleryItem
//               {...galleryImages[1]}
//               className="col-[2/4] row-[1/3]"
//             />

//             {/* Small Right */}
//             <GalleryItem
//               {...galleryImages[2]}
//               className="col-[4] row-[2]"
//             />

//             {/* Small Bottom */}
//             <GalleryItem
//               {...galleryImages[3]}
//               className="col-[2] row-[3]"
//             />

//             {/* Large Bottom */}
//             <GalleryItem
//               {...galleryImages[4]}
//               className="col-[3/5] row-[3]"
//             />

//             {/* Right Image */}
//             <GalleryItem
//               {...galleryImages[5]}
//               className="col-[5] row-[2/4]"
//             />

//             {/* Logo */}
//             <div className="col-[4/6] row-[1] flex items-center justify-center">
//               <Image
//                 src="/images/custom-made/gallery/smiley-shelf.png"
//                 alt="Our Smiley Shelf"
//                 width={220}
//                 height={120}
//                 className="object-contain"
//               />
//             </div>

//           </div>

//         </div>

//       </Container>
//     </Section>
//   );
// };

// export default Gallery;

const Gallery = () => {
  return (
    <ImageSection
      image="/images/gallery/image 284.png "
      alt="Ace Custom Tailors Gallery"
      width={1120}
      // height={520}
      priority
    />
  );
};

export default Gallery;