"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import ContactSplitForm from '@/components/sections/contact/ContactSplitForm';
import FeatureCardNine from '@/components/sections/feature/FeatureCardNine';
import FooterSimple from '@/components/sections/footer/FooterSimple';
import HeroSplitKpi from '@/components/sections/hero/HeroSplitKpi';
import MetricCardEleven from '@/components/sections/metrics/MetricCardEleven';
import MetricSplitMediaAbout from '@/components/sections/about/MetricSplitMediaAbout';
import NavbarStyleApple from '@/components/navbar/NavbarStyleApple/NavbarStyleApple';
import ProductCardFour from '@/components/sections/product/ProductCardFour';
import TeamCardFive from '@/components/sections/team/TeamCardFive';
import TestimonialCardThirteen from '@/components/sections/testimonial/TestimonialCardThirteen';

export default function LandingPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="hover-magnetic"
        defaultTextAnimation="reveal-blur"
        borderRadius="soft"
        contentWidth="compact"
        sizing="mediumLargeSizeMediumTitles"
        background="none"
        cardStyle="outline"
        primaryButtonStyle="double-inset"
        secondaryButtonStyle="solid"
        headingFontWeight="bold"
    >
      <ReactLenis root>
  <div id="nav" data-section="nav">
      <NavbarStyleApple
      navItems={[
        {
          name: "Home",
          id: "hero",
        },
        {
          name: "Services",
          id: "services",
        },
        {
          name: "Products",
          id: "products",
        },
        {
          name: "Contact",
          id: "contact",
        },
      ]}
      brandName="BlackByte"
    />
  </div>

  <div id="hero" data-section="hero">
      <HeroSplitKpi
      background={{
        variant: "radial-gradient",
      }}
      title="Custom Built PCs & Professional Computer Repair"
      description="Powerful Gaming PCs, Reliable Repairs, and Premium Tech Solutions in Malappuram"
      kpis={[
        {
          value: "500+",
          label: "Projects Completed",
        },
        {
          value: "150+",
          label: "Custom PC Builds",
        },
        {
          value: "24h",
          label: "Fast Repair Turnaround",
        },
      ]}
      enableKpiAnimation={true}
      buttons={[
        {
          text: "Build Your PC",
          href: "#products",
        },
        {
          text: "Contact Us",
          href: "#contact",
        },
      ]}
      imageSrc="http://img.b2bpic.net/free-photo/futuristic-representation-water-structure_23-2151048139.jpg?_wi=1"
      mediaAnimation="blur-reveal"
      avatars={[
        {
          src: "http://img.b2bpic.net/free-photo/smiling-hispanic-female-executive-wearing-eyeglasses-standing-studio_662251-664.jpg",
          alt: "Sarah",
        },
        {
          src: "http://img.b2bpic.net/free-photo/beautiful-hispanic-woman-wearing-business-jacket-looking-confident-camera-smiling-with-crossed-arms-hand-raised-chin-thinking-positive_839833-8974.jpg",
          alt: "Michael",
        },
        {
          src: "http://img.b2bpic.net/free-photo/portrait-young-handsome-businessman-wearing-suit-standing-with-crossed-arms-with-isolated-studio-white-background_1150-63677.jpg",
          alt: "David",
        },
        {
          src: "http://img.b2bpic.net/free-photo/young-blonde-businesswoman-smiling-happy-standing-city_839833-14128.jpg",
          alt: "Emily",
        },
        {
          src: "http://img.b2bpic.net/free-photo/cheerful-african-man-headphones-smiling-holding-tablet_176420-12578.jpg",
          alt: "Jessica",
        },
      ]}
      avatarText="Trusted by 500+ satisfied customers"
      marqueeItems={[
        {
          type: "text",
          text: "Custom Gaming Rigs",
        },
        {
          type: "text",
          text: "Certified Repairs",
        },
        {
          type: "text",
          text: "Premium Components",
        },
        {
          type: "text",
          text: "Rapid Turnaround",
        },
        {
          type: "text",
          text: "Expert Support",
        },
      ]}
    />
  </div>

  <div id="about" data-section="about">
      <MetricSplitMediaAbout
      useInvertedBackground={false}
      title="Trusted Tech Excellence"
      description="At BlackByte Computers, we bridge the gap between high-performance hardware and seamless daily operation. From custom-tuned gaming rigs to workstation repairs, our expertise drives your digital experience."
      metrics={[
        {
          value: "10y",
          title: "Experience",
        },
        {
          value: "99%",
          title: "Satisfaction",
        },
        {
          value: "100+",
          title: "Expert Team",
        },
      ]}
      imageSrc="http://img.b2bpic.net/free-photo/people-repairing-computer-chips_23-2150880955.jpg?_wi=1"
      mediaAnimation="slide-up"
      metricsAnimation="slide-up"
    />
  </div>

  <div id="services" data-section="services">
      <FeatureCardNine
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={false}
      features={[
        {
          title: "Custom PC Building",
          description: "Expertly assembled rigs tailored to your performance needs.",
          phoneOne: {
            imageSrc: "http://img.b2bpic.net/free-vector/flat-design-laptop-logo-template_23-2148995918.jpg",
          },
          phoneTwo: {
            imageSrc: "http://img.b2bpic.net/free-vector/gear-house-logo-creative_474888-2702.jpg",
          },
          imageSrc: "http://img.b2bpic.net/free-photo/futuristic-representation-water-structure_23-2151048139.jpg?_wi=2",
          imageAlt: "tech service abstract icon",
        },
        {
          title: "Laptop & Desktop Repair",
          description: "Professional troubleshooting and component repair for all brands.",
          phoneOne: {
            imageSrc: "http://img.b2bpic.net/free-vector/use-soap-water-wash-your-hands-prevent-coronavirus-neon-sign-vector_53876-171341.jpg",
          },
          phoneTwo: {
            imageSrc: "http://img.b2bpic.net/free-vector/flat-design-electronics-logo-templates_23-2148985012.jpg",
          },
          imageSrc: "http://img.b2bpic.net/free-photo/people-repairing-computer-chips_23-2150880955.jpg?_wi=2",
          imageAlt: "tech service abstract icon",
        },
        {
          title: "SSD/RAM Upgrades",
          description: "Speed up your system with the latest storage and memory technology.",
          phoneOne: {
            imageSrc: "http://img.b2bpic.net/free-photo/gear-icon-front-side_187299-39461.jpg",
          },
          phoneTwo: {
            imageSrc: "http://img.b2bpic.net/free-photo/paper-craft-art-cog-icon_53876-88566.jpg",
          },
          imageSrc: "http://img.b2bpic.net/free-photo/view-retro-computer-hardware_23-2149506834.jpg?_wi=1",
          imageAlt: "tech service abstract icon",
        },
      ]}
      showStepNumbers={false}
      title="Our Professional Services"
      description="Comprehensive technology solutions for your home and office."
    />
  </div>

  <div id="products" data-section="products">
      <ProductCardFour
      animationType="slide-up"
      textboxLayout="default"
      gridVariant="three-columns-all-equal-width"
      useInvertedBackground={false}
      products={[
        {
          id: "1",
          name: "Mechanical Keyboard",
          price: "₹4,999",
          variant: "Wireless",
          imageSrc: "http://img.b2bpic.net/free-photo/view-retro-computer-hardware_23-2149506834.jpg?_wi=2",
        },
        {
          id: "2",
          name: "Graphics Card",
          price: "₹29,999",
          variant: "RTX 4060",
          imageSrc: "http://img.b2bpic.net/free-photo/technology-background-texture_23-2148105510.jpg",
        },
        {
          id: "3",
          name: "RGB Tower Cabinet",
          price: "₹6,500",
          variant: "Tempered Glass",
          imageSrc: "http://img.b2bpic.net/free-photo/close-up-rgb-system-desktop-pro-gamer-playing-first-person-shooter-video-game-online-competition-streaming-studio-is-equipped-with-professional-setup-with-powerful-pc-ready-online-game_482257-3879.jpg",
        },
        {
          id: "4",
          name: "4K Gaming Monitor",
          price: "₹15,000",
          variant: "144Hz IPS",
          imageSrc: "http://img.b2bpic.net/free-photo/twisted-grey-paper-copy-space_23-2148792955.jpg",
        },
        {
          id: "5",
          name: "NVMe SSD",
          price: "₹3,500",
          variant: "1TB Gen4",
          imageSrc: "http://img.b2bpic.net/free-photo/photographer-s-hand-cuts-film-stipe-concrete-backdrop_23-2148188159.jpg",
        },
        {
          id: "6",
          name: "High Speed RAM",
          price: "₹2,200",
          variant: "16GB DDR5",
          imageSrc: "http://img.b2bpic.net/free-photo/green-technology-background_23-2148882617.jpg",
        },
      ]}
      title="Premium Components Showcase"
      description="Hand-picked high-end gaming hardware and accessories."
    />
  </div>

  <div id="why-us" data-section="why-us">
      <MetricCardEleven
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={false}
      metrics={[
        {
          id: "w1",
          value: "Affordable",
          title: "Fair Pricing",
          description: "Competitive rates for all services.",
          imageSrc: "http://img.b2bpic.net/free-vector/gradient-electronics-logo-collection_23-2148965451.jpg",
        },
        {
          id: "w2",
          value: "Genuine",
          title: "Original Parts",
          description: "We only use authentic components.",
          imageSrc: "http://img.b2bpic.net/free-vector/setting-gear-vector-technology-icon-silver-gray-background_53876-112143.jpg",
        },
        {
          id: "w3",
          value: "Fast",
          title: "Speedy Delivery",
          description: "Quick turnaround for all repairs.",
          imageSrc: "http://img.b2bpic.net/free-vector/linear-flat-laptop-logo-template_23-2149001831.jpg",
        },
      ]}
      title="Why Choose BlackByte?"
      description="Unmatched commitment to quality and transparency."
    />
  </div>

  <div id="testimonials" data-section="testimonials">
      <TestimonialCardThirteen
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={false}
      testimonials={[
        {
          id: "1",
          name: "Sarah Johnson",
          handle: "@sarahj",
          testimonial: "Excellent service! Built my gaming rig perfectly.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/portrait-young-confident-businessman-wearing-glasses_158595-5353.jpg",
        },
        {
          id: "2",
          name: "Michael Chen",
          handle: "@mchen",
          testimonial: "Fastest repair I've ever experienced in Malappuram.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/happy-smiling-man-winter-sweater-is-posing-photographer-studio_613910-13711.jpg",
        },
        {
          id: "3",
          name: "Emily R.",
          handle: "@emilyr",
          testimonial: "High quality custom builds at honest prices.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/man-woman-working-together-animation-studio_23-2149208005.jpg",
        },
        {
          id: "4",
          name: "David K.",
          handle: "@davidk",
          testimonial: "Very professional and friendly support team.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/young-hispanic-man-standing-isolated-background-looking-sleepy-tired-exhausted-fatigue-hangover-lazy-eyes-morning_839833-16668.jpg",
        },
        {
          id: "5",
          name: "Jessica L.",
          handle: "@jessl",
          testimonial: "My laptop works like it's brand new again.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/young-woman-stands-house-design-sketch-ready-renovation_273609-37020.jpg",
        },
        {
          id: "6",
          name: "Alex W.",
          handle: "@alexw",
          testimonial: "Highly recommended for all tech repairs.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/handsome-man-work-office-using-computer_171337-6828.jpg",
        },
      ]}
      showRating={true}
      title="Customer Stories"
      description="What our clients say about us."
    />
  </div>

  <div id="gallery" data-section="gallery">
      <TeamCardFive
      animationType="slide-up"
      textboxLayout="inline-image"
      useInvertedBackground={false}
      team={[
        {
          id: "g1",
          name: "Custom PC Builds",
          role: "RGB Precision",
          imageSrc: "http://img.b2bpic.net/free-photo/technology-texture-background_23-2148105461.jpg",
        },
        {
          id: "g2",
          name: "Repair Workshop",
          role: "Expert Diagnostics",
          imageSrc: "http://img.b2bpic.net/free-photo/close-up-technician-s-hands-soldering-tin-solder-repair-hard-drive-broken-computer-cpu_662251-74.jpg",
        },
        {
          id: "g3",
          name: "Gaming Setup",
          role: "Futuristic Design",
          imageSrc: "http://img.b2bpic.net/free-photo/top-view-colorful-keyboard-desk_23-2149680271.jpg",
        },
        {
          id: "g4",
          name: "Technician Work",
          role: "Hardware Precision",
          imageSrc: "http://img.b2bpic.net/free-photo/close-up-woman-repairing-computer-chips_23-2150880946.jpg",
        },
        {
          id: "g5",
          name: "Our Showroom",
          role: "Premium Displays",
          imageSrc: "http://img.b2bpic.net/free-photo/empty-cashier-work-place_171337-2421.jpg",
        },
        {
          id: "g6",
          name: "Component Details",
          role: "Tech Excellence",
          imageSrc: "http://img.b2bpic.net/free-photo/beautiful-optical-fiber-detail_23-2149182556.jpg",
        },
      ]}
      title="Our Work Studio"
      description="A glimpse into our professional environment and expert builds."
    />
  </div>

  <div id="contact" data-section="contact">
      <ContactSplitForm
      useInvertedBackground={false}
      title="Get In Touch"
      description="Ready to build your dream PC? Reach out to our expert team in Malappuram today."
      inputs={[
        {
          name: "name",
          type: "text",
          placeholder: "Your Name",
          required: true,
        },
        {
          name: "email",
          type: "email",
          placeholder: "Your Email",
          required: true,
        },
      ]}
      textarea={{
        name: "message",
        placeholder: "Tell us about your requirements",
        required: true,
      }}
      imageSrc="http://img.b2bpic.net/free-photo/3d-render-abstract-background-with-digital-particle-design_1048-12790.jpg"
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterSimple
      columns={[
        {
          title: "Quick Links",
          items: [
            {
              label: "Home",
              href: "#hero",
            },
            {
              label: "Services",
              href: "#services",
            },
            {
              label: "Contact",
              href: "#contact",
            },
          ],
        },
        {
          title: "Business Info",
          items: [
            {
              label: "Mon-Sat: 10am-8pm",
              href: "#",
            },
            {
              label: "Malappuram, Kerala",
              href: "#",
            },
          ],
        },
      ]}
      bottomLeftText="© 2024 BlackByte Computers."
      bottomRightText="Built for Innovation."
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
