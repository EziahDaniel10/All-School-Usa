import { Seo } from "@/components/Seo";
import { PageHero } from "@/components/PageHero";
import { Section, SectionHeader } from "@/components/Section";
import { Link } from "wouter";
import { ArrowRight, CheckCircle2, GraduationCap, IdCard, Briefcase } from "lucide-react";
import { useState } from "react";

export default function Services() {
  const [activeTab, setActiveTab] = useState<"education" | "visa" | "career">("education");

  return (
    <>
      <Seo title="Our Services | AllSchoolUSA — Admissions, Visa, Immigration & Career Placement" />
      {/* services page hero library */}
      <PageHero 
        title="Our Services" 
        breadcrumb="Services"
        image="https://images.unsplash.com/photo-1521587760476-6c12a4b040da?q=80&w=2070&auto=format&fit=crop"
      />

      <Section>
        <div className="max-w-3xl mx-auto text-center mb-16">
          <p className="text-xl text-muted-foreground leading-relaxed">
            We provide a holistic ecosystem of services designed to take you from your home country to your dream destination seamlessly. Choose a category below to explore our specific offerings.
          </p>
        </div>

        {/* Custom Tabs */}
        <div className="flex flex-wrap justify-center gap-4 mb-16">
          <button 
            onClick={() => setActiveTab("education")}
            className={`flex items-center gap-2 px-6 py-4 rounded-xl font-bold transition-all ${activeTab === 'education' ? 'bg-primary text-white shadow-lg' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'}`}
          >
            <GraduationCap size={20} /> Education Admissions
          </button>
          <button 
            onClick={() => setActiveTab("visa")}
            className={`flex items-center gap-2 px-6 py-4 rounded-xl font-bold transition-all ${activeTab === 'visa' ? 'bg-primary text-white shadow-lg' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'}`}
          >
            <IdCard size={20} /> Visa & Immigration
          </button>
          <button 
            onClick={() => setActiveTab("career")}
            className={`flex items-center gap-2 px-6 py-4 rounded-xl font-bold transition-all ${activeTab === 'career' ? 'bg-primary text-white shadow-lg' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'}`}
          >
            <Briefcase size={20} /> Career & Placement
          </button>
        </div>

        {/* Tab Content */}
        <div className="bg-white border border-gray-100 shadow-xl rounded-3xl p-8 md:p-12">
          
          {activeTab === "education" && (
            <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
              <SectionHeader align="left" title="Education Admissions" subtitle="Securing your spot in world-class institutions." />
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-8">
                {[
                  "Undergraduate (Bachelor's) Admissions",
                  "Postgraduate (Master's) Programs",
                  "Doctoral (Ph.D.) Research Placement",
                  "Primary & Secondary Boarding Schools",
                  "Diploma & Vocational Courses",
                  "Language Schools (ESL)",
                  "Statement of Purpose (SOP) Editing",
                  "Scholarship Application Assistance"
                ].map((item, i) => (
                  <div key={i} className="flex gap-4">
                    <CheckCircle2 className="text-accent shrink-0 mt-1" size={24} />
                    <span className="text-lg font-medium">{item}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === "visa" && (
            <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
              <SectionHeader align="left" title="Visa & Immigration" subtitle="Navigating complex legal pathways for you." />
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-8">
                {[
                  "Student Visa Processing (F1, Tier 4, Subclass 500)",
                  "Work Visas & Permits",
                  "Dependent & Family Visas",
                  "Tourist & Visitor Visas",
                  "Permanent Residency Consultations",
                  "Visa Interview Preparation & Mocks",
                  "Proof of Funds Guidance",
                  "Refusal Appeals & Re-applications"
                ].map((item, i) => (
                  <div key={i} className="flex gap-4">
                    <CheckCircle2 className="text-accent shrink-0 mt-1" size={24} />
                    <span className="text-lg font-medium">{item}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === "career" && (
            <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
              <SectionHeader align="left" title="Career & Placement" subtitle="Building your professional life abroad." />
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-8">
                {[
                  "Job Search & Placement Support",
                  "International CV & Cover Letter Writing",
                  "LinkedIn Profile Optimization",
                  "Interview Coaching for Foreign Markets",
                  "Credential Evaluation Assistance",
                  "Professional Licensing Guidance",
                  "Post-Study Work Route Planning",
                  "Corporate Internship Placements"
                ].map((item, i) => (
                  <div key={i} className="flex gap-4">
                    <CheckCircle2 className="text-accent shrink-0 mt-1" size={24} />
                    <span className="text-lg font-medium">{item}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          <div className="mt-12 pt-12 border-t border-gray-100 text-center">
            <Link 
              href="/contact"
              className="inline-flex items-center justify-center gap-2 bg-primary text-white px-8 py-4 rounded-xl font-bold hover:bg-primary/90 transition-all duration-300 shadow-lg"
            >
              Enquire About Our Services <ArrowRight size={20} />
            </Link>
          </div>
        </div>
      </Section>
    </>
  );
}
