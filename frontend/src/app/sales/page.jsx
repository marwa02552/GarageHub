"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Search, Plus, Eye, MoreHorizontal, Loader2, Save, Pen, } from "lucide-react"
import Link from "next/link"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { getSales, updateSale } from "@/action/api"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { useToast } from "@/hooks/use-toast"
import { Toaster } from "@/components/ui/toaster"
import { Select, SelectTrigger, SelectValue, SelectContent, SelectItem } from "@/components/ui/select"
import { Label } from "@/components/ui/label"

export default function SalesPage() {
  const [isLoading, setIsLoading] = useState(false)
  const { toast } = useToast()

  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false)
  const [salesCars, setSalesCars] = useState([])
  useEffect(() => {
    const fetchData = async () => {
      try {
        const result = await getSales()
        console.log(result)
        setSalesCars(result)
      } catch (error) {
        console.error("Error fetching data:", error)
      }
    }
    fetchData()
  }, [])
  const [selectedCar, setSelectedCar] = useState(null)
  const [formData, setFormData] = useState(null)
  const [isViewDialogOpen, setIsViewDialogOpen] = useState(false)

  const handleViewDeatil = (carId) => {
    const car = salesCars.find((c) => c.registrationNumber === carId)
    setSelectedCar(car)
    setIsViewDialogOpen(true)
  }
  const handleEdit = (carId) => {
    const car = salesCars.find((c) => c.registrationNumber === carId)
    if (!car) return
    setSelectedCar(car)
    setFormData({
      name: car.car.name || "",
      type: car.car.type || "",
      registrationNumber: car.registrationNumber || "",
      paymentMethod: car.paymentMethod || "",
      salePrice: car.salePrice || "",
      saleDate: car.saleDate || "",
      customerName: car.customer.fullName || "",
      customerPhone: car.customer.phone || "",
      customeAddress: car.customer.address || ""

    })
    setIsEditDialogOpen(true)
  }
  const handleChange = (field, value) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }))
  }
  const handleSubmit = async () => {
    setIsEditDialogOpen(true)
    const data = {
      salePrice: formData.salePrice,
      saleDate: formData.saleDate,
      paymentMethod: formData.paymentMethod,
      customer: {
        fullName: formData.customerName,
        phone: formData.customerPhone,
        address: formData.customeAddress
      }
    }
    try {
      setIsLoading(true);
      const result = await updateSale(data, selectedCar.registrationNumber)
      if (result?.error) {
        toast({
          title: "sales update Action Failed",
          description: result.error || "Invalid Data. Please try again.",
          variant: "actionFaild",
        });
        return;
      }
      toast({
        variant: "actionDone",
        title: "Sale Updated Successfully!",
        description: "You’ll be redirected to the Inspection list shortly.",
      });
      await new Promise(res => setTimeout(res, 3000));
      const newSales = await getSales()
      setSalesCars(newSales)
      setIsEditDialogOpen(false)
    } catch (err) {
      toast({
        title: "Submission Failed",
        description: "Something went wrong while updating the Sale.",
        variant: "actionFaild",
      });
    } finally {
      setIsLoading(false)

    }
  }

  const [searchTerm, setSearchTerm] = useState("")
  const [sortField, setSortField] = useState("saleDate")
  const [sortDirection, setSortDirection] = useState("desc")



  const filteredSales = salesCars?.filter(
    (sale) =>
      sale?.car?.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      sale?.car?.type.toLowerCase().includes(searchTerm.toLowerCase()) ||
      sale?.customer?.fullName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      sale?.paymentMethod.toLowerCase().includes(searchTerm.toLowerCase()) ||
      sale?.car?.registrationNumber.toLowerCase().includes(searchTerm.toLowerCase()),
  )

  const sortedSales = [...filteredSales].sort((a, b) => {
    const aValue = a[sortField]
    const bValue = b[sortField]

    if (sortDirection === "asc") {
      return aValue < bValue ? -1 : aValue > bValue ? 1 : 0
    } else {
      return aValue > bValue ? -1 : aValue < bValue ? 1 : 0
    }
  })

 


  const getPaymentMethodColor = (method) => {
    switch (method) {
      case "Cash":
        return "bg-blue-100 text-blue-800"
      case "Financing":
        return "bg-purple-100 text-purple-800"
      case "Credit Card":
        return "bg-orange-100 text-orange-800"
      case "Bank Transfer":
        return "bg-teal-100 text-teal-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
    })
  }

  

 

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-[#0d0c23]">Sales History</h1>
          <p className="text-muted-foreground text-[15px]">Track vehicle sales and customer information</p>
        </div>
        <Button asChild className="bg-[#1A73E8] hover:bg-[#272727]">
          <Link href="/sales/add">
            <Plus className="mr-2 h-4 w-4" />
            Record Sale
          </Link>
        </Button>
      </div>


      <Card>
        <CardHeader>
          <div className="flex items-center space-x-2">
            <div className="relative flex-1 max-w-sm">
              <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search sales..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-8"
              />
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="rounded-md border">
            <Table>
              <TableHeader>
                <TableRow>

                  <TableHead>
                  Vehicle

                  </TableHead>
                  <TableHead>
                      Customer Data
                  </TableHead>

                  <TableHead>
                  Sale Date
                  </TableHead>
                  <TableHead>
                  Amount

                  </TableHead>
                  <TableHead>Payment</TableHead>

                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {sortedSales?.map((sale) => (
                  <TableRow key={sale.registrationNumber}>
                    <TableCell>
                      <div>
                        <div className="font-medium text-[#0d0c23]">
                          {sale.car.type} {sale.car.name}
                        </div>
                        <div className="text-sm text-muted-foreground font-mono">{sale.registrationNumber}</div>
                      </div>
                    </TableCell>

                    <TableCell>
                      <div>
                        <div className="font-medium text-[#0d0c23]">
                          {sale.customer.fullName}
                        </div>
                        <div className="text-sm text-muted-foreground font-mono ">{sale.customer.phone}</div>
                      </div>
                    </TableCell>

                    <TableCell className="text-[#0d0c23]">{formatDate(sale.saleDate)}</TableCell>
                    <TableCell>
                      <div className="font-bold text-green-600">{sale.salePrice}</div>
                    </TableCell>
                    <TableCell>
                      <Badge className={getPaymentMethodColor(sale.paymentMethod)}>
                        {sale.paymentMethod.charAt(0).toUpperCase() + sale.paymentMethod.slice(1)}
                      </Badge>
                    </TableCell>

                    <TableCell className="text-right">
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="ghost" className="h-8 w-8 p-0">
                            <span className="sr-only">Open menu</span>
                            <MoreHorizontal className="h-4 w-4" />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                          <DropdownMenuItem onClick={() => handleViewDeatil(sale.registrationNumber)}>
                            <Eye className="mr-2 h-4 w-4" />
                            View Details
                          </DropdownMenuItem>

                          <DropdownMenuItem onClick={() => handleEdit(sale?.registrationNumber)} >
                            <Pen className="mr-2 h-4 w-4" />
                            Edit
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>

          {sortedSales.length === 0 && (
            <div className="text-center py-8">
              <p className="text-muted-foreground">No sales found matching your search.</p>
            </div>
          )}
        </CardContent>
      </Card>

      <Dialog open={isEditDialogOpen} onOpenChange={setIsEditDialogOpen}>

        {formData && (
          <DialogContent className="sm:max-w-[500px]">
            <DialogHeader>
              <DialogTitle>Update Car Sale Information</DialogTitle>
            </DialogHeader>
            <div>
              <label className="text-xs text-muted-foreground uppercase tracking-wider">Vehicle Detail</label>
              <p className="">{selectedCar?.car.name}{" "} {selectedCar?.car.type}</p>
              <p className="text-[15px] text-muted-foreground">{selectedCar?.registrationNumber}</p>
            </div>
            <p className="font-semibold text-[15px] text-[#0d0c23]">Update Customer Information</p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="mb-1">
                <label className="text-sm font-medium text-[#0d0c23]">Cutomer Full Name </label>
                <Input type="text" value={formData.customerName} onChange={(e) => handleChange("customerName", e.target.value)} />
              </div>
              <div className="mb-1">
                <label className="text-sm font-medium text-[#0d0c23]">Cutomer Phone </label>
                <Input type="text" value={formData.customerPhone} onChange={(e) => handleChange("customerPhone", e.target.value)} />
              </div>
            </div>
            <div className="mb-1">
              <label className="text-sm font-medium text-[#0d0c23]">Cutomer Address </label>
              <Input type="text" value={formData.customeAddress} onChange={(e) => handleChange("customeAddress", e.target.value)} />
            </div>
            <p className="font-semibold text-[15px] text-[#0d0c23]">Update Sale Information</p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="mb-1">
                <label className="text-sm font-medium text-[#0d0c23]">Sale Price</label>
                <Input type="number" value={formData.salePrice} onChange={(e) => handleChange("salePrice", e.target.value)} />
              </div>

              <div className="mb-1">
                <label className="text-sm font-medium text-[#0d0c23]">Payment Method</label>
                <Select value={formData.paymentMethod} onValueChange={(val) => handleChange("paymentMethod", val)}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select Payment Methode" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Cash">Cash</SelectItem>
                    <SelectItem value="Credit Card">Credit Card</SelectItem>
                    <SelectItem value="Bank Transfer">Bank Transfer</SelectItem>
                    <SelectItem value="Financing">Financing</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
            <div className="mb-1">
              <label htmlFor="saleDate" className="text-sm font-medium text-[#0d0c23]">Sale Date</label>
              <Input
                className="text-[#1E2A3A]"
                id="saleDate"
                type="date"
                value={formData.saleDate}
                onChange={(e) => handleChange("saleDate", e.target.value)}
                required
              />
            </div>

           <div className="flex flex-row justify-between ">
            <Button variant="outline" onClick={()=>setIsEditDialogOpen(false)}>Cancel</Button>
           <Button disabled={isLoading} onClick={handleSubmit} className="bg-[#1A73E8] hover:bg-[#272727]">
              {isLoading ? (
                <>
                  <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                  Saving...
                </>
              ) : (
                <>
                  <Save className="mr-2 h-5 w-5" />
                  Save Changes
                </>
              )}
            </Button>
           </div>

          </DialogContent>
        )}
      </Dialog>
      <Dialog open={isViewDialogOpen} onOpenChange={setIsViewDialogOpen}>
        <DialogContent>
          <DialogTitle className="text-2xl font-bold">Inspection Details</DialogTitle>
          <DialogDescription className="text-sm text-muted-foreground">
            Detailed report of the vehicle Sale.</DialogDescription>
          <h3 className="text-sm font-semibold text-gray-600 uppercase tracking-wide ">            Vehicle Information          </h3>
          <div>
            <p className="text-lg font-semibold text-gray-900">
              {selectedCar?.car.name} ({selectedCar?.car.type})
            </p>
            <p className="text-sm text-gray-500">{selectedCar?.registrationNumber}</p>
          </div>
          <h3  className="text-sm font-semibold text-gray-600 uppercase tracking-wide ">Sale Information</h3>
          <div>
            <div className="grid grid-cols-3 gap-6">
              <div>
                <Label className="text-xs text-muted-foreground uppercase tracking-wider">
                  Sale Date
                </Label>
                <p>{new Date(selectedCar?.saleDate).toLocaleDateString("en-US", {
                  year: "numeric",
                  month: "short",
                  day: "numeric",
                })}</p>
              </div>
              <div>
                <Label className="text-xs text-muted-foreground uppercase tracking-wider">
                  salePrice (DZD)
                </Label>
                <p className="text-lg font-bold text-green-600 ">{selectedCar?.salePrice}</p>
              </div>
              <div>
                <Label className="text-xs text-muted-foreground uppercase tracking-wider">
                paymentMethod
                </Label>
                <p >{selectedCar?.paymentMethod}</p>
              </div>
            </div>
          </div>
          <h3  className="text-sm font-semibold text-gray-600 uppercase tracking-wide ">Customer Information</h3>
          <div className="grid grid-cols-2 gap-6">
             <div>
             <Label className="text-xs text-muted-foreground uppercase tracking-wider">
                Customer Address
                </Label>
                <p >{selectedCar?.customer.fullName}</p>

             </div>
             <div>
             <Label className="text-xs text-muted-foreground uppercase tracking-wider">
                Customer Phone number
                </Label>
                <p >{selectedCar?.customer.phone}</p>

             </div>
          </div>
          <div>
          <Label className="text-xs text-muted-foreground uppercase tracking-wider">
                Address
                </Label>
                <p >{selectedCar?.customer.address}</p>

          </div>

        </DialogContent>
      </Dialog>
      <Toaster />

    </div>
  )
}
