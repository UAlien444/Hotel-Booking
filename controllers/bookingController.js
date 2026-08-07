import Booking from "../models/BookingModel.js";
import Hotel from "../models/HotelModel.js";
import Room from "../models/RoomModel.js";

export const checkAvailability = async (req, res) => {
  try {
    const { room, checkInDate, checkOutDate } = req.body;

    // const CID = Date(checkInDate);

    // const COD = Date(checkOutDate);

    const available = await checkAvailable(checkInDate, checkOutDate, room);

    if (!available) {
      return res
        .status(200)
        .json({ message: "Room Is Un Available . . .", available });
    }

    res
      .status(200)
      .json({ message: "Room Is  Available . . .", available: true });
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

// const checkAvailable = async (CID, COD, R) => {
//   try {
//     const bookingsOnRoom = await Booking.find({ R });

//     const available = !bookingsOnRoom.some((r) => {
//       const cid = new Date(r.checkInDate);

//       const cod = new Date(r.checkOutDate);

//       return CID < cod && COD > cid;
//     });
//     return available;
//   } catch (err) {
//     res.status(400).json({ message: err.message });
//   }
// };

const checkAvailable = async (CID, COD, R) => {
  try {
    const bookings = await Booking.find({
      room: R,
      cheInDate: { $lte: COD },
      checkOutDate: { $gte: CID },
    });

    const available = bookings.length === 0;

    return available;
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

export const addBooking = async (req, res) => {
  try {
    const { checkInDate, checkOutDate, room, guests } = req.body;

    const roomToBook = await Room.findOne({
      id: req.body.room,
      available: true,
    });

    const available = await checkAvailable(
      checkInDate,
      checkOutDate,
      roomToBook
    );

    if (roomToBook && !available) {
      throw new Error("Room Is Not Available . . .");
    }

    // Count Total Price

    const checkIn = new Date(checkInDate);
    const checkOut = new Date(checkOutDate);
    const time = checkOut - checkIn;

    const numberOfNights = Math.ceil(time / (24 * 3600 * 1000));

    const total = numberOfNights * roomToBook.perNight;

    const booking = await Booking.create({
      ...req.body,
      total,
      guests: +guests,
    });

    if (!booking) {
      throw new Error("Error With Adding A Booking . . .  ");
    }

    res
      .status(200)
      .json({ message: "Booking Added Successfully . . . ", success: true });
  } catch (err) {
    res.status(400).json({ message: err });
  }
};

export const getUserBookings = async (req, res) => {
  try {
    const { userId } = req.auth;
    const bookings = await Booking.find({ user: userId }).populate(
      "room hotel"
    );

    res.status(200).json({ data: bookings });
  } catch (err) {
    res.status(200).json({ message: err.message });
  }
};

export const getHotelBookings = async (req, res) => {
  try {
    const hotel = await Hotel.findOne({ owner: req.user.id });

    if (!hotel) throw new Error("You Have No Hotel . . .");

    const bookings = await Booking.find({ hotel: hotel.id }).populate(
      "room hotel"
    );

    const BookingsNumber = bookings.length;

    // let revenue;

    // bookings.forEach((b) => (revenue += b.total));

    const revenue = bookings.reduce((ac, ce) => {
      return (ac += ce.total);
    });

    res.status(200).json({ data: bookings, count: BookingsNumber, revenue });
  } catch (err) {
    res.status(200).json({ message: err.message });
  }
};
