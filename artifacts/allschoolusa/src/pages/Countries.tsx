import { Seo } from "@/components/Seo";
import { PageHero } from "@/components/PageHero";
import { Section, SectionHeader } from "@/components/Section";
import { Link } from "wouter";
import { ArrowRight, MapPin, DollarSign, Briefcase } from "lucide-react";

export default function Countries() {
  const destinations = [
    {
      name: "United States",
      flag: "🇺🇸",
      img: "https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?q=80&w=2070&auto=format&fit=crop",
      why: "Home to the Ivy League and Silicon Valley. Offers unmatched OPT (Optional Practical Training) opportunities particularly for STEM graduates.",
      popular: "Computer Science, Business, Engineering, Healthcare",
      visa: "F-1 Student Visa, H-1B Work Visa"
    },
    {
      name: "Canada",
      flag: "🇨🇦",
      img: "https://images.unsplash.com/photo-1503614472-8c93d56e92ce?q=80&w=2011&auto=format&fit=crop",
      why: "Highly welcoming to immigrants with a clear pathway to Permanent Residency (PR) via the Post-Graduation Work Permit (PGWP).",
      popular: "Data Science, Nursing, Supply Chain, Finance",
      visa: "Study Permit, PGWP"
    },
    {
      name: "United Kingdom",
      flag: "🇬🇧",
      img: "https://images.unsplash.com/photo-1513635269975-59693e0cd156?q=80&w=2070&auto=format&fit=crop",
      why: "Shorter master's programs (1 year) and the Graduate Route visa allowing 2 years of post-study work.",
      popular: "Law, Arts, Business Administration, Medicine",
      visa: "Student Route (Tier 4), Graduate Route"
    },
    {
      name: "Australia",
      flag: "🇦🇺",
      img: "https://images.unsplash.com/photo-1523482580672-f109ba8cb9be?q=80&w=2130&auto=format&fit=crop",
      why: "Excellent climate, high minimum wage, and generous post-study work rights (up to 4-6 years for certain degrees).",
      popular: "Accounting, Information Tech, Education, Engineering",
      visa: "Subclass 500, Subclass 485"
    },
    {
      name: "Germany",
      flag: "🇩🇪",
      img: "https://images.unsplash.com/photo-1467269204594-9661b134dd2b?q=80&w=2070&auto=format&fit=crop",
      why: "Zero or extremely low tuition fees at public universities and a massive shortage of skilled technical workers.",
      popular: "Mechanical Engineering, Automotive, Data Science",
      visa: "Student Visa, EU Blue Card"
    },
    {
      name: "Ireland",
      flag: "🇮🇪",
      img: "https://images.unsplash.com/photo-1590089415225-401ed6f9db8e?q=80&w=2062&auto=format&fit=crop",
      why: "The 'Silicon Valley of Europe', hosting EMEA HQs for Google, Meta, and Apple. English speaking and highly safe.",
      popular: "Tech, Pharmaceuticals, Digital Marketing",
      visa: "Stamp 2, Stamp 1G"
    },
    {
      name: "Netherlands",
      flag: "🇳🇱",
      img: "https://images.unsplash.com/photo-1512470876302-972faa2aa9a4?q=80&w=2070&auto=format&fit=crop",
      why: "Pioneers in innovative education with highly interactive, English-taught programs. Excellent central European location.",
      popular: "Architecture, Environmental Science, Business",
      visa: "MVV / VVR, Search Year Visa"
    },
    {
      name: "Malta",
      flag: "🇲🇹",
      img: "https://images.unsplash.com/photo-1514222709107-a180c68d72b4?q=80&w=2049&auto=format&fit=crop",
      why: "Affordable Mediterranean lifestyle, English as an official language, and a booming tech and iGaming sector.",
      popular: "Tourism, IT, Financial Services",
      visa: "National Student Visa"
    }
  ];

  return (
    <>
      <Seo title="Study & Work Abroad Destinations | AllSchoolUSA" />
      {/* countries page hero map abstract */}
      <PageHero 
        title="Destinations We Serve" 
        breadcrumb="Countries"
        image="https://images.unsplash.com/photo-1524661135-423995f22d0b?q=80&w=2074&auto=format&fit=crop"
      />

      <Section bg="muted">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {destinations.map((country, idx) => (
            <div key={idx} className="bg-white rounded-3xl overflow-hidden shadow-lg border border-gray-100 flex flex-col sm:flex-row group">
              <div className="sm:w-2/5 h-64 sm:h-auto relative overflow-hidden">
                <img 
                  src={country.img} 
                  alt={country.name} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute top-4 left-4 text-4xl bg-white/20 backdrop-blur-md rounded-lg p-2 leading-none shadow-md">
                  {country.flag}
                </div>
              </div>
              <div className="p-8 sm:w-3/5 flex flex-col justify-between">
                <div>
                  <h2 className="text-2xl font-bold text-primary mb-4">{country.name}</h2>
                  <p className="text-sm text-muted-foreground mb-6 line-clamp-3">
                    {country.why}
                  </p>
                  
                  <div className="space-y-3 mb-6">
                    <div className="flex items-start gap-3 text-sm">
                      <Briefcase className="text-accent shrink-0" size={18} />
                      <span className="text-gray-700"><strong className="text-primary block">Popular Fields:</strong> {country.popular}</span>
                    </div>
                    <div className="flex items-start gap-3 text-sm">
                      <MapPin className="text-accent shrink-0" size={18} />
                      <span className="text-gray-700"><strong className="text-primary block">Visa Pathway:</strong> {country.visa}</span>
                    </div>
                  </div>
                </div>
                
                <Link 
                  href="/contact"
                  className="w-full inline-flex items-center justify-center gap-2 bg-primary/5 text-primary border border-primary/20 hover:bg-primary hover:text-white px-4 py-3 rounded-xl font-bold transition-colors"
                >
                  Apply for {country.name} <ArrowRight size={16} />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </Section>
    </>
  );
}
