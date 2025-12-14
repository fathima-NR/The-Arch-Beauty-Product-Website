import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';

const AnimatedOnScroll = ({ children, animation, initial = { opacity: 0, y: 50 }, threshold = 0.3 }) => {
  const ref = useRef(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
        }
      },
      { threshold }
    );

    if (ref.current) observer.observe(ref.current);

    return () => {
      if (ref.current) observer.unobserve(ref.current);
    };
  }, [threshold]);

  return (
    <motion.div
      ref={ref}
      initial={initial}
      animate={inView ? animation : initial}
      transition={{ duration: 0.6, ease: 'easeOut' }}
    >
      {children}
    </motion.div>
  );
};

export default AnimatedOnScroll;
