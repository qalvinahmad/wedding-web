"use client";

import dynamic from "next/dynamic";
import { MOUNT_ALL_EVENT } from "@/lib/sections";
import { useEffect, useRef, useState, type ComponentType } from "react";

/**
 * Below-the-fold sections are only downloaded and rendered when they get close to the
 * viewport (or when the visitor jumps to a section from the menu). This keeps the initial
 * JavaScript and hydration work to the header + hero, which is what makes the first paint
 * fast on phones. Each section still plays its own in-view animation once mounted.
 */
/** Approximate rendered heights, so the page keeps its length before a section mounts. */
const placeholderHeight = {
  loveStory: "min-h-[2450px] md:min-h-[3450px]",
  couple: "min-h-[2950px] md:min-h-[2600px] lg:min-h-[2080px]",
  event: "min-h-[2420px] md:min-h-[2270px] lg:min-h-[1500px]",
  dressCode: "min-h-[2970px] md:min-h-[2660px] lg:min-h-[1890px]",
  gallery: "min-h-[3980px] md:min-h-[2280px] lg:min-h-[1850px]",
  wishes: "min-h-[1100px] md:min-h-[720px]",
  gift: "min-h-[2650px] md:min-h-[1890px]",
} as const;

export type SectionName = keyof typeof placeholderHeight;

function Placeholder({ name }: { name: SectionName }) {
  return <div className={placeholderHeight[name]} aria-hidden="true" />;
}

const sections: Record<SectionName, ComponentType> = {
  loveStory: dynamic(() => import("../organisms/LoveStory"), { loading: () => <Placeholder name="loveStory" /> }),
  couple: dynamic(() => import("../organisms/CoupleIntroduction"), { loading: () => <Placeholder name="couple" /> }),
  event: dynamic(() => import("../organisms/EventInfo"), { loading: () => <Placeholder name="event" /> }),
  dressCode: dynamic(() => import("../organisms/DressCode"), { loading: () => <Placeholder name="dressCode" /> }),
  gallery: dynamic(() => import("../organisms/Gallery"), { loading: () => <Placeholder name="gallery" /> }),
  wishes: dynamic(() => import("../organisms/Wishes"), { loading: () => <Placeholder name="wishes" /> }),
  gift: dynamic(() => import("../organisms/WeddingGift"), { loading: () => <Placeholder name="gift" /> }),
};


export default function DeferredSection({ name }: { name: SectionName }) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || visible) return;
    const show = () => setVisible(true);
    // Deep links (#acara etc.) need the whole page in place straight away.
    if (window.location.hash) {
      show();
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) show();
      },
      { rootMargin: "800px 0px" }
    );
    // Start watching on the visitor's first interaction: nothing below the fold is
    // downloaded or rendered while the page is still loading, and the generous margin
    // means a section is ready before it scrolls into view.
    const interactions = ["scroll", "wheel", "touchstart", "pointerdown", "keydown"] as const;
    const startObserving = () => {
      interactions.forEach((type) => window.removeEventListener(type, startObserving));
      observer.observe(el);
    };
    interactions.forEach((type) => window.addEventListener(type, startObserving, { passive: true }));
    window.addEventListener(MOUNT_ALL_EVENT, show);
    return () => {
      interactions.forEach((type) => window.removeEventListener(type, startObserving));
      observer.disconnect();
      window.removeEventListener(MOUNT_ALL_EVENT, show);
    };
  }, [visible]);

  const Section = sections[name];
  return <div ref={ref}>{visible ? <Section /> : <Placeholder name={name} />}</div>;
}
