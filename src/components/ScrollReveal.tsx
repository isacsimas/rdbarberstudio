import React from 'react';
import { motion } from 'motion/react';
import { EDITORIAL_EASE, useEditorialInView } from './MotionPrimitives';

interface RevealProps {
  children?: React.ReactNode;
  className?: string;
  direction?: 'up' | 'down' | 'left' | 'right' | 'none';
  variant?: 'default' | 'media' | 'curtain' | 'line' | 'mask';
  delay?: number; // em ms
  duration?: number; // em ms
  distance?: number; // em px
  threshold?: number;
  triggerOnce?: boolean;
  immediate?: boolean;
}

export const Reveal: React.FC<RevealProps> = ({
  children,
  className = '',
  direction = 'up',
  variant = 'default',
  delay = 0,
  duration,
  distance = 20,
  immediate = false,
}) => {
  const { ref, isVisible, shouldReduceMotion } = useEditorialInView(immediate);

  const rawDuration =
    duration ??
    (variant === 'curtain'
      ? 920
      : variant === 'media'
        ? 840
        : variant === 'mask'
          ? 760
          : variant === 'line'
            ? 720
            : 680);

  if (shouldReduceMotion) {
    return <div className={className}>{children}</div>;
  }

  const effectiveDuration = rawDuration / 1000;
  const effectiveDelay = delay / 1000;

  if (variant === 'mask') {
    return (
      <div ref={ref} className={`overflow-hidden ${className}`}>
        <motion.div
          initial={{ opacity: 0, y: '105%' }}
          animate={isVisible ? { opacity: 1, y: '0%' } : { opacity: 0, y: '105%' }}
          transition={{
            duration: effectiveDuration,
            delay: effectiveDelay,
            ease: EDITORIAL_EASE,
          }}
        >
          {children}
        </motion.div>
      </div>
    );
  }

  if (variant === 'line') {
    return (
      <motion.div
        ref={ref}
        initial={{ opacity: 0, scaleX: 0 }}
        animate={isVisible ? { opacity: 1, scaleX: 1 } : { opacity: 0, scaleX: 0 }}
        style={{ transformOrigin: 'left center' }}
        transition={{
          duration: effectiveDuration,
          delay: effectiveDelay,
          ease: EDITORIAL_EASE,
        }}
        className={className}
      >
        {children}
      </motion.div>
    );
  }

  if (variant === 'curtain') {
    return (
      <motion.div
        ref={ref}
        initial={{
          opacity: 0,
          scale: 1.045,
          clipPath: 'inset(10% 0% 0% 0%)',
        }}
        animate={
          isVisible
            ? { opacity: 1, scale: 1, clipPath: 'inset(0% 0% 0% 0%)' }
            : { opacity: 0, scale: 1.045, clipPath: 'inset(10% 0% 0% 0%)' }
        }
        transition={{
          duration: effectiveDuration,
          delay: effectiveDelay,
          ease: EDITORIAL_EASE,
        }}
        className={className}
      >
        {children}
      </motion.div>
    );
  }

  if (variant === 'media') {
    return (
      <motion.div
        ref={ref}
        initial={{ opacity: 0, scale: 1.028 }}
        animate={isVisible ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 1.028 }}
        transition={{
          duration: effectiveDuration,
          delay: effectiveDelay,
          ease: EDITORIAL_EASE,
        }}
        className={className}
      >
        {children}
      </motion.div>
    );
  }

  const getInitialOffset = () => {
    switch (direction) {
      case 'up':
        return { x: 0, y: distance };
      case 'down':
        return { x: 0, y: -distance };
      case 'left':
        return { x: distance, y: 0 };
      case 'right':
        return { x: -distance, y: 0 };
      case 'none':
      default:
        return { x: 0, y: 0 };
    }
  };

  const initialOffset = getInitialOffset();

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, x: initialOffset.x, y: initialOffset.y }}
      animate={isVisible ? { opacity: 1, x: 0, y: 0 } : { opacity: 0, x: initialOffset.x, y: initialOffset.y }}
      transition={{
        duration: effectiveDuration,
        delay: effectiveDelay,
        ease: EDITORIAL_EASE,
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
};
