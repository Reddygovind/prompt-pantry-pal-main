import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Layout } from "@/components/Layout";
import { 
  ArrowLeft, 
  Download, 
  Filter, 
  BarChart3, 
  Calendar,
  TrendingUp,
  Users,
  Coffee
} from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const AdminReports = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  
  const [filters, setFilters] = useState({
    dateFrom: "",
    dateTo: "",
    itemType: "",
    consumerType: "",
    reportType: "daily"
  });

  const consumptionData = [
    { id: 1, date: "2024-01-20", time: "10:30", item: "Coffee", quantity: 2, unit: "cups", consumer: "Employee #45", type: "Employee", cost: "₹20" },
    { id: 2, date: "2024-01-20", time: "10:15", item: "Tea", quantity: 1, unit: "cup", consumer: "Visitor", type: "Visitor", cost: "₹8" },
    { id: 3, date: "2024-01-20", time: "09:45", item: "Biscuits", quantity: 1, unit: "packet", consumer: "Employee #23", type: "Employee", cost: "₹15" },
    { id: 4, date: "2024-01-20", time: "09:30", item: "Milk", quantity: 1, unit: "glass", consumer: "Employee #12", type: "Employee", cost: "₹12" },
    { id: 5, date: "2024-01-19", time: "16:20", item: "Coffee", quantity: 3, unit: "cups", consumer: "Employee #67", type: "Employee", cost: "₹30" },
    { id: 6, date: "2024-01-19", time: "15:45", item: "Tea", quantity: 2, unit: "cups", consumer: "Guest", type: "Guest", cost: "₹16" },
  ];

  const summaryStats = {
    totalConsumption: 162,
    totalCost: "₹2,840",
    averageDaily: "₹142",
    topItem: "Coffee (45%)"
  };

  const itemSummary = [
    { item: "Coffee", quantity: 67, unit: "cups", cost: "₹1,340", percentage: 45 },
    { item: "Tea", quantity: 45, unit: "cups", cost: "₹720", percentage: 30 },
    { item: "Biscuits", quantity: 28, unit: "packets", cost: "₹560", percentage: 15 },
    { item: "Milk", quantity: 22, unit: "glasses", cost: "₹220", percentage: 10 },
  ];

  const handleExportReport = (format: string) => {
    toast({
      title: "Report Exported",
      description: `Report exported as ${format.toUpperCase()} format successfully.`,
    });
  };

  const getConsumerTypeBadge = (type: string) => {
    switch(type) {
      case "Employee": return "default";
      case "Visitor": return "secondary";
      case "Guest": return "outline";
      default: return "default";
    }
  };

  return (
    <Layout userRole="admin" userName="Admin User">
      <div className="space-y-8">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Button variant="ghost" onClick={() => navigate("/admin/dashboard")}>
              <ArrowLeft className="h-4 w-4" />
            </Button>
            <div>
              <h1 className="text-3xl font-bold text-foreground">Reports & Analytics</h1>
              <p className="text-muted-foreground">View consumption reports and generate analytics</p>
            </div>
          </div>
          <div className="flex gap-3">
            <Button variant="outline" onClick={() => handleExportReport("pdf")}>
              <Download className="h-4 w-4 mr-2" />
              Export PDF
            </Button>
            <Button variant="outline" onClick={() => handleExportReport("excel")}>
              <Download className="h-4 w-4 mr-2" />
              Export Excel
            </Button>
          </div>
        </div>

        {/* Summary Stats */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Consumption</CardTitle>
              <BarChart3 className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-primary">{summaryStats.totalConsumption}</div>
              <p className="text-xs text-muted-foreground">items this month</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Cost</CardTitle>
              <TrendingUp className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-accent">{summaryStats.totalCost}</div>
              <p className="text-xs text-muted-foreground">this month</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Daily Average</CardTitle>
              <Calendar className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-foreground">{summaryStats.averageDaily}</div>
              <p className="text-xs text-muted-foreground">per day</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Top Consumed</CardTitle>
              <Coffee className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-warning">Coffee</div>
              <p className="text-xs text-muted-foreground">45% of total</p>
            </CardContent>
          </Card>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Filters */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Filter className="h-5 w-5" />
                Filters
              </CardTitle>
              <CardDescription>Customize your report view</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="reportType">Report Type</Label>
                <Select value={filters.reportType} onValueChange={(value) => setFilters({...filters, reportType: value})}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="daily">Daily Report</SelectItem>
                    <SelectItem value="weekly">Weekly Report</SelectItem>
                    <SelectItem value="monthly">Monthly Report</SelectItem>
                    <SelectItem value="custom">Custom Range</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="dateFrom">From Date</Label>
                <Input
                  id="dateFrom"
                  type="date"
                  value={filters.dateFrom}
                  onChange={(e) => setFilters({...filters, dateFrom: e.target.value})}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="dateTo">To Date</Label>
                <Input
                  id="dateTo"
                  type="date"
                  value={filters.dateTo}
                  onChange={(e) => setFilters({...filters, dateTo: e.target.value})}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="itemType">Item Type</Label>
                <Select value={filters.itemType} onValueChange={(value) => setFilters({...filters, itemType: value})}>
                  <SelectTrigger>
                    <SelectValue placeholder="All items" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="coffee">Coffee</SelectItem>
                    <SelectItem value="tea">Tea</SelectItem>
                    <SelectItem value="biscuits">Biscuits</SelectItem>
                    <SelectItem value="milk">Milk</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="consumerType">Consumer Type</Label>
                <Select value={filters.consumerType} onValueChange={(value) => setFilters({...filters, consumerType: value})}>
                  <SelectTrigger>
                    <SelectValue placeholder="All types" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="employee">Employee</SelectItem>
                    <SelectItem value="visitor">Visitor</SelectItem>
                    <SelectItem value="guest">Guest</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <Button className="w-full">
                Apply Filters
              </Button>
            </CardContent>
          </Card>

          {/* Main Report Table */}
          <div className="lg:col-span-2 space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Consumption Details</CardTitle>
                <CardDescription>Detailed consumption log with costs</CardDescription>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Date & Time</TableHead>
                      <TableHead>Item</TableHead>
                      <TableHead>Quantity</TableHead>
                      <TableHead>Consumer</TableHead>
                      <TableHead>Cost</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {consumptionData.map((entry) => (
                      <TableRow key={entry.id}>
                        <TableCell>
                          <div className="text-sm">
                            <div className="font-medium">{entry.date}</div>
                            <div className="text-muted-foreground">{entry.time}</div>
                          </div>
                        </TableCell>
                        <TableCell className="font-medium">{entry.item}</TableCell>
                        <TableCell>
                          {entry.quantity} {entry.unit}
                        </TableCell>
                        <TableCell>
                          <div className="space-y-1">
                            <div className="text-sm">{entry.consumer}</div>
                            <Badge variant={getConsumerTypeBadge(entry.type) as any} className="text-xs">
                              {entry.type}
                            </Badge>
                          </div>
                        </TableCell>
                        <TableCell className="font-medium">{entry.cost}</TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>

            {/* Item Summary */}
            <Card>
              <CardHeader>
                <CardTitle>Item-wise Summary</CardTitle>
                <CardDescription>Breakdown by pantry items</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {itemSummary.map((item, index) => (
                    <div key={index} className="flex items-center justify-between p-4 rounded-lg border border-border">
                      <div className="flex items-center gap-3">
                        <div className="w-3 h-3 rounded-full bg-primary"></div>
                        <div>
                          <div className="font-medium">{item.item}</div>
                          <div className="text-sm text-muted-foreground">
                            {item.quantity} {item.unit}
                          </div>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="font-medium">{item.cost}</div>
                        <div className="text-sm text-muted-foreground">{item.percentage}%</div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default AdminReports;