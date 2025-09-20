import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Layout } from "@/components/Layout";
import { Calendar, Plus, Save, ArrowLeft, Coffee, Cookie, Milk, Users } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const AdminConsumption = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  
  const [consumptionData, setConsumptionData] = useState({
    item: "",
    quantity: "",
    unit: "",
    consumedBy: "",
    consumerType: "",
    date: new Date().toISOString().split('T')[0],
    time: new Date().toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' }),
    notes: ""
  });

  const pantryItems = [
    { name: "Tea", units: ["cups", "glasses", "servings"] },
    { name: "Coffee", units: ["cups", "glasses", "servings"] },
    { name: "Biscuits", units: ["packets", "pieces", "boxes"] },
    { name: "Milk", units: ["bottles", "glasses", "liters"] },
    { name: "Sugar", units: ["sachets", "spoons", "packets"] },
    { name: "Snacks", units: ["packets", "pieces", "boxes"] }
  ];

  const recentLogs = [
    { id: 1, item: "Coffee", quantity: 2, unit: "cups", consumer: "Employee #45", type: "Employee", time: "10:30 AM" },
    { id: 2, item: "Tea", quantity: 1, unit: "cup", consumer: "Visitor", type: "Visitor", time: "10:15 AM" },
    { id: 3, item: "Biscuits", quantity: 1, unit: "packet", consumer: "Employee #23", type: "Employee", time: "09:45 AM" },
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (consumptionData.item && consumptionData.quantity && consumptionData.unit && consumptionData.consumedBy) {
      toast({
        title: "Consumption Logged",
        description: `${consumptionData.quantity} ${consumptionData.unit} of ${consumptionData.item} logged successfully.`,
      });
      
      // Reset form
      setConsumptionData({
        item: "",
        quantity: "",
        unit: "",
        consumedBy: "",
        consumerType: "",
        date: new Date().toISOString().split('T')[0],
        time: new Date().toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' }),
        notes: ""
      });
    }
  };

  const selectedItem = pantryItems.find(item => item.name === consumptionData.item);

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
              <h1 className="text-3xl font-bold text-foreground">Log Consumption</h1>
              <p className="text-muted-foreground">Record pantry item usage and track consumption</p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Consumption Form */}
          <div className="lg:col-span-2">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Plus className="h-5 w-5" />
                  New Consumption Entry
                </CardTitle>
                <CardDescription>Fill in the details to log pantry item consumption</CardDescription>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleSubmit} className="space-y-6">
                  {/* Date and Time */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="date">Date</Label>
                      <Input
                        id="date"
                        type="date"
                        value={consumptionData.date}
                        onChange={(e) => setConsumptionData({...consumptionData, date: e.target.value})}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="time">Time</Label>
                      <Input
                        id="time"
                        type="time"
                        value={consumptionData.time}
                        onChange={(e) => setConsumptionData({...consumptionData, time: e.target.value})}
                      />
                    </div>
                  </div>

                  {/* Item Selection */}
                  <div className="space-y-2">
                    <Label htmlFor="item">Pantry Item</Label>
                    <Select 
                      value={consumptionData.item} 
                      onValueChange={(value) => setConsumptionData({...consumptionData, item: value, unit: ""})}
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Select pantry item" />
                      </SelectTrigger>
                      <SelectContent>
                        {pantryItems.map((item) => (
                          <SelectItem key={item.name} value={item.name}>
                            {item.name}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  {/* Quantity and Unit */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="quantity">Quantity</Label>
                      <Input
                        id="quantity"
                        type="number"
                        min="1"
                        placeholder="Enter quantity"
                        value={consumptionData.quantity}
                        onChange={(e) => setConsumptionData({...consumptionData, quantity: e.target.value})}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="unit">Unit</Label>
                      <Select 
                        value={consumptionData.unit} 
                        onValueChange={(value) => setConsumptionData({...consumptionData, unit: value})}
                        disabled={!selectedItem}
                      >
                        <SelectTrigger>
                          <SelectValue placeholder={selectedItem ? "Select unit" : "Select item first"} />
                        </SelectTrigger>
                        <SelectContent>
                          {selectedItem?.units.map((unit) => (
                            <SelectItem key={unit} value={unit}>
                              {unit}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  {/* Consumer Information */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="consumerType">Consumer Type</Label>
                      <Select 
                        value={consumptionData.consumerType} 
                        onValueChange={(value) => setConsumptionData({...consumptionData, consumerType: value, consumedBy: ""})}
                      >
                        <SelectTrigger>
                          <SelectValue placeholder="Select consumer type" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="employee">Employee</SelectItem>
                          <SelectItem value="visitor">Visitor</SelectItem>
                          <SelectItem value="guest">Guest</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="consumedBy">Consumed By</Label>
                      <Input
                        id="consumedBy"
                        placeholder={consumptionData.consumerType ? `Enter ${consumptionData.consumerType} ID/name` : "Select type first"}
                        value={consumptionData.consumedBy}
                        onChange={(e) => setConsumptionData({...consumptionData, consumedBy: e.target.value})}
                        disabled={!consumptionData.consumerType}
                      />
                    </div>
                  </div>

                  {/* Notes */}
                  <div className="space-y-2">
                    <Label htmlFor="notes">Notes (Optional)</Label>
                    <Textarea
                      id="notes"
                      placeholder="Any additional notes about this consumption..."
                      value={consumptionData.notes}
                      onChange={(e) => setConsumptionData({...consumptionData, notes: e.target.value})}
                      rows={3}
                    />
                  </div>

                  {/* Submit Button */}
                  <Button type="submit" className="w-full" size="lg">
                    <Save className="h-4 w-4 mr-2" />
                    Log Consumption
                  </Button>
                </form>
              </CardContent>
            </Card>
          </div>

          {/* Recent Logs Sidebar */}
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Calendar className="h-5 w-5" />
                  Recent Logs
                </CardTitle>
                <CardDescription>Latest consumption entries</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {recentLogs.map((log) => (
                    <div key={log.id} className="p-3 rounded-lg border border-border space-y-2">
                      <div className="flex items-center justify-between">
                        <div className="font-medium text-sm">{log.item}</div>
                        <Badge variant="outline" className="text-xs">
                          {log.time}
                        </Badge>
                      </div>
                      <div className="text-sm text-muted-foreground">
                        {log.quantity} {log.unit}
                      </div>
                      <div className="flex items-center gap-2 text-xs text-muted-foreground">
                        <Users className="h-3 w-3" />
                        {log.consumer} ({log.type})
                      </div>
                    </div>
                  ))}
                </div>
                <Button variant="outline" className="w-full mt-4" onClick={() => navigate("/admin/reports")}>
                  View All Logs
                </Button>
              </CardContent>
            </Card>

            {/* Quick Stats */}
            <Card>
              <CardHeader>
                <CardTitle>Today's Summary</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">Total Entries</span>
                  <span className="font-medium">47</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">Employee Consumption</span>
                  <span className="font-medium">34</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">Visitor Consumption</span>
                  <span className="font-medium">13</span>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default AdminConsumption;