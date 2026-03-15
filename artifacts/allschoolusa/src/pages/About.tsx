import { Seo } from "@/components/Seo";
import { PageHero } from "@/components/PageHero";
import { Section, SectionHeader } from "@/components/Section";
import { Shield, Zap, Target, Globe2 } from "lucide-react";

export default function About() {
  return (
    <>
      <Seo title="About Us | AllSchoolUSA — 7+ Years of Trusted Global Education Consulting" />
      {/* about page hero campus building */}
      <PageHero 
        title="About AllSchoolUSA" 
        breadcrumb="About"
        image="https://images.unsplash.com/photo-1562774053-701939374585?q=80&w=2086&auto=format&fit=crop"
      />

      <Section>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
          <div>
            <SectionHeader 
              align="left"
              label="Our Story"
              title="Dedicated to Building Global Futures"
            />
            <div className="space-y-6 text-lg text-muted-foreground">
              <p>
                Founded over 7 years ago, AllSchoolUSA was born out of a simple observation: talented students and professionals were missing out on global opportunities simply because the application and visa processes were too complex to navigate alone.
              </p>
              <p>
                We set out to create an agency built on absolute transparency, genuine guidance, and a commitment to results. Today, we are proud to have successfully placed over 1,000 individuals in top institutions and organizations across North America, Europe, and Australia.
              </p>
              <p className="font-semibold text-primary">
                Our Mission: To dismantle the barriers to international education and mobility, empowering individuals to access world-class opportunities.
              </p>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <img src="https://images.unsplash.com/photo-1523240795612-9a054b0db644?q=80&w=600&auto=format&fit=crop" className="rounded-2xl shadow-lg w-full h-64 object-cover" alt="Students" />
            <img src="https://images.unsplash.com/photo-1541339907198-e08756dedf3f?q=80&w=600&auto=format&fit=crop" className="rounded-2xl shadow-lg w-full h-64 object-cover mt-8" alt="Graduation" />
          </div>
        </div>
      </Section>

      <Section bg="primary" className="text-white">
        <SectionHeader 
          label="What Drives Us"
          title="Our Core Values"
          subtitle="The principles that guide every application we process."
        />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {[
            { icon: Shield, title: "Integrity", desc: "No false promises. We only take on cases we believe we can win." },
            { icon: Zap, title: "Speed", desc: "Efficient processing to beat deadlines and secure early advantages." },
            { icon: Target, title: "Expertise", desc: "Deep knowledge of immigration laws and admission criteria." },
            { icon: Globe2, title: "Global Reach", desc: "A vast network of partner institutions across continents." }
          ].map((val, i) => {
            const Icon = val.icon;
            return (
              <div key={i} className="bg-white/5 border border-white/10 p-8 rounded-2xl text-center hover:bg-white/10 transition-colors">
                <Icon size={48} className="text-accent mx-auto mb-6" />
                <h3 className="text-xl font-bold mb-3">{val.title}</h3>
                <p className="text-gray-300">{val.desc}</p>
              </div>
            );
          })}
        </div>
      </Section>

      <Section bg="muted">
        <SectionHeader 
          label="Leadership"
          title="Meet The Team"
          subtitle="The experts working tirelessly behind the scenes for your success."
        />
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className="bg-white rounded-2xl overflow-hidden shadow-md group">
              <div className="h-64 overflow-hidden bg-gray-200">
                <img 
                  src={`https://images.unsplash.com/photo-15${i}73496359142-b8d87734a5a2?w=400&h=500&fit=crop`} 
                  alt="Team member" 
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110 opacity-80"
                />
              </div>
              <div className="p-6 text-center">
                <h4 className="font-bold text-lg text-primary">Senior Advisor</h4>
                <p className="text-sm text-accent font-semibold">Admissions & Visas</p>
              </div>
            </div>
          ))}
        </div>
      </Section>
    </>
  );
}
