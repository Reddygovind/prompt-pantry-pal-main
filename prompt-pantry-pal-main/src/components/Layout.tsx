import { ReactNode } from "react";
import { Button } from "@/components/ui/button";
import { LogOut, Settings, User } from "lucide-react";
import { useNavigate, useLocation } from "react-router-dom";

interface LayoutProps {
  children: ReactNode;
  userRole?: "admin" | "vendor";
  userName?: string;
}

export const Layout = ({ children, userRole, userName = "User" }: LayoutProps) => {
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = () => {
    navigate("/");
  };

  return (
    <div className="min-h-screen bg-background">
      {userRole && (
        <header className="bg-card border-b border-border shadow-sm">
          <div className="container mx-auto px-6 py-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-4">
                <div className="bg-gradient-to-r from-primary to-primary-hover text-primary-foreground px-4 py-2 rounded-lg font-semibold">
                  PantryManager
                </div>
                <div className="text-sm text-muted-foreground">
                  {userRole === "admin" ? "Admin Dashboard" : "Vendor Portal"}
                </div>
              </div>
              
              <div className="flex items-center space-x-4">
                <div className="flex items-center space-x-2 text-sm">
                  <User className="h-4 w-4" />
                  <span className="font-medium">{userName}</span>
                  <span className="text-muted-foreground capitalize">({userRole})</span>
                </div>
                <Button variant="ghost" size="sm">
                  <Settings className="h-4 w-4" />
                </Button>
                <Button variant="ghost" size="sm" onClick={handleLogout}>
                  <LogOut className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </div>
        </header>
      )}
      
      <main className="container mx-auto px-6 py-8">
        {children}
      </main>
    </div>
  );
};