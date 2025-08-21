import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from "@/components/ui/button";

export const Navigation = () => {
  const navigate = useNavigate();

  return (
    <div className="flex items-center space-x-4">
      <Button
        variant="ghost"
        size="sm"
        onClick={() => navigate("/react-bits")}
        className="text-sm font-medium text-muted-foreground hover:text-primary"
      >
        React Bits Demo
      </Button>
    </div>
  );
};
