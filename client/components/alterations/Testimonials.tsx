import Testimonials from "@/components/common/Testimonials/Testimonials";
import { testimonialsContent } from "@/lib/alterations-data";

export default function AlterationTestimonials() {
  return (
    <Testimonials
      eyebrow={testimonialsContent.eyebrow}
      heading={testimonialsContent.heading}
      testimonials={testimonialsContent.items}
    />
  );
}