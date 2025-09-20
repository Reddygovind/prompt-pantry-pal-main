import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Layout } from "@/components/Layout";
import { 
  ArrowLeft, 
  Download, 
  Plus, 
  FileText,
  Calendar,
  IndianRupee,
  Eye,
  Send
} from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const VendorInvoices = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  
  const [selectedPeriod, setSelectedPeriod] = useState("january-2024");
  const [invoiceData, setInvoiceData] = useState({
    invoiceNumber: "INV-2024-001",
    invoiceDate: new Date().toISOString().split('T')[0],
    dueDate: "",
    period: "January 2024"
  });

  const consumptionData = [
    { item: "Tea", quantity: 145, unit: "cups", rate: 8, amount: 1160 },
    { item: "Coffee", quantity: 267, unit: "cups", rate: 10, amount: 2670 },
    { item: "Biscuits", quantity: 82, unit: "packets", rate: 15, amount: 1230 },
    { item: "Milk", quantity: 67, unit: "glasses", rate: 12, amount: 804 },
    { item: "Sugar", quantity: 456, unit: "sachets", rate: 5, amount: 2280 },
    { item: "Snacks", quantity: 43, unit: "packets", rate: 20, amount: 860 },
  ];

  const previousInvoices = [
    { id: "INV-2023-012", period: "December 2023", date: "2024-01-05", amount: 8240, status: "Paid" },
    { id: "INV-2023-011", period: "November 2023", date: "2023-12-05", amount: 7680, status: "Paid" },
    { id: "INV-2023-010", period: "October 2023", date: "2023-11-05", amount: 8950, status: "Paid" },
    { id: "INV-2023-009", period: "September 2023", date: "2023-10-05", amount: 7320, status: "Pending" },
  ];

  const totalAmount = consumptionData.reduce((sum, item) => sum + item.amount, 0);
  const taxRate = 0.18; // 18% GST
  const taxAmount = totalAmount * taxRate;
  const finalAmount = totalAmount + taxAmount;

  const handleGenerateInvoice = () => {
    toast({
      title: "Invoice Generated",
      description: `Invoice ${invoiceData.invoiceNumber} generated successfully.`,
    });
  };

  const handleDownloadInvoice = (format: string) => {
    toast({
      title: "Invoice Downloaded",
      description: `Invoice downloaded as ${format.toUpperCase()} successfully.`,
    });
  };

  const getStatusBadge = (status: string) => {
    switch(status) {
      case "Paid": return "success";
      case "Pending": return "warning";
      case "Overdue": return "destructive";
      default: return "default";
    }
  };

  return (
    <Layout userRole="vendor" userName="Vendor User">
      <div className="space-y-8">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Button variant="ghost" onClick={() => navigate("/vendor/dashboard")}>
              <ArrowLeft className="h-4 w-4" />
            </Button>
            <div>
              <h1 className="text-3xl font-bold text-foreground">Invoice Management</h1>
              <p className="text-muted-foreground">Generate and manage monthly invoices</p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Invoice Generation */}
          <div className="lg:col-span-2 space-y-6">
            {/* Invoice Header */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <FileText className="h-5 w-5" />
                  New Invoice
                </CardTitle>
                <CardDescription>Generate invoice for consumption period</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="invoiceNumber">Invoice Number</Label>
                    <Input
                      id="invoiceNumber"
                      value={invoiceData.invoiceNumber}
                      onChange={(e) => setInvoiceData({...invoiceData, invoiceNumber: e.target.value})}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="period">Period</Label>
                    <Select value={selectedPeriod} onValueChange={setSelectedPeriod}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="january-2024">January 2024</SelectItem>
                        <SelectItem value="december-2023">December 2023</SelectItem>
                        <SelectItem value="november-2023">November 2023</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="invoiceDate">Invoice Date</Label>
                    <Input
                      id="invoiceDate"
                      type="date"
                      value={invoiceData.invoiceDate}
                      onChange={(e) => setInvoiceData({...invoiceData, invoiceDate: e.target.value})}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="dueDate">Due Date</Label>
                    <Input
                      id="dueDate"
                      type="date"
                      value={invoiceData.dueDate}
                      onChange={(e) => setInvoiceData({...invoiceData, dueDate: e.target.value})}
                    />
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Invoice Details */}
            <Card>
              <CardHeader>
                <CardTitle>Invoice Details - {invoiceData.period}</CardTitle>
                <CardDescription>Consumption breakdown for billing period</CardDescription>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Item</TableHead>
                      <TableHead>Quantity</TableHead>
                      <TableHead>Rate</TableHead>
                      <TableHead className="text-right">Amount</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {consumptionData.map((item, index) => (
                      <TableRow key={index}>
                        <TableCell className="font-medium">{item.item}</TableCell>
                        <TableCell>{item.quantity} {item.unit}</TableCell>
                        <TableCell>₹{item.rate} per {item.unit.slice(0, -1)}</TableCell>
                        <TableCell className="text-right font-medium">₹{item.amount}</TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>

                <Separator className="my-4" />

                {/* Invoice Totals */}
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Subtotal:</span>
                    <span>₹{totalAmount}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">GST (18%):</span>
                    <span>₹{taxAmount.toFixed(2)}</span>
                  </div>
                  <Separator />
                  <div className="flex justify-between text-lg font-bold">
                    <span>Total Amount:</span>
                    <span className="text-primary">₹{finalAmount.toFixed(2)}</span>
                  </div>
                </div>

                <div className="flex gap-3 mt-6">
                  <Button onClick={handleGenerateInvoice} className="flex-1">
                    <Plus className="h-4 w-4 mr-2" />
                    Generate Invoice
                  </Button>
                  <Button variant="outline" onClick={() => handleDownloadInvoice("pdf")}>
                    <Download className="h-4 w-4 mr-2" />
                    PDF
                  </Button>
                  <Button variant="outline" onClick={() => handleDownloadInvoice("excel")}>
                    <Download className="h-4 w-4 mr-2" />
                    Excel
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Invoice History & Actions */}
          <div className="space-y-6">
            {/* Invoice Summary */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <IndianRupee className="h-5 w-5" />
                  Current Invoice Summary
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="text-center p-6 bg-muted/50 rounded-lg">
                  <div className="text-3xl font-bold text-primary">₹{finalAmount.toFixed(0)}</div>
                  <div className="text-sm text-muted-foreground mt-1">Total Amount</div>
                </div>
                
                <div className="space-y-3 text-sm">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Items:</span>
                    <span>{consumptionData.length}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Total Units:</span>
                    <span>{consumptionData.reduce((sum, item) => sum + item.quantity, 0)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Tax Rate:</span>
                    <span>18% GST</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Previous Invoices */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Calendar className="h-5 w-5" />
                  Previous Invoices
                </CardTitle>
                <CardDescription>Invoice history and status</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {previousInvoices.map((invoice) => (
                    <div key={invoice.id} className="p-3 rounded-lg border border-border">
                      <div className="flex items-center justify-between mb-2">
                        <div className="font-medium text-sm">{invoice.id}</div>
                        <Badge variant={getStatusBadge(invoice.status) as any}>
                          {invoice.status}
                        </Badge>
                      </div>
                      <div className="text-xs text-muted-foreground space-y-1">
                        <div>{invoice.period}</div>
                        <div className="flex justify-between">
                          <span>Date: {invoice.date}</span>
                          <span className="font-medium">₹{invoice.amount}</span>
                        </div>
                      </div>
                      <div className="flex gap-2 mt-2">
                        <Button size="sm" variant="ghost" className="h-6 text-xs">
                          <Eye className="h-3 w-3 mr-1" />
                          View
                        </Button>
                        <Button size="sm" variant="ghost" className="h-6 text-xs">
                          <Download className="h-3 w-3 mr-1" />
                          Download
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Quick Actions */}
            <Card>
              <CardHeader>
                <CardTitle>Quick Actions</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                <Button variant="outline" className="w-full justify-start text-sm">
                  <Send className="h-4 w-4 mr-2" />
                  Email Invoice to Admin
                </Button>
                <Button variant="outline" className="w-full justify-start text-sm">
                  <FileText className="h-4 w-4 mr-2" />
                  Generate Annual Report
                </Button>
                <Button variant="outline" className="w-full justify-start text-sm">
                  <Calendar className="h-4 w-4 mr-2" />
                  Set Due Date Reminders
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default VendorInvoices;