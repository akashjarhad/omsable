'use client';

/**
 * Reusable framer-motion animation primitives for the dairy farm portfolio.
 *
 * All primitives respect the user's "prefers-reduced-motion" setting: when it
 * is enabled, content appears instantly with no transform/opacity animation.
 */

import React, { useEffect, useRef, useState } from 'react';
import {
  motion,
  useInView,
  useReducedMotion,
  type Variants,
  type HTMLMotionProps,
} from 'framer-motion';

type Direction = 'up' | 'down' | 'left' | 'right' | 'none';

const OFFSET = 28;

function directionOffset(direction: Direction) {
  switch (direction) {
    case 'up':
      return { y: OFFSET };
    case 'down':
      return { y: -OFFSET };
    case 'left':
      return { x: OFFSET };
    case 'right':
      return { x: -OFFSET };
    default:
      return {};
  }
}

interface RevealProps extends Omit<HTMLMotionProps<'div'>, 'ref'> {
  children: React.ReactNode;
  /** Direction the element travels from while fading in. */
  direction?: Direction;
  /** Seconds to wait before the animation starts. */
  delay?: number;
  /** Seconds the animation runs for. */
  duration?: number;
  /** Replay every time the element re-enters the viewport. */
  once?: boolean;
  /** Semantic element to render (keeps headings/paragraphs accessible). */
  as?: 'div' | 'section' | 'h1' | 'h2' | 'h3' | 'p' | 'span' | 'li' | 'ul';
  className?: string;
}

/**
 * Fades + slides a single block into view as it scrolls into the viewport.
 */
export function Reveal({
  children,
  direction = 'up',
  delay = 0,
  duration = 0.6,
  once = true,
  as = 'div',
  className,
  ...rest
}: RevealProps) {
  const reduceMotion = useReducedMotion();
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once, margin: '0px 0px -12% 0px' });

  const hidden = reduceMotion
    ? { opacity: 0 }
    : { opacity: 0, ...directionOffset(direction) };
  const shown = { opacity: 1, x: 0, y: 0 };

  const MotionTag = motion[as] as typeof motion.div;

  return (
    <MotionTag
      ref={ref as React.Ref<HTMLDivElement>}
      className={className}
      initial={hidden}
      animate={inView ? shown : hidden}
      transition={{ duration: reduceMotion ? 0.2 : duration, delay, ease: [0.22, 1, 0.36, 1] }}
      {...rest}
    >
      {children}
    </MotionTag>
  );
}

interface StaggerProps {
  children: React.ReactNode;
  /** Gap in seconds between each child's animation. */
  stagger?: number;
  delay?: number;
  once?: boolean;
  className?: string;
}

/**
 * Wraps a list so its direct <StaggerItem> children reveal one after another.
 */
export function Stagger({
  children,
  stagger = 0.1,
  delay = 0,
  once = true,
  className,
}: StaggerProps) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once, margin: '0px 0px -10% 0px' });

  const container: Variants = {
    hidden: {},
    show: {
      transition: { staggerChildren: stagger, delayChildren: delay },
    },
  };

  return (
    <motion.div
      ref={ref}
      className={className}
      variants={container}
      initial="hidden"
      animate={inView ? 'show' : 'hidden'}
    >
      {children}
    </motion.div>
  );
}

interface StaggerItemProps extends Omit<HTMLMotionProps<'div'>, 'ref'> {
  children: React.ReactNode;
  direction?: Direction;
  className?: string;
}

/**
 * A single child of <Stagger>; inherits timing from the parent container.
 */
export function StaggerItem({
  children,
  direction = 'up',
  className,
  ...rest
}: StaggerItemProps) {
  const reduceMotion = useReducedMotion();

  const item: Variants = {
    hidden: reduceMotion
      ? { opacity: 0 }
      : { opacity: 0, ...directionOffset(direction) },
    show: {
      opacity: 1,
      x: 0,
      y: 0,
      transition: { duration: reduceMotion ? 0.2 : 0.55, ease: [0.22, 1, 0.36, 1] },
    },
  };

  return (
    <motion.div className={className} variants={item} {...rest}>
      {children}
    </motion.div>
  );
}

interface FloatingProps {
  children: React.ReactNode;
  /** Vertical travel in pixels. */
  amount?: number;
  /** Seconds for one full up-down cycle. */
  duration?: number;
  delay?: number;
  className?: string;
}

/**
 * Gives a child a gentle, continuous floating bob (disabled under reduced motion).
 */
export function Floating({
  children,
  amount = 10,
  duration = 4,
  delay = 0,
  className,
}: FloatingProps) {
  const reduceMotion = useReducedMotion();

  if (reduceMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      className={className}
      animate={{ y: [0, -amount, 0] }}
      transition={{ duration, delay, repeat: Infinity, ease: 'easeInOut' }}
    >
      {children}
    </motion.div>
  );
}

interface CounterProps {
  /** Final value to count up to. */
  value: number;
  /** Text shown after the number (e.g. "+", "%", "L"). */
  suffix?: string;
  prefix?: string;
  /** Seconds the count-up runs for. */
  duration?: number;
  decimals?: number;
  className?: string;
}

/**
 * Counts up from 0 to `value` the first time it scrolls into view.
 */
export function Counter({
  value,
  suffix = '',
  prefix = '',
  duration = 1.6,
  decimals = 0,
  className,
}: CounterProps) {
  const reduceMotion = useReducedMotion();
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: '0px 0px -10% 0px' });
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!inView) return;
    if (reduceMotion) {
      setDisplay(value);
      return;
    }

    let raf = 0;
    const start = performance.now();
    const totalMs = duration * 1000;

    const tick = (now: number) => {
      const progress = Math.min((now - start) / totalMs, 1);
      // easeOutCubic for a natural deceleration
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplay(value * eased);
      if (progress < 1) {
        raf = requestAnimationFrame(tick);
      } else {
        setDisplay(value);
      }
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, value, duration, reduceMotion]);

  const formatted = display.toLocaleString('en-IN', {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  });

  return (
    <span ref={ref} className={className}>
      {prefix}
      {formatted}
      {suffix}
    </span>
  );
}

interface HoverCardProps extends Omit<HTMLMotionProps<'div'>, 'ref'> {
  children: React.ReactNode;
  className?: string;
  /** How far the card lifts on hover, in pixels. */
  lift?: number;
}

/**
 * A card that lifts and settles with a spring on hover / tap.
 */
export function HoverCard({ children, className, lift = 8, ...rest }: HoverCardProps) {
  const reduceMotion = useReducedMotion();

  return (
    <motion.div
      className={className}
      whileHover={reduceMotion ? undefined : { y: -lift }}
      whileTap={reduceMotion ? undefined : { scale: 0.99 }}
      transition={{ type: 'spring', stiffness: 300, damping: 22 }}
      {...rest}
    >
      {children}
    </motion.div>
  );
}
