import { db } from "./db";
import {
  bookings, destinations, reviews,
  type InsertBooking, type Booking,
  type Destination,
  type Review
} from "@shared/schema";

export interface IStorage {
  // Bookings
  createBooking(booking: InsertBooking): Promise<Booking>;

  // Destinations
  getDestinations(): Promise<Destination[]>;

  // Reviews
  getReviews(): Promise<Review[]>;
}

export class DatabaseStorage implements IStorage {
  async createBooking(booking: InsertBooking): Promise<Booking> {
    const [newBooking] = await db.insert(bookings).values(booking).returning();
    return newBooking;
  }

  async getDestinations(): Promise<Destination[]> {
    return await db.select().from(destinations);
  }

  async getReviews(): Promise<Review[]> {
    return await db.select().from(reviews);
  }
}

export const storage = new DatabaseStorage();
