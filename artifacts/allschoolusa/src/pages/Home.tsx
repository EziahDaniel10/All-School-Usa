import { useState, useEffect, useCallback } from "react";
import { Link } from "wouter";
import { motion } from "framer-motion";
import CountUp from "react-countup";
import useEmblaCarousel from "embla-carousel-react";
import Autoplay from "embla-carousel-autoplay";
import { 
  GraduationCap, Plane, Briefcase, FileText, Compass, HeartHandshake, 
  CheckCircle2, ArrowRight, Star, ChevronLeft, ChevronRight 
} from "lucide-react";
import { Seo } from "@/components/Seo";
import { Section, SectionHeader } from "@/components/Section";

export default function Home() {
  return (
    <>
      <Seo title="AllSchoolUSA | Study & Work Abroad — Admissions, Visa & Immigration Agency" />
      <HeroSection />
      <StatsSection />
      <AboutSnippet />
      <ServicesOverview />
      <HowItWorks />
      <Destinations />
      <WhyChooseUs />
      <Testimonials />
      <CtaBanner />
    </>
  );
}

// 1. HERO CAROUSEL
function HeroSection() {
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true }, [Autoplay({ delay: 6000 })]);
  
  const slides = [
    {
      /* landing page hero diverse students campus */
      img: "https://images.unsplash.com/photo-1523240795612-9a054b0db644?q=80&w=2070&auto=format&fit=crop",
      tagline: "Your Gateway to Global Education",
      title: "Get Admitted into Top Schools & Universities Worldwide",
      sub: "We handle everything — from finding the right program to securing your visa and settling in abroad.",
      btnText: "Start Your Journey",
      btnLink: "/contact"
    },
    {
      /* landing page hero city skyline global */
      img: "https://images.unsplash.com/photo-1477959858617-67f85cf4f1df?q=80&w=2144&auto=format&fit=crop",
      tagline: "All Disciplines. All Levels. All Countries.",
      title: "From Your Country to the World",
      sub: "Whether it's a Bachelor's in Engineering, a Master's in Business, or a Ph.D. in Medicine — we'll get you there.",
      btnText: "Explore Our Services",
      btnLink: "/services"
    },
    {
      /* landing page hero graduation celebration */
      img: "https://images.unsplash.com/photo-1541339907198-e08756dedf3f?q=80&w=2070&auto=format&fit=crop",
      tagline: "More Than an Agency",
      title: "Your Global Transition, Simplified",
      sub: "Admissions, visa processing, job placement, pre-departure support — one agency, end-to-end.",
      btnText: "Talk to an Advisor",
      btnLink: "/contact"
    }
  ];

  return (
    <div className="relative h-[85vh] min-h-[600px] bg-primary overflow-hidden">
      <div className="embla w-full h-full" ref={emblaRef}>
        <div className="embla__container h-full">
          {slides.map((slide, idx) => (
            <div key={idx} className="embla__slide relative h-full flex-none w-full">
              <div className="absolute inset-0">
                <img src={slide.img} alt="Hero" className="w-full h-full object-cover object-center" />
                <div className="absolute inset-0 bg-primary/70 mix-blend-multiply"></div>
                <div className="absolute inset-0 bg-gradient-to-r from-primary/90 via-primary/50 to-transparent"></div>
              </div>
              
              <div className="relative z-10 h-full flex items-center">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
                  <div className="max-w-2xl">
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.5 }}
                    >
                      <span className="inline-block py-1 px-3 rounded-full bg-accent text-primary font-bold text-sm tracking-widest uppercase mb-6">
                        {slide.tagline}
                      </span>
                      <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-white mb-6 leading-tight">
                        {slide.title}
                      </h1>
                      <p className="text-lg md:text-xl text-gray-200 mb-8 leading-relaxed text-balance">
                        {slide.sub}
                      </p>
                      <Link 
                        href={slide.btnLink}
                        className="inline-flex items-center justify-center gap-2 bg-accent text-primary px-8 py-4 rounded-xl font-bold text-lg hover:bg-white transition-all duration-300 shadow-xl hover:shadow-2xl hover:-translate-y-1"
                      >
                        {slide.btnText}
                        <ArrowRight size={20} />
                      </Link>
                    </motion.div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
      
      {/* Custom navigation dots could go here, but omitted for clean look, embla handles swipe */}
    </div>
  );
}

// 2. STATS BAR
function StatsSection() {
  const stats = [
    { value: 7, suffix: "+", label: "Years of Experience" },
    { value: 1000, suffix: "+", label: "Students Placed" },
    { value: 20, suffix: "+", label: "Partner Institutions" },
    { value: 10, suffix: "+", label: "Destination Countries" },
  ];

  return (
    <div className="bg-primary text-white py-12 relative z-20 -mt-8 mx-4 md:mx-auto max-w-6xl rounded-2xl shadow-2xl">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-8 px-8">
        {stats.map((stat, idx) => (
          <div key={idx} className="text-center">
            <div className="text-3xl md:text-4xl font-extrabold text-accent mb-2 flex items-center justify-center">
              <CountUp end={stat.value} duration={2.5} enableScrollSpy scrollSpyOnce />
              <span>{stat.suffix}</span>
            </div>
            <div className="text-sm md:text-base font-medium text-gray-300">{stat.label}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

// 3. ABOUT SNIPPET
function AboutSnippet() {
  const checks = [
    "100% Genuine Assistance",
    "Accurate Expert Guidance",
    "Faster Reliable Execution",
    "Global Reach Personal Support"
  ];

  return (
    <Section>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        <div className="relative">
          {/* landing page about students collaborating */}
          <div className="relative rounded-3xl overflow-hidden shadow-2xl aspect-[4/5] lg:aspect-square">
            <img 
              src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?q=80&w=2071&auto=format&fit=crop" 
              alt="Students collaborating" 
              className="w-full h-full object-cover"
            />
          </div>
          <div className="absolute -bottom-8 -right-8 bg-accent text-primary p-8 rounded-3xl shadow-xl max-w-[250px] hidden md:block border-4 border-white">
            <h4 className="text-4xl font-extrabold mb-2">Top</h4>
            <p className="font-bold leading-tight">Rated Education & Immigration Agency</p>
          </div>
        </div>
        
        <div>
          <span className="text-accent font-bold tracking-wider uppercase mb-4 block">Who We Are</span>
          <h2 className="text-3xl md:text-4xl font-extrabold text-primary mb-6">
            Your Trusted Partner in Global Education & Immigration
          </h2>
          <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
            AllSchoolUSA is an internationally trusted education and immigration agency dedicated to helping students and professionals build successful futures abroad. We simplify the complex process of global transition so you can focus on achieving your dreams.
          </p>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-10">
            {checks.map((check, i) => (
              <div key={i} className="flex items-center gap-3">
                <CheckCircle2 className="text-accent shrink-0" size={24} />
                <span className="font-semibold text-primary">{check}</span>
              </div>
            ))}
          </div>
          
          <Link 
            href="/about"
            className="inline-flex items-center justify-center gap-2 bg-primary text-white px-8 py-4 rounded-xl font-bold hover:bg-primary/90 transition-all duration-300 shadow-lg hover:shadow-xl hover:-translate-y-1"
          >
            Learn More About Us
            <ArrowRight size={20} />
          </Link>
        </div>
      </div>
    </Section>
  );
}

// 4. SERVICES OVERVIEW
function ServicesOverview() {
  const services = [
    { icon: GraduationCap, title: "School Admissions", desc: "Gain entry into top global universities, colleges, and schools across all disciplines." },
    { icon: Plane, title: "Student Visas", desc: "Expert guidance on visa applications, documentation, and interview preparation." },
    { icon: Briefcase, title: "Work & Job Placement", desc: "Secure employment opportunities and transition to working abroad seamlessly." },
    { icon: FileText, title: "Immigration Consulting", desc: "Navigate complex immigration laws for permanent residency and citizenship." },
    { icon: Compass, title: "Career Counselling", desc: "Align your educational choices with global career pathways and market demands." },
    { icon: HeartHandshake, title: "Pre-Departure Support", desc: "Housing, flights, insurance, and cultural orientation for a smooth landing." },
  ];

  return (
    <Section bg="muted">
      <SectionHeader 
        label="Our Expertise"
        title="Comprehensive Global Services"
        subtitle="End-to-end support for your journey abroad, from the first application to your safe arrival."
      />
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {services.map((srv, i) => {
          const Icon = srv.icon;
          return (
            <motion.div 
              key={i}
              whileHover={{ y: -10 }}
              className="bg-white p-8 rounded-3xl shadow-lg border border-gray-100 transition-all duration-300 group"
            >
              <div className="w-16 h-16 bg-primary/5 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-accent transition-colors duration-300">
                <Icon size={32} className="text-primary group-hover:text-white transition-colors duration-300" />
              </div>
              <h3 className="text-xl font-bold mb-4">{srv.title}</h3>
              <p className="text-muted-foreground mb-6 line-clamp-3">{srv.desc}</p>
              <Link href="/services" className="inline-flex items-center text-primary font-bold hover:text-accent transition-colors">
                Learn More <ArrowRight size={16} className="ml-2" />
              </Link>
            </motion.div>
          );
        })}
      </div>
    </Section>
  );
}

// 5. HOW IT WORKS
function HowItWorks() {
  const steps = [
    { num: "01", title: "Submit Enquiry", desc: "Reach out to us with your goals and preferred destinations." },
    { num: "02", title: "Free Consultation", desc: "Speak with an advisor to map out your personalized pathway." },
    { num: "03", title: "Apply & Process", desc: "We handle your admissions and visa processing meticulously." },
    { num: "04", title: "Arrive & Settle", desc: "Travel safely and start your new life abroad with our support." },
  ];

  return (
    <Section>
      <SectionHeader 
        label="The Process"
        title="How It Works"
        subtitle="A simple, transparent, and guided process to get you from here to there."
      />
      
      <div className="relative">
        {/* Connecting Line */}
        <div className="hidden md:block absolute top-12 left-0 w-full h-1 bg-gray-200 rounded-full"></div>
        
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 relative z-10">
          {steps.map((step, i) => (
            <div key={i} className="text-center relative">
              <div className="w-24 h-24 mx-auto bg-white border-4 border-primary rounded-full flex items-center justify-center text-3xl font-extrabold text-primary mb-6 shadow-xl relative">
                {step.num}
                {/* Ping effect on hover */}
                <div className="absolute inset-0 rounded-full bg-accent opacity-0 hover:opacity-20 transition-opacity"></div>
              </div>
              <h3 className="text-xl font-bold mb-3">{step.title}</h3>
              <p className="text-muted-foreground">{step.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </Section>
  );
}

// 6. DESTINATIONS
function Destinations() {
  const countries = [
    { name: "USA", flag: "🇺🇸", img: "https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?q=80&w=2070&auto=format&fit=crop", desc: "World-class universities & innovation." },
    { name: "Canada", flag: "🇨🇦", img: "https://images.unsplash.com/photo-1503614472-8c93d56e92ce?q=80&w=2011&auto=format&fit=crop", desc: "High quality of life & friendly immigration." },
    { name: "UK", flag: "🇬🇧", img: "https://images.unsplash.com/photo-1513635269975-59693e0cd156?q=80&w=2070&auto=format&fit=crop", desc: "Academic excellence & rich heritage." },
    { name: "Australia", flag: "🇦🇺", img: "https://images.unsplash.com/photo-1523482580672-f109ba8cb9be?q=80&w=2130&auto=format&fit=crop", desc: "Great weather & post-study work rights." },
    { name: "Germany", flag: "🇩🇪", img: "https://images.unsplash.com/photo-1467269204594-9661b134dd2b?q=80&w=2070&auto=format&fit=crop", desc: "Engineering hub & affordable tuition." },
    { name: "Ireland", flag: "🇮🇪", img: "https://images.unsplash.com/photo-1590089415225-401ed6f9db8e?q=80&w=2062&auto=format&fit=crop", desc: "Tech hub of Europe & welcoming culture." },
    { name: "Netherlands", flag: "🇳🇱", img: "https://images.unsplash.com/photo-1512470876302-972faa2aa9a4?q=80&w=2070&auto=format&fit=crop", desc: "English-taught programs & innovation." },
    { name: "Malta", flag: "🇲🇹", img: "https://images.unsplash.com/photo-1514222709107-a180c68d72b4?q=80&w=2049&auto=format&fit=crop", desc: "Mediterranean lifestyle & growing economy." },
  ];

  return (
    <Section bg="muted">
      <SectionHeader 
        label="Global Reach"
        title="Top Destinations"
        subtitle="We partner with institutions across the world's most sought-after study and work destinations."
      />
      
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {countries.map((c, i) => (
          <Link key={i} href="/countries">
            <motion.div 
              whileHover={{ y: -8 }}
              className="group relative rounded-2xl overflow-hidden shadow-lg h-72 cursor-pointer"
            >
              <img src={c.img} alt={c.name} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
              <div className="absolute inset-0 bg-gradient-to-t from-primary/90 via-primary/40 to-transparent"></div>
              
              <div className="absolute bottom-0 left-0 p-6 w-full">
                <div className="flex items-center gap-3 mb-2">
                  <span className="text-3xl">{c.flag}</span>
                  <h3 className="text-2xl font-bold text-white">{c.name}</h3>
                </div>
                <p className="text-gray-200 text-sm mb-4 opacity-0 transform translate-y-4 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300">
                  {c.desc}
                </p>
                <span className="inline-flex items-center text-accent text-sm font-bold opacity-0 group-hover:opacity-100 transition-opacity duration-300 delay-100">
                  Explore <ArrowRight size={14} className="ml-1" />
                </span>
              </div>
            </motion.div>
          </Link>
        ))}
      </div>
      
      <div className="text-center mt-12">
        <Link href="/countries" className="inline-flex items-center justify-center gap-2 bg-white border-2 border-primary text-primary px-8 py-3 rounded-xl font-bold hover:bg-primary hover:text-white transition-all duration-300">
          View All Destinations
        </Link>
      </div>
    </Section>
  );
}

// 7. WHY CHOOSE US
function WhyChooseUs() {
  const reasons = [
    "100% Genuine, No False Promises",
    "End-to-End Support from start to finish",
    "All Disciplines, All Levels covered",
    "Certified & Experienced Advisors",
    "Proven Track Record of Success"
  ];

  return (
    <Section>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        <div>
          <SectionHeader 
            align="left"
            label="Why AllSchoolUSA?"
            title="We Don't Just Process Applications. We Build Futures."
          />
          <p className="text-lg text-muted-foreground mb-8">
            Navigating international admissions and immigration can be daunting. We bring clarity, honesty, and precision to the process, ensuring your application stands out and your visa is secured.
          </p>
          
          <ul className="space-y-4 mb-8">
            {reasons.map((r, i) => (
              <li key={i} className="flex items-start gap-4 p-4 rounded-xl hover:bg-gray-50 transition-colors">
                <div className="bg-accent/20 text-accent p-1 rounded-full shrink-0 mt-0.5">
                  <CheckCircle2 size={20} />
                </div>
                <span className="font-semibold text-lg text-primary">{r}</span>
              </li>
            ))}
          </ul>
        </div>
        
        <div className="relative">
          {/* landing page diverse graduation group */}
          <img 
            src="https://pixabay.com/get/g24b28828a949e81067eadf90cd2cfa12bc77a6c8e422a0bfb4595e47b1d15a473a709c39fbc10f185745c160dfc554bc342b68c7ed1f641feb92668085500649_1280.jpg" 
            alt="Graduates celebrating" 
            className="rounded-3xl shadow-2xl w-full"
          />
          <div className="absolute -bottom-6 -left-6 bg-white p-6 rounded-2xl shadow-xl flex items-center gap-4">
            <div className="flex -space-x-4">
              <img className="w-12 h-12 rounded-full border-2 border-white object-cover" src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&h=100&fit=crop" alt="Student" />
              <img className="w-12 h-12 rounded-full border-2 border-white object-cover" src="https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=100&h=100&fit=crop" alt="Student" />
              <img className="w-12 h-12 rounded-full border-2 border-white object-cover" src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop" alt="Student" />
            </div>
            <div>
              <p className="font-bold text-primary">Join 1000+</p>
              <p className="text-sm text-muted-foreground">Successful Students</p>
            </div>
          </div>
        </div>
      </div>
    </Section>
  );
}

// 8. TESTIMONIALS
function Testimonials() {
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true, align: 'start' });

  const scrollPrev = useCallback(() => emblaApi && emblaApi.scrollPrev(), [emblaApi]);
  const scrollNext = useCallback(() => emblaApi && emblaApi.scrollNext(), [emblaApi]);

  const testimonials = [
    {
      name: "Amara Okonkwo",
      country: "Nigeria",
      program: "MSc CS, Birmingham UK",
      img: "https://images.unsplash.com/photo-1531123897727-8f129e1b28ce?w=150&h=150&fit=crop",
      text: "I had tried applying on my own twice and got rejected. AllSchoolUSA reviewed my profile, restructured my SOP, and handled my visa seamlessly. Today I'm in the UK living my dream!"
    },
    {
      name: "Priya Nair",
      country: "India",
      program: "BSc Nursing, Toronto Canada",
      img: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=150&h=150&fit=crop",
      text: "From the very first call I knew I was in good hands. They are transparent about costs and requirements. The team was available via WhatsApp whenever I panicked. Highly recommend!"
    },
    {
      name: "Kwame Asante",
      country: "Ghana",
      program: "MBA, Dublin Ireland",
      img: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop",
      text: "Professional, honest and incredibly thorough. They didn't just get me admission; they guided me on the best courses for post-study work opportunities. Truly a 5-star service."
    },
    {
      name: "Sarah Chen",
      country: "Singapore",
      program: "Design, Melbourne Aus",
      img: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=150&h=150&fit=crop",
      text: "The transition to Australia was made so easy. They sorted my health cover, accommodation leads, and the visa came through much faster than I expected."
    }
  ];

  return (
    <Section bg="primary" className="text-white">
      <div className="flex justify-between items-end mb-12">
        <SectionHeader 
          align="left"
          label="Success Stories"
          title="Don't Just Take Our Word For It"
        />
        <div className="hidden md:flex gap-4 pb-4">
          <button onClick={scrollPrev} className="w-12 h-12 rounded-full border border-white/20 flex items-center justify-center hover:bg-white/10 transition-colors">
            <ChevronLeft />
          </button>
          <button onClick={scrollNext} className="w-12 h-12 rounded-full bg-accent text-primary flex items-center justify-center hover:bg-white transition-colors">
            <ChevronRight />
          </button>
        </div>
      </div>

      <div className="embla" ref={emblaRef}>
        <div className="embla__container -ml-6">
          {testimonials.map((t, i) => (
            <div key={i} className="embla__slide pl-6 flex-[0_0_100%] md:flex-[0_0_50%] lg:flex-[0_0_33.333%]">
              <div className="bg-white/5 border border-white/10 p-8 rounded-3xl h-full flex flex-col justify-between">
                <div>
                  <div className="flex gap-1 text-accent mb-6">
                    {[...Array(5)].map((_, i) => <Star key={i} size={18} fill="currentColor" />)}
                  </div>
                  <p className="text-lg text-gray-300 italic mb-8">"{t.text}"</p>
                </div>
                <div className="flex items-center gap-4">
                  <img src={t.img} alt={t.name} className="w-14 h-14 rounded-full object-cover border-2 border-accent" />
                  <div>
                    <h4 className="font-bold text-white">{t.name}</h4>
                    <p className="text-sm text-gray-400">{t.program} <span className="mx-1">•</span> {t.country}</p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </Section>
  );
}

// 9. CTA BANNER
function CtaBanner() {
  return (
    <section className="py-24 bg-white relative overflow-hidden">
      <div className="absolute inset-0 opacity-[0.03]" style={{ backgroundImage: 'radial-gradient(#0A2240 2px, transparent 2px)', backgroundSize: '30px 30px' }}></div>
      <div className="max-w-4xl mx-auto px-4 text-center relative z-10">
        <h2 className="text-4xl md:text-5xl font-extrabold text-primary mb-6">Ready to Study or Work Abroad?</h2>
        <p className="text-xl text-muted-foreground mb-10 text-balance">
          Stop dreaming and start planning. Book a free consultation with our expert advisors today and take the first step toward your global future.
        </p>
        <Link 
          href="/contact"
          className="inline-flex items-center justify-center gap-2 bg-accent text-primary px-10 py-5 rounded-xl font-bold text-xl hover:bg-primary hover:text-white transition-all duration-300 shadow-xl hover:shadow-2xl hover:-translate-y-1"
        >
          Get Your Free Consultation
          <ArrowRight size={24} />
        </Link>
      </div>
    </section>
  );
}
