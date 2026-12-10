"use client";

import { Fragment, useEffect, useRef, useState, type ReactNode, type RefObject } from "react";
import {
  MotionConfig,
  motion,
  useAnimationFrame,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
  type MotionValue,
} from "motion/react";
import { VantaNet } from "@/components/ui/vanta-net";

const cn = (...c: Array<string | false | null | undefined>) => c.filter(Boolean).join(" ");
const EASE_OUT = [0.22, 1, 0.36, 1] as const;
const FOLLOW_SPRING = { stiffness: 160, damping: 22, mass: 0.6 };
const REACH_PX = 240;
const WEIGHT_LIGHT = 200;
const WEIGHT_HEAVY = 900;
const OPACITY_LIGHT = 0.5;

const beat = (delay: number) => ({
  initial: { opacity: 0, y: 12, filter: "blur(6px)" },
  animate: { opacity: 1, y: 0, filter: "blur(0px)" },
  transition: { delay, duration: 0.6, ease: EASE_OUT },
});

function useWanderingPointer(ref: RefObject<HTMLElement | null>) {
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const [isSteering, setIsSteering] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    const handleMove = (event: PointerEvent) => {
      const box = element.getBoundingClientRect();
      rawX.set(event.clientX - box.left);
      rawY.set(event.clientY - box.top);
      setIsSteering(true);
    };
    const handleLeave = () => setIsSteering(false);
    element.addEventListener("pointermove", handleMove);
    element.addEventListener("pointerleave", handleLeave);
    return () => {
      element.removeEventListener("pointermove", handleMove);
      element.removeEventListener("pointerleave", handleLeave);
    };
  }, [ref, rawX, rawY]);

  useAnimationFrame((time) => {
    const element = ref.current;
    if (!element || isSteering) return;
    const t = shouldReduceMotion ? 0 : time;
    rawX.set((0.5 + 0.38 * Math.sin(t / 1700)) * element.clientWidth);
    rawY.set((0.5 + 0.28 * Math.sin(t / 850)) * element.clientHeight);
  });

  return { x: useSpring(rawX, FOLLOW_SPRING), y: useSpring(rawY, FOLLOW_SPRING) };
}

interface LetterProps {
  char: string;
  x: MotionValue<number>;
  y: MotionValue<number>;
  containerRef: RefObject<HTMLElement | null>;
}

function PressureLetter({ char, x, y, containerRef }: LetterProps) {
  const letterRef = useRef<HTMLSpanElement>(null);
  const center = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const measure = () => {
      const letter = letterRef.current?.getBoundingClientRect();
      const container = containerRef.current?.getBoundingClientRect();
      if (!letter || !container) return;
      center.current = {
        x: letter.left - container.left + letter.width / 2,
        y: letter.top - container.top + letter.height / 2,
      };
    };
    measure();
    document.fonts.ready.then(measure);
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, [containerRef]);

  const pressure = useTransform(() => {
    const distance = Math.hypot(x.get() - center.current.x, y.get() - center.current.y);
    const closeness = Math.max(0, 1 - distance / REACH_PX);
    return closeness * closeness;
  });
  const fontWeight = useTransform(pressure, [0, 1], [WEIGHT_LIGHT, WEIGHT_HEAVY]);
  const opacity = useTransform(pressure, [0, 1], [OPACITY_LIGHT, 1]);

  return (
    <motion.span ref={letterRef} style={{ fontWeight, opacity }} className="inline-block">
      {char}
    </motion.span>
  );
}

function PressureText({ text, ...rest }: Omit<LetterProps, "char"> & { text: string }) {
  const words = text.split(" ");
  return (
    <>
      <span className="sr-only">{text}</span>
      <span aria-hidden>
        {words.map((word, wordIndex) => (
          <Fragment key={`${word}-${wordIndex}`}>
            {wordIndex > 0 && " "}
            <span className="inline-block whitespace-nowrap">
              {Array.from(word).map((char, charIndex) => (
                <PressureLetter key={charIndex} char={char} {...rest} />
              ))}
            </span>
          </Fragment>
        ))}
      </span>
    </>
  );
}

export interface PressureTypeCta {
  label: string;
  href: string;
}

export interface PressureTypeHeroProps {
  eyebrow?: ReactNode;
  title: string;
  accent?: string;
  description: string;
  primaryCta: PressureTypeCta;
  secondaryCta?: PressureTypeCta;
  className?: string;
}

export function PressureTypeHero({
  eyebrow,
  title,
  accent,
  description,
  primaryCta,
  secondaryCta,
  className,
}: PressureTypeHeroProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const { x, y } = useWanderingPointer(sectionRef);

  return (
    <MotionConfig reducedMotion="user">
      <section
        ref={sectionRef}
        className={cn(
          "relative isolate flex min-h-svh items-center overflow-hidden px-5 py-24 text-[#1B1416] sm:px-10",
          className,
        )}
      >
        <VantaNet />
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-b from-[#F8F5F0]/10 via-[#F8F5F0]/30 to-[#F8F5F0]"
        />
        <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
          <div className="absolute -left-24 top-1/4 size-[32rem] rounded-full bg-[#6E1F2F]/10 blur-[120px]" />
          <div className="absolute -right-24 top-0 size-[28rem] rounded-full bg-[#9A8F89]/15 blur-[120px]" />
        </div>
        <div className="mx-auto flex w-full max-w-6xl flex-col items-start">
          {eyebrow && (
            <motion.p
              {...beat(0)}
              className="inline-block bg-[linear-gradient(transparent_55%,rgba(110,31,47,0.16)_55%)] px-0.5 text-xs font-semibold uppercase tracking-[0.22em] text-[#6E1F2F]"
            >
              {eyebrow}
            </motion.p>
          )}
          <motion.h1 {...beat(0.08)} className="mt-6 font-display text-6xl leading-[0.95] tracking-tight text-[#1B1416] sm:text-8xl lg:text-9xl">
            <PressureText text={title} x={x} y={y} containerRef={sectionRef} />
            {accent && <span className="block font-normal tracking-tight text-[#6E1F2F] italic">{accent}</span>}
          </motion.h1>
          <div className="mt-10 flex w-full flex-col gap-8 border-t border-[#E3D9CD] pt-8 md:flex-row md:items-end md:justify-between">
            <motion.p {...beat(0.35)} className="max-w-md text-lg leading-relaxed text-[#1B1416]/70">
              {description}
            </motion.p>
            <motion.div {...beat(0.45)} className="flex flex-col gap-4 md:items-end">
              <div className="flex flex-wrap items-center gap-3">
                <a
                  href={primaryCta.href}
                  className="inline-flex h-11 items-center gap-2 rounded-xl bg-gradient-to-r from-[#6E1F2F] to-[#8A2A3D] px-5 text-sm font-semibold text-[#1B1416] shadow-lg shadow-[#6E1F2F]/20 transition duration-300 hover:brightness-110"
                >
                  {primaryCta.label} <span aria-hidden>→</span>
                </a>
                {secondaryCta && (
                  <a
                    href={secondaryCta.href}
                    className="inline-flex h-11 items-center rounded-xl border border-[#D9CFC2] bg-[#EDE6DD]/70 px-5 text-sm font-semibold text-[#1B1416] transition-colors hover:bg-[#EDE6DD]"
                  >
                    {secondaryCta.label}
                  </a>
                )}
              </div>
              <p className="text-xs text-[#9A8F89]">Gerakkan kursor di atas headline</p>
            </motion.div>
          </div>
        </div>
      </section>
    </MotionConfig>
  );
}

export default PressureTypeHero;
