import { useEffect, useRef } from "react";
import { motion, useAnimation, useInView } from "framer-motion";
import aboutImage from "@/assets/about-image.jpg";
import { Button } from "./ui/button";

const services = [
  {
    image: "img-1.png",
    title: "Let professionals do the job",
    description:
      "ITo ensure the job is done correctly, and to avoid surprises, it is always best to let professionals do the job.",
  },
  {
    image: "img-2.png",
    title: "At the agreed time and price",
    description:
      "We keep our promises and keep you, the customer, updated at all times.",
  },
  {
    image: "img-3.png",
    title: "Flexible player",
    description:
      "We map the customer's needs and then adapt a solution that both partners are satisfied with.",
  },
];

const AboutSection = () => {
  const leftRef1 = useRef(null);
  const leftInView1 = useInView(leftRef1, { amount: 0.1 });
  const leftControls1 = useAnimation();

  useEffect(() => {
    leftControls1.start(
      leftInView1 ? { opacity: 1, x: 0 } : { opacity: 0, x: -100 },
    );
  }, [leftInView1, leftControls1]);

  const rightRef1 = useRef(null);
  const rightInView1 = useInView(rightRef1, { amount: 0.1 });
  const rightControls1 = useAnimation();

  useEffect(() => {
    rightControls1.start(
      rightInView1 ? { opacity: 1, x: 0 } : { opacity: 0, x: 100 },
    );
  }, [rightInView1, rightControls1]);
  const cardRef = useRef(null);
  const cardInView = useInView(cardRef, { amount: 0.1 });
  const cardControls = useAnimation();

  useEffect(() => {
    cardControls.start(cardInView ? "show" : "hidden");
  }, [cardInView, cardControls]);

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
    <section
      id="about"
      className="section-padding bg-background  overflow-hidden"
    >
      <div className="container-wide">
        <div className="grid md:grid-cols-2 gap-12 lg:gap-20 items-center mb-20">
          <motion.div
            ref={leftRef1}
            initial={{ opacity: 0, x: -100 }}
            animate={leftControls1}
            transition={{ duration: 0.6 }}
            className="rounded-lg overflow-hidden shadow-lg"
          >
            <img
              src={aboutImage}
              alt="Industrial workspace"
              className="w-full h-[400px] object-cover"
            />
          </motion.div>
          <motion.div
            ref={rightRef1}
            initial={{ opacity: 0, x: 100 }}
            animate={rightControls1}
            transition={{ duration: 0.6 }}
          >
            <p className="text-accent font-semibold text-sm uppercase tracking-widest mb-3">
              About Us
            </p>
            <h2 className="section-title">Welcome to Fremi!</h2>
            <p className="mb-6">
              <span className="font-bold">Fremi</span> performs excavation and
              construction services within the private and commercial market in
              Møre og Romsdal and the surrounding area. Just contact us
              regarding work areas, we are very flexible, and we tailor
              solutions that are adapted to our customers. All work is carried
              out professionally and to a very high standard. Materials used are
              of high quality from well-known suppliers. Our strength is trust
              and focus on the best solutions and always top quality.
            </p>
            <p className="mb-6">
              From large-scale commercial buildings to specialized industrial
              installations, we approach every project with the same commitment
              to quality, safety, and client satisfaction.
            </p>
            <button className="text-muted-foreground">
              <a href="#contact">
                Contact us for a pleasant and non-binding chat!
              </a>
            </button>
          </motion.div>
        </div>
        <motion.div
          ref={cardRef}
          initial="hidden"
          animate={cardControls}
          variants={containerVariants}
          className="text-center grid md:grid-cols-3 gap-8"
        >
          {services.map((service) => (
            <motion.div
              variants={cardVariants}
              key={service.title}
              className="bg-card rounded-lg p-8 shadow-sm border border-border"
            >
              <div className="w-16 h-16 rounded-full bg-accent/10 flex items-center justify-center mx-auto mb-5">
                <img
                  src={service.image}
                  alt="image"
                  className="w-8 h-8 text-accent"
                />
                {/* <feature.icon className="w-8 h-8 text-accent" /> */}
              </div>
              <h3 className="text-xl font-semibold text-foreground mb-3">
                {service.title}
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                {service.description}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default AboutSection;
