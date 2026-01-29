import { motion } from "framer-motion";
import {
   
  CheckCircle2,
   
  
} from "lucide-react";
import { useState } from "react";

interface Package {
  name: string;
  price: string;
  duration: string;
  description: string;
  features: string[];
  examples: string;
  popular?: boolean;
}


export const PackageCard = ({ pkg, index }: { pkg: Package; index: number }) => {
  const [isFlipped, setIsFlipped] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.1 }}
      viewport={{ once: true }}
      className="flip-card-container h-[550px]"
      onMouseEnter={() => setIsFlipped(true)}
      onMouseLeave={() => setIsFlipped(false)}
    >
      <motion.div
        className="flip-card relative w-full h-full"
        animate={{ rotateY: isFlipped ? 180 : 0 }}
        transition={{ duration: 0.6 }}
        style={{ transformStyle: "preserve-3d" }}
      >
        {/* Front */}
        <div
          className="flip-card-front absolute w-full h-full bg-white rounded-xl shadow-card hover:shadow-card-hover transition-all p-8!"
          style={{ backfaceVisibility: "hidden" }}
        >
          {pkg.popular && (
            <div className="absolute top-0 right-0 bg-brand-orange text-white px-4! py-1! rounded-bl-lg rounded-tr-lg text-sm font-medium">
              Most Popular
            </div>
          )}

          <h3 className="text-2xl font-bold text-brand-blue mb-2!">{pkg.name}</h3>
          <div className="text-4xl font-bold text-brand-blue mb-2!">{pkg.price}</div>
          <div className="text-gray-500 mb-6!">{pkg.duration}</div>

          <p className="text-gray-600 mb-8! leading-relaxed">{pkg.description}</p>

          <div className="text-center text-sm text-gray-400 italic mb-6!">Hover to see details →</div>

          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="w-full bg-brand-blue text-white py-3! rounded-lg font-medium hover:bg-opacity-90 transition mt-auto"
          >
            Get Started
          </motion.button>
        </div>

        {/* Back */}
        <div
          className="flip-card-back absolute w-full h-full bg-white rounded-xl shadow-card p-8! overflow-y-auto border-2 border-brand-orange"
          style={{ backfaceVisibility: "hidden", transform: "rotateY(180deg)" }}
        >
          <h3 className="text-xl font-bold text-brand-blue mb-6!">{pkg.name} - Features</h3>
          <div className="space-y-3!">
            {pkg.features.map((feature, i) => (
              <div key={i} className="flex items-start">
                <CheckCircle2 className="h-5 w-5 text-brand-orange mr-3! mt-0.5! shrink-0" />
                <span className="text-gray-700 text-sm">{feature}</span>
              </div>
            ))}
          </div>

          <div className="mt-6! pt-6! border-t">
            <p className="text-xs text-gray-500 font-medium mb-2">Perfect for:</p>
            <p className="text-sm text-gray-600">{pkg.examples}</p>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
};