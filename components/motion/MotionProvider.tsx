"use client";

import { LazyMotion } from "framer-motion";
import type { ReactNode } from "react";

const loadFeatures = () => import("./features").then((mod) => mod.default);

/**
 * Above-the-fold components use the lightweight `m` components; the animation features
 * are fetched after hydration. Below-the-fold sections keep using `motion`, which they
 * bring in with their own lazily loaded chunks.
 */
export default function MotionProvider({ children }: { children: ReactNode }) {
  return <LazyMotion features={loadFeatures}>{children}</LazyMotion>;
}
