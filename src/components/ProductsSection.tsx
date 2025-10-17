import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { Package, Thermometer, Shield, Check } from "lucide-react";

const ProductsSection = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const products = [
    {
      category: "Frozen Vannamei Shrimps",
      variants: ["26/30", "31/40", "41/50", "51/60", "61/70", "71/90", "91/110"],
      description: "Premium white leg shrimp, processed to perfection",
    },
    {
      category: "Vannamei PD & PDTO",
      variants: ["Peeled & Deveined", "Tail-On Options"],
      description: "Ready-to-cook convenience with exceptional quality",
    },
    {
      category: "PUD Shrimps",
      variants: ["80/120", "100/200", "200/300", "300/500"],
      description: "Poovalan & Karikadi varieties, naturally delicious",
    },
    {
      category: "Deep Sea Shrimps",
      variants: ["100/200", "200/300", "300/500"],
      description: "Wild-caught excellence from pristine waters",
    },
  ];

  const features = [
    { icon: Shield, text: "Strict quality standards" },
    { icon: Thermometer, text: "Optimal freezing temperatures" },
    { icon: Package, text: "Custom & bulk packaging" },
  ];

  return (
    <section id="products" className="relative py-24 md:py-32 bg-gradient-to-b from-ocean-deep to-midnight overflow-hidden">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-aqua-glow rounded-full blur-[120px] animate-pulse" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-coral rounded-full blur-[120px] animate-pulse" style={{ animationDelay: "1s" }} />
      </div>

      <div className="container mx-auto px-4 relative z-10" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
            <span className="text-gradient">Our Products</span>
          </h2>
          <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto">
            Premium frozen seafood processed with cutting-edge technology and unwavering quality standards
          </p>
        </motion.div>

        {/* Features */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="flex flex-wrap justify-center gap-6 mb-16"
        >
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <motion.div
                key={feature.text}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={inView ? { opacity: 1, scale: 1 } : {}}
                transition={{ duration: 0.5, delay: 0.4 + index * 0.1 }}
                className="flex items-center gap-3 bg-card/30 backdrop-blur-sm px-6 py-3 rounded-full border border-aqua-glow/20"
              >
                <Icon className="w-5 h-5 text-aqua-glow" />
                <span className="text-pearl">{feature.text}</span>
                <Check className="w-4 h-4 text-green-400" />
              </motion.div>
            );
          })}
        </motion.div>

        {/* Products Grid */}
        <div className="grid md:grid-cols-2 gap-8">
          {products.map((product, index) => (
            <motion.div
              key={product.category}
              initial={{ opacity: 0, y: 50 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.6 + index * 0.15 }}
              whileHover={{ y: -10, scale: 1.02 }}
              className="group relative"
            >
              <div className="absolute -inset-0.5 bg-gradient-to-r from-aqua-glow to-coral rounded-2xl opacity-20 group-hover:opacity-40 blur transition duration-500" />
              
              <div className="relative bg-card/80 backdrop-blur-md border border-aqua-glow/20 rounded-2xl p-8 hover:shadow-[0_0_50px_rgba(0,255,255,0.2)] transition-all duration-500">
                <div className="flex items-start justify-between mb-4">
                  <h3 className="text-2xl font-bold text-pearl group-hover:text-gradient transition-all">
                    {product.category}
                  </h3>
                  <Package className="w-8 h-8 text-aqua-glow group-hover:rotate-12 transition-transform" />
                </div>
                
                <p className="text-muted-foreground mb-6">{product.description}</p>
                
                <div className="space-y-2">
                  <p className="text-sm font-semibold text-ocean-light mb-3">Available Sizes:</p>
                  <div className="flex flex-wrap gap-2">
                    {product.variants.map((variant) => (
                      <span
                        key={variant}
                        className="px-3 py-1.5 bg-ocean-medium/30 rounded-lg text-sm text-pearl border border-aqua-glow/20 hover:border-aqua-glow/50 hover:bg-ocean-medium/50 transition-all cursor-default"
                      >
                        {variant}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 1.2 }}
          className="text-center mt-16"
        >
          <motion.a
            href="#contact"
            whileHover={{ scale: 1.05, boxShadow: "0 0 40px rgba(0,255,255,0.5)" }}
            whileTap={{ scale: 0.95 }}
            className="inline-block px-10 py-4 bg-gradient-to-r from-coral to-orange-500 rounded-full font-semibold text-lg shadow-xl"
          >
            Request Product Catalog
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
};

export default ProductsSection;
