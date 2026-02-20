import { useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { MapPin, Mail, Smartphone } from "lucide-react";
import { toast } from "sonner";
import { motion, useAnimation, useInView } from "framer-motion";

const ContactSection = () => {
  const titleRef = useRef(null);
  const titleInView = useInView(titleRef, { amount: 0.1 });
  const titleControls = useAnimation();

  useEffect(() => {
    titleControls.start(titleInView ? "show" : "hidden");
  }, [titleInView, titleControls]);

  const formRef = useRef(null);
  const formInView = useInView(formRef, { amount: 0.1 });
  const formControls = useAnimation();

  useEffect(() => {
    formControls.start(formInView ? "show" : "hidden");
  }, [formInView, formControls]);

  const detailRef = useRef(null);
  const detailInView = useInView(detailRef, { amount: 0.1 });
  const detailControls = useAnimation();

  useEffect(() => {
    detailControls.start(detailInView ? "show" : "hidden");
  }, [detailInView, detailControls]);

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

  const [agreed, setAgreed] = useState(false);

  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    toast.success("Message sent!", {
      description: "Thank you for reaching out. We'll get back to you shortly.",
    });

    setForm({ name: "", email: "", phone: "", message: "" });
    setAgreed(false);
  };

  return (
    <section id="contact" className="section-padding bg-card">
      <div className="container-wide">
        <motion.div
          ref={titleRef}
          initial="hidden"
          animate={titleControls}
          variants={containerVariants}
          className="text-center mb-12 md:mb-16"
        >
          <motion.p
            variants={cardVariants}
            className="text-accent font-semibold text-sm uppercase tracking-widest mb-3"
          >
            Get In Touch
          </motion.p>
          <motion.h2 variants={cardVariants} className="section-title mx-auto">
            Contact Us
          </motion.h2>
        </motion.div>

        <motion.div
          ref={formRef}
          initial="hidden"
          animate={formControls}
          variants={containerVariants}
          className="grid md:grid-cols-2 gap-10 lg:gap-20"
        >
          {/* LEFT: FORM */}
          <motion.div variants={cardVariants}>
            <h3 className="text-xl font-semibold text-foreground mb-6">
              Send Us a Message
            </h3>

            <form onSubmit={handleSubmit} className="space-y-5">
              <input
                type="text"
                placeholder="Your Name"
                required
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                className="w-full px-4 py-3 rounded-lg border border-border bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-accent transition"
              />

              <input
                type="email"
                placeholder="Email Address"
                required
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                className="w-full px-4 py-3 rounded-lg border border-border bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-accent transition"
              />

              {/* ✅ better than type="number" for phone */}
              <input
                type="tel"
                placeholder="Phone Number"
                value={form.phone}
                onChange={(e) => setForm({ ...form, phone: e.target.value })}
                className="w-full px-4 py-3 rounded-lg border border-border bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-accent transition"
              />

              <textarea
                rows={5}
                placeholder="Your Message"
                required
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                className="w-full px-4 py-3 rounded-lg border border-border bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-accent transition resize-none"
              />

              <div className="flex items-start gap-3">
                <input
                  type="checkbox"
                  id="consent"
                  checked={agreed}
                  onChange={(e) => setAgreed(e.target.checked)}
                  className="mt-1 w-4 h-4 accent-blue-600 cursor-pointer"
                  required
                />

                <label htmlFor="consent" className="cursor-pointer text-sm">
                  <a
                    href="/personvern"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:underline"
                  >
                    I agree that the information is used for contact *
                  </a>
                </label>
              </div>

              <Button
                variant="accent"
                size="lg"
                type="submit"
                className="w-full"
              >
                Send Message
              </Button>
            </form>
          </motion.div>

          {/* RIGHT: CONTACT INFO + MAP */}
          <motion.div variants={cardVariants} className="space-y-8">
            <motion.div>
              <h3 className="text-xl font-semibold text-foreground mb-6">
                Contact Information
              </h3>

              {/* ✅ responsive grid instead of flex justify-between */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mb-6">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-lg bg-accent/10 flex items-center justify-center shrink-0">
                    <MapPin className="w-5 h-5 text-accent" />
                  </div>
                  <div>
                    <p className="font-medium text-foreground">Address</p>
                    <p className="text-muted-foreground text-sm">6260 SKODJE</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-lg bg-accent/10 flex items-center justify-center shrink-0">
                    <Smartphone className="w-5 h-5 text-accent" />
                  </div>
                  <div>
                    <p className="font-medium text-foreground">Phone</p>
                    <p className="text-muted-foreground text-sm">926 04 072</p>
                  </div>
                </div>

                <div className="flex items-start gap-4 sm:col-span-2">
                  <div className="w-10 h-10 rounded-lg bg-accent/10 flex items-center justify-center shrink-0">
                    <Mail className="w-5 h-5 text-accent" />
                  </div>
                  <div className="min-w-0">
                    <p className="font-medium text-foreground">Email</p>
                    <p className="text-muted-foreground text-sm break-words">
                      fro-fre@outlook.com
                    </p>
                  </div>
                </div>
              </div>

              {/* ✅ responsive map */}
              <div className="w-full overflow-hidden rounded-xl border border-border">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m17!1m12!1m3!1d1842.165786465678!2d6.70085517732443!3d62.50206077630331!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m2!1m1!2zNjLCsDMwJzA3LjQiTiA2wrA0MicxMi40IkU!5e0!3m2!1sen!2sph!4v1771477738256!5m2!1sen!2sph"
                  className="w-full h-[280px] sm:h-[320px] md:h-[360px]"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            </motion.div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default ContactSection;
