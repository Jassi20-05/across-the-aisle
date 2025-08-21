import React, { useEffect, useState } from 'react';

interface TargetCursorProps {
  spinDuration?: number;
  hideDefaultCursor?: boolean;
}

const TargetCursor: React.FC<TargetCursorProps> = ({
  spinDuration = 2,
  hideDefaultCursor = false,
}) => {
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setPosition({ x: e.clientX, y: e.clientY });
      console.log("Mouse Position:", e.clientX, e.clientY);
      const target = e.target as HTMLElement;
      console.log("Target Element:", target);
      const isHoveringTarget = target.closest('.cursor-target');
      setIsVisible(!!isHoveringTarget);
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  useEffect(() => {
    if (hideDefaultCursor) {
      document.body.style.cursor = 'none';
    }
    return () => {
      document.body.style.cursor = 'auto';
    };
  }, [hideDefaultCursor]);

  if (!isVisible) return null;

  return (
    <div
      className="fixed pointer-events-none z-50"
      style={{
        left: position.x,
        top: position.y,
        transform: 'translate(-50%, -50%)',
        border: '2px solid #3b82f6',
        borderRadius: '50%',
        width: '24px',
        height: '24px',
        animation: `spin ${spinDuration}s linear infinite`,
        boxShadow: '0 0 10px rgba(59, 130, 246, 0.5)',
      }}
    />
  );
};

export default TargetCursor;
