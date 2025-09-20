// Office Pantry Management System - Main Login Page

import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Coffee } from "lucide-react";

const Index = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gradient-to-br from-background to-muted flex items-center justify-center p-6">
      <div className="text-center space-y-6">
        <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-r from-primary to-primary-hover rounded-full text-primary-foreground mb-6">
          <Coffee className="h-10 w-10" />
        </div>
        <div className="space-y-2">
          <h1 className="text-4xl font-bold text-foreground">PantryManager</h1>
          <p className="text-xl text-muted-foreground">Office Pantry Management System</p>
          <p className="text-sm text-muted-foreground max-w-md mx-auto">
            Streamline pantry consumption tracking, inventory management, and automated invoicing
          </p>
        </div>
        <Button 
          onClick={() => navigate("/login")} 
          size="lg"
          className="bg-gradient-to-r from-primary to-primary-hover hover:from-primary-hover hover:to-primary"
        >
          Get Started
        </Button>
      </div>
    </div>
  );
};

export default Index;
