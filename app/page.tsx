import Hero from "@/components/pages/Hero";
import Expertise from "@/components/pages/Expertise";
import Video from "@/components/pages/Video";
import Section from "@/components/pages/Section";
import Insights from "@/components/pages/Insights";
import Break from "@/components/pages/Break";
import WhyUs from "@/components/pages/WhyUs";
import Testimonial from "@/components/pages/Testimonial";
import Newsletter from "@/components/pages/Newsletter";

export default function Home() {
  return (
    <main>
      <Hero />
      <Section />
      <WhyUs />
      <Expertise />
      <Video />
      <Testimonial />
      <Insights />
      <Break />
      <Newsletter />
    </main>
  );
}
