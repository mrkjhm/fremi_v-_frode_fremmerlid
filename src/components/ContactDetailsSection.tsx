import { useEffect, useRef } from "react";
import { motion, useAnimation, useInView } from "framer-motion";
import { Earth, Mail, MapPin, Smartphone } from "lucide-react";

export const ContactDetailsSection = () => {
  const contactRef = useRef(null);
  const contactInView = useInView(contactRef, { amount: 0.1 });
  const contactControls = useAnimation();

  useEffect(() => {
    contactControls.start(contactInView ? "show" : "hidden");
  }, [contactInView, contactControls]);

  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
      },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 50 },
    show: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: [0.42, 0, 0.58, 1] as const,
      },
    },
  };

  return (
    <div className="relative z-30 flex justify-center  text-white">
      <div className="flex absolute -top-14  items-center py-10 bg-accent px-20 rounded-xl ">
        <div
          className="
          grid 
          grid-cols-1 
          md:grid-cols-2 
          lg:grid-cols-4 
          gap-4 
      
        "
        >
          <motion.a
            href="mailto:fro-fre@outlook.com"
            className="flex items-center gap-3  hover:opacity-80 transition-opacity"
          >
            <Mail className="w-5 h-5 shrink-0" />
            <span>fro-fre@outlook.com</span>
          </motion.a>

          <motion.a
            href="tel:92604072"
            className="flex items-center gap-3 lg:justify-center justify-start  hover:opacity-80 transition-opacity"
          >
            <Smartphone className="w-5 h-5 shrink-0" />
            <span>926 04 072</span>
          </motion.a>

          <motion.div className="flex items-center gap-3 justify-start">
            <MapPin className="w-5 h-5 shrink-0" />
            <span>6260 SKODJE</span>
          </motion.div>

          <motion.div className="flex items-center gap-3 justify-start">
            <Earth className="w-5 h-5 shrink-0" />
            <span>Org. no. 912 166 805</span>
          </motion.div>
        </div>
      </div>
    </div>
  );
};
