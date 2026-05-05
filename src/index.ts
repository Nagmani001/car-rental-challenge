import express, { Request, Response } from "express";

const app = express();
app.use(express.json());

// in-memory storage
let users: { id: number; username: string; password: string; bookings: Booking[] }[] = [];
let nextUserId = 1;
let nextBookingId = 101;

interface Booking {
  bookingId: number;
  carName: string;
  days: number;
  rentPerDay: number;
  status: string;
}

app.get("/health", (_req: Request, res: Response) => {
  res.json({ message: "healthy" });
});

/*
app.post("/signup", (req: Request, res: Response) => {
  // get `username` (string) and `password` (string) from req.body
  // if username or password is missing, or password is not a string:
  //   return status 400 with: { message: "invalid data" }
  // if a user with the same username already exists:
  //   return status 401 with: { message: "user already exist" }
  // else:
  //   create user: { id: nextUserId++, username, password, bookings: [] }
  //   push to users array
  //   return status 201 with: { message: "User created successfully", userId: user.id }
});

app.get("/users", (req: Request, res: Response) => {
  // return status 200 with: { users }
  // each user object should include id, username, password, and bookings
});

app.post("/bookings/:id", (req: Request, res: Response) => {
  // parse userId from req.params.id
  // get `carName` (string), `days` (number), `rentPerDay` (number) from req.body
  // find user by userId
  // create booking: { bookingId: nextBookingId++, carName, days, rentPerDay, status: "booked" }
  // push booking to user.bookings
  // return status 201 with: { message: `${carName} booked`, bookingId: booking.bookingId, totalCost: days * rentPerDay }
});

app.get("/bookings/:userId", (req: Request, res: Response) => {
  // parse userId from req.params.userId
  // find user by userId
  // return status 200 with: { bookings: user.bookings }
});

app.get("/bookings/:userId/:bookingId", (req: Request, res: Response) => {
  // parse userId and bookingId from req.params
  // find user by userId
  // find booking in user.bookings by bookingId
  // if not found: return status 404 with { message: "booking not found" }
  // else: return status 200 with the booking object
});

app.put("/bookings/:userId/:bookingId/status", (req: Request, res: Response) => {
  // parse userId and bookingId from req.params
  // get `status` (string) from req.body
  // find user by userId, find booking by bookingId
  // update booking.status = status
  // return status 200 with: { message: "Status updated successfully" }
});

app.delete("/bookings/:userId/:bookingId", (req: Request, res: Response) => {
  // parse userId and bookingId from req.params
  // find user by userId
  // find and remove booking from user.bookings
  // return status 200 with: { message: "Booking deleted successfully" }
});

app.get("/summary/:userId", (req: Request, res: Response) => {
  // parse userId from req.params.userId
  // find user by userId
  // count totalBookings = user.bookings.length
  // sum totalAmountSpent = sum of (booking.days * booking.rentPerDay) for all bookings
  // return status 200 with: { userId, username: user.username, totalBookings, totalAmountSpent }
});
*/

app.listen(8000, () => {
  console.log("server is running on port 8000");
});
