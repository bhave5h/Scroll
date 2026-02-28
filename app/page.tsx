import HeroScrollytelling from "@/components/HeroScrollytelling";
import InteractiveServices from "@/components/InteractiveServices";
import HorizontalWorkScroll from "@/components/HorizontalWorkScroll";
import TeamSection from "@/components/TeamSection";

export default function Home() {
  return (
    <>
      {/* 800VH HERO SCROLLYTELLING BLOCK */}
      <HeroScrollytelling />

      {/* ABOUT SECTION */}
      <section
        id="about"
        className="w-full bg-brand-white text-brand-black py-32 px-6 md:px-12"
      >
        <div className="max-w-5xl mx-auto">
          <h2 className="font-headline text-5xl md:text-7xl mb-12 tracking-tighter">
            Who We Are
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 text-lg md:text-xl leading-relaxed">
            <p>
              In a digital landscape cluttered with noise, we build brands that demand attention. BIGTOPSOCIAL is not just an agency; we are your strategic partner in navigating the complex world of modern social media.
            </p>
            <p>
              Our approach merges data-driven insights with uncompromising creative excellence. We don&apos;t just post content—we architect cultural moments and foster genuine communities around your brand.
            </p>
          </div>
        </div>
      </section>

      {/* GSAP INTERACTIVE SERVICES SECTION */}
      <InteractiveServices />

      {/* GSAP HORIZONTAL SCROLL WORK SECTION */}
      <HorizontalWorkScroll />

      {/* GSAP TEAM SECTION */}
      <TeamSection />
    </>
  );
}
