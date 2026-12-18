import { useEffect, useMemo, useRef } from 'react';

// GSAP is only needed once a reveal is on screen and motion is allowed, so it is loaded
// on demand (shared by every ScrollReveal instance).
let gsapPromise = null;
const loadGsap = () => {
  gsapPromise ??= Promise.all([import('gsap'), import('gsap/ScrollTrigger')]).then(
    ([{ gsap }, { ScrollTrigger }]) => {
      gsap.registerPlugin(ScrollTrigger);
      return gsap;
    }
  );
  return gsapPromise;
};

const ScrollReveal = ({
  children,
  scrollContainerRef,
  enableBlur = true,
  baseRotation = 3,
  blurStrength = 4,
  containerClassName = "",
  textClassName = "",
  rotationEnd = "bottom bottom",
  wordAnimationEnd = "bottom bottom"
}) => {
  const containerRef = useRef(null);

  const splitText = useMemo(() => {
    const text = typeof children === 'string' ? children : '';
    return text.split(/(\s+)/).map((word, index) => {
      if (word.match(/^\s+$/)) return word;
      return (
        <span className="inline-block word" key={index}>
          {word}
        </span>
      );
    });
  }, [children]);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    // Respect users who asked for less motion: show the text as-is.
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const scroller =
      scrollContainerRef && scrollContainerRef.current
        ? scrollContainerRef.current
        : window;

    let cancelled = false;
    let ctx = null;
    loadGsap().then((gsap) => {
      if (cancelled) return;
      // Scope every tween/trigger to this instance so cleanup only reverts our own.
      ctx = gsap.context(() => {
        gsap.fromTo(
          el,
          { transformOrigin: '0% 50%', rotate: baseRotation },
          {
            ease: 'none',
            rotate: 0,
            scrollTrigger: {
              trigger: el,
              scroller,
              start: 'top bottom',
              end: rotationEnd,
              scrub: true,
            },
          }
        );

        const wordElements = el.querySelectorAll('.word');

        // Words stay fully opaque so the text always keeps its colour contrast
        // (WCAG 1.4.3); the reveal comes from a small lift plus the optional blur.
        gsap.fromTo(
          wordElements,
          { y: 8 },
          {
            ease: 'none',
            y: 0,
            stagger: 0.05,
            scrollTrigger: {
              trigger: el,
              scroller,
              start: 'top bottom-=20%',
              end: wordAnimationEnd,
              scrub: true,
            },
          }
        );

        if (enableBlur) {
          gsap.fromTo(
            wordElements,
            { filter: `blur(${blurStrength}px)` },
            {
              ease: 'none',
              filter: 'blur(0px)',
              stagger: 0.05,
              scrollTrigger: {
                trigger: el,
                scroller,
                start: 'top bottom-=20%',
                end: wordAnimationEnd,
                scrub: true,
              },
            }
          );
        }
      }, el);
    });

    return () => {
      cancelled = true;
      ctx?.revert();
    };
  }, [scrollContainerRef, enableBlur, baseRotation, rotationEnd, wordAnimationEnd, blurStrength]);

  return (
    <div ref={containerRef} className={`my-5 ${containerClassName}`}>
      <p className={`text-[clamp(1.6rem,4vw,3rem)] leading-[1.5] font-semibold ${textClassName}`}>{splitText}</p>
    </div>
  );
};

export default ScrollReveal;
