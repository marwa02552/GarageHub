"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Checkbox } from "@/components/ui/checkbox"
import { Save, Plus, X, Loader2 } from "lucide-react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { addNewInspection, getAvlCars } from "@/action/api"

import {
  Command,
  CommandEmpty,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command"
import { useToast } from "@/hooks/use-toast"
import { Toaster } from "@/components/ui/toaster"

export default function AddInspectionPage() {
  const { toast } = useToast()

  const [isLoading, setIsLoading] = useState(false)
  const [availableCars, setavailableCars] = useState([])
  useEffect(() => {
    const fetchData = async () => {
      try {
        const result = await getAvlCars()
        setavailableCars(result)
      } catch (error) {
        console.error("Error fetching data:", error)
      }
    }
    fetchData()
  }, [])
  const router = useRouter()
  const [selectedCar, setSelectedCar] = useState(null)
  const [issues, setIssues] = useState([])
  const [newIssue, setNewIssue] = useState("")
  const [searchQuery, setSearchQuery] = useState("");

  const [formData, setFormData] = useState({
    carId: selectedCar?.registrationNumber,
    inspectionDate: "",
    inspectorCost: "",
    status: "pending",
  })



  const handleSubmit =async (e) => {
    e.preventDefault()
    const data = {
      registrationNumber: formData.carId,
      inspectionDate: formData.inspectionDate,
      issues: issues,
      repairCost: formData.inspectorCost,
      status: formData.status
    }
    try {
      setIsLoading(true);
      const result = await addNewInspection(data)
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
        title: "Inspection Added Successfully!",
        description: "You’ll be redirected to the Inspection list shortly.",
      });
      setTimeout(() => router.push('/inspection'), 2000);
    } catch (err) {
      toast({
        title: "Submission Failed",
        description: "Something went wrong while submitting the inspection.",
        variant: "actionFaild",
      });
      console.log(err)
    } finally {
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


  const addIssue = () => {
    if (newIssue.trim() && !issues.includes(newIssue.trim())) {
      setIssues([...issues, newIssue.trim()])
      setNewIssue("")
    }
  }

  const removeIssue = (issueToRemove) => {
    setIssues(issues.filter((issue) => issue !== issueToRemove))
  }

  const commonIssues = [
    "Brake pads worn",
    "Oil leak detected",
    "Tire tread low",
    "Battery weak",
    "Air filter dirty",
    "Windshield wipers worn",
    "Lights not working",
    "Engine noise",
    "Transmission issues",
    "Suspension problems",
  ]

  const toggleCommonIssue = (issue) => {
    if (issues.includes(issue)) {
      removeIssue(issue)
    } else {
      setIssues([...issues, issue])
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center space-x-4">

        <div>
          <h1 className="text-2xl font-bold tracking-tight text-[#1E2A3A]">Add Inspection</h1>
          <p className="text-muted-foreground text-[15px]">Record a new vehicle inspection</p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        <Card>
          <CardHeader>
            <CardTitle className="text-[#1E2A3A]">Vehicle Selection</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="carId"  className="text-[#1E2A3A]">Search Vehicle</Label>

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
            <CardTitle className="text-[#1E2A3A]">Inspection Details</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="inspectorName" className="text-[#1E2A3A]">Inspector Cost (DZD)</Label>
                <Input
                className="text-[#1E2A3A]"
                  id="inspectorCost"
                  type="number"
                  value={formData.inspectorCost}
                  onChange={(e) => handleChange("inspectorCost", e.target.value)}
                  placeholder="eg:3000"
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="inspectionDate" className="text-[#1E2A3A]">Inspection Date</Label>
                <Input
                   className="text-[#1E2A3A]"
                  id="inspectionDate"
                  type="date"
                  value={formData.inspectionDate}
                  onChange={(e) => handleChange("inspectionDate", e.target.value)}
                  required
                />
              </div>


            </div>

            <div className="space-y-2">
              <Label htmlFor="status" className="text-[#1E2A3A]">Inspection Status</Label>
              <Select value={formData.status} onValueChange={(value) => handleChange("status", value)}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Pending">Pending</SelectItem>
                  <SelectItem value="Passed">Passed</SelectItem>
                  <SelectItem value="Failed">Failed</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-[#1E2A3A]">Issues Found</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <Label className="text-sm font-medium mb-3 block text-[#272727]">Common Issues</Label>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
                {commonIssues.map((issue) => (
                  <div key={issue} className="flex items-center space-x-2">
                    <Checkbox
                      id={issue}
                      checked={issues.includes(issue)}
                      onCheckedChange={() => toggleCommonIssue(issue)}
                    />
                    <Label htmlFor={issue} className="text-sm text-[#1E2A3A]">
                      {issue}
                    </Label>
                  </div>
                ))}
              </div>
            </div>

            <div className="space-y-2">
              <Label className="text-[#272727]">Add Custom Issue</Label>
              <div className="flex space-x-2">
                <Input
                  value={newIssue}

                  onChange={(e) => setNewIssue(e.target.value)}
                  placeholder="Enter custom issue"
                  onKeyPress={(e) => e.key === "Enter" && (e.preventDefault(), addIssue())}
                />
                <Button type="button" onClick={addIssue} size="sm" className="bg-[#1A73E8] hover:bg-[#272727]">
                  <Plus className="h-4 w-4" />
                </Button>
              </div>
            </div>

            {issues.length > 0 && (
              <div className="space-y-2">
                <Label className="text-[#272727]">Selected Issues</Label>
                <div className="flex flex-wrap gap-2">
                  {issues.map((issue) => (
                    <div
                      key={issue}
                      className="flex items-center space-x-1 bg-red-100 text-red-800 px-2 py-1 rounded-md text-sm"
                    >
                      <span>{issue}</span>
                      <button
                        type="button"
                        onClick={() => removeIssue(issue)}
                        className="text-red-600 hover:text-red-800"
                      >
                        <X className="h-3 w-3" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </CardContent>
        </Card>



        <div className="flex justify-end space-x-4">
          <Button type="button" variant="outline" asChild>
            <Link href="/dashboard/inspections">Cancel</Link>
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
                Save Inspection
              </>
            )}
          </Button>

        </div>
      </form>
      <Toaster />

    </div>
  )
}
