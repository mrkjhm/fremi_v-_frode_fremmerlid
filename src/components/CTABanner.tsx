import { Button } from "@/components/ui/button";
import { useEffect, useRef } from "react";
import { motion, useAnimation, useInView } from "framer-motion";

const CTABanner = () => {
  const titleRef = useRef(null);
  const titleInView = useInView(titleRef, { amount: 0.1 });
  const titleControls = useAnimation();

  useEffect(() => {
    titleControls.start(titleInView ? "show" : "hidden");
  }, [titleInView, titleControls]);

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
    <section className="py-20 bg-primary">
      <motion.div
        ref={titleRef}
        initial="hidden"
        animate={titleControls}
        variants={containerVariants}
        className="container-wide text-center"
      >
        <motion.h2
          variants={cardVariants}
          className="text-3xl md:text-4xl font-bold text-accent-foreground mb-4"
        >
          Ready to Start Your Next Project?
        </motion.h2>
        <motion.p
          variants={cardVariants}
          className="text-accent-foreground/80 text-lg mb-8 max-w-2xl mx-auto"
        >
          Let's discuss how our industrial solutions can bring your vision to
          life.
        </motion.p>
        <motion.div variants={cardVariants}>
          <Button
            variant="ctaInverse"
            size="lg"
            asChild
            className="bg-accent hover:bg-accent/70"
          >
            <a href="#contact">Contact Us Today</a>
          </Button>
        </motion.div>
      </motion.div>
    </section>
  );
};

export default CTABanner;
