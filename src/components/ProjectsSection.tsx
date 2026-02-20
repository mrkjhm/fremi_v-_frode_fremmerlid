import { useEffect, useRef } from "react";
import { motion, useAnimation, useInView } from "framer-motion";

import project1 from "@/assets/project-1.jpg";
import project2 from "@/assets/project-2.jpg";
import project3 from "@/assets/project-3.jpg";
import project4 from "@/assets/project-4.jpg";

const projects = [
  {
    image: project1,
    title: "Digging",
    description:
      "We carry out everything within groundwork and excavation. If you need help with foundation planning, we are the right people for the job. We also dig trenches for laying water and sewage pipes. Choose us, and you will get a solid player within groundwork and concrete!",
  },
  {
    image: project2,
    title: "Drainage",
    description:
      "Good drainage around the house prevents moisture and condensation damage to the foundation. If you only insulate the inside, the risk of moisture is greater. We'll do the job for you!",
  },
  {
    image: project3,
    title: "Site excavation",
    description:
      "We dig the plots for you! A good result requires good groundwork. We always carry out groundwork according to Norwegian Standards and we have extensive experience in the field!",
  },
  {
    image: project4,
    title: "Mass transportation",
    description:
      "We ensure that excess material after excavation is removed. We also provide soil, stone and gravel if needed. Contact us for prices.",
  },
];

const ProjectsSection = () => {
  const titleRef = useRef(null);
  const titleInView = useInView(titleRef, { amount: 0.1 });
  const titleControls = useAnimation();

  useEffect(() => {
    titleControls.start(titleInView ? "show" : "hidden");
  }, [titleInView, titleControls]);

  const serviceRef = useRef(null);
  const serviceInView = useInView(serviceRef, { amount: 0.1 });
  const serviceControls = useAnimation();

  useEffect(() => {
    serviceControls.start(serviceInView ? "show" : "hidden");
  }, [serviceInView, serviceControls]);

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
    <section id="services" className="section-padding bg-card">
      <div className="container-wide lg:pt-3 md:pt-12 sm:pt-20 pt-40">
        <motion.div
          ref={titleRef}
          initial="hidden"
          animate={titleControls}
          variants={containerVariants}
          className="text-center mb-14"
        >
          <motion.p
            variants={cardVariants}
            className="text-accent font-semibold text-sm uppercase tracking-widest mb-3"
          >
            Projects
          </motion.p>
          <motion.h2
            variants={cardVariants}
            className="
    section-title mx-auto
    w-full lg:max-w-[800px]
    px-4 sm:px-6
    text-[clamp(2rem,2.5vw,7rem)]
    leading-none
  "
          >
            Excavation, drainage and transport of masses in Møre og Romsdal!
          </motion.h2>

          <motion.p
            variants={cardVariants}
            className="
    section-subtitle mx-auto
    w-full max-w-[600px]
    px-4 sm:px-6
    text-sm sm:text-base md:text-lg
  "
          >
            A selection of our latest work across industries
          </motion.p>
        </motion.div>
        <motion.div
          ref={serviceRef}
          initial="hidden"
          animate={serviceControls}
          variants={containerVariants}
          className="grid sm:grid-cols-1 lg:grid-cols-2 gap-6"
        >
          {projects.map((project) => (
            <motion.div
              variants={cardVariants}
              key={project.title}
              className="group rounded-lg overflow-hidden "
            >
              {/* ========== DESKTOP (lg+) OVERLAY VERSION ========== */}
              <div className="relative hidden lg:block">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-96 object-cover transition-transform duration-500 group-hover:scale-105"
                />

                <div className="absolute inset-0 bg-primary/0 group-hover:bg-primary/70 transition-all duration-300 flex items-end">
                  <div className="p-6 translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
                    <h3 className="text-primary-foreground text-3xl font-bold">
                      {project.title}
                    </h3>
                    <p className="text-primary-foreground">
                      {project.description}
                    </p>
                  </div>
                </div>
              </div>

              {/* ========== MOBILE & MD VERSION (TEXT OUTSIDE) ========== */}
              <div className="lg:hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-72 object-cover rounded-lg"
                />

                <div className="mt-4 px-2">
                  <h3 className="text-xl font-bold text-foreground">
                    {project.title}
                  </h3>
                  <p className="text-muted-foreground mt-2 mb-4 text-sm leading-relaxed">
                    {project.description}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default ProjectsSection;
