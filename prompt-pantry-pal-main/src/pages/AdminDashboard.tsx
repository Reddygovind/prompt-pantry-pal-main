import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Layout } from "@/components/Layout";
import { 
  Coffee, 
  Cookie, 
  Milk,
  Plus,
  TrendingUp,
  Users,
  Calendar,
  FileText,
  AlertTriangle
} from "lucide-react";

const AdminDashboard = () => {
  const navigate = useNavigate();
  
  const pantryItems = [
    { name: "Tea", icon: Coffee, consumed: 45, stock: 23, unit: "cups", status: "low" },
    { name: "Coffee", icon: Coffee, consumed: 67, stock: 45, unit: "cups", status: "good" },
    { name: "Biscuits", icon: Cookie, consumed: 28, stock: 15, unit: "packets", status: "low" },
    { name: "Milk", icon: Milk, consumed: 22, stock: 8, unit: "bottles", status: "critical" },
  ];

  const todayStats = {
    totalConsumption: 162,
    uniqueVisitors: 34,
    activeItems: 12,
    lowStockItems: 3
  };

  const recentActivity = [
    { time: "10:30 AM", action: "Tea consumption logged", user: "Employee #45", quantity: "2 cups" },
    { time: "10:15 AM", action: "Coffee consumption logged", user: "Visitor", quantity: "1 cup" },
    { time: "09:45 AM", action: "Biscuits consumption logged", user: "Employee #23", quantity: "1 packet" },
    { time: "09:30 AM", action: "Milk consumption logged", user: "Employee #12", quantity: "1 glass" },
  ];

  const getStatusColor = (status: string) => {
    switch(status) {
      case "critical": return "destructive";
      case "low": return "warning";
      default: return "success";
    }
  };

  return (
    <Layout userRole="admin" userName="Admin User">
      <div className="space-y-8">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-foreground">Dashboard Overview</h1>
            <p className="text-muted-foreground">Monitor pantry consumption and manage inventory</p>
          </div>
          <div className="flex gap-3">
            <Button onClick={() => navigate("/admin/consumption")} className="flex items-center gap-2">
              <Plus className="h-4 w-4" />
              Log Consumption
            </Button>
            <Button variant="outline" onClick={() => navigate("/admin/reports")}>
              <FileText className="h-4 w-4 mr-2" />
              View Reports
            </Button>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Today's Consumption</CardTitle>
              <TrendingUp className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-primary">{todayStats.totalConsumption}</div>
              <p className="text-xs text-muted-foreground">items consumed</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Unique Visitors</CardTitle>
              <Users className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-accent">{todayStats.uniqueVisitors}</div>
              <p className="text-xs text-muted-foreground">people served</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Active Items</CardTitle>
              <Calendar className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-foreground">{todayStats.activeItems}</div>
              <p className="text-xs text-muted-foreground">in inventory</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Low Stock Alerts</CardTitle>
              <AlertTriangle className="h-4 w-4 text-warning" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-warning">{todayStats.lowStockItems}</div>
              <p className="text-xs text-muted-foreground">need attention</p>
            </CardContent>
          </Card>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Pantry Items Status */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Coffee className="h-5 w-5" />
                Pantry Items Status
              </CardTitle>
              <CardDescription>Current stock levels and consumption today</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {pantryItems.map((item, index) => {
                  const Icon = item.icon;
                  return (
                    <div key={index} className="flex items-center justify-between p-3 rounded-lg border border-border">
                      <div className="flex items-center gap-3">
                        <div className="p-2 rounded-md bg-secondary">
                          <Icon className="h-4 w-4 text-secondary-foreground" />
                        </div>
                        <div>
                          <div className="font-medium">{item.name}</div>
                          <div className="text-sm text-muted-foreground">
                            Consumed: {item.consumed} {item.unit} today
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <div className="text-right">
                          <div className="font-medium">{item.stock}</div>
                          <div className="text-xs text-muted-foreground">{item.unit} left</div>
                        </div>
                        <Badge variant={getStatusColor(item.status) as any}>
                          {item.status}
                        </Badge>
                      </div>
                    </div>
                  );
                })}
              </div>
            </CardContent>
          </Card>

          {/* Recent Activity */}
          <Card>
            <CardHeader>
              <CardTitle>Recent Activity</CardTitle>
              <CardDescription>Latest consumption logs and updates</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {recentActivity.map((activity, index) => (
                  <div key={index} className="flex items-start gap-3 p-3 rounded-lg bg-muted/50">
                    <div className="w-2 h-2 rounded-full bg-primary mt-2 flex-shrink-0"></div>
                    <div className="flex-1">
                      <div className="text-sm font-medium">{activity.action}</div>
                      <div className="text-xs text-muted-foreground">
                        {activity.user} • {activity.quantity}
                      </div>
                      <div className="text-xs text-muted-foreground mt-1">{activity.time}</div>
                    </div>
                  </div>
                ))}
              </div>
              <Button variant="outline" className="w-full mt-4">
                View All Activity
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </Layout>
  );
};

export default AdminDashboard;