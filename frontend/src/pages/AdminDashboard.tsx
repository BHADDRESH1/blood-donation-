
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger, DialogFooter } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { motion } from "framer-motion";
import {
    Users,
    Activity,
    Droplets,
    AlertCircle,
    TrendingUp,
    MapPin,
    FileText,
    Plus,
    Package
} from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

// Mock Data
const stats = [
    { label: "Total Donors", value: "10,234", icon: Users, trend: "+12%", color: "text-blue-500", bg: "bg-blue-500/10" },
    { label: "Blood Units", value: "1,452", icon: Droplets, trend: "+5%", color: "text-primary", bg: "bg-primary/10" },
    { label: "Active Requests", value: "48", icon: Activity, trend: "-2%", color: "text-amber-500", bg: "bg-amber-500/10" },
    { label: "Critical Shortage", value: "3", icon: AlertCircle, trend: "Stable", color: "text-destructive", bg: "bg-destructive/10" },
];

const initialDonations = [
    { id: 1, donor: "Sarah Johnson", type: "O-", location: "City General Hospital", status: "Completed", date: "2024-03-15" },
    { id: 2, donor: "Michael Chen", type: "A+", location: "St. Mary's Medical", status: "Pending", date: "2024-03-15" },
    { id: 3, donor: "Emily Rodriguez", type: "B+", location: "Community Clinic", status: "Cancelled", date: "2024-03-14" },
    { id: 4, donor: "David Kim", type: "AB+", location: "City General Hospital", status: "Completed", date: "2024-03-14" },
    { id: 5, donor: "Jessica Brown", type: "O+", location: "Red Cross Center", status: "In Progress", date: "2024-03-13" },
];

const nearbyRequests = [
    { id: 1, hospital: "City General Hospital", type: "O-", quantity: "2 Units", urgency: "Critical", location: "Downtown", requestDate: "2024-03-16", contact: "Dr. Smith" },
    { id: 2, hospital: "St. Mary's Medical", type: "AB-", quantity: "1 Unit", urgency: "High", location: "Midtown", requestDate: "2024-03-16", contact: "Nurse Joy" },
    { id: 3, hospital: "Children's Hospital", type: "A+", quantity: "3 Units", urgency: "Medium", location: "Westside", requestDate: "2024-03-15", contact: "Admin Desk" },
];

const initialInventory = [
    { id: 1, type: "A+", quantity: 45, status: "Good", lastUpdated: "2024-03-16" },
    { id: 2, type: "O-", quantity: 5, status: "Critical", lastUpdated: "2024-03-15" },
    { id: 3, type: "AB+", quantity: 12, status: "Low", lastUpdated: "2024-03-14" },
    { id: 4, type: "B+", quantity: 28, status: "Good", lastUpdated: "2024-03-16" },
];

const bloodTypes = ["A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"];

const AdminDashboard = () => {
    const [donations] = useState(initialDonations);
    const [inventory, setInventory] = useState(initialInventory);

    // Selection State for View Modals
    const [selectedDonation, setSelectedDonation] = useState<typeof initialDonations[0] | null>(null);
    const [selectedRequest, setSelectedRequest] = useState<typeof nearbyRequests[0] | null>(null);

    const [isAddInventoryOpen, setIsAddInventoryOpen] = useState(false);

    // Inventory Form State
    const [inventoryType, setInventoryType] = useState("");
    const [inventoryQuantity, setInventoryQuantity] = useState("");

    const handleDownloadReport = () => {
        toast.promise(
            new Promise((resolve) => setTimeout(resolve, 2000)),
            {
                loading: 'Generating report...',
                success: 'Report downloaded successfully!',
                error: 'Error generating report',
            }
        );
    };

    const handleAddInventory = (e: React.FormEvent) => {
        e.preventDefault();

        const newQuantity = parseInt(inventoryQuantity);
        if (isNaN(newQuantity) || newQuantity <= 0) return;

        // Update local state if item exists, else add new
        setInventory(prev => {
            const existing = prev.find(item => item.type === inventoryType);
            if (existing) {
                return prev.map(item =>
                    item.type === inventoryType
                        ? { ...item, quantity: item.quantity + newQuantity, status: item.quantity + newQuantity > 10 ? "Good" : "Low" }
                        : item
                );
            } else {
                return [...prev, {
                    id: Date.now(),
                    type: inventoryType,
                    quantity: newQuantity,
                    status: newQuantity > 10 ? "Good" : "Low",
                    lastUpdated: new Date().toISOString().split('T')[0]
                }];
            }
        });

        toast.success(`Added ${inventoryQuantity} units of ${inventoryType} to inventory.`);
        setIsAddInventoryOpen(false);
        setInventoryType("");
        setInventoryQuantity("");
    };

    return (
        <div className="min-h-screen bg-background flex flex-col">
            <Navbar />

            <main className="flex-1 pt-24 pb-16">
                <div className="container mx-auto px-4">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="mb-8 flex flex-col md:flex-row md:items-center justify-between gap-4"
                    >
                        <div>
                            <h1 className="font-display text-3xl font-bold text-foreground">Admin Dashboard</h1>
                            <p className="text-muted-foreground mt-1">Overview of blood bank status and donations.</p>
                        </div>
                        <div className="flex gap-3">
                            <Button variant="outline" onClick={handleDownloadReport}>
                                <FileText className="h-4 w-4 mr-2" />
                                Download Report
                            </Button>

                            <Dialog open={isAddInventoryOpen} onOpenChange={setIsAddInventoryOpen}>
                                <DialogTrigger asChild>
                                    <Button variant="hero">
                                        <Plus className="h-4 w-4 mr-2" />
                                        Add Inventory
                                    </Button>
                                </DialogTrigger>
                                <DialogContent>
                                    <DialogHeader>
                                        <DialogTitle>Add to Inventory</DialogTitle>
                                        <DialogDescription>
                                            Record new blood units entering the inventory.
                                        </DialogDescription>
                                    </DialogHeader>
                                    <form onSubmit={handleAddInventory} className="space-y-4">
                                        <div className="space-y-2">
                                            <Label>Blood Type</Label>
                                            <Select value={inventoryType} onValueChange={setInventoryType} required>
                                                <SelectTrigger>
                                                    <SelectValue placeholder="Select blood type" />
                                                </SelectTrigger>
                                                <SelectContent>
                                                    {bloodTypes.map(type => (
                                                        <SelectItem key={type} value={type}>{type}</SelectItem>
                                                    ))}
                                                </SelectContent>
                                            </Select>
                                        </div>
                                        <div className="space-y-2">
                                            <Label>Quantity (Units)</Label>
                                            <Input
                                                type="number"
                                                min="1"
                                                placeholder="Enter quantity"
                                                value={inventoryQuantity}
                                                onChange={(e) => setInventoryQuantity(e.target.value)}
                                                required
                                            />
                                        </div>
                                        <DialogFooter>
                                            <Button type="button" variant="outline" onClick={() => setIsAddInventoryOpen(false)}>Cancel</Button>
                                            <Button type="submit" variant="hero">Add Units</Button>
                                        </DialogFooter>
                                    </form>
                                </DialogContent>
                            </Dialog>
                        </div>
                    </motion.div>

                    {/* Stats Grid */}
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                        {stats.map((stat, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: index * 0.1 }}
                            >
                                <Card>
                                    <CardContent className="p-6 flex items-center justify-between">
                                        <div>
                                            <p className="text-sm font-medium text-muted-foreground mb-1">{stat.label}</p>
                                            <h3 className="text-2xl font-bold text-foreground">{stat.value}</h3>
                                            <p className={`text-xs font-medium mt-1 flex items-center ${stat.trend.includes("+") ? "text-green-500" :
                                                stat.trend.includes("-") ? "text-red-500" : "text-muted-foreground"
                                                }`}>
                                                {stat.trend.includes("+") ? <TrendingUp className="h-3 w-3 mr-1" /> : null}
                                                {stat.trend} from last month
                                            </p>
                                        </div>
                                        <div className={`h-12 w-12 rounded-xl flex items-center justify-center ${stat.bg}`}>
                                            <stat.icon className={`h-6 w-6 ${stat.color}`} />
                                        </div>
                                    </CardContent>
                                </Card>
                            </motion.div>
                        ))}
                    </div>

                    {/* Main Content Tabs */}
                    <Tabs defaultValue="donations" className="space-y-6">
                        <TabsList className="bg-muted/50 p-1">
                            <TabsTrigger value="donations">Recent Donations</TabsTrigger>
                            <TabsTrigger value="requests">Hospital Requests</TabsTrigger>
                            <TabsTrigger value="inventory">Inventory</TabsTrigger>
                        </TabsList>

                        <TabsContent value="donations" className="space-y-4">
                            <Card>
                                <CardHeader>
                                    <CardTitle>Recent Donation Activity</CardTitle>
                                </CardHeader>
                                <CardContent>
                                    <div className="overflow-x-auto">
                                        <table className="w-full text-sm text-left">
                                            <thead className="bg-muted/50 text-muted-foreground font-medium">
                                                <tr>
                                                    <th className="px-4 py-3 rounded-l-lg">Donor Name</th>
                                                    <th className="px-4 py-3">Blood Type</th>
                                                    <th className="px-4 py-3">Location</th>
                                                    <th className="px-4 py-3">Date</th>
                                                    <th className="px-4 py-3">Status</th>
                                                    <th className="px-4 py-3 rounded-r-lg text-right">Actions</th>
                                                </tr>
                                            </thead>
                                            <tbody className="divide-y divide-border/50">
                                                {donations.map((donation) => (
                                                    <tr key={donation.id} className="hover:bg-muted/20 transition-colors">
                                                        <td className="px-4 py-3 font-medium text-foreground">{donation.donor}</td>
                                                        <td className="px-4 py-3">
                                                            <Badge variant="outline" className="font-mono">{donation.type}</Badge>
                                                        </td>
                                                        <td className="px-4 py-3 text-muted-foreground">{donation.location}</td>
                                                        <td className="px-4 py-3 text-muted-foreground">{donation.date}</td>
                                                        <td className="px-4 py-3">
                                                            <Badge variant={
                                                                donation.status === "Completed" ? "success" :
                                                                    donation.status === "Pending" ? "warning" :
                                                                        donation.status === "In Progress" ? "secondary" : "destructive"
                                                            }>
                                                                {donation.status}
                                                            </Badge>
                                                        </td>
                                                        <td className="px-4 py-3 text-right">
                                                            <Button
                                                                variant="ghost"
                                                                size="sm"
                                                                onClick={() => setSelectedDonation(donation)}
                                                            >
                                                                Details
                                                            </Button>
                                                        </td>
                                                    </tr>
                                                ))}
                                            </tbody>
                                        </table>
                                    </div>
                                </CardContent>
                            </Card>
                        </TabsContent>

                        <TabsContent value="requests" className="space-y-4">
                            <Card>
                                <CardHeader>
                                    <CardTitle>Urgent Hospital Requests</CardTitle>
                                </CardHeader>
                                <CardContent>
                                    <div className="space-y-4">
                                        {nearbyRequests.map((request) => (
                                            <div key={request.id} className="flex items-center justify-between p-4 border rounded-xl bg-card hover:shadow-sm transition-shadow">
                                                <div className="flex items-start gap-4">
                                                    <div className="h-10 w-10 rounded-lg bg-red-100 flex items-center justify-center text-red-600 font-bold shrink-0">
                                                        {request.type}
                                                    </div>
                                                    <div>
                                                        <h4 className="font-semibold text-foreground">{request.hospital}</h4>
                                                        <div className="flex items-center gap-3 text-sm text-muted-foreground mt-1">
                                                            <span className="flex items-center gap-1">
                                                                <Droplets className="h-3.5 w-3.5" /> {request.quantity}
                                                            </span>
                                                            <span className="flex items-center gap-1">
                                                                <MapPin className="h-3.5 w-3.5" /> {request.location}
                                                            </span>
                                                        </div>
                                                    </div>
                                                </div>
                                                <div className="flex items-center gap-3">
                                                    <Badge variant={request.urgency === "Critical" ? "destructive" : "warning"}>
                                                        {request.urgency}
                                                    </Badge>
                                                    <Button size="sm" variant="outline" onClick={() => setSelectedRequest(request)}>View</Button>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </CardContent>
                            </Card>
                        </TabsContent>

                        <TabsContent value="inventory" className="space-y-4">
                            <Card>
                                <CardHeader>
                                    <CardTitle>Current Inventory Status</CardTitle>
                                </CardHeader>
                                <CardContent>
                                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
                                        {inventory.map((item) => (
                                            <div key={item.id} className="p-4 border rounded-lg bg-card flex flex-col items-center text-center">
                                                <div className="h-12 w-12 rounded-full bg-red-100 flex items-center justify-center text-red-600 font-bold text-xl mb-2">
                                                    {item.type}
                                                </div>
                                                <h3 className="text-2xl font-bold">{item.quantity} <span className="text-sm font-normal text-muted-foreground">Units</span></h3>
                                                <Badge variant={item.status === "Critical" ? "destructive" : item.status === "Low" ? "warning" : "success"} className="mt-2">
                                                    {item.status}
                                                </Badge>
                                            </div>
                                        ))}
                                    </div>

                                    <h3 className="font-semibold text-lg mb-4 flex items-center">
                                        <Package className="mr-2 h-5 w-5" /> Detailed Inventory List
                                    </h3>

                                    <div className="overflow-x-auto">
                                        <table className="w-full text-sm text-left">
                                            <thead className="bg-muted/50 text-muted-foreground font-medium">
                                                <tr>
                                                    <th className="px-4 py-3 rounded-l-lg">Blood Type</th>
                                                    <th className="px-4 py-3">Quantity</th>
                                                    <th className="px-4 py-3">Status</th>
                                                    <th className="px-4 py-3 rounded-r-lg">Last Updated</th>
                                                </tr>
                                            </thead>
                                            <tbody className="divide-y divide-border/50">
                                                {inventory.map((item) => (
                                                    <tr key={item.id} className="hover:bg-muted/20 transition-colors">
                                                        <td className="px-4 py-3 font-bold">{item.type}</td>
                                                        <td className="px-4 py-3">{item.quantity} Units</td>
                                                        <td className="px-4 py-3">
                                                            <Badge variant={item.status === "Critical" ? "destructive" : item.status === "Low" ? "warning" : "success"}>
                                                                {item.status}
                                                            </Badge>
                                                        </td>
                                                        <td className="px-4 py-3 text-muted-foreground">{item.lastUpdated}</td>
                                                    </tr>
                                                ))}
                                            </tbody>
                                        </table>
                                    </div>
                                </CardContent>
                            </Card>
                        </TabsContent>
                    </Tabs>

                    {/* Donation Details Dialog */}
                    <Dialog open={!!selectedDonation} onOpenChange={(open) => !open && setSelectedDonation(null)}>
                        <DialogContent className="sm:max-w-md">
                            <DialogHeader>
                                <DialogTitle>Donation Details</DialogTitle>
                                <DialogDescription>
                                    Detailed information about this donation.
                                </DialogDescription>
                            </DialogHeader>
                            {selectedDonation && (
                                <div className="space-y-4">
                                    <div className="grid grid-cols-2 gap-4">
                                        <div className="space-y-1">
                                            <Label className="text-muted-foreground">Donor Name</Label>
                                            <p className="font-medium">{selectedDonation.donor}</p>
                                        </div>
                                        <div className="space-y-1">
                                            <Label className="text-muted-foreground">Blood Type</Label>
                                            <div className="flex items-center gap-2">
                                                <Droplets className="h-4 w-4 text-primary" />
                                                <span className="font-bold">{selectedDonation.type}</span>
                                            </div>
                                        </div>
                                        <div className="space-y-1">
                                            <Label className="text-muted-foreground">Location</Label>
                                            <p className="text-sm">{selectedDonation.location}</p>
                                        </div>
                                        <div className="space-y-1">
                                            <Label className="text-muted-foreground">Date</Label>
                                            <p className="text-sm">{selectedDonation.date}</p>
                                        </div>
                                        <div className="space-y-1 col-span-2">
                                            <Label className="text-muted-foreground">Status</Label>
                                            <div className="mt-1">
                                                <Badge variant={
                                                    selectedDonation.status === "Completed" ? "success" :
                                                        selectedDonation.status === "Pending" ? "warning" :
                                                            selectedDonation.status === "In Progress" ? "secondary" : "destructive"
                                                }>
                                                    {selectedDonation.status}
                                                </Badge>
                                            </div>
                                        </div>
                                    </div>
                                    <DialogFooter className="sm:justify-end">
                                        <Button type="button" variant="secondary" onClick={() => setSelectedDonation(null)}>
                                            Close
                                        </Button>
                                    </DialogFooter>
                                </div>
                            )}
                        </DialogContent>
                    </Dialog>

                    {/* Request Details Dialog */}
                    <Dialog open={!!selectedRequest} onOpenChange={(open) => !open && setSelectedRequest(null)}>
                        <DialogContent className="sm:max-w-md">
                            <DialogHeader>
                                <DialogTitle>Request Details</DialogTitle>
                                <DialogDescription>
                                    Urgent request information.
                                </DialogDescription>
                            </DialogHeader>
                            {selectedRequest && (
                                <div className="space-y-4">
                                    <div className="p-4 bg-red-50 rounded-lg border border-red-100 mb-4">
                                        <div className="flex items-center gap-3">
                                            <AlertCircle className="h-5 w-5 text-red-600" />
                                            <div>
                                                <p className="font-bold text-red-800">Urgency: {selectedRequest.urgency}</p>
                                                <p className="text-xs text-red-600">Action required immediately</p>
                                            </div>
                                        </div>
                                    </div>

                                    <div className="grid grid-cols-2 gap-4">
                                        <div className="space-y-1 col-span-2">
                                            <Label className="text-muted-foreground">Hospital</Label>
                                            <p className="font-medium text-lg">{selectedRequest.hospital}</p>
                                        </div>
                                        <div className="space-y-1">
                                            <Label className="text-muted-foreground">Blood Type</Label>
                                            <div className="flex items-center gap-2">
                                                <Droplets className="h-4 w-4 text-primary" />
                                                <span className="font-bold">{selectedRequest.type}</span>
                                            </div>
                                        </div>
                                        <div className="space-y-1">
                                            <Label className="text-muted-foreground">Quantity Needed</Label>
                                            <p className="font-medium">{selectedRequest.quantity}</p>
                                        </div>
                                        <div className="space-y-1">
                                            <Label className="text-muted-foreground">Location</Label>
                                            <p className="text-sm">{selectedRequest.location}</p>
                                        </div>
                                        <div className="space-y-1">
                                            <Label className="text-muted-foreground">Request Date</Label>
                                            <p className="text-sm">{selectedRequest.requestDate}</p>
                                        </div>
                                        <div className="space-y-1 col-span-2">
                                            <Label className="text-muted-foreground">Contact Person</Label>
                                            <p className="text-sm font-mono bg-muted p-2 rounded">{selectedRequest.contact}</p>
                                        </div>
                                    </div>
                                    <DialogFooter className="sm:justify-end gap-2">
                                        <Button type="button" variant="outline" onClick={() => setSelectedRequest(null)}>
                                            Close
                                        </Button>
                                        <Button type="button" variant="hero" onClick={() => {
                                            toast.success("Request approved and processing started.");
                                            setSelectedRequest(null);
                                        }}>
                                            Approve Request
                                        </Button>
                                    </DialogFooter>
                                </div>
                            )}
                        </DialogContent>
                    </Dialog>
                </div>
            </main>

            <Footer />
        </div>
    );
};

export default AdminDashboard;
