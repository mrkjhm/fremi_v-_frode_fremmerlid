import { motion, useAnimation, useInView } from "framer-motion";
import { ChevronRight, Mail, MapPin, Smartphone } from "lucide-react";
import { useEffect, useRef } from "react";

const Footer = () => {
  const titleRef = useRef(null);
  const titleInView = useInView(titleRef, { amount: 0.1 });
  const titleControls = useAnimation();

  useEffect(() => {
    titleControls.start(titleInView ? "show" : "hidden");
  }, [titleInView, titleControls]);

  const navLinkRef = useRef(null);
  const navLinkInView = useInView(navLinkRef, { amount: 0.1 });
  const navLinkControls = useAnimation();

  useEffect(() => {
    navLinkControls.start(navLinkInView ? "show" : "hidden");
  }, [navLinkInView, navLinkControls]);

  const contactRef = useRef(null);
  const contactInView = useInView(contactRef, { amount: 0.1 });
  const contactControls = useAnimation();

  useEffect(() => {
    contactControls.start(contactInView ? "show" : "hidden");
  }, [contactInView, contactControls]);

  const rightsRef = useRef(null);
  const rightsInView = useInView(rightsRef, { amount: 0.1 });
  const rightsControls = useAnimation();

  useEffect(() => {
    rightsControls.start(rightsInView ? "show" : "hidden");
  }, [rightsInView, rightsControls]);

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
    <footer className="bg-primary text-primary-foreground">
      <div className="container-wide px-4  py-20">
        {/* Brand / Summary */}
        <motion.div
          ref={titleRef}
          initial="hidden"
          animate={titleControls}
          variants={containerVariants}
          className="mx-auto max-w-3xl lg:text-center mb-12"
        >
          <motion.h2
            variants={cardVariants}
            className="text-[clamp(2rem,2vw,5rem)] font-bold tracking-tight"
          >
            FREMI V/ FRODE FREMMERLID
          </motion.h2>

          <motion.p
            variants={cardVariants}
            className="mt-4 text-sm sm:text-base text-primary-foreground/70 leading-relaxed"
          >
            Fremi provides excavation and construction services for private and
            commercial clients in Møre og Romsdal and surrounding areas. We
            deliver flexible, tailored solutions with a strong focus on quality,
            safety, and reliable workmanship using high-quality materials from
            trusted suppliers.
          </motion.p>
        </motion.div>

        {/* Links + Contact */}
        <div className="mx-auto lg:max-w-5xl max-w-3xl flex lg:justify-center">
          <div className="flex lg:flex-row flex-col  lg:gap-32 gap-10">
            {/* Quick links */}
            <motion.nav
              ref={navLinkRef}
              initial="hidden"
              animate={navLinkControls}
              variants={containerVariants}
              aria-label="Footer navigation"
            >
              <motion.h3
                variants={cardVariants}
                className="text-accent font-semibold mb-4"
              >
                Quick Links
              </motion.h3>

              <ul className="flex md:flex-row flex-col gap-4 text-sm">
                <motion.li variants={cardVariants}>
                  <a
                    href="/"
                    className="inline-flex items-center gap-1 text-primary-foreground/70 hover:text-accent transition-colors"
                  >
                    <ChevronRight className="h-4 w-4" />
                    Home
                  </a>
                </motion.li>

                {["Projects", "About", "Contact"].map((link) => (
                  <motion.li variants={cardVariants} key={link}>
                    <a
                      href={`#${link.toLowerCase()}`}
                      className="inline-flex items-center gap-1 text-primary-foreground/70 hover:text-accent transition-colors"
                    >
                      <ChevronRight className="h-4 w-4" />
                      {link}
                    </a>
                  </motion.li>
                ))}
              </ul>
            </motion.nav>

            {/* Contact information */}
            <motion.section
              ref={navLinkRef}
              initial="hidden"
              animate={navLinkControls}
              variants={containerVariants}
              aria-labelledby="footer-contact"
            >
              <motion.h3
                variants={cardVariants}
                id="footer-contact"
                className="text-accent font-semibold mb-4"
              >
                Contact Information
              </motion.h3>

              <address className="not-italic">
                <motion.ul className="flex md:flex-row flex-col  gap-4 text-sm text-primary-foreground/70">
                  <motion.li variants={cardVariants}>
                    <a
                      href="mailto:fro-fre@outlook.com"
                      className="flex items-start gap-3 "
                    >
                      <Mail className="w-5 h-5 shrink-0 mt-0.5" />
                      <span className="break-words">fro-fre@outlook.com</span>
                    </a>
                  </motion.li>

                  <motion.li variants={cardVariants}>
                    <a href="tel:92604072" className="flex items-start gap-3">
                      <Smartphone className="w-5 h-5 shrink-0 mt-0.5" />
                      <span>926 04 072</span>
                    </a>
                  </motion.li>

                  <motion.li
                    variants={cardVariants}
                    className="flex items-start gap-3"
                  >
                    <MapPin className="w-5 h-5 shrink-0 mt-0.5" />
                    <span>6260 SKODJE</span>
                  </motion.li>
                </motion.ul>
              </address>
            </motion.section>
          </div>
        </div>

        {/* Bottom bar */}
      </div>
      <motion.div className="border-primary-foreground/10">
        <motion.p className="text-white text-xs sm:text-sm text-center bg-accent p-5">
          © {new Date().getFullYear()} Fremi v/ Frode Fremmerlid. All rights
          reserved.
        </motion.p>
      </motion.div>
    </footer>
  );
};

export default Footer;
