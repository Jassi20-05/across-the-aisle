import React from 'react';

const AttractiveHeroText = () => {
  return (
    <div className="space-y-6 max-w-4xl mx-auto">
      <div className="space-y-2">
        <h1 className="text-4xl md:text-6xl font-bold tracking-tight bg-gradient-to-r from-blue-600 via-purple-600 to-red-600 bg-clip-text text-transparent">
          Across the Aisle
        </h1>
        <p className="text-xl md:text-2xl text-muted-foreground font-light italic">
          "Read the other side."
        </p>
      </div>
      
      <div className="max-w-3xl mx-auto space-y-4">
        <div className="bg-gradient-to-r from-blue-50 to-red-50 dark:from-blue-900/20 dark:to-red-900/20 rounded-2xl p-6 border border-blue-200/50 dark:border-blue-800/50">
          <p className="text-lg md:text-xl text-foreground leading-relaxed font-medium">
            Escape your echo chamber. 
            <span className="text-blue-600 dark:text-blue-400 font-semibold"> See the full picture. </span>
            <span className="text-red-600 dark:text-red-400 font-semibold"> Understand both sides. </span>
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-center">
          <div className="bg-blue-50 dark:bg-blue-900/20 rounded-xl p-4 border border-blue-200/50">
            <span className="text-2xl">🗳️</span>
            <p className="text-sm font-medium text-blue-700 dark:text-blue-300 mt-2">
              Liberal Perspectives
            </p>
          </div>
          <div className="bg-red-50 dark:bg-red-900/20 rounded-xl p-4 border border-red-200/50">
            <span className="text-2xl">🐘</span>
            <p className="text-sm font-medium text-red-700 dark:text-red-300 mt-2">
              Conservative Views
            </p>
          </div>
        </div>
        
        <p className="text-base text-muted-foreground leading-relaxed">
          Enter any topic and instantly compare how different sides see the same story. 
          No algorithms, no bias—just the facts from every angle.
        </p>
      </div>
    </div>
  );
};

export default AttractiveHeroText;
