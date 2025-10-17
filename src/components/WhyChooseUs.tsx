import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { Leaf, Snowflake, BadgeCheck, DollarSign, Globe, TrendingUp } from "lucide-react";
import shipping from "@/assets/shipping.jpg";

const WhyChooseUs = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const benefits = [
    {
      icon: Leaf,
      title: "Sustainable Sourcing",
      description: "Ethically sourced from trusted suppliers committed to environmental responsibility",
    },
    {
      icon: Snowflake,
      title: "Cold Chain Integrity",
      description: "Unbroken temperature control from sea to shipment, ensuring peak freshness",
    },
    {
      icon: BadgeCheck,
      title: "Multi-Level Quality Control",
      description: "Rigorous inspection at every stage to guarantee premium standards",
    },
    {
      icon: DollarSign,
      title: "Competitive Pricing",
      description: "Best value without compromising on quality, flexible quantity options",
    },
    {
      icon: Globe,
      title: "Global Logistics",
      description: "Reliable worldwide shipping with full export support and documentation",
    },
    {
      icon: TrendingUp,
      title: "Consistent Excellence",
      description: "Track record of timely delivery and customer satisfaction across continents",
    },
  ];

  return (
    <section id="why-us" className="relative py-24 md:py-32 overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <div 
          className="absolute inset-0 bg-cover bg-center opacity-20"
          style={{ backgroundImage: `url(${shipping})` }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-ocean-primary via-ocean-deep to-midnight" />
      </div>

      {/* Wave Divider Top */}
      <div className="absolute top-0 left-0 right-0 h-24 overflow-hidden">
        <svg
          viewBox="0 0 1200 120"
          preserveAspectRatio="none"
          className="w-full h-full wave-animation"
        >
          <path
            d="M0,0 C300,80 600,80 900,0 L900,120 L0,120 Z"
            fill="hsl(194, 100%, 8%)"
          />
        </svg>
      </div>

      <div className="container mx-auto px-4 relative z-10" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
            <span className="text-gradient">Why Choose Us</span>
          </h2>
          <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto">
            Trusted by international clients for our commitment to quality, sustainability, and reliable service
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {benefits.map((benefit, index) => {
            const Icon = benefit.icon;
            return (
              <motion.div
                key={benefit.title}
                initial={{ opacity: 0, y: 50 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                whileHover={{ y: -10, scale: 1.03 }}
                className="group relative"
              >
                <div className="absolute -inset-0.5 bg-gradient-to-br from-aqua-glow via-ocean-medium to-coral rounded-2xl opacity-20 group-hover:opacity-40 blur transition duration-500" />
                
                <div className="relative bg-card/70 backdrop-blur-md border border-aqua-glow/30 rounded-2xl p-8 h-full hover:shadow-[0_0_40px_rgba(0,255,255,0.3)] transition-all duration-500">
                  <motion.div
                    whileHover={{ rotate: 360, scale: 1.1 }}
                    transition={{ duration: 0.6 }}
                    className="bg-gradient-to-br from-aqua-glow/20 to-coral/20 w-16 h-16 rounded-2xl flex items-center justify-center mb-6"
                  >
                    <Icon className="w-8 h-8 text-aqua-glow" />
                  </motion.div>
                  
                  <h3 className="text-xl font-bold text-pearl mb-3 group-hover:text-gradient transition-all">
                    {benefit.title}
                  </h3>
                  
                  <p className="text-muted-foreground leading-relaxed">
                    {benefit.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="text-center mt-20"
        >
          <p className="text-2xl md:text-3xl font-light text-pearl-dark mb-8">
            Ready to experience the difference?
          </p>
          <motion.a
            href="#contact"
            whileHover={{ scale: 1.05, boxShadow: "0 0 40px rgba(0,255,255,0.5)" }}
            whileTap={{ scale: 0.95 }}
            className="inline-block px-10 py-4 bg-gradient-to-r from-aqua-glow to-ocean-medium rounded-full font-semibold text-lg shadow-xl"
          >
            Start Your Order Today
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
