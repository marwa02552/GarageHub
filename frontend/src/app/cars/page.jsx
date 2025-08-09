"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Plus, Search, MoreHorizontal, Edit, Trash2, Eye } from "lucide-react"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import Link from "next/link"
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog"
import { getCars, getCCarById, updateCar } from "@/action/api"
import { useToast } from "@/hooks/use-toast"
import { Toaster } from "@/components/ui/toaster"
import { Save, Shield, Loader2 } from "lucide-react"

export default function CarsPage() {
    const { toast } = useToast()
  
  const [cars, setCars] = useState([])
    const [isLoading, setIsLoading] = useState(false)
  
  useEffect(() => {
    const fetchData = async () => {
      try {
        const result = await getCars()
        console.log(result)
        setCars(result)
      } catch (error) {
        console.error("Error fetching data:", error)
      }
    }
    fetchData() // Execute the async function
  }, [])
  // Mock data for cars
  const allCars = [
    {
      id: 1,
      make: "Honda",
      model: "Civic",
      year: 2019,
      vin: "1HGBH41JXMN109186",
      price: 18500,
      status: "Available",
      mileage: 45000,
    },
    {
      id: 2,
      make: "Toyota",
      model: "Camry",
      year: 2020,
      vin: "4T1BF1FK5CU000001",
      price: 22000,
      status: "Sold",
      mileage: 32000,
    },
    {
      id: 3,
      make: "Ford",
      model: "F-150",
      year: 2021,
      vin: "1FTFW1ET5DFC10312",
      price: 35000,
      status: "Available",
      mileage: 28000,
    },
    {
      id: 4,
      make: "BMW",
      model: "X3",
      year: 2018,
      vin: "5UXWX9C50J0Y12345",
      price: 32000,
      status: "Inspection",
      mileage: 55000,
    },
    {
      id: 5,
      make: "Nissan",
      model: "Altima",
      year: 2020,
      vin: "1N4AL3AP8LC123456",
      price: 19500,
      status: "Available",
      mileage: 38000,
    },
    {
      id: 6,
      make: "Chevrolet",
      model: "Malibu",
      year: 2019,
      vin: "1G1ZD5ST4KF123456",
      price: 17000,
      status: "Sold",
      mileage: 52000,
    },
  ]

  // State for search and filters
  const [searchTerm, setSearchTerm] = useState("")
  const [statusFilter, setStatusFilter] = useState("all")
  const [makeFilter, setMakeFilter] = useState("all")
  const [yearFilter, setYearFilter] = useState("all")
  const [priceRangeFilter, setPriceRangeFilter] = useState("all")

  const [selectedCar, setSelectedCar] = useState(null)
  const [isViewDialogOpen, setIsViewDialogOpen] = useState(false)
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false)
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false)
  const [editFormData, setEditFormData] = useState({
    name: "",
    type: "",
    year: "",
    registrationNumber: "",
    price: "",
    status: "",
  })
  const handleChange = (e) => {
    const { name, value } = e.target;
    setEditFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  useEffect(() => {
    if (isEditDialogOpen && selectedCar) {
      setEditFormData({ ...selectedCar });
    }
  }, [isEditDialogOpen, selectedCar]);



  // Filter and search logic
  const filteredCars = cars?.filter((car) => {
    const matchesSearch =
      car?.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      car?.type.toLowerCase().includes(searchTerm.toLowerCase()) ||
      car?.status.toLowerCase().includes(searchTerm.toLowerCase())

    const matchesStatus = statusFilter === "all" || car.status === statusFilter
    const matchesMake = makeFilter === "all" || car.make === makeFilter
    const matchesYear = yearFilter === "all" || car.year.toString() === yearFilter

    let matchesPriceRange = true
    if (priceRangeFilter !== "all") {
      switch (priceRangeFilter) {
        case "under-20k":
          matchesPriceRange = car.price < 20000
          break
        case "20k-30k":
          matchesPriceRange = car.price >= 20000 && car.price < 30000
          break
        case "30k-40k":
          matchesPriceRange = car.price >= 30000 && car.price < 40000
          break
        case "over-40k":
          matchesPriceRange = car.price >= 40000
          break
      }
    }

    return matchesSearch && matchesStatus && matchesMake && matchesYear && matchesPriceRange
  })

  const getStatusBadge = (status) => {
    switch (status) {
      case "Available":
        return <Badge variant="default">Available</Badge>
      case "Sold":
        return <Badge variant="secondary">Sold</Badge>
      case "Inspection":
        return <Badge variant="outline">Inspection</Badge>
      default:
        return <Badge variant="outline">{status}</Badge>
    }
  }

  const handleEdit = async (carId) => {
    const data = await getCCarById(carId)

    setSelectedCar(data)

    setIsEditDialogOpen(true)
  }

  const handleDelete = (carId) => {
    const car = allCars.find((c) => c.id === carId)
    setSelectedCar(car)
    setIsDeleteDialogOpen(true)
  }

  const handleViewDetails = async (carId) => {
    const data = await getCCarById(carId)
    setSelectedCar(data)
    setIsViewDialogOpen(true)
  }

  const handleSaveEdit = async () => {
    setIsEditDialogOpen(true)
    try {
      setIsLoading(true);
      const result = await updateCar(editFormData, selectedCar.registrationNumber)
      
      if (result?.error) {
        toast({
          title: "Car update Action Failed",
          description: result.error || "Invalid Data. Please try again.",
          variant: "actionFaild",
        });
        return;
      }
      toast({
        variant: "actionDone",
        title: "Car Updated Successfully!",
        description: "You’ll be redirected to the cars list shortly.",
      });
      await new Promise(res => setTimeout(res, 3000));
      const newCars= await getCars()
      setCars(newCars)
    
      setIsEditDialogOpen(false)


    } catch (err) {
      toast({
        title: "Submission Failed",
        description: "Something went wrong while updating the car.",
        variant: "actionFaild",
      });
      console.log(err)
    } finally {
      setIsLoading(false)
    }

  }

  const handleConfirmDelete = () => {
    console.log("Deleting car:", selectedCar.id)
    // Here you would delete the car from your database
    setIsDeleteDialogOpen(false)
    setSelectedCar(null)


  }





  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">All Cars</h1>
          <p className="text-muted-foreground text-[15px]">Manage the list of vehicles in your inventory</p>
        </div>

        <Button asChild className="bg-[#1A73E8] hover:bg-[#272727] ">
          <Link href="cars/add">
            <Plus className="mr-2 h-4 w-4" />
            Add New Car
          </Link>
        </Button>
      </div>



      <Card>
        <CardHeader>

          <div className="flex gap-4 flex-wrap">
            <div className="relative flex-1 max-w-sm">
              <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search cars by make, model, VIN, or year..."
                className="pl-8"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
          </div>

          {searchTerm && (
            <span className="text-sm font-normal text-muted-foreground ml-2">- searching for "{searchTerm}"</span>
          )}
        </CardHeader>
        <CardContent>
          <div className="rounded-md border">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Vehicle Name</TableHead>
                  <TableHead>Type</TableHead>
                  <TableHead>Registration Number</TableHead>
                  <TableHead>Entry Date</TableHead>
                  <TableHead>Price</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredCars.length === 0 ? (
                  <TableRow>
                    <TableCell colSpan={6} className="text-center py-8 text-muted-foreground">
                      No cars found matching your criteria.
                    </TableCell>
                  </TableRow>
                ) : (
                  filteredCars.map((car) => (
                    <TableRow key={car?.registrationNumber}>
                      <TableCell className="font-mono text-sm text-[#0d0c23] font-semibold">{car?.name}</TableCell>

                      <TableCell className="font-mono capitalize text-sm text-[#0d0c23]">{car?.type}</TableCell>
                      <TableCell className="text-[#0d0c23]" >{car?.registrationNumber}</TableCell>
                      <TableCell className="text-[#0d0c23]">
                        {new Date(car?.entryDate).toLocaleDateString('en-US', {
                          year: 'numeric',
                          month: 'short',
                          day: 'numeric'
                        })}
                      </TableCell>
                      <TableCell className="font-bold text-green-500">{car?.price}</TableCell>
                      <TableCell className={
                        car?.status === 'Sold' ? 'text-red-500' :
                          car?.status === 'Available' ? 'text-green-500' :
                            car?.status === 'Inspection' ? 'text-yellow-500' :
                              'text-gray-500'
                      }>
                        {car?.status}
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
                            <DropdownMenuItem onClick={() => handleViewDetails(car?.registrationNumber)}>
                              <Eye className="mr-2 h-4 w-4" />
                              View Details
                            </DropdownMenuItem>
                            <DropdownMenuItem onClick={() => handleEdit(car?.registrationNumber)}>
                              <Edit className="mr-2 h-4 w-4" />
                              Edit
                            </DropdownMenuItem>
                          
                          </DropdownMenuContent>
                        </DropdownMenu>
                      </TableCell>
                    </TableRow>
                  ))
                )}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>

      {/* View Details Dialog */}
      <Dialog open={isViewDialogOpen} onOpenChange={setIsViewDialogOpen}>
        <DialogContent className="sm:max-w-[900px]">
          <DialogHeader>
            <DialogTitle className="text-2xl">Car Details</DialogTitle>
            <DialogDescription className="text-sm text-muted-foreground">
              Explore all available information about this vehicle.
            </DialogDescription>
          </DialogHeader>

          {selectedCar && (
            <div className="flex flex-col md:flex-row gap-8 py-6">
              {/* Left: Car Image */}
              <div className="flex-1 flex items-center justify-center">
                <img
                  src={`http://localhost:3001/storage/${selectedCar?.image}`}
                  alt={selectedCar?.name}
                  className="rounded-xl shadow-lg max-h-72 object-contain border"
                />
              </div>

              {/* Right: Car Info */}
              <div className="flex-1 space-y-6">
                <div className="grid grid-cols-2 gap-6">
                  <div>
                    <Label className="text-xs text-muted-foreground uppercase tracking-wider">Vehicle</Label>
                    <p className="text-lg font-semibold">{selectedCar?.name}</p>
                  </div>
                  <div>
                    <Label className="text-xs text-muted-foreground uppercase tracking-wider">Status</Label>
                    <div className="mt-1">{getStatusBadge(selectedCar?.status)}</div>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-6">
                  <div>
                    <Label className="text-xs text-muted-foreground uppercase tracking-wider">Type</Label>
                    <p className="text-sm font-medium capitalize">{selectedCar?.type}</p>
                  </div>
                  <div>
                    <Label className="text-xs text-muted-foreground uppercase tracking-wider">Price</Label>
                    <p className="text-sm font-bold text-green-600">${selectedCar?.price}</p>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-6">
                  <div>
                    <Label className="text-xs text-muted-foreground uppercase tracking-wider">Entry Date</Label>
                    <p className="text-sm">
                      {new Date(selectedCar?.entryDate).toLocaleDateString('en-US', {
                        year: 'numeric',
                        month: 'short',
                        day: 'numeric',
                      })}
                    </p>
                  </div>
                  <div>
                    <Label className="text-xs text-muted-foreground uppercase tracking-wider">Registration No.</Label>
                    <p className="text-sm">{selectedCar?.registrationNumber}</p>
                  </div>
                </div>
              </div>
            </div>
          )}

          <DialogFooter className="mt-4">
            <Button onClick={() => setIsViewDialogOpen(false)}>Close</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>



      {/* Edit Car Dialog */}
      <Dialog open={isEditDialogOpen} onOpenChange={setIsEditDialogOpen}>
        <DialogContent className="sm:max-w-[600px]">
          <DialogHeader>
            <DialogTitle>Edit Car</DialogTitle>
            <DialogDescription>Make changes to the car information below.</DialogDescription>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label htmlFor="name">name</Label>
                <Input
                  id="name"
                  name="name"
                  value={editFormData.name}
                  onChange={handleChange}
                />
              </div>
              <div>
                <Label htmlFor="type">Type</Label>
                <Select
                  id="type"
                  name="type"
                  value={editFormData.type}
                  onValueChange={(value) =>
                    setEditFormData((prev) => ({ ...prev, type: value }))
                  }

                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="electric">Electric</SelectItem>
                    <SelectItem value="economical">Economical</SelectItem>
                    <SelectItem value="Inspection">Inspection</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label htmlFor="registrationNumber">Registration Number</Label>
                <Input
                  id="registrationNumber"
                  name="registrationNumber"
                  value={editFormData.registrationNumber}
                  onChange={handleChange}
                />

              </div>
              <div>
                <Label htmlFor="year">Year</Label>
                <Input
                  id="year"
                  name="year"
                  type="number"
                  value={editFormData.year}
                  onChange={handleChange}

                />
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">

              <div>
                <Label htmlFor="price">Price</Label>
                <Input
                  id="price"
                  name="price"
                  type="number"
                  value={editFormData.price}
                  onChange={handleChange}

                />
              </div>
              <div>
                <Label htmlFor="status">Status</Label>
                <Select
                  id="status"
                  name="status"
                  value={editFormData.status}
                  onValueChange={(value) =>
                    setEditFormData((prev) => ({ ...prev, status: value }))
                  }

                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Available">Available</SelectItem>
                    <SelectItem value="Sold">Sold</SelectItem>
                    <SelectItem value="Inspection">Inspection</SelectItem>
                  </SelectContent>
                </Select>
              </div>

            </div>

          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsEditDialogOpen(false)} >
              Cancel
            </Button>
             <Button disabled={isLoading} onClick={handleSaveEdit} className="bg-[#1A73E8] hover:bg-[#272727]">
                            {isLoading ? (
                              <>
                                <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                                Saving...
                              </>
                            ) : (
                              <>
                                <Save className="mr-2 h-5 w-5" />
                                Update Car
                              </>
                            )}
                          </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      <AlertDialog open={isDeleteDialogOpen} onOpenChange={setIsDeleteDialogOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Are you sure you want to delete this car?</AlertDialogTitle>
            <AlertDialogDescription>
              {selectedCar && (
                <>
                  This will permanently delete the{" "}
                  <strong>
                    {selectedCar.year} {selectedCar.make} {selectedCar.model}
                  </strong>{" "}
                  (VIN: {selectedCar.vin}) from your inventory. This action cannot be undone.
                </>
              )}
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction onClick={handleConfirmDelete} className="bg-red-600 hover:bg-red-700">
              Delete Car
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
            <Toaster />
      
    </div>
  )
}
