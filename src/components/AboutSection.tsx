import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { Target, Eye, Award } from "lucide-react";
import shrimpHero from "@/assets/shrimp-hero.jpg";

const AboutSection = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.2,
  });

  const features = [
    {
      icon: Eye,
      title: "Vision",
      description: "To become a globally trusted name in seafood exports through integrity, consistency, and sustainable trade practices.",
    },
    {
      icon: Target,
      title: "Mission",
      description: "To deliver freshness from sea to shore — connecting oceans with tables around the world.",
    },
    {
      icon: Award,
      title: "Excellence",
      description: "Focus on quality, hygiene, and sustainability, ensuring only the freshest seafood reaches our customers.",
    },
  ];

  return (
    <section id="about" className="relative py-24 md:py-32 overflow-hidden">
      {/* Wave Divider Top */}
      <div className="absolute top-0 left-0 right-0 h-24 overflow-hidden">
        <svg
          viewBox="0 0 1200 120"
          preserveAspectRatio="none"
          className="w-full h-full wave-animation"
        >
          <path
            d="M0,0 C300,80 600,80 900,0 L900,120 L0,120 Z"
            fill="hsl(194, 100%, 12%)"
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
            <span className="text-gradient">About Us</span>
          </h2>
          <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto">
            Shells & Scales Exports is a premium seafood trading company specializing in exporting 
            frozen shrimps and marine products to international markets.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12 items-center mb-20">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <div className="relative group">
              <div className="absolute -inset-1 bg-gradient-to-r from-aqua-glow to-coral rounded-2xl blur opacity-25 group-hover:opacity-50 transition duration-1000" />
              <img
                src={shrimpHero}
                alt="Premium Shrimps"
                className="relative rounded-2xl shadow-2xl w-full h-[400px] object-cover"
              />
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="space-y-6"
          >
            <h3 className="text-3xl md:text-4xl font-bold text-pearl mb-4">
              Quality You Can Trust
            </h3>
            <p className="text-muted-foreground text-lg leading-relaxed">
              We focus on excellence, quality, hygiene, and sustainability, ensuring our customers 
              receive only the freshest seafood — delivered on time, every time.
            </p>
            <p className="text-muted-foreground text-lg leading-relaxed">
              From sustainable sourcing to strict quality control and reliable global logistics, 
              we maintain cold chain integrity from sea to shipment.
            </p>
          </motion.div>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 50 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.6 + index * 0.2 }}
                whileHover={{ y: -10, scale: 1.02 }}
                className="bg-card/50 backdrop-blur-sm border border-aqua-glow/20 rounded-2xl p-8 group hover:shadow-[0_0_30px_rgba(0,255,255,0.2)] transition-all"
              >
                <div className="bg-gradient-to-br from-aqua-glow/20 to-ocean-medium/20 w-16 h-16 rounded-full flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                  <Icon className="w-8 h-8 text-aqua-glow" />
                </div>
                <h4 className="text-2xl font-bold text-pearl mb-4">{feature.title}</h4>
                <p className="text-muted-foreground leading-relaxed">{feature.description}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
