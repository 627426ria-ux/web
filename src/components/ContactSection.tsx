import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { Mail, Phone, MapPin, Send } from "lucide-react";
import { useState } from "react";

const ContactSection = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission
    console.log("Form submitted:", formData);
  };

  const contactInfo = [
    {
      icon: Mail,
      label: "Email",
      value: "shellsandscalesexports@gmail.com",
      link: "mailto:shellsandscalesexports@gmail.com",
    },
    {
      icon: Phone,
      label: "Phone",
      value: "+91 8129006425",
      link: "tel:+918129006425",
    },
    {
      icon: MapPin,
      label: "Location",
      value: "6/278 A, Near Sannidhi Building, Kappalandimukk, Mattancherry - 682002",
      link: "https://maps.google.com/?q=Kappalandimukk,Mattancherry,682002",
    },
  ];

  return (
    <section id="contact" className="relative py-24 md:py-32 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-midnight via-ocean-deep to-ocean-primary" />

      <div className="container mx-auto px-4 relative z-10" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
            <span className="text-gradient">Get in Touch</span>
          </h2>
          <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto">
            Ready to order or have questions? We're here to help you with premium seafood solutions
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="space-y-8"
          >
            <div>
              <h3 className="text-3xl font-bold text-pearl mb-6">Let's Connect</h3>
              <p className="text-muted-foreground text-lg mb-8">
                Whether you're looking for a quote, product information, or partnership opportunities, 
                we're just a message away.
              </p>
            </div>

            {contactInfo.map((info, index) => {
              const Icon = info.icon;
              return (
                <motion.a
                  key={info.label}
                  href={info.link}
                  target={info.label === "Location" ? "_blank" : undefined}
                  rel={info.label === "Location" ? "noopener noreferrer" : undefined}
                  initial={{ opacity: 0, x: -30 }}
                  animate={inView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.6, delay: 0.4 + index * 0.1 }}
                  whileHover={{ x: 10, scale: 1.02 }}
                  className="flex items-start gap-4 p-6 bg-card/50 backdrop-blur-sm rounded-2xl border border-aqua-glow/20 hover:border-aqua-glow/50 hover:shadow-[0_0_30px_rgba(0,255,255,0.2)] transition-all group"
                >
                  <div className="bg-gradient-to-br from-aqua-glow/20 to-ocean-medium/20 p-3 rounded-xl group-hover:scale-110 transition-transform">
                    <Icon className="w-6 h-6 text-aqua-glow" />
                  </div>
                  <div>
                    <p className="text-sm text-ocean-light font-semibold mb-1">{info.label}</p>
                    <p className="text-pearl group-hover:text-aqua-glow transition-colors">
                      {info.value}
                    </p>
                  </div>
                </motion.a>
              );
            })}
          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="relative"
          >
            <div className="absolute -inset-1 bg-gradient-to-r from-aqua-glow to-coral rounded-3xl blur opacity-20" />
            
            <form
              onSubmit={handleSubmit}
              className="relative bg-card/80 backdrop-blur-md border border-aqua-glow/30 rounded-3xl p-8 space-y-6"
            >
              <div>
                <label htmlFor="name" className="block text-pearl mb-2 font-medium">
                  Your Name
                </label>
                <input
                  type="text"
                  id="name"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  required
                  className="w-full px-4 py-3 bg-ocean-deep/50 border border-aqua-glow/20 rounded-xl text-pearl placeholder-muted-foreground focus:border-aqua-glow focus:ring-2 focus:ring-aqua-glow/20 transition-all outline-none"
                  placeholder="John Doe"
                />
              </div>

              <div>
                <label htmlFor="email" className="block text-pearl mb-2 font-medium">
                  Email Address
                </label>
                <input
                  type="email"
                  id="email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  required
                  className="w-full px-4 py-3 bg-ocean-deep/50 border border-aqua-glow/20 rounded-xl text-pearl placeholder-muted-foreground focus:border-aqua-glow focus:ring-2 focus:ring-aqua-glow/20 transition-all outline-none"
                  placeholder="john@example.com"
                />
              </div>

              <div>
                <label htmlFor="phone" className="block text-pearl mb-2 font-medium">
                  Phone Number
                </label>
                <input
                  type="tel"
                  id="phone"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  className="w-full px-4 py-3 bg-ocean-deep/50 border border-aqua-glow/20 rounded-xl text-pearl placeholder-muted-foreground focus:border-aqua-glow focus:ring-2 focus:ring-aqua-glow/20 transition-all outline-none"
                  placeholder="+91 XXXXXXXXXX"
                />
              </div>

              <div>
                <label htmlFor="message" className="block text-pearl mb-2 font-medium">
                  Message
                </label>
                <textarea
                  id="message"
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  required
                  rows={4}
                  className="w-full px-4 py-3 bg-ocean-deep/50 border border-aqua-glow/20 rounded-xl text-pearl placeholder-muted-foreground focus:border-aqua-glow focus:ring-2 focus:ring-aqua-glow/20 transition-all outline-none resize-none"
                  placeholder="Tell us about your requirements..."
                />
              </div>

              <motion.button
                type="submit"
                whileHover={{ scale: 1.02, boxShadow: "0 0 40px rgba(0,255,255,0.5)" }}
                whileTap={{ scale: 0.98 }}
                className="w-full px-8 py-4 bg-gradient-to-r from-aqua-glow to-ocean-medium rounded-xl font-semibold text-lg shadow-xl flex items-center justify-center gap-2 group"
              >
                Send Message
                <Send className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </motion.button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
