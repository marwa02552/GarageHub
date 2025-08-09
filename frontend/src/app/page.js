"use client"

import { getAvlCars, getSystemState } from "@/action/api"
import { useState, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Car, Wrench, DollarSign, TrendingUp, Plus } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import Image from "next/image"
import { format } from "date-fns"
import Link from "next/link"
export default function Home() {
  const [state, setState] = useState("")
  useEffect(() => {
    const fetchData = async () => {
      try {
        const result = await getSystemState()
        setState(result)
      } catch (error) {
        console.error("Error fetching data:", error)
      }
    }
    fetchData()
  }, [])

  const [avCars, setAvCars] = useState([])
  useEffect(() => {
    const fetchData = async () => {
      try {
        const result = await getAvlCars()
        console.log(result)
        setAvCars(result)
      } catch (error) {
        console.error("Error fetching data:", error)
      }
    }
    fetchData()
  }, [])


  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-xl font-bold tracking-tight text-[#1E2A3A]">Dashboard Overview</h1>
        <p className="text-muted-foreground text-[15px]">Welcome back! Here s what s happening at your dealership today.</p>
      </div>
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        {[
          {
            title: "Total Cars",
            value: state?.totalCars,
            icon: Car,
            color: "from-blue-400 to-indigo-400"
          },
          {
            title: "Inspections Done",
            value: state?.totalInspections,
            icon: Wrench,
            color: "from-yellow-400 to-orange-400"
          },
          {
            title: "Cars Sold",
            value: state?.soldCars,
            icon: TrendingUp,
            color: "from-green-400 to-emerald-400"
          },
          {
            title: "Total Revenue",
            value: state?.totalRevenue,
            icon: DollarSign,
            color: "from-purple-400 to-pink-400"
          }
        ].map((item, idx) => (
          <Card
            key={idx}
            className="relative overflow-hidden rounded-2xl shadow-md border border-gray-100 hover:shadow-lg transition-shadow duration-300 bg-white"
          >
            <div className={`absolute top-0 left-0 h-1 w-full bg-gradient-to-r ${item.color}`} />

            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-semibold text-gray-700 tracking-wide">
                {item.title}
              </CardTitle>
              <div
                className={`p-2 rounded-lg bg-gradient-to-r ${item.color} text-white shadow-sm`}
              >
                <item.icon className="h-5 w-5" />
              </div>
            </CardHeader>

            <CardContent>
              <div className="text-2xl font-bold text-gray-900">{item.value}</div>
              <p className="text-xs text-gray-500 mt-1">
                {item.title === "Total Revenue" ? "USD" : "Records"}
              </p>
            </CardContent>
          </Card>
        ))}
      </div>
      <p className="font-semibold text-[#1E2A3A] mt-6">Quick Actions</p>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Link
          href="/cars/add"
          className="flex items-center justify-center gap-2 px-4 py-2 rounded-lg bg-blue-500 text-white font-medium hover:bg-blue-600 transition-colors shadow-sm"
        >
          <Plus className="h-5 w-5" /> Add New Car
        </Link>

        <Link
          href="/inspection/add"
          className="flex items-center justify-center gap-2 px-4 py-2 rounded-lg bg-yellow-500 text-white font-medium hover:bg-yellow-600 transition-colors shadow-sm"
        >
          <Wrench className="h-5 w-5" /> Add New Inspection
        </Link>

        <Link
          href="/sales/add"
          className="flex items-center justify-center gap-2 px-4 py-2 rounded-lg bg-green-500 text-white font-medium hover:bg-green-600 transition-colors shadow-sm"
        >
          <TrendingUp className="h-5 w-5" /> Add New Sale
        </Link>
      </div>

      <div>
        <div className="bg-white rounded-xl shadow-md border border-gray-100 p-4">
          <h2 className="text-lg font-semibold text-gray-800 mb-4">Available Cars For Sale</h2>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Image</TableHead>
                <TableHead>Name</TableHead>
                <TableHead>Type</TableHead>
                <TableHead>Year</TableHead>

                <TableHead>Price</TableHead>
                <TableHead>Entry Date</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {avCars?.slice(0, 5).map((car, idx) => (
                <TableRow key={idx} className="hover:bg-gray-50">
                  <TableCell>
                    <img
                      src={`http://localhost:3001/storage/${car?.image}`}
                      alt={car.name}
                      className="rounded-md object-cover h-[35px] w-[42px]"
                    />
                  </TableCell>
                  <TableCell className="flex flex-col mt-3">
                    <span className="font-medium">{car.name}</span>
                    <span className="text-[15px] text-muted-foreground">{car.registrationNumber}</span>
                  </TableCell>
                  <TableCell className="capitalize">{car.type}</TableCell>
                  <TableCell >{car.year}</TableCell>

                  <TableCell className="font-semibold text-green-600">
                    {Number(car.price).toLocaleString()} DZD
                  </TableCell>
                  <TableCell className="text-gray-500">
                    {format(new Date(car.entryDate), "MMM d, yyyy")}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
          <div className="mt-3 text-right">
            <a href="/cars" className="text-sm text-blue-600 hover:underline">
              View all →
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
