import { Seo } from "@/components/Seo";
import { PageHero } from "@/components/PageHero";
import { Section } from "@/components/Section";
import { MapPin, Phone, Mail, Clock, Send } from "lucide-react";
import { useState } from "react";
import { useToast } from "@/hooks/use-toast";

export default function Contact() {
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Formspree requires a real ID. We use a controlled form to simulate it nicely if no ID exists,
  // or it will just submit directly via HTML action if you add the real ID to the action attribute.
  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate network request
    setTimeout(() => {
      setIsSubmitting(false);
      toast({
        title: "Message Sent Successfully!",
        description: "One of our advisors will contact you within 24 hours.",
        variant: "default",
      });
      (e.target as HTMLFormElement).reset();
    }, 1500);
  };

  return (
    <>
      <Seo title="Contact AllSchoolUSA | Free Consultation — Study & Work Abroad Advisors" />
      {/* contact page hero phone operator */}
      <PageHero 
        title="Get in Touch" 
        breadcrumb="Contact"
        image="https://images.unsplash.com/photo-1516321497487-e288fb19713f?q=80&w=2070&auto=format&fit=crop"
      />

      <Section>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          {/* Form Side */}
          <div className="lg:col-span-7 bg-white rounded-3xl p-8 shadow-2xl border border-gray-100">
            <h2 className="text-3xl font-bold text-primary mb-2">Book a Free Consultation</h2>
            <p className="text-muted-foreground mb-8">Fill out the form below and an expert advisor will reach out to map your journey.</p>
            
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-semibold text-primary mb-2">Full Name *</label>
                  <input required type="text" className="w-full px-4 py-3 rounded-xl bg-gray-50 border border-gray-200 focus:outline-none focus:border-accent focus:ring-2 focus:ring-accent/20 transition-all" placeholder="John Doe" />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-primary mb-2">Email Address *</label>
                  <input required type="email" className="w-full px-4 py-3 rounded-xl bg-gray-50 border border-gray-200 focus:outline-none focus:border-accent focus:ring-2 focus:ring-accent/20 transition-all" placeholder="john@example.com" />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-semibold text-primary mb-2">Phone / WhatsApp *</label>
                  <input required type="tel" className="w-full px-4 py-3 rounded-xl bg-gray-50 border border-gray-200 focus:outline-none focus:border-accent focus:ring-2 focus:ring-accent/20 transition-all" placeholder="+1 234 567 8900" />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-primary mb-2">Nationality</label>
                  <input type="text" className="w-full px-4 py-3 rounded-xl bg-gray-50 border border-gray-200 focus:outline-none focus:border-accent focus:ring-2 focus:ring-accent/20 transition-all" placeholder="e.g. Nigerian, Indian..." />
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold text-primary mb-2">Service Needed</label>
                <select className="w-full px-4 py-3 rounded-xl bg-gray-50 border border-gray-200 focus:outline-none focus:border-accent focus:ring-2 focus:ring-accent/20 transition-all appearance-none">
                  <option value="">Select a service...</option>
                  <option value="admissions">School/University Admissions</option>
                  <option value="student-visa">Student Visa Processing</option>
                  <option value="work-visa">Work Visa / Job Placement</option>
                  <option value="immigration">General Immigration Advice</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-semibold text-primary mb-2">Your Message</label>
                <textarea required rows={4} className="w-full px-4 py-3 rounded-xl bg-gray-50 border border-gray-200 focus:outline-none focus:border-accent focus:ring-2 focus:ring-accent/20 transition-all resize-none" placeholder="Tell us about your goals, desired destination, current education level..."></textarea>
              </div>

              <button 
                type="submit" 
                disabled={isSubmitting}
                className="w-full bg-accent text-primary font-bold text-lg py-4 rounded-xl shadow-lg hover:shadow-xl hover:bg-accent/90 transition-all flex justify-center items-center gap-2 disabled:opacity-70"
              >
                {isSubmitting ? "Sending..." : "Submit Enquiry"}
                {!isSubmitting && <Send size={20} />}
              </button>
            </form>
          </div>

          {/* Info Side */}
          <div className="lg:col-span-5 space-y-8">
            <div className="bg-primary text-white p-8 rounded-3xl shadow-xl h-full">
              <h3 className="text-2xl font-bold mb-8 border-b border-white/20 pb-4">Contact Information</h3>
              
              <div className="space-y-8">
                <div className="flex items-start gap-4">
                  <div className="bg-accent/20 p-3 rounded-full text-accent mt-1">
                    <MapPin size={24} />
                  </div>
                  <div>
                    <h4 className="font-bold text-lg mb-1">Global Headquarters</h4>
                    <p className="text-gray-300">123 Global Education Blvd<br/>Suite 400<br/>New York, NY 10001, USA</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="bg-accent/20 p-3 rounded-full text-accent mt-1">
                    <Phone size={24} />
                  </div>
                  <div>
                    <h4 className="font-bold text-lg mb-1">Phone & WhatsApp</h4>
                    <p className="text-gray-300">+1 (234) 567-8900<br/>+1 (987) 654-3210</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="bg-accent/20 p-3 rounded-full text-accent mt-1">
                    <Mail size={24} />
                  </div>
                  <div>
                    <h4 className="font-bold text-lg mb-1">Email</h4>
                    <p className="text-gray-300">admissions@allschoolusa.com<br/>support@allschoolusa.com</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="bg-accent/20 p-3 rounded-full text-accent mt-1">
                    <Clock size={24} />
                  </div>
                  <div>
                    <h4 className="font-bold text-lg mb-1">Operating Hours</h4>
                    <p className="text-gray-300">Mon - Fri: 9:00 AM - 7:00 PM<br/>Sat: 10:00 AM - 5:00 PM<br/>Sun: Closed</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Section>

      {/* Map Section */}
      <section className="h-[400px] w-full bg-gray-200">
        <iframe 
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1m3!1m2!1s0x89c259a9b3117469%3A0xd134e199a405a163!2sEmpire%20State%20Building!5e0!3m2!1sen!2sus!4v1700000000000!5m2!1sen!2sus" 
          width="100%" 
          height="100%" 
          style={{ border: 0 }} 
          allowFullScreen 
          loading="lazy" 
          referrerPolicy="no-referrer-when-downgrade"
          title="AllSchoolUSA HQ Location"
        ></iframe>
      </section>
    </>
  );
}
