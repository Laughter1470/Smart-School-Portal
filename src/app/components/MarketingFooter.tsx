import { Link } from "react-router";
import { GraduationCap, Mail, Phone, MapPin, Facebook, Twitter, Instagram, Linkedin } from "lucide-react";

export function MarketingFooter() {
  return (
    <footer className="bg-gradient-to-br from-[#2A4F6E] to-[#1a3347] text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* About Section */}
          <div>
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 bg-gradient-to-br from-[#FF9800] to-[#F57C00] rounded-full flex items-center justify-center">
                <GraduationCap className="w-7 h-7 text-white" />
              </div>
              <div>
                <div className="text-lg">Bright Future School</div>
                <div className="text-xs text-[#4CAF50]">Excellence in Education</div>
              </div>
            </div>
            <p className="text-white/80 mb-4">
              Empowering students to achieve their dreams through quality education, 
              innovative teaching, and a nurturing environment.
            </p>
            <div className="flex gap-3">
              <a href="https://glamourhub.beauty/" className="w-10 h-10 bg-white/10 hover:bg-[#FF9800] rounded-full flex items-center justify-center transition-colors">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="https://glamourhub.beauty/" className="w-10 h-10 bg-white/10 hover:bg-[#FF9800] rounded-full flex items-center justify-center transition-colors">
                <Twitter className="w-5 h-5" />
              </a>
              <a href="https://glamourhub.beauty/" className="w-10 h-10 bg-white/10 hover:bg-[#FF9800] rounded-full flex items-center justify-center transition-colors">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="https://glamourhub.beauty/" className="w-10 h-10 bg-white/10 hover:bg-[#FF9800] rounded-full flex items-center justify-center transition-colors">
                <Linkedin className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-xl mb-6">Quick Links</h3>
            <ul className="space-y-3">
              <li>
                <Link to="/" className="text-white/80 hover:text-[#FF9800] transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/about" className="text-white/80 hover:text-[#FF9800] transition-colors">
                  About & Events
                </Link>
              </li>
              <li>
                <Link to="/gallery" className="text-white/80 hover:text-[#FF9800] transition-colors">
                  Gallery
                </Link>
              </li>
              <li>
                <Link to="/hygiene" className="text-white/80 hover:text-[#FF9800] transition-colors">
                  Hygiene Standards
                </Link>
              </li>
              <li>
                <Link to="/login" className="text-white/80 hover:text-[#FF9800] transition-colors">
                  Smart Portal Login
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-xl mb-6">Contact Us</h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 mt-1 text-[#4CAF50] flex-shrink-0" />
                <span className="text-white/80">
                 Holy Trinity Catholic Church,<br />
                  Maitama, Abuja, Nigeria.
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-[#4CAF50] flex-shrink-0" />
                <a href="tel:+1234567890" className="text-white/80 hover:text-[#FF9800] transition-colors">
                  +234 (070)35118531
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-[#4CAF50] flex-shrink-0" />
                <a href="mailto:info@brightfutureschool.edu" className="text-white/80 hover:text-[#FF9800] transition-colors">
                  fidelisemma1470@gmail.com
                </a>
              </li>
            </ul>
          </div>

          {/* School Hours */}
          <div>
            <h3 className="text-xl mb-6">School Hours</h3>
            <ul className="space-y-3 text-white/80">
              <li>
                <div className="text-white">Monday - Friday</div>
                <div>8:00 AM - 3:30 PM</div>
              </li>
              <li>
                <div className="text-white">Office Hours</div>
                <div>7:30 AM - 5:00 PM</div>
              </li>
              <li>
                <div className="text-white">Saturday</div>
                <div>By Appointment</div>
              </li>
              <li>
                <div className="text-white">Sunday</div>
                <div>Closed</div>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-white/10 mt-12 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="text-white/60 text-sm">
              © {new Date().getFullYear()} Bright Future School. All rights reserved.
            </div>
            <div className="flex gap-6 text-sm">
              <a href="#" className="text-white/60 hover:text-[#FF9800] transition-colors">
                Privacy Policy
              </a>
              <a href="#" className="text-white/60 hover:text-[#FF9800] transition-colors">
                Terms of Service
              </a>
              <a href="#" className="text-white/60 hover:text-[#FF9800] transition-colors">
                Cookie Policy
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
