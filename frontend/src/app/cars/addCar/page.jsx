"use client"

import React from "react"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Save, Shield, Loader2 } from "lucide-react"
import Link from "next/link"
import { useToast } from "@/hooks/use-toast"
import { Toaster } from "@/components/ui/toaster"
import { Upload } from "lucide-react";
import { addNewCar, redirectToPage } from "@/action/api"
import { useRouter } from 'next/navigation';

export default function AddCarPage() {
  const { toast } = useToast()
  const router = useRouter();

  const [isLoading, setIsLoading] = useState(false)
  const [formData, setFormData] = useState({
    name: "",
    year: "",
    type: "",
    price: "",
    status: '',
    registrationNumber: ""
  })
  const [selectedImage, setSelectedImage] = useState(null);
  const [file, setFile] = useState(null)
  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setFile(file)
      setSelectedImage(URL.createObjectURL(file));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const data = new FormData();
    data.append("name", formData.name);
    data.append("type", formData.type);
    data.append("price", formData.price);
    data.append("registrationNumber", formData.registrationNumber);
    data.append("status", formData.status);
    data.append("year", formData.year);
    data.append("image", file);
    try {
      setIsLoading(true);
      const result = await addNewCar(data)
      if (result?.error) {
        toast({
          title: "Car Added Action Failed",
          description: result.error || "Invalid Data. Please try again.",
          variant: "actionFaild",
        });
        return;
      }
      toast({
        variant: "actionDone",
        title: "Car Added Successfully!",
        description: "You’ll be redirected to the cars list shortly.",
      });
      setTimeout(() => router.push('/cars'), 2000);

    } catch (err) {
      toast({
        title: "Submission Failed",
        description: "Something went wrong while submitting the car.",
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
    }))
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center space-x-4">
        <div>
          <h1 className="text-xl font-bold tracking-tight text-[#1E2A3A]">Add New Car</h1>
          <p className="text-muted-foreground text-[15px]">Add a new vehicle to your inventory</p>
        </div>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="text-[#1E2A3A]">Vehicle Information</CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="make" className="text-[#1E2A3A]">Vehicle Name</Label>
                <Input
                  id="name"
                  value={formData.name}
                  onChange={(e) => handleChange("name", e.target.value)}
                  placeholder="e.g., Honda"
                  required
                  className="text-[#1E2A3A]"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="registrationNumber" className="text-[#1E2A3A]">Registration Number</Label>
                <Input
                  id="registrationNumber"
                  value={formData.registrationNumber}
                  onChange={(e) => handleChange("registrationNumber", e.target.value)}
                  placeholder="e.g.,DZ-15666"
                  min="0"
                  required
                  className="text-[#1E2A3A]"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="type" className="text-[#1E2A3A]">Type</Label>
                <Select
                  value={formData.type}
                  onValueChange={(value) => handleChange("type", value)}
                >
                  <SelectTrigger id="type">
                    <SelectValue placeholder="Select a car type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="electric">Electric</SelectItem>
                    <SelectItem value="economical">Economical</SelectItem>
                    <SelectItem value="luxury">Luxury</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="year" className="text-[#1E2A3A]">Year</Label>
                <Input
                  id="year"
                  type="number"
                  value={formData.year}
                  onChange={(e) => handleChange("year", e.target.value)}
                  placeholder="e.g., 2024"
                  min="1900"
                  max="2025"
                  required
                  className="text-[#1E2A3A]"
                />
              </div>



              <div className="space-y-2">
                <Label htmlFor="price" className="text-[#1E2A3A]">Price (DZD)</Label>
                <Input
                  id="price"
                  type="number"
                  value={formData.price}
                  onChange={(e) => handleChange("price", e.target.value)}
                  placeholder="e.g., 24500"
                  min="0"
                  step="0.01"
                  required
                  className="text-[#1E2A3A]"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="status" className="text-[#1E2A3A]">Status</Label>
                <Select
                  value={formData.status}
                  onValueChange={(value) => handleChange("status", value)}
                >
                  <SelectTrigger id="status">
                    <SelectValue placeholder="Select a status" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Available">Available</SelectItem>
                    <SelectItem value="Sold">Sold</SelectItem>
                    <SelectItem value="Inspection">Inspection</SelectItem>
                    <SelectItem value="Not Available">Not Available</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="status" className="mb-4 mt-3 text-[#1E2A3A]">Upload the Car Image</Label>

                <div className=" ">

                  <label
                    htmlFor="file-upload"
                    className="border-2 border-dashed border-gray-300 rounded-lg w-64 h-40 flex flex-col items-center justify-center cursor-pointer hover:border-purple-500 transition"
                  >
                    {selectedImage ? (
                      <img
                        src={selectedImage}
                        alt="Selected"
                        className="object-cover w-full h-full rounded-md"
                      />
                    ) : (
                      <div className="flex flex-col items-center space-y-2">
                        <Upload className="h-8 w-8 text-gray-400" />
                        <p className="text-gray-500 text-sm">Upload your Car Image  here</p>
                        <p className="text-xs text-gray-400">Maximum size: 30MB</p>
                      </div>
                    )}
                  </label>
                  <input
                    id="file-upload"
                    type="file"
                    accept="image/*"
                    onChange={handleFileChange}
                    className="hidden"
                  />
                </div>
              </div>
            </div>
            <div className="flex justify-end space-x-4">
              <Button type="button" variant="outline" asChild>
                <Link href="/dashboard/cars">Cancel</Link>
              </Button>
              <Button disabled={isLoading} type="submit" className="bg-[#1A73E8] hover:bg-[#272727]">
                {isLoading ? (
                  <>
                    <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                    Saving...
                  </>
                ) : (
                  <>
                    <Save className="mr-2 h-5 w-5" />
                    Add Car
                  </>
                )}
              </Button>

            </div>
          </form>
        </CardContent>
      </Card>
      <Toaster />
    </div>
  )
}
