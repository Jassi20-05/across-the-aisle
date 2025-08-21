import React, { useState } from 'react';

interface HoverCardProps {
  title: string;
  description: string;
  icon?: string;
  gradient?: string;
  onClick?: () => void;
}

export const HoverCard: React.FC<HoverCardProps> = ({
  title,
  description,
  icon,
  gradient = "from-blue-500 to-purple-600",
  onClick
}) => {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div
      className="relative group cursor-pointer"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onClick={onClick}
    >
      <div className={`absolute inset-0 bg-gradient-to-r ${gradient} rounded-2xl blur-xl opacity-0 group-hover:opacity-50 transition-opacity duration-300`} />
      
      <div className="relative bg-card/80 backdrop-blur-sm border border-border rounded-2xl p-6 transition-all duration-300 group-hover:scale-105 group-hover:shadow-2xl">
        {icon && (
          <div className="text-4xl mb-4 transform transition-transform duration-300 group-hover:scale-110">
            {icon}
          </div>
        )}
        
        <h3 className="text-xl font-semibold mb-2 text-foreground">
          {title}
        </h3>
        
        <p className="text-muted-foreground leading-relaxed">
          {description}
        </p>
        
        <div className="mt-4 flex items-center text-sm font-medium text-primary">
          <span className="transition-transform duration-300 group-hover:translate-x-1">
            Learn more →
          </span>
        </div>
      </div>
    </div>
  );
};

interface FlipCardProps {
  front: {
    title: string;
    content: string;
  };
  back: {
    title: string;
    content: string;
  };
}

export const FlipCard: React.FC<FlipCardProps> = ({ front, back }) => {
  const [isFlipped, setIsFlipped] = useState(false);

  return (
    <div 
      className="relative w-full h-64 cursor-pointer"
      onClick={() => setIsFlipped(!isFlipped)}
    >
      <div className={`absolute inset-0 w-full h-full transition-all duration-500 [transform-style:preserve-3d] ${isFlipped ? '[transform:rotateY(180deg)]' : ''}`}>
        {/* Front */}
        <div className="absolute inset-0 w-full h-full bg-gradient-to-br from-blue-500 to-purple-600 rounded-2xl p-6 [backface-visibility:hidden] flex flex-col justify-center items-center text-center">
          <h3 className="text-2xl font-bold text-white mb-4">{front.title}</h3>
          <p className="text-white/90">{front.content}</p>
        </div>
        
        {/* Back */}
        <div className="absolute inset-0 w-full h-full bg-gradient-to-br from-purple-600 to-pink-600 rounded-2xl p-6 [backface-visibility:hidden] [transform:rotateY(180deg)] flex flex-col justify-center items-center text-center">
          <h3 className="text-2xl font-bold text-white mb-4">{back.title}</h3>
          <p className="text-white/90">{back.content}</p>
        </div>
      </div>
    </div>
  );
};

interface ParallaxCardProps {
  children: React.ReactNode;
  speed?: number;
}

export const ParallaxCard: React.FC<ParallaxCardProps> = ({ 
  children, 
  speed = 0.5 
}) => {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e: React.MouseEvent) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left - rect.width / 2) * speed;
    const y = (e.clientY - rect.top - rect.height / 2) * speed;
    setMousePosition({ x, y });
  };

  const handleMouseLeave = () => {
    setMousePosition({ x: 0, y: 0 });
  };

  return (
    <div 
      className="relative transition-transform duration-200 ease-out"
      style={{ 
        transform: `perspective(1000px) rotateX(${mousePosition.y * 0.1}deg) rotateY(${mousePosition.x * 0.1}deg)`
      }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      {children}
    </div>
  );
};
