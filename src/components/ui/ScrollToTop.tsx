import { ArrowUp } from "lucide-react";
import { useEffect, useState } from "react";

type ScrollToTopProps = {
  mobileOpen: boolean;
};

const ScrollToTop = ({ mobileOpen }: ScrollToTopProps) => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const toggleVisibility = () => {
      const scrolled = window.scrollY;
      const viewportHeight = window.innerHeight;
      const threshold = viewportHeight * 0.5;

      setIsVisible(scrolled > threshold);
    };

    window.addEventListener("scroll", toggleVisibility);
    return () => window.removeEventListener("scroll", toggleVisibility);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <button
      onClick={scrollToTop}
      className={`
    fixed bottom-6 right-6 z-40
    bg-accent text-white rounded-full w-12 h-12 shadow-lg
    transition-all duration-300 flex justify-center items-center
    ${
      isVisible && !mobileOpen
        ? "opacity-100 translate-y-0"
        : " pointer-events-none"
    }
  `}
    >
      <ArrowUp className="h-5 w-5" />
    </button>
  );
};

export default ScrollToTop;
