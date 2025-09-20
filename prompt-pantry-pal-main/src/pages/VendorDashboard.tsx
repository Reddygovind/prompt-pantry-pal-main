import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Layout } from "@/components/Layout";
import { 
  DollarSign, 
  Package, 
  TrendingUp,
  FileText,
  Edit3,
  Save,
  IndianRupee,
  ShoppingCart
} from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const VendorDashboard = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  
  const [editingItem, setEditingItem] = useState<string | null>(null);
  const [prices, setPrices] = useState({
    "Tea": 8,
    "Coffee": 10,
    "Biscuits": 15,
    "Milk": 12,
    "Sugar": 5,
    "Snacks": 20
  });

  const salesData = [
    { item: "Tea", quantitySold: 45, unit: "cups", price: 8, revenue: 360, trend: "+12%" },
    { item: "Coffee", quantitySold: 67, unit: "cups", price: 10, revenue: 670, trend: "+8%" },
    { item: "Biscuits", quantitySold: 28, unit: "packets", price: 15, revenue: 420, trend: "-3%" },
    { item: "Milk", quantitySold: 22, unit: "glasses", price: 12, revenue: 264, trend: "+5%" },
    { item: "Sugar", quantitySold: 156, unit: "sachets", price: 5, revenue: 780, trend: "+15%" },
    { item: "Snacks", quantitySold: 18, unit: "packets", price: 20, revenue: 360, trend: "+22%" },
  ];

  const monthlyStats = {
    totalRevenue: 2854,
    totalQuantity: 336,
    averageOrderValue: 8.5,
    topSellingItem: "Coffee"
  };

  const recentOrders = [
    { id: "INV-001", date: "2024-01-20", items: 47, amount: 285, status: "Pending" },
    { id: "INV-002", date: "2024-01-19", items: 52, amount: 312, status: "Paid" },
    { id: "INV-003", date: "2024-01-18", items: 38, amount: 198, status: "Paid" },
  ];

  const handlePriceUpdate = (item: string, newPrice: number) => {
    setPrices({...prices, [item]: newPrice});
    setEditingItem(null);
    toast({
      title: "Price Updated",
      description: `${item} price updated to ₹${newPrice}`,
    });
  };

  const getTrendColor = (trend: string) => {
    if (trend.startsWith('+')) return 'text-success';
    if (trend.startsWith('-')) return 'text-destructive';
    return 'text-muted-foreground';
  };

  const getStatusBadge = (status: string) => {
    switch(status) {
      case "Paid": return "success";
      case "Pending": return "warning";
      default: return "default";
    }
  };

  return (
    <Layout userRole="vendor" userName="Vendor User">
      <div className="space-y-8">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-foreground">Vendor Dashboard</h1>
            <p className="text-muted-foreground">Manage pricing, monitor sales, and generate invoices</p>
          </div>
          <div className="flex gap-3">
            <Button onClick={() => navigate("/vendor/invoices")} className="flex items-center gap-2">
              <FileText className="h-4 w-4" />
              Generate Invoice
            </Button>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Monthly Revenue</CardTitle>
              <IndianRupee className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-success">₹{monthlyStats.totalRevenue}</div>
              <p className="text-xs text-muted-foreground">+12% from last month</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Quantity Sold</CardTitle>
              <Package className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-primary">{monthlyStats.totalQuantity}</div>
              <p className="text-xs text-muted-foreground">items this month</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Avg. Order Value</CardTitle>
              <TrendingUp className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-accent">₹{monthlyStats.averageOrderValue}</div>
              <p className="text-xs text-muted-foreground">per transaction</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Top Selling</CardTitle>
              <ShoppingCart className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-warning">{monthlyStats.topSellingItem}</div>
              <p className="text-xs text-muted-foreground">67 cups sold</p>
            </CardContent>
          </Card>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Price Management */}
          <div className="lg:col-span-2">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <DollarSign className="h-5 w-5" />
                  Price Management & Sales
                </CardTitle>
                <CardDescription>Update item prices and view sales performance</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {salesData.map((item, index) => (
                    <div key={index} className="p-4 rounded-lg border border-border">
                      <div className="flex items-center justify-between">
                        <div className="flex-1">
                          <div className="flex items-center justify-between mb-2">
                            <h3 className="font-medium">{item.item}</h3>
                            <div className="flex items-center gap-2">
                              {editingItem === item.item ? (
                                <div className="flex items-center gap-2">
                                  <Input
                                    type="number"
                                    defaultValue={item.price}
                                    className="w-20 h-8"
                                    onKeyDown={(e) => {
                                      if (e.key === 'Enter') {
                                        handlePriceUpdate(item.item, Number(e.currentTarget.value));
                                      }
                                      if (e.key === 'Escape') {
                                        setEditingItem(null);
                                      }
                                    }}
                                    autoFocus
                                  />
                                  <Button 
                                    size="sm" 
                                    variant="ghost"
                                    onClick={() => {
                                      const input = document.querySelector(`input[defaultValue="${item.price}"]`) as HTMLInputElement;
                                      if (input) {
                                        handlePriceUpdate(item.item, Number(input.value));
                                      }
                                    }}
                                  >
                                    <Save className="h-3 w-3" />
                                  </Button>
                                </div>
                              ) : (
                                <div className="flex items-center gap-2">
                                  <span className="font-medium">₹{item.price}/{item.unit.slice(0, -1)}</span>
                                  <Button 
                                    size="sm" 
                                    variant="ghost" 
                                    onClick={() => setEditingItem(item.item)}
                                  >
                                    <Edit3 className="h-3 w-3" />
                                  </Button>
                                </div>
                              )}
                            </div>
                          </div>
                          
                          <div className="grid grid-cols-3 gap-4 text-sm">
                            <div>
                              <div className="text-muted-foreground">Quantity Sold</div>
                              <div className="font-medium">{item.quantitySold} {item.unit}</div>
                            </div>
                            <div>
                              <div className="text-muted-foreground">Revenue</div>
                              <div className="font-medium">₹{item.revenue}</div>
                            </div>
                            <div>
                              <div className="text-muted-foreground">Trend</div>
                              <div className={`font-medium ${getTrendColor(item.trend)}`}>
                                {item.trend}
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Recent Orders */}
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <FileText className="h-5 w-5" />
                  Recent Orders
                </CardTitle>
                <CardDescription>Latest invoicing activity</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {recentOrders.map((order) => (
                    <div key={order.id} className="p-3 rounded-lg border border-border">
                      <div className="flex items-center justify-between mb-2">
                        <div className="font-medium text-sm">{order.id}</div>
                        <Badge variant={getStatusBadge(order.status) as any}>
                          {order.status}
                        </Badge>
                      </div>
                      <div className="text-sm text-muted-foreground space-y-1">
                        <div>Date: {order.date}</div>
                        <div>{order.items} items • ₹{order.amount}</div>
                      </div>
                    </div>
                  ))}
                </div>
                <Button 
                  variant="outline" 
                  className="w-full mt-4"
                  onClick={() => navigate("/vendor/invoices")}
                >
                  View All Orders
                </Button>
              </CardContent>
            </Card>

            {/* Quick Actions */}
            <Card>
              <CardHeader>
                <CardTitle>Quick Actions</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <Button variant="outline" className="w-full justify-start">
                  <FileText className="h-4 w-4 mr-2" />
                  Generate Monthly Report
                </Button>
                <Button variant="outline" className="w-full justify-start">
                  <Package className="h-4 w-4 mr-2" />
                  Update Inventory Status
                </Button>
                <Button variant="outline" className="w-full justify-start">
                  <DollarSign className="h-4 w-4 mr-2" />
                  Bulk Price Update
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default VendorDashboard;