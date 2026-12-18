import { Hero } from "@/components/sections/Hero";
import { ReactorShield } from "@/components/sections/ReactorShield";
import { ScrollStory } from "@/components/sections/ScrollStory";
import {
  LogoBar,
  ServicesGrid,
  MetricsBand,
  CaseTeaser,
  FeaturedTestimonial,
  CTABand,
} from "@/components/sections/HomeSections";

export default function HomePage() {
  return (
    <>
      <Hero />
      <LogoBar />
      <ReactorShield />
      <ScrollStory />
      <ServicesGrid />
      <MetricsBand />
      <CaseTeaser />
      <FeaturedTestimonial />
      <CTABand />
    </>
  );
}
