import type { Express } from "express";
import type { Server } from "http";
import { storage } from "./storage";
import { api } from "@shared/routes";
import { z } from "zod";
import { destinations, reviews } from "@shared/schema";
import { db } from "./db";

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {

  // === Bookings ===
  app.post(api.bookings.create.path, async (req, res) => {
    try {
      const input = api.bookings.create.input.parse(req.body);
      const booking = await storage.createBooking(input);
      res.status(201).json(booking);
    } catch (err) {
      if (err instanceof z.ZodError) {
        return res.status(400).json({
          message: err.errors[0].message,
          field: err.errors[0].path.join('.'),
        });
      }
      throw err;
    }
  });

  // === Destinations ===
  app.get(api.destinations.list.path, async (req, res) => {
    const list = await storage.getDestinations();
    res.json(list);
  });

  // === Reviews ===
  app.get(api.reviews.list.path, async (req, res) => {
    const list = await storage.getReviews();
    res.json(list);
  });

  // === SEED DATA ===
  await seedDatabase();

  return httpServer;
}

async function seedDatabase() {
  const existingDestinations = await storage.getDestinations();
  if (existingDestinations.length === 0) {
    await db.insert(destinations).values([
      {
        name: "Dubai",
        description: "Experience the luxury of modern architecture and desert safaris.",
        imageUrl: "https://images.unsplash.com/photo-1512453979798-5ea904ac6605?auto=format&fit=crop&q=80",
        price: "Starts at $800",
      },
      {
        name: "Goa",
        description: "Sun, sand, and sea. The perfect beach getaway.",
        imageUrl: "https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?auto=format&fit=crop&q=80",
        price: "Starts at $300",
      },
      {
        name: "Bali",
        description: "Tropical paradise with stunning beaches and rich culture.",
        imageUrl: "https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&q=80",
        price: "Starts at $600",
      },
      {
        name: "Manali",
        description: "Snow-capped mountains and serene valleys in the Himalayas.",
        imageUrl: "https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?auto=format&fit=crop&q=80",
        price: "Starts at $250",
      },
      {
        name: "Thailand",
        description: "Vibrant street life, ornate temples, and blue lagoons.",
        imageUrl: "https://images.unsplash.com/photo-1552465011-b4e21bf6e79a?auto=format&fit=crop&q=80",
        price: "Starts at $550",
      },
    ]);
  }

  const existingReviews = await storage.getReviews();
  if (existingReviews.length === 0) {
    await db.insert(reviews).values([
      {
        name: "Rahul Sharma",
        rating: 5,
        comment: "Amazing experience! The booking process was smooth and the trip to Bali was unforgettable.",
        avatarUrl: null,
      },
      {
        name: "Priya Patel",
        rating: 5,
        comment: "Great deals on flight bookings. Customer support was very helpful when I needed to reschedule.",
        avatarUrl: null,
      },
      {
        name: "Amit Singh",
        rating: 4,
        comment: "Loved the Goa package. Everything was well organized. Highly recommend Chalo Niklo!",
        avatarUrl: null,
      },
    ]);
  }
}
