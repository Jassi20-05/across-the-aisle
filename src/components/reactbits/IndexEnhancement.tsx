import React from 'react';
import { TypewriterText, FadeInText, GradientText } from './TextAnimations';
import { HoverCard } from './InteractiveCards';
import { ScrollReveal } from './ScrollAnimations';

interface IndexEnhancementProps {
  onSearchClick?: () => void;
}

export const IndexEnhancement: React.FC<IndexEnhancementProps> = ({ onSearchClick }) => {
  return (
    <div className="space-y-16">
      {/* Enhanced Hero Section */}
      <div className="text-center space-y-8">
        <ScrollReveal>
          <h1 className="text-4xl md:text-6xl font-bold tracking-tight">
            <GradientText text="Across the Aisle" />
          </h1>
        </ScrollReveal>
        
        <ScrollReveal delay={200}>
          <p className="text-xl md:text-2xl text-muted-foreground">
            <TypewriterText text="Read the other side." speed={80} />
          </p>
        </ScrollReveal>
        
        <ScrollReveal delay={400}>
          <FadeInText 
            text="We help you see both sides of the news. Enter a topic and view liberal and conservative takes, side-by-side."
            className="text-lg text-muted-foreground leading-relaxed max-w-2xl mx-auto"
          />
        </ScrollReveal>
      </div>

      {/* Enhanced Features Section */}
      <div className="grid md:grid-cols-3 gap-8">
        <ScrollReveal direction="left" delay={100}>
          <HoverCard
            title="Search Any Topic"
            description="Enter any news topic or current event you want to understand better"
            icon="🔍"
            gradient="from-blue-500 to-cyan-600"
          />
        </ScrollReveal>

        <ScrollReveal direction="up" delay={200}>
          <HoverCard
            title="Compare Viewpoints"
            description="See liberal and conservative perspectives displayed side-by-side"
            icon="⚖️"
            gradient="from-purple-500 to-pink-600"
          />
        </ScrollReveal>

        <ScrollReveal direction="right" delay={300}>
          <HoverCard
            title="Form Your Opinion"
            description="Make informed decisions based on a complete understanding"
            icon="💡"
            gradient="from-green-500 to-blue-600"
          />
        </ScrollReveal>
      </div>

      {/* Enhanced Stats Section */}
      <div className="grid md:grid-cols-4 gap-8 text-center">
        <ScrollReveal delay={100}>
          <div className="bg-card/50 backdrop-blur-sm border rounded-2xl p-6">
            <div className="text-3xl font-bold text-primary">
              <GradientText text="1000+" />
            </div>
            <p className="text-muted-foreground mt-2">News Sources</p>
          </div>
        </ScrollReveal>

        <ScrollReveal delay={200}>
          <div className="bg-card/50 backdrop-blur-sm border rounded-2xl p-6">
            <div className="text-3xl font-bold text-primary">
              <GradientText text="50K+" />
            </div>
            <p className="text-muted-foreground mt-2">Articles Analyzed</p>
          </div>
        </ScrollReveal>

        <ScrollReveal delay={300}>
          <div className="bg-card/50 backdrop-blur-sm border rounded-2xl p-6">
            <div className="text-3xl font-bold text-primary">
              <GradientText text="99%" />
            </div>
            <p className="text-muted-foreground mt-2">Accuracy Rate</p>
          </div>
        </ScrollReveal>

        <ScrollReveal delay={400}>
          <div className="bg-card/50 backdrop-blur-sm border rounded-2xl p-6">
            <div className="text-3xl font-bold text-primary">
              <GradientText text="24/7" />
            </div>
            <p className="text-muted-foreground mt-2">Support</p>
          </div>
        </ScrollReveal>
      </div>
    </div>
  );
};
