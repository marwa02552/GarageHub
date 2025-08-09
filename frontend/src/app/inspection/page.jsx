"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Loader2, Save, Search, Plus, MoreHorizontal, Edit, Trash2, Eye } from "lucide-react"
import Link from "next/link"
import { getInspections, updateInspections } from "@/action/api"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter, DialogDescription } from "@/components/ui/dialog"
import { Select, SelectTrigger, SelectValue, SelectContent, SelectItem } from "@/components/ui/select"
import { Input } from "@/components/ui/input"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { useToast } from "@/hooks/use-toast"
import { Toaster } from "@/components/ui/toaster"
import { Label } from "@/components/ui/label"
export default function InspectionsPage() {
  const { toast } = useToast()
  const [isLoading, setIsLoading] = useState(false)
  const [isViewDialogOpen, setIsViewDialogOpen] = useState(false)

  const [inspectionsCar, setInspectionsCar] = useState([])
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false)
  const [selectedCar, setSelectedCar] = useState(null)
  const [formData, setFormData] = useState(null)
  const [newIssue, setNewIssue] = useState("")
  const [searchTerm, setSearchTerm] = useState("")
  const [sortField, setSortField] = useState("inspectionDate")
  const [sortDirection, setSortDirection] = useState("desc")

  useEffect(() => {
    const fetchData = async () => {
      try {
        const result = await getInspections()
        console.log(result)
        setInspectionsCar(result)
      } catch (error) {
        console.error("Error fetching data:", error)
      }
    }
    fetchData()
  }, [])

  const handleViewDetails = (carId) => {
    const car = inspectionsCar.find((c) => c.registrationNumber === carId)
    setSelectedCar(car)

    setIsViewDialogOpen(true)
  }
  const handleEdit = (carId) => {
    const car = inspectionsCar.find((c) => c.registrationNumber === carId)
    if (!car) return
    setSelectedCar(car)
    setFormData({
      name: car.car.name || "",
      type: car.car.type || "",
      registrationNumber: car.registrationNumber || "",
      repairCost: car.repairCost || "",
      inspectionDate: car.inspectionDate || "",
      status: car.status || "Pending",
      issues: car.issues || []
    })
    setIsEditDialogOpen(true)
  }

  const handleChange = (field, value) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }))
  }

  const handleAddIssue = () => {
    if (newIssue.trim() !== "") {
      setFormData(prev => ({
        ...prev,
        issues: [...prev.issues, newIssue.trim()]
      }))
      setNewIssue("")
    }
  }

  const handleRemoveIssue = (index) => {
    setFormData(prev => ({
      ...prev,
      issues: prev.issues.filter((_, i) => i !== index)
    }))
  }

  const handleSubmit = async () => {
    const data = {
      inspectionDate: formData.inspectionDate,
      issues: formData.issues,
      repairCost: formData.repairCost,
      status: formData.status
    }
    setIsEditDialogOpen(true)
    try {
      setIsLoading(true);
      const result = await updateInspections(data, selectedCar.registrationNumber)

      if (result?.error) {
        toast({
          title: "Inspection update Action Failed",
          description: result.error || "Invalid Data. Please try again.",
          variant: "actionFaild",
        });
        return;
      }
      toast({
        variant: "actionDone",
        title: "Inspection Updated Successfully!",
        description: "You’ll be redirected to the Inspection list shortly.",
      });
      await new Promise(res => setTimeout(res, 3000));
      const newCars = await getInspections()
      setInspectionsCar(newCars)

      setIsEditDialogOpen(false)


    } catch (err) {
      toast({
        title: "Submission Failed",
        description: "Something went wrong while updating the Inspection.",
        variant: "actionFaild",
      });
      console.log(err)
    } finally {
      setIsLoading(false)
    }
  }

  const filteredInspections = inspectionsCar.filter(
    (inspection) =>
      inspection?.car?.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      inspection?.car?.type.toLowerCase().includes(searchTerm.toLowerCase()) ||
      inspection?.registrationNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
      inspection?.issues?.some(issue => issue.toLowerCase().includes(searchTerm)) ||
      inspection?.repairCost?.toString().includes(searchTerm)
  )

  const sortedInspections = [...filteredInspections].sort((a, b) => {
    const aValue = a[sortField]
    const bValue = b[sortField]
    if (sortDirection === "asc") {
      return aValue < bValue ? -1 : aValue > bValue ? 1 : 0
    } else {
      return aValue > bValue ? -1 : aValue < bValue ? 1 : 0
    }
  })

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
          <h1 className="text-2xl font-bold tracking-tight text-[#0d0c23]">Inspection Logs</h1>
          <p className="text-muted-foreground text-[15px]">Track vehicle inspections and maintenance</p>
        </div>
        <Button asChild className="bg-[#1A73E8] hover:bg-[#272727] ">
          <Link href="inspection/add">
            <Plus className="mr-2 h-4 w-4" color="white" />
            Add Inspection
          </Link>
        </Button>
      </div>

      <Card>
        <CardHeader>
          <div className="relative flex-1 max-w-sm">
            <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search inspections..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-8"
            />
          </div>
        </CardHeader>
        <CardContent>
          <div className="rounded-md border">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Vehicle</TableHead>
                  <TableHead>Inspection Date</TableHead>
                  <TableHead>Cost</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Issues</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {sortedInspections.map((inspection) => (
                  <TableRow key={inspection.registrationNumber}>
                    <TableCell>
                      <div>
                        <div className="font-medium text-[#0d0c23] capitalize">
                          {inspection.car.type} {inspection.car.name}
                        </div>
                        <div className="text-sm text-muted-foreground">{inspection.registrationNumber}</div>
                      </div>
                    </TableCell>
                    <TableCell>{formatDate(inspection.inspectionDate)}</TableCell>
                    <TableCell className="font-bold text-green-500">{inspection.repairCost}</TableCell>
                    <TableCell>{inspection.status}</TableCell>
                    <TableCell>
                      {inspection.issues.length > 0 ? (
                        inspection.issues.slice(0, 2).map((issue, idx) => (
                          <Badge key={idx} variant="outline" className="text-red-500 border-red-200 text-xs">
                            {issue}
                          </Badge>
                        ))
                      ) : (
                        <span className="text-sm text-muted-foreground">No issues</span>
                      )}
                    </TableCell>
                    <TableCell className="text-right">
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="ghost" className="h-8 w-8 p-0">
                            <MoreHorizontal className="h-4 w-4" />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                          <DropdownMenuItem onClick={() => handleViewDetails(inspection?.registrationNumber)}>
                            <Eye className="mr-2 h-4 w-4" /> View Details
                          </DropdownMenuItem>
                          <DropdownMenuItem onClick={() => handleEdit(inspection?.registrationNumber)}>
                            <Edit className="mr-2 h-4 w-4" /> Edit
                          </DropdownMenuItem>

                        </DropdownMenuContent>
                      </DropdownMenu>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>

      <Dialog open={isEditDialogOpen} onOpenChange={setIsEditDialogOpen}>
        {formData && (
          <DialogContent className="sm:max-w-[500px]">
            <div>
              <label className="text-xs text-muted-foreground uppercase tracking-wider text-[#1E2A3A]">Vehicle Detail</label>
              <p className="text-[#1E2A3A]">{selectedCar?.car.name}{" "} {selectedCar?.car.type}</p>
              <p className="text-[15px] text-muted-foreground">{selectedCar?.registrationNumber}</p>
            </div>

            <p className="font-semibold text-[#1E2A3A]">Update Inspection Information</p>

            <div className="mb-3">
              <label className="text-sm font-medium text-[#1E2A3A]">Repair Cost</label>
              <Input type="number" value={formData.repairCost} onChange={(e) => handleChange("repairCost", e.target.value)} />
            </div>

            <div className="">
              <label className="text-sm font-medium text-[#1E2A3A]">Status</label>
              <Select value={formData.status} onValueChange={(val) => handleChange("status", val)}>
                <SelectTrigger>
                  <SelectValue placeholder="Select status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Pending">Pending</SelectItem>
                  <SelectItem value="Passed">Passed</SelectItem>
                  <SelectItem value="Failed">Failed</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="">
              <label htmlFor="inspectionDate" className="text-sm font-medium text-[#1E2A3A]">Inspection Date</label>
              <Input
                className="text-[#1E2A3A]"
                id="inspectionDate"
                type="date"
                value={formData.inspectionDate}
                onChange={(e) => handleChange("inspectionDate", e.target.value)}
                required
              />
            </div>
            <div className="">
              <label className="text-sm font-medium">Issues</label>
              <div className="flex gap-2 mb-2">
                <Input value={newIssue} onChange={(e) => setNewIssue(e.target.value)} placeholder="Add new issue" />
                <Button variant="secondary" onClick={handleAddIssue}>Add</Button>
              </div>
              <div className="flex flex-wrap gap-2">
                {formData.issues.map((issue, idx) => (
                  <Badge
                    key={idx}
                    variant="outline"
                    className="text-red-500 border-red-200 text-xs cursor-pointer"
                    onClick={() => handleRemoveIssue(idx)}
                  >
                    {issue} ✕
                  </Badge>
                ))}
              </div>
            </div>
           <div className="flex justify-between ">
            <Button onClick={()=>setIsEditDialogOpen(false)} variant='outline'>Cancel</Button>
           <Button disabled={isLoading} onClick={handleSubmit} className="bg-[#1A73E8] hover:bg-[#272727] ">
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
  <DialogContent className="sm:max-w-[800px]">
    <DialogHeader>
      <DialogTitle className="text-2xl font-bold">Inspection Details</DialogTitle>
      <DialogDescription className="text-sm text-muted-foreground">
        Detailed report of the vehicle inspection.
      </DialogDescription>
    </DialogHeader>

    {selectedCar && (
      <div className="space-y-8 py-6">
        
        {/* Vehicle Info */}
        <section>
          <h3 className="text-sm font-semibold text-gray-600 uppercase tracking-wide mb-3">
            Vehicle Information
          </h3>
          <div className="grid grid-cols-2 gap-6">
            <div>
              <p className="text-lg font-semibold text-gray-900">
                {selectedCar?.car.name} ({selectedCar?.car.type})
              </p>
              <p className="text-sm text-gray-500">{selectedCar.registrationNumber}</p>
            </div>
            <div>
              <Label className="text-xs text-muted-foreground uppercase tracking-wider">
                Inspection Date
              </Label>
              <p className="text-sm">
                {new Date(selectedCar?.inspectionDate).toLocaleDateString("en-US", {
                  year: "numeric",
                  month: "short",
                  day: "numeric",
                })}
              </p>
            </div>
            <div>
              <Label className="text-xs text-muted-foreground uppercase tracking-wider">Repair Cost (DZD)</Label>
              <p className="text-lg font-bold text-green-600 mt-1">
                {selectedCar?.repairCost}
              </p>
            </div>
            <div className="flex   flex-col gap-2 mt-1">
              <Label className="text-xs text-muted-foreground uppercase tracking-wider">Repair Status</Label>
              <Badge variant={'outline'}>
                {selectedCar?.status}
              </Badge>
            </div>
          </div>
        </section>

        {/* Issues & Cost */}
        <section>
          <h3 className="text-sm font-semibold text-gray-600 uppercase tracking-wide mb-3">
            Inspection Findings
          </h3>
          <div className="grid grid-cols-2 gap-6">
            <div>
              <Label className="text-xs text-muted-foreground uppercase tracking-wider">Issues</Label>
              <div className="flex flex-wrap gap-2 mt-1">
                {selectedCar?.issues.map((issue, index) => (
                  <Badge
                    key={index}
                    variant="outline"
                    className="text-red-500 border-red-200 text-xs"
                  >
                    {issue}
                  </Badge>
                ))}
              </div>
            </div>
           
          </div>
        </section>

      </div>
    )}

    <DialogFooter className="mt-4">
      <Button onClick={() => setIsViewDialogOpen(false)}>Close</Button>
    </DialogFooter>
  </DialogContent>
</Dialog>

      <Toaster />

    </div>
  )
}
