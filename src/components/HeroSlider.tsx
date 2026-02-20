import React, { useState, useEffect, useCallback } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import hero1 from "@/assets/hero-img-1.jpg";
import hero5 from "@/assets/hero-img-5.jpg";

const slides = [
  {
    image: hero5,
    headline: {
      highlight: "Reliable and safe",
      rest: "machinery contractor",
    },
    text: "We enjoy great trust among our customers and can provide good references from previous work.",
    buttons: [
      { label: "About Us", href: "#about" },
      { label: "Contact Us", href: "#contact" },
    ],
  },
  {
    image: hero1,
    headline: {
      highlight: "Reliable and safe",
      rest: "machinery contractor",
    },
    text: "We should be your natural choice to meet the demand for a machinery contractor",
    buttons: [
      { label: "View Projects", href: "#projects" },
      { label: "Get a Quote", href: "#contact" },
    ],
  },
];

const SWIPE_THRESHOLD = 60;

const HeroSlider = () => {
  const [current, setCurrent] = useState(0);
  const [isTransitioning, setIsTransitioning] = useState(false);

  // cursor stuff (desktop)
  const [isDragging, setIsDragging] = useState(false);
  const [cursorPos, setCursorPos] = useState({ x: 0, y: 0 });
  const [isHovering, setIsHovering] = useState(false);
  const [isHoveringButtons, setIsHoveringButtons] = useState(false);
  const [isHoveringArrows, setIsHoveringArrows] = useState(false);

  const dragStartX = React.useRef(0);
  const activePointerId = React.useRef<number | null>(null);
  const dragStartOnInteractive = React.useRef(false);

  const goTo = useCallback(
    (index: number) => {
      if (isTransitioning) return;
      setIsTransitioning(true);
      setCurrent(index);
      setTimeout(() => setIsTransitioning(false), 700);
    },
    [isTransitioning],
  );

  const next = useCallback(
    () => goTo((current + 1) % slides.length),
    [current, goTo],
  );
  const prev = useCallback(
    () => goTo((current - 1 + slides.length) % slides.length),
    [current, goTo],
  );

  useEffect(() => {
    const timer = setInterval(next, 6000);
    return () => clearInterval(timer);
  }, [next]);

  // ----- POINTER (mouse + touch) handlers -----
  const onPointerMove = (e: React.PointerEvent<HTMLElement>) => {
    // keep your custom cursor only for mouse
    if (e.pointerType === "mouse") setCursorPos({ x: e.clientX, y: e.clientY });
  };

  const onPointerDown = (e: React.PointerEvent<HTMLElement>) => {
    // ignore right click, etc.
    if (e.button !== 0 && e.pointerType === "mouse") return;

    // If user starts on a button/link (interactive), don't treat as swipe.
    const target = e.target as HTMLElement;
    dragStartOnInteractive.current = !!target.closest(
      "a,button,[role='button'],input,textarea,select",
    );

    activePointerId.current = e.pointerId;
    dragStartX.current = e.clientX;
    setIsDragging(true);

    // capture pointer so we still get up/move even if finger leaves element
    (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
  };

  const onPointerUp = (e: React.PointerEvent<HTMLElement>) => {
    if (activePointerId.current !== e.pointerId) return;

    setIsDragging(false);
    activePointerId.current = null;

    // if gesture started on interactive element, don't swipe
    if (dragStartOnInteractive.current) {
      dragStartOnInteractive.current = false;
      return;
    }

    const diff = e.clientX - dragStartX.current;

    if (Math.abs(diff) > SWIPE_THRESHOLD) {
      if (diff < 0) next();
      else prev();
    }
  };

  const onPointerCancel = () => {
    setIsDragging(false);
    activePointerId.current = null;
    dragStartOnInteractive.current = false;
  };

  const handleMouseLeave = () => {
    setIsDragging(false);
    setIsHovering(false);
    setIsHoveringButtons(false);
    setIsHoveringArrows(false);
  };

  const handleMouseEnter = () => setIsHovering(true);

  return (
    <section
      className="
        relative h-screen w-full overflow-hidden select-none
        cursor-none
        touch-pan-y
      "
      onPointerMove={onPointerMove}
      onPointerDown={onPointerDown}
      onPointerUp={onPointerUp}
      onPointerCancel={onPointerCancel}
      onMouseLeave={handleMouseLeave}
      onMouseEnter={handleMouseEnter}
    >
      {/* Custom drag cursor — only for mouse + hide on buttons/arrows */}
      {isHovering && !isHoveringButtons && !isHoveringArrows && (
        <div
          className="fixed z-50 pointer-events-none transition-transform duration-150 ease-out hidden md:block"
          style={{
            left: cursorPos.x,
            top: cursorPos.y,
            transform: `translate(-50%, -50%) scale(${isDragging ? 0.85 : 1})`,
          }}
        >
          <div
            className={`px-5 py-2.5 rounded-full border border-primary-foreground/30 backdrop-blur-sm text-xs font-semibold uppercase tracking-widest text-primary-foreground transition-all duration-200 ${
              isDragging
                ? "bg-accent/80 border-accent/50"
                : "bg-primary-foreground/10"
            }`}
          >
            Drag
          </div>
        </div>
      )}

      {/* Sliding track */}
      <div
        className="flex h-full transition-transform duration-700 ease-in-out"
        style={{
          width: `${slides.length * 100}%`,
          transform: `translateX(-${current * (100 / slides.length)}%)`,
        }}
      >
        {slides.map((slide, i) => (
          <div
            key={i}
            className="relative h-full"
            style={{ width: `${100 / slides.length}%` }}
          >
            <img
              src={slide.image}
              alt={slide.headline}
              className="absolute inset-0 w-full h-full object-cover"
              draggable={false}
            />
            <div className="overlay-dark" />
          </div>
        ))}
      </div>

      {/* Text content overlay */}
      <div className="absolute inset-0 z-10 flex items-center justify-center pointer-events-none">
        <div className="text-center px-4 max-w-5xl">
          <h1
            key={`h-${current}`}
            className="text-[clamp(2rem,5vw,5rem)] leading-none font-bold text-primary-foreground mb-6 animate-fade-up uppercase"
          >
            <span className="text-accent">
              {slides[current].headline.highlight}
            </span>{" "}
            <span>{slides[current].headline.rest}</span>
          </h1>
          <p
            key={`p-${current}`}
            className=" text-primary-foreground/80 mb-5 animate-fade-up"
            style={{ animationDelay: "0.15s" }}
          >
            {slides[current].text}
          </p>

          <div
            key={`b-${current}`}
            className="flex flex-col sm:flex-row gap-4 justify-center animate-fade-up pointer-events-auto"
            style={{ animationDelay: "0.3s" }}
            onMouseEnter={() => setIsHoveringButtons(true)}
            onMouseLeave={() => setIsHoveringButtons(false)}
          >
            {slides[current].buttons.map((btn, j) => (
              <Button
                key={j}
                variant={j === 0 ? "accent" : "outlineLight"}
                size="lg"
                asChild
              >
                <a href={btn.href}>{btn.label}</a>
              </Button>
            ))}
          </div>
        </div>
      </div>

      {/* Arrows (hide on small screens if you want, swipe is enough) */}
      {/* <button
        onClick={prev}
        className="hidden md:block absolute left-4 top-1/2 -translate-y-1/2 z-20 p-2 rounded-full bg-primary-foreground/10 hover:bg-accent transition-colors text-primary-foreground pointer-events-auto"
        onMouseEnter={() => setIsHoveringArrows(true)}
        onMouseLeave={() => setIsHoveringArrows(false)}
        aria-label="Previous slide"
      >
        <ChevronLeft size={28} />
      </button>
      <button
        onClick={next}
        className="hidden md:block absolute right-4 top-1/2 -translate-y-1/2 z-20 p-2 rounded-full bg-primary-foreground/10 hover:bg-accent transition-colors text-primary-foreground pointer-events-auto"
        onMouseEnter={() => setIsHoveringArrows(true)}
        onMouseLeave={() => setIsHoveringArrows(false)}
        aria-label="Next slide"
      >
        <ChevronRight size={28} />
      </button> */}

      {/* Dots */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 flex gap-3 pointer-events-auto">
        {slides.map((_, i) => (
          <button
            key={i}
            onClick={() => goTo(i)}
            className={`w-3 h-3 rounded-full transition-all ${
              i === current ? "bg-accent w-8" : "bg-primary-foreground/40"
            }`}
            aria-label={`Go to slide ${i + 1}`}
          />
        ))}
      </div>
    </section>
  );
};

export default HeroSlider;
