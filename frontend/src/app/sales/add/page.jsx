"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Save ,Loader2} from "lucide-react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { addNewSale, getAvlCars } from "@/action/api"
import { useToast } from "@/hooks/use-toast"
import { Toaster } from "@/components/ui/toaster"
import {
  Command,
  CommandEmpty,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command"

export default function AddSalePage() {
    const { toast } = useToast()
  
  const [isLoading, setIsLoading] = useState(false)
  const [availableCars, setavailableCars] = useState([])
  useEffect(() => {
    const fetchData = async () => {
      try {
        const result = await getAvlCars()
        console.log(result)
        setavailableCars(result)
      } catch (error) {
        console.error("Error fetching data:", error)
      }
    }
    fetchData()
  }, [])

  const router = useRouter()
  const [selectedCar, setSelectedCar] = useState(null)
  const [searchQuery, setSearchQuery] = useState("");

  const [formData, setFormData] = useState({
    carId: selectedCar?.registrationNumber,
    saleDate: "",
    saleAmount: "",
    paymentMethod: "cash",

    customerName: "",
    customerAddress: "",
    customerPhone: "",
  })



  const handleSubmit = async(e) => {
    e.preventDefault()
    const data = {
      registrationNumber: formData.carId,
      saleDate: formData.saleDate,
      salePrice: formData.saleAmount,
      paymentMethod: formData.paymentMethod,
      customer: {
        fullName: formData.customerName,
        phone: formData.customerPhone,
        address: formData.customerAddress
      }
    }
    try {
      setIsLoading(true);
      const result = await addNewSale(data)
      console.log(result)
      if (result?.error) {
        toast({
          title: "Sale Added Action Failed",
          description: result.error || "Invalid Data. Please try again.",
          variant: "actionFaild",
        });
        return;
      }
      toast({
        variant: "actionDone",
        title: "Sale Added Successfully!",
        description: "You’ll be redirected to the Sales list shortly.",
      });
     setTimeout(() => router.push('/sales'), 2000);
    } catch (err) {
      toast({
        title: "Submission Failed",
        description: "Something went wrong while submitting the Sale.",
        variant: "actionFaild",
      });
      console.log(err)
    }finally {
      setIsLoading(false)
    }
   
  }

  const handleChange = (field, value) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }));

    if (field === "carId") {
      const car = availableCars.find((c) => c.registrationNumber === value);
      setSelectedCar(car);
    }
  };


  

  return (
    <div className="space-y-6">
      <div className="flex items-center space-x-4">

        <div>
          <h1 className="text-xl font-bold tracking-tight text-[#1E2A3A]">Record Sale</h1>
          <p className="text-muted-foreground text-[15px]">Log a new vehicle sale</p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        <Card>
          <CardHeader>
            <CardTitle className="text-[#1E2A3A]">Vehicle Selection</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="carId" className="text-[#1E2A3A]">Search Vehicle</Label>
 
              <Command>
                <CommandInput
                  placeholder="Search vehicle..."
                  onValueChange={(value) => setSearchQuery(value)}
                />

                <CommandList>
                  {searchQuery.length > 0 ? (
                    <>
                      {availableCars
                        .filter((car) =>
                          `${car.name} ${car.registrationNumber} ${car.type}`
                            .toLowerCase()
                            .includes(searchQuery.toLowerCase())
                        )
                        .map((car) => (
                          <CommandItem
                            key={car.registrationNumber}
                            value={`${car.name} ${car.registrationNumber} ${car.type}`}
                            onSelect={() => {
                              handleChange("carId", car.registrationNumber);
                            }}
                          >
                            {car.name} — {car.registrationNumber} — {car.type}
                          </CommandItem>
                        ))}

                      {/* Only show "No vehicle found" if there is input AND nothing matches */}
                      {availableCars.filter((car) =>
                        `${car.name} ${car.registrationNumber} ${car.type}`
                          .toLowerCase()
                          .includes(searchQuery.toLowerCase())
                      ).length === 0 && <CommandEmpty>No vehicle found.</CommandEmpty>}
                    </>
                  ) : null}
                </CommandList>
              </Command>

            </div>

            {selectedCar && (
              <div className="p-4 bg-muted rounded-lg">
                <h4 className="font-medium mb-2">Selected Vehicle Details</h4>
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <span className="text-muted-foreground text-[#1E2A3A]">Name:</span> {selectedCar.name}
                  </div>
                  <div>
                    <span className="text-muted-foreground text-[#1E2A3A]">Registration:</span> {selectedCar.registrationNumber}
                  </div>
                  <div>
                    <span className="text-muted-foreground text-[#1E2A3A]">Type:</span> {selectedCar.type}
                  </div>
                  <div>
                    <span className="text-muted-foreground text-[#1E2A3A]">Year:</span> {selectedCar.year}
                  </div>
                  <div>
                    <span className="text-muted-foreground text-[#1E2A3A]">Price (DZD):</span>{" "}
                    {Number(selectedCar.price).toLocaleString()}
                  </div>
                  <div>
                    <span className="text-muted-foreground text-[#1E2A3A]">Status:</span> {selectedCar.status}
                  </div>
                </div>
              </div>
            )}

          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-[#1E2A3A]">Customer Information</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="customerName" className="text-[#1E2A3A]">Customer Name</Label>
                <Input
                  id="customerName"
                  value={formData.customerName}
                  onChange={(e) => handleChange("customerName", e.target.value)}
                  placeholder="e.g.Mohammed"
                  required
                  className="text-[#1E2A3A]"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="customerPhone" className="text-[#1E2A3A]">Phone Number</Label>
                <Input
                  id="customerPhone"
                  value={formData.customerPhone}
                  onChange={(e) => handleChange("customerPhone", e.target.value)}
                  placeholder="(555) 123-4567"
                  required
                  className="text-[#1E2A3A]"
                />
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="customerAddress">Customer Address</Label>
              <Input
                id="customerAddress"
                type="text"
                value={formData.customerEmail}
                onChange={(e) => handleChange("customerAddress", e.target.value)}
                placeholder="Street address, city, ZIP code"
                required
                className="text-[#1E2A3A]"
              />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-[#1E2A3A]">Sale Details</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">


            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="saleAmount" className="text-[#1E2A3A]">Sale Amount (DZD)</Label>
                <Input
                  id="saleAmount"
                  type="number"
                  value={formData.saleAmount}
                  onChange={(e) => handleChange("saleAmount", e.target.value)}
                  placeholder="Enter final sale price"
                  min="0"
                  step="0.01"
                  required
                  className="text-[#1E2A3A]"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="paymentMethod" className="text-[#1E2A3A]">Payment Method</Label>
                <Select value={formData.paymentMethod} onValueChange={(value) => handleChange("paymentMethod", value)}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Cash">Cash</SelectItem>
                    <SelectItem value="Credit Card">Financing</SelectItem>
                    <SelectItem value="Bank Transfer">Lease</SelectItem>
                    <SelectItem value="Financing">Trade-in</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

              <div className="space-y-2">
                <Label htmlFor="saleDate" className="text-[#1E2A3A]">Sale Date</Label>
                <Input
                  id="saleDate"
                  type="date"
                  value={formData.saleDate}
                  onChange={(e) => handleChange("saleDate", e.target.value)}
                  required
                />
              </div>
            </div>




          </CardContent>
        </Card>



        <div className="flex justify-end space-x-4">
          <Button type="button" variant="outline" asChild>
            <Link href="/dashboard/sales">Cancel</Link>
          </Button>
          <Button disabled={isLoading} type="submit" className="bg-[#1A73E8] hover:bg-[#272727]">
                {isLoading ? (
                  <>
                    <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                    Recording...
                  </>
                ) : (
                  <>
                    <Save className="mr-2 h-5 w-5" />
                    Recored Sale
                  </>
                )}
              </Button>
        </div>
      </form>
            <Toaster />
      
    </div>
  )
}
