import { motion } from "framer-motion";
import { Waves, Mail, Phone, MapPin } from "lucide-react";

const Footer = () => {
  return (
    <footer className="relative bg-midnight overflow-hidden">
      {/* Wave Divider */}
      <div className="absolute top-0 left-0 right-0 h-20 overflow-hidden">
        <svg
          viewBox="0 0 1200 120"
          preserveAspectRatio="none"
          className="w-full h-full wave-animation"
        >
          <path
            d="M0,0 C300,80 600,80 900,0 L900,120 L0,120 Z"
            fill="hsl(194, 100%, 25%)"
          />
        </svg>
      </div>

      <div className="container mx-auto px-4 pt-32 pb-8 relative z-10">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Company Info */}
          <div>
            <motion.div
              whileHover={{ scale: 1.05 }}
              className="flex items-center gap-2 mb-4"
            >
              <Waves className="w-8 h-8 text-aqua-glow" />
              <span className="text-xl font-bold text-pearl">Shells & Scales</span>
            </motion.div>
            <p className="text-muted-foreground mb-4">
              Delivering Freshness from Sea to Shore
            </p>
            <p className="text-sm text-muted-foreground">
              Premium seafood export company specializing in frozen shrimps and marine products.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-pearl font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              {["Home", "About", "Products", "Why Us", "Contact"].map((item) => (
                <li key={item}>
                  <a
                    href={`#${item.toLowerCase().replace(" ", "-")}`}
                    className="text-muted-foreground hover:text-aqua-glow transition-colors"
                  >
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Products */}
          <div>
            <h3 className="text-pearl font-semibold mb-4">Our Products</h3>
            <ul className="space-y-2 text-sm">
              <li className="text-muted-foreground">Vannamei Shrimps</li>
              <li className="text-muted-foreground">PD & PDTO</li>
              <li className="text-muted-foreground">PUD Shrimps</li>
              <li className="text-muted-foreground">Deep Sea Shrimps</li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-pearl font-semibold mb-4">Contact Us</h3>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start gap-2">
                <Mail className="w-4 h-4 text-aqua-glow mt-0.5 flex-shrink-0" />
                <a
                  href="mailto:shellsandscalesexports@gmail.com"
                  className="text-muted-foreground hover:text-aqua-glow transition-colors"
                >
                  shellsandscalesexports@gmail.com
                </a>
              </li>
              <li className="flex items-start gap-2">
                <Phone className="w-4 h-4 text-aqua-glow mt-0.5 flex-shrink-0" />
                <a
                  href="tel:+918129006425"
                  className="text-muted-foreground hover:text-aqua-glow transition-colors"
                >
                  +91 8129006425
                </a>
              </li>
              <li className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-aqua-glow mt-0.5 flex-shrink-0" />
                <span className="text-muted-foreground">
                  Kappalandimukk, Mattancherry - 682002
                </span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-aqua-glow/20 pt-8 text-center">
          <p className="text-muted-foreground text-sm">
            © {new Date().getFullYear()} Shells & Scales Exports. All rights reserved.
          </p>
          <p className="text-muted-foreground text-xs mt-2">
            Excellence • Quality • Sustainability
          </p>
        </div>
      </div>

      {/* Floating Decoration */}
      <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-aqua-glow via-coral to-aqua-glow opacity-50" />
    </footer>
  );
};

export default Footer;
