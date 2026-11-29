import { motion } from 'motion/react';
import { spring } from '../../lib';
import styles from './Logo.module.css';

/** The Q whose tail is an upvote chevron. Same drawing as public/favicon.svg. */
function Mark({ size }: { size: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 512 512" fill="none" stroke="currentColor" strokeWidth={50} strokeLinecap="round" strokeLinejoin="round">
      <g transform="translate(20.48 20.48) scale(0.92)">
        <path d="M243 379A136 136 0 1 1 379 243" />
        <path d="M273 405L339 339L405 405" />
      </g>
    </svg>
  );
}

interface Props {
  size?: number;
  /** Equalizer bars instead of the Q mark. */
  animated?: boolean;
  /** Pop in on mount. */
  entrance?: boolean;
}

export function Logo({ size = 28, animated = false, entrance = false }: Props) {
  return (
    <motion.div
      className={styles.mark}
      style={{ width: size, height: size, borderRadius: size * 0.3 }}
      initial={entrance ? { scale: 0.5, rotate: -14, opacity: 0 } : false}
      animate={{ scale: 1, rotate: 0, opacity: 1 }}
      transition={spring.pop}
      aria-hidden="true"
    >
      {animated
        ? <span className={styles.bars} style={{ height: size * 0.4 }}><i /><i /><i /><i /></span>
        : <Mark size={size} />}
    </motion.div>
  );
}
