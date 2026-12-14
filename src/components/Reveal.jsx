import React, { useEffect, useRef, useState } from 'react';

/**
 * Lightweight scroll-triggered reveal wrapper using IntersectionObserver.
 * Respects prefers-reduced-motion via CSS and triggers once on enter.
 */
export default function Reveal({
  children,
  className = '',
  delay = 0,
  variant = 'up',
  as: Component = 'div',
}) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    if (typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setVisible(true);
            observer.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.12, rootMargin: '0px 0px -32px 0px' }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const variantClass =
    variant === 'image'
      ? visible
        ? 'opacity-100 scale-100'
        : 'opacity-0 scale-[1.035]'
      : variant === 'fade'
        ? visible
          ? 'opacity-100'
          : 'opacity-0'
        : visible
          ? 'opacity-100 translate-y-0'
          : 'opacity-0 translate-y-5';

  return (
    <Component
      ref={ref}
      style={{ transitionDelay: `${delay}ms` }}
      className={`reveal-base transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${variantClass} ${className}`}
    >
      {children}
    </Component>
  );
}

