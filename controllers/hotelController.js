import Hotel from "../models/HotelModel.js";

// DESC     Find Hotel By Id
// PATH     GET    /api/hotel/:id
// ACCESS   Public

export const getHotel = async (req, res) => {
  try {
    const hotel = await Hotel.findById(req.params.id);
    if (!hotel) {
      throw new Error("No Hotel With This ID . . .");
    }
    res.status(200).json({ data: hotel });
  } catch (err) {
    res.status(404).json({ message: err.message });
  }
};

// DESC     Add Hotel
// PATH     POST    /api/hotel
// ACCESS   Public

export const addHotel = async (req, res) => {
  try {
    const user = req.user;

    const hotel = await Hotel.create({ ...req.body });
    if (!hotel) {
      throw new Error(" Error With Adding Hotel . . . ");
    }

    user.role = "owner";

    await user.save();

    res.status(200).json({
      data: hotel,
      success: true,
      message: "Hotel Added Successfully",
    });
  } catch (err) {
    res.status(401).json({ message: err.message });
  }
};
