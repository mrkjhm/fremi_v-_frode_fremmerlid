import { useEffect, useState } from "react";

const navLinks = [
  { label: "Services", href: "#services" },
  { label: "About Us", href: "#about" },
  { label: "Contact", href: "#contact" },
];

type LenisInstance = {
  start?: () => void;
  stop?: () => void;
};

type NavbarProps = {
  mobileOpen: boolean;
  setMobileOpen: React.Dispatch<React.SetStateAction<boolean>>;
};

const Navbar = ({ mobileOpen, setMobileOpen }: NavbarProps) => {
  const [activeSection, setActiveSection] = useState<string>("");

  const toggleMenu = () => setMobileOpen((v) => !v);

  const getLenis = (): LenisInstance | undefined =>
    (window as unknown as { lenis?: LenisInstance }).lenis;

  useEffect(() => {
    const lenis = getLenis();

    if (mobileOpen) {
      document.body.style.overflow = "hidden";
      lenis?.stop?.();
    } else {
      document.body.style.overflow = "";
      lenis?.start?.();
    }

    return () => {
      document.body.style.overflow = "";
      lenis?.start?.();
    };
  }, [mobileOpen]);

  useEffect(() => {
    const getSections = () =>
      navLinks
        .map((link) => ({
          href: link.href,
          el: document.querySelector(link.href) as HTMLElement | null,
        }))
        .filter((s) => s.el);

    const sections = getSections();

    const handleScroll = () => {
      const y = window.scrollY;
      const offset = 120; // adjust if navbar height changes
      const pos = y + offset;

      // ✅ if we're above the first section, clear highlight
      const firstTop = sections[0]?.el?.offsetTop ?? Infinity;
      if (pos < firstTop) {
        setActiveSection("");
        return;
      }

      // ✅ find the current section
      let current = "";
      for (const s of sections) {
        const top = s.el!.offsetTop;
        const bottom = top + s.el!.offsetHeight;
        if (pos >= top && pos < bottom) {
          current = s.href;
          break;
        }
      }

      setActiveSection(current);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-50 flex justify-center">
        <div className="w-full max-w-7xl mt-5 px-4">
          {/* Top bar */}
          <div className="flex items-center justify-between py-3 px-6  bg-white text-black rounded-full shadow-lg">
            <a
              href="/"
              className="ext-[clamp(2rem,2vw,5rem)] font-bold tracking-tight"
            >
              FREMI V/ FRODE FREMMERLID
            </a>

            {/* Desktop links */}
            <nav className="hidden md:flex items-center gap-8">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className={`text-sm font-medium tracking-wide uppercase px-3 py-1 rounded-full transition-colors
                    ${
                      activeSection === link.href
                        ? "text-accent font-bold"
                        : "hover:text-accent"
                    }
                  `}
                >
                  {link.label}
                </a>
              ))}
            </nav>

            {/* Mobile Hamburger (2-line animation) */}
            <button
              type="button"
              onClick={toggleMenu}
              aria-label="Toggle menu"
              aria-expanded={mobileOpen}
              className="md:hidden relative w-10 h-10 flex items-center justify-center"
            >
              <span
                className={`absolute block h-[2px] w-7 bg-muted-foreground transition-all duration-300 ${
                  mobileOpen ? "rotate-45" : "-translate-y-1.5"
                }`}
              />
              <span
                className={`absolute block h-[2px] w-7 bg-muted-foreground transition-all duration-300 ${
                  mobileOpen ? "-rotate-45" : "translate-y-1.5"
                }`}
              />
            </button>
          </div>

          {/* Dropdown panel (same animation style as your sample) */}
          <div
            className={`md:hidden absolute left-4 right-4 top-[calc(100%+12px)] z-50
              rounded-2xl overflow-hidden bg-white text-muted-foreground shadow-xl
              transition-all duration-300 ease-out
              ${
                mobileOpen
                  ? "opacity-100 translate-y-0 max-h-[420px] py-5 px-5 pointer-events-auto"
                  : "opacity-0 -translate-y-2 max-h-0 py-0 px-0 pointer-events-none"
              }`}
            aria-hidden={!mobileOpen}
          >
            <nav aria-label="Mobile navigation" className="flex flex-col gap-2">
              <a
                href="/"
                onClick={() => setMobileOpen(false)}
                className="py-3 px-3 rounded-lg text-sm font-medium uppercase tracking-wide hover:bg-black/5 hover:text-accent transition"
              >
                Home
              </a>

              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className={`py-3 px-3 rounded-lg text-sm font-medium uppercase tracking-wide transition
                    ${
                      activeSection === link.href
                        ? "bg-accent text-white"
                        : "hover:bg-black/5 hover:text-accent"
                    }
                  `}
                >
                  {link.label}
                </a>
              ))}
            </nav>
          </div>
        </div>
      </header>

      {/* Backdrop (click outside closes) */}
      <div
        className={`md:hidden fixed inset-0 z-40 bg-black/50 transition-opacity duration-300 ${
          mobileOpen ? "opacity-100" : "opacity-0 pointer-events-none"
        }`}
        onClick={() => setMobileOpen(false)}
      />
    </>
  );
};

export default Navbar;
