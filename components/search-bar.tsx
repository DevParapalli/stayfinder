"use client"

import type React from "react"
import { useState } from "react"
import { useRouter, useSearchParams } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent } from "@/components/ui/card"
import { Search, MapPin, Calendar, Users } from "lucide-react"

export function SearchBar() {
  const router = useRouter()
  const searchParams = useSearchParams()

  const [searchData, setSearchData] = useState({
    location: searchParams.get("location") || "",
    checkIn: searchParams.get("checkIn") || "",
    checkOut: searchParams.get("checkOut") || "",
    guests: searchParams.get("guests") || "1",
  })

  const handleChange = (field: string, value: string) => {
    setSearchData((prev) => ({ ...prev, [field]: value }))
  }

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault()

    const params = new URLSearchParams()
    if (searchData.location) params.set("location", searchData.location)
    if (searchData.checkIn) params.set("checkIn", searchData.checkIn)
    if (searchData.checkOut) params.set("checkOut", searchData.checkOut)
    if (searchData.guests) params.set("guests", searchData.guests)

    router.push(`/search?${params.toString()}`)
  }

  return (
    <Card className="w-full max-w-4xl mx-auto">
      <CardContent className="p-6">
        <form onSubmit={handleSearch}>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="space-y-2">
              <Label htmlFor="location" className="flex items-center gap-2">
                <MapPin className="w-4 h-4" />
                Where
              </Label>
              <Input
                id="location"
                type="text"
                placeholder="Search destinations"
                value={searchData.location}
                onChange={(e) => handleChange("location", e.target.value)}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="checkIn" className="flex items-center gap-2">
                <Calendar className="w-4 h-4" />
                Check-in
              </Label>
              <Input
                id="checkIn"
                type="date"
                value={searchData.checkIn}
                onChange={(e) => handleChange("checkIn", e.target.value)}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="checkOut" className="flex items-center gap-2">
                <Calendar className="w-4 h-4" />
                Check-out
              </Label>
              <Input
                id="checkOut"
                type="date"
                value={searchData.checkOut}
                onChange={(e) => handleChange("checkOut", e.target.value)}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="guests" className="flex items-center gap-2">
                <Users className="w-4 h-4" />
                Guests
              </Label>
              <div className="flex gap-2">
                <Input
                  id="guests"
                  type="number"
                  min="1"
                  max="16"
                  value={searchData.guests}
                  onChange={(e) => handleChange("guests", e.target.value)}
                />
                <Button type="submit" className="px-6">
                  <Search className="w-4 h-4" />
                </Button>
              </div>
            </div>
          </div>
        </form>
      </CardContent>
    </Card>
  )
}
