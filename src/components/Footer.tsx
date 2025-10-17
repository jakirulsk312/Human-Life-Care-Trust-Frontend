import {  Mail, Phone, MapPin, Facebook,  Youtube } from "lucide-react";
import { Link } from "react-router-dom";

const socialLinks = [
  { name: "Facebook", href: "https://www.facebook.com/humanlifecarecharitabletrust", icon: Facebook },
  { name: "Youtube", href: "https://youtube.com/@humanlifecarengo", icon:Youtube },
];

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white">
      <div className="mx-auto max-w-7xl px-6 py-12 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-12">
          {/* Logo & Contact */}
          <div className="lg:col-span-1 space-y-4">
            <div className="flex items-center space-x-3 mb-2">
              <img
                src="/logo.jpeg"
                alt="Human Life Care Logo"
                className="h-12 w-12 object-contain"
              />
              <div className="flex flex-col">
                <span className="text-xl font-bold">Human Life Care</span>
                <span className="text-sm text-gray-300">Charitable Trust</span>
              </div>
            </div>

            <p className="text-gray-300 max-w-xs">
              Serving humanity with love, care, and respect, bridging gaps in healthcare, education, and social service.
            </p>
            <div className="space-y-2 text-sm">
              <div className="flex items-center space-x-2">
                <Phone className="h-4 w-4 text-warm-orange" />
                <span>+91 7076248777</span>
              </div>
              <div className="flex items-center space-x-2">
                <Mail className="h-4 w-4 text-warm-orange" />
                <span>humanlifecarect777@gmail.com</span>
              </div>
              <div className="flex items-center space-x-2">
                <MapPin className="h-4 w-4 text-warm-orange" />
                <span>Panchudanga, P.O. Adra, Dist.- Purulia, West Bengal, PIN-723121, India</span>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 lg:col-span-2">

            <div>
              {/* <h3 className="text-sm font-semibold mb-4">Quick Links</h3> */}
              <h3 className="text-sm font-semibold mb-4"></h3>  
              <ul className="space-y-2">               
                <li><Link to="/" className="text-gray-300 hover:text-warm-orange transition-colors">Home</Link></li>
                 <li><Link to="/about" className="text-gray-300 hover:text-warm-orange transition-colors">About Us</Link></li>
                <li><Link to="/mission" className="text-gray-300 hover:text-warm-orange transition-colors">Our Mission</Link></li>
                <li><Link to="/vision" className="text-gray-300 hover:text-warm-orange transition-colors">Our Vision</Link></li>
                          
              </ul>
            </div>           
            <div>
              <h3 className="text-sm font-semibold mb-4"></h3>
              <ul className="space-y-2">
                 <li><Link to="/projects" className="text-gray-300 hover:text-warm-orange transition-colors">Projects</Link></li> 
                 <li><Link to="/photo" className="text-gray-300 hover:text-warm-orange transition-colors">Photo</Link></li>
                <li><Link to="/video" className="text-gray-300 hover:text-warm-orange transition-colors">Video</Link></li>
                <li><Link to="/certificate" className="text-gray-300 hover:text-warm-orange transition-colors">Certificate</Link></li>
                <li><Link to="/pressreleased" className="text-gray-300 hover:text-warm-orange transition-colors">Press Release</Link></li>
              </ul>
            </div>            
            <div>
              <h3 className="text-sm font-semibold mb-4"></h3>
              <ul className="space-y-2">
                <li><Link to="/members" className="text-gray-300 hover:text-warm-orange transition-colors">Board of Trustees</Link></li>
                <li><Link to="/events" className="text-gray-300 hover:text-warm-orange transition-colors">Events</Link></li>
                 <li><Link to="/donate" className="text-gray-300 hover:text-warm-orange transition-colors">donate</Link></li>
                 <li><Link to="/contact" className="text-gray-300 hover:text-warm-orange transition-colors">Contact</Link></li>
              </ul>
            </div>
          </div>

          {/* Social Links */}
          <div className="mt-8 lg:mt-0 flex flex-col items-start space-y-4">
            <h3 className="text-sm font-semibold mb-2">Follow Us</h3>
            <div className="flex space-x-4">
              {socialLinks.map((social) => (
                <a
                  key={social.name}
                  href={social.href}
                  className="text-gray-300 hover:text-warm-orange transition-colors"
                  aria-label={social.name}
                >
                  <social.icon className="h-5 w-5" />
                </a>
              ))}
            </div>
            <div className="text-xs text-gray-400 mt-4 space-y-1">
              <p>Beneficiaries: 3,000+ across different sectors</p>
              <p>Registered NGO in West Bengal, India</p>
            </div>
          </div>
        </div>
      </div>

      <div className="border-t border-gray-700 mt-8">
        <div className="mx-auto max-w-7xl px-6 py-4 lg:px-8 flex flex-col sm:flex-row items-center justify-between">
          <p className="text-center sm:text-left text-sm sm:text-base text-gray-400 mb-2 sm:mb-0">
            © 2025 Human Life Care Charitable Trust. All rights reserved.
          </p>
          <p className="text-center sm:text-right text-sm sm:text-base text-gray-300">
          Designed & Developed by{" "}
            <a
              href="https://www.hostlite.in/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-500 hover:text-blue-700 transition-colors font-medium"
            >
              HostLite.in
            </a>
          </p>
        </div>
      </div>

    </footer>
  );
}
