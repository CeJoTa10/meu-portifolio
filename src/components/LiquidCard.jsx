import { useRef } from 'react';

const LiquidCard = ({ children, className = '', as: Component = 'div', ...props }) => {
  const cardRef = useRef(null);

  const handleMouseMove = e => {
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    el.style.setProperty('--mouse-x', `${e.clientX - rect.left}px`);
    el.style.setProperty('--mouse-y', `${e.clientY - rect.top}px`);
  };

  return (
    <Component
      ref={cardRef}
      onMouseMove={handleMouseMove}
      className={`liquid-glass ${className}`.trim()}
      {...props}
    >
      {children}
    </Component>
  );
};

export default LiquidCard;