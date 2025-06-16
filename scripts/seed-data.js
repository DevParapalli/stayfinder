const { MongoClient } = require("mongodb")

// Sample data
const sampleListings = [
  {
    title: "Heritage Haveli in Old Delhi",
    description: "Traditional restored haveli with modern amenities in the historic heart of Delhi, walking distance to Red Fort and Chandni Chowk.",
    location: "Old Delhi, Delhi",
    pricePerNight: 4500,
    maxGuests: 6,
    images: [
      "/placeholder.svg?height=400&width=600",
      "/placeholder.svg?height=300&width=400",
      "/placeholder.svg?height=300&width=400",
      "/placeholder.svg?height=300&width=400",
    ],
    amenities: ["WiFi", "Kitchen", "Parking", "Air Conditioning", "Traditional Decor"],
    hostId: "sample-host-id",
    createdAt: new Date(),
  },
  {
    title: "Beachfront Villa in Goa",
    description: "Luxury Portuguese-style villa with direct beach access in North Goa, perfect for a tropical getaway.",
    location: "Calangute, Goa",
    pricePerNight: 8500,
    maxGuests: 8,
    images: [
      "/placeholder.svg?height=400&width=600",
      "/placeholder.svg?height=300&width=400",
      "/placeholder.svg?height=300&width=400",
      "/placeholder.svg?height=300&width=400",
    ],
    amenities: ["WiFi", "Kitchen", "Parking", "Pool", "Beach Access", "Air Conditioning"],
    hostId: "sample-host-id",
    createdAt: new Date(),
  },
  {
    title: "Himalayan Mountain Retreat",
    description: "Serene cottage with stunning mountain views in Manali, ideal for trekking and adventure activities.",
    location: "Manali, Himachal Pradesh",
    pricePerNight: 3200,
    maxGuests: 4,
    images: [
      "/placeholder.svg?height=400&width=600",
      "/placeholder.svg?height=300&width=400",
      "/placeholder.svg?height=300&width=400",
      "/placeholder.svg?height=300&width=400",
    ],
    amenities: ["WiFi", "Kitchen", "Parking", "Mountain View", "Pet Friendly"],
    hostId: "sample-host-id",
    createdAt: new Date(),
  },
  {
    title: "Modern Apartment in Bandra",
    description: "Stylish 2BHK apartment in Mumbai's trendy Bandra West with easy access to cafes and nightlife.",
    location: "Bandra West, Mumbai",
    pricePerNight: 6000,
    maxGuests: 4,
    images: [
      "/placeholder.svg?height=400&width=600",
      "/placeholder.svg?height=300&width=400",
      "/placeholder.svg?height=300&width=400",
      "/placeholder.svg?height=300&width=400",
    ],
    amenities: ["WiFi", "Kitchen", "Parking", "Gym", "Air Conditioning"],
    hostId: "sample-host-id",
    createdAt: new Date(),
  },
  {
    title: "Royal Palace Suite in Udaipur",
    description: "Luxurious suite in a converted palace with Lake Pichola views and royal heritage experience.",
    location: "City Palace Area, Udaipur",
    pricePerNight: 12000,
    maxGuests: 2,
    images: [
      "/placeholder.svg?height=400&width=600",
      "/placeholder.svg?height=300&width=400",
      "/placeholder.svg?height=300&width=400",
      "/placeholder.svg?height=300&width=400",
    ],
    amenities: ["WiFi", "Kitchen", "Parking", "Lake View", "Heritage Property", "Air Conditioning"],
    hostId: "sample-host-id",
    createdAt: new Date(),
  },
  {
    title: "Houseboat on Dal Lake",
    description: "Traditional Kashmiri houseboat experience with stunning lake and mountain views in Srinagar.",
    location: "Dal Lake, Srinagar",
    pricePerNight: 5500,
    maxGuests: 4,
    images: [
      "/placeholder.svg?height=400&width=600",
      "/placeholder.svg?height=300&width=400",
      "/placeholder.svg?height=300&width=400",
      "/placeholder.svg?height=300&width=400",
    ],
    amenities: ["WiFi", "Kitchen", "Lake View", "Traditional Experience", "Shikara Rides"],
    hostId: "sample-host-id",
    createdAt: new Date(),
  },
  {
    title: "Tea Estate Bungalow",
    description: "Colonial-era bungalow amidst lush tea gardens in Darjeeling with panoramic Himalayan views.",
    location: "Darjeeling, West Bengal",
    pricePerNight: 4800,
    maxGuests: 6,
    images: [
      "/placeholder.svg?height=400&width=600",
      "/placeholder.svg?height=300&width=400",
      "/placeholder.svg?height=300&width=400",
      "/placeholder.svg?height=300&width=400",
    ],
    amenities: ["WiFi", "Kitchen", "Parking", "Tea Garden Views", "Heritage Property"],
    hostId: "sample-host-id",
    createdAt: new Date(),
  },
  {
    title: "Backwater Villa in Alleppey",
    description: "Traditional Kerala villa overlooking the famous backwaters, perfect for a peaceful Kerala experience.",
    location: "Alleppey, Kerala",
    pricePerNight: 7200,
    maxGuests: 8,
    images: [
      "/placeholder.svg?height=400&width=600",
      "/placeholder.svg?height=300&width=400",
      "/placeholder.svg?height=300&width=400",
      "/placeholder.svg?height=300&width=400",
    ],
    amenities: ["WiFi", "Kitchen", "Parking", "Backwater View", "Ayurvedic Spa", "Air Conditioning"],
    hostId: "sample-host-id",
    createdAt: new Date(),
  }
];

async function seedDatabase() {
  const uri = process.env.MONGODB_URI || "mongodb://localhost:27017"
  const client = new MongoClient(uri)

  try {
    await client.connect()
    console.log("Connected to MongoDB")

    const db = client.db("stayfinder")

    // Clear existing data
    await db.collection("listings").deleteMany({})
    console.log("Cleared existing listings")

    // Insert sample listings
    const result = await db.collection("listings").insertMany(sampleListings)
    console.log(`Inserted ${result.insertedCount} listings`)

    console.log("Database seeded successfully!")
  } catch (error) {
    console.error("Error seeding database:", error)
  } finally {
    await client.close()
  }
}

seedDatabase()
