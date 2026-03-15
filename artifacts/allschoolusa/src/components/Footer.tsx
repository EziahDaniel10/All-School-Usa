import { Link } from "wouter";
import { Globe, Facebook, Instagram, Linkedin, MessageCircle, Youtube, MapPin, Phone, Mail, ArrowRight } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-primary text-primary-foreground pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          
          {/* Column 1: Brand */}
          <div className="space-y-6">
            <Link href="/" className="flex items-center gap-2 inline-block">
              <div className="bg-accent text-primary p-2 rounded-lg">
                <Globe size={28} />
              </div>
              <span className="font-bold text-2xl tracking-tight text-white">
                AllSchool<span className="text-accent">USA</span>
              </span>
            </Link>
            <p className="text-gray-300 text-sm leading-relaxed">
              Your Trusted Partner in Global Education & Immigration. We help students and professionals build successful futures abroad through expert guidance and genuine support.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-accent hover:text-primary transition-colors duration-300">
                <Facebook size={18} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-accent hover:text-primary transition-colors duration-300">
                <Instagram size={18} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-accent hover:text-primary transition-colors duration-300">
                <Linkedin size={18} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-accent hover:text-primary transition-colors duration-300">
                <Youtube size={18} />
              </a>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div>
            <h3 className="text-lg font-bold text-white mb-6 border-b-2 border-accent inline-block pb-1">Quick Links</h3>
            <ul className="space-y-3">
              {[
                { name: "Home", path: "/" },
                { name: "About Us", path: "/about" },
                { name: "Our Services", path: "/services" },
                { name: "Destinations", path: "/countries" },
                { name: "Contact Us", path: "/contact" },
                { name: "Privacy Policy", path: "#" },
              ].map((link) => (
                <li key={link.name}>
                  <Link href={link.path} className="text-gray-300 hover:text-accent transition-colors flex items-center gap-2 text-sm group">
                    <ArrowRight size={14} className="text-accent opacity-0 -ml-4 group-hover:opacity-100 group-hover:ml-0 transition-all" />
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Services */}
          <div>
            <h3 className="text-lg font-bold text-white mb-6 border-b-2 border-accent inline-block pb-1">Our Services</h3>
            <ul className="space-y-3">
              {[
                "School & University Admissions",
                "Student Visa Processing",
                "Work Visa & Job Placement",
                "Immigration Consulting",
                "Career Pathway Counselling",
                "Pre-Departure Support"
              ].map((service) => (
                <li key={service}>
                  <Link href="/services" className="text-gray-300 hover:text-accent transition-colors flex items-center gap-2 text-sm">
                    {service}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Contact & Newsletter */}
          <div className="space-y-6">
            <h3 className="text-lg font-bold text-white border-b-2 border-accent inline-block pb-1">Contact Info</h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3 text-sm text-gray-300">
                <MapPin size={18} className="text-accent shrink-0 mt-0.5" />
                <span>123 Global Education Blvd, Suite 400<br/>New York, NY 10001, USA</span>
              </li>
              <li className="flex items-center gap-3 text-sm text-gray-300">
                <Phone size={18} className="text-accent shrink-0" />
                <span>+1 (234) 567-8900</span>
              </li>
              <li className="flex items-center gap-3 text-sm text-gray-300">
                <Mail size={18} className="text-accent shrink-0" />
                <span>admissions@allschoolusa.com</span>
              </li>
            </ul>

            <div className="pt-4">
              <h4 className="text-sm font-bold mb-3">Subscribe to our Newsletter</h4>
              <form className="flex gap-2" onSubmit={(e) => e.preventDefault()}>
                <input 
                  type="email" 
                  placeholder="Email Address" 
                  className="bg-white/10 border border-white/20 rounded-lg px-4 py-2 text-sm w-full focus:outline-none focus:border-accent text-white placeholder:text-gray-400"
                />
                <button type="submit" className="bg-accent text-primary px-4 py-2 rounded-lg font-bold hover:bg-accent/90 transition-colors">
                  Go
                </button>
              </form>
            </div>
          </div>

        </div>

        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-gray-400">
          <p>&copy; {new Date().getFullYear()} AllSchoolUSA. All rights reserved.</p>
          <div className="flex gap-4">
            <span>Opening Hours: Mon-Fri 9am-7pm | Sat 10am-5pm</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
