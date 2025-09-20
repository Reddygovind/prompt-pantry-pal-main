import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Coffee, ShieldCheck, Store } from "lucide-react";
import { Layout } from "@/components/Layout";

const Login = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState("admin");
  const [credentials, setCredentials] = useState({
    username: "",
    password: ""
  });

  const handleLogin = (role: "admin" | "vendor") => {
    if (credentials.username && credentials.password) {
      if (role === "admin") {
        navigate("/admin/dashboard");
      } else {
        navigate("/vendor/dashboard");
      }
    }
  };

  return (
    <Layout>
      <div className="min-h-[80vh] flex items-center justify-center">
        <div className="w-full max-w-md">
          {/* Logo and Header */}
          <div className="text-center mb-8">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-r from-primary to-primary-hover rounded-full text-primary-foreground mb-4">
              <Coffee className="h-8 w-8" />
            </div>
            <h1 className="text-2xl font-bold text-foreground">PantryManager</h1>
            <p className="text-muted-foreground">Office Pantry Management System</p>
          </div>

          <Card className="shadow-medium">
            <CardHeader>
              <CardTitle>Login to Your Account</CardTitle>
              <CardDescription>
                Choose your role and enter your credentials
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Tabs value={activeTab} onValueChange={setActiveTab}>
                <TabsList className="grid w-full grid-cols-2">
                  <TabsTrigger value="admin" className="flex items-center gap-2">
                    <ShieldCheck className="h-4 w-4" />
                    Admin
                  </TabsTrigger>
                  <TabsTrigger value="vendor" className="flex items-center gap-2">
                    <Store className="h-4 w-4" />
                    Vendor
                  </TabsTrigger>
                </TabsList>
                
                <TabsContent value="admin" className="space-y-4 mt-6">
                  <div className="space-y-2">
                    <Label htmlFor="admin-username">Username</Label>
                    <Input
                      id="admin-username"
                      placeholder="Enter admin username"
                      value={credentials.username}
                      onChange={(e) => setCredentials({...credentials, username: e.target.value})}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="admin-password">Password</Label>
                    <Input
                      id="admin-password"
                      type="password"
                      placeholder="Enter password"
                      value={credentials.password}
                      onChange={(e) => setCredentials({...credentials, password: e.target.value})}
                    />
                  </div>
                  <Button 
                    className="w-full" 
                    onClick={() => handleLogin("admin")}
                    disabled={!credentials.username || !credentials.password}
                  >
                    Login as Admin
                  </Button>
                  <p className="text-xs text-muted-foreground text-center">
                    Manage pantry consumption, track usage, and generate reports
                  </p>
                </TabsContent>

                <TabsContent value="vendor" className="space-y-4 mt-6">
                  <div className="space-y-2">
                    <Label htmlFor="vendor-username">Username</Label>
                    <Input
                      id="vendor-username"
                      placeholder="Enter vendor username"
                      value={credentials.username}
                      onChange={(e) => setCredentials({...credentials, username: e.target.value})}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="vendor-password">Password</Label>
                    <Input
                      id="vendor-password"
                      type="password"
                      placeholder="Enter password"
                      value={credentials.password}
                      onChange={(e) => setCredentials({...credentials, password: e.target.value})}
                    />
                  </div>
                  <Button 
                    className="w-full bg-success hover:bg-success/90" 
                    onClick={() => handleLogin("vendor")}
                    disabled={!credentials.username || !credentials.password}
                  >
                    Login as Vendor
                  </Button>
                  <p className="text-xs text-muted-foreground text-center">
                    Set item prices, monitor sales, and generate invoices
                  </p>
                </TabsContent>
              </Tabs>
            </CardContent>
          </Card>
        </div>
      </div>
    </Layout>
  );
};

export default Login;