import type { CSSProperties } from "react";

interface BlurTextCssProps {
  text: string;
  className?: string;
  /** Delay between words, in milliseconds. */
  delay?: number;
  /** Delay before the first word, in milliseconds. */
  startDelay?: number;
}

/**
 * Server-renderable version of BlurText: the same word-by-word blur-in, driven by CSS
 * (see `.blur-word` in app/globals.css) so it needs no JavaScript or hydration.
 */
export default function BlurTextCss({ text, className = "", delay = 200, startDelay = 0 }: BlurTextCssProps) {
  const words = text.split(" ");
  return (
    <p className={`blur-text ${className} flex flex-wrap`}>
      {words.map((word, index) => (
        <span
          key={index}
          className="blur-word"
          style={{ "--blur-delay": `${(startDelay + index * delay) / 1000}s` } as CSSProperties}
        >
          {word}
          {index < words.length - 1 && "\u00A0"}
        </span>
      ))}
    </p>
  );
}
