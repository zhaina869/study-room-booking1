const Booking = require('../models/Booking');

exports.createBooking = async (req, res) => {
  const { room, date, startTime, endTime } = req.body;

  const conflict = await Booking.findOne({
    room,
    date,
    startTime: { $lt: endTime },
    endTime: { $gt: startTime }
  });

  if (conflict) {
    return res.status(400).json({ message: 'Room already booked for this time' });
  }

  const booking = new Booking({
    user: req.user.id,
    room,
    date,
    startTime,
    endTime
  });

  await booking.save();
  res.json(booking);
};

exports.getBookings = async (req, res) => {
  const bookings = await Booking.find().populate('room user');
  res.json(bookings);
}; // <--- ЗДЕСЬ БЫЛА ОШИБКА (не было скобки)

exports.getMyBookings = async (req, res) => {
    try {
        const bookings = await Booking.find({ user: req.user.id }).populate('room');
        res.json(bookings);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

exports.cancelBooking = async (req, res) => {
  try {
    const booking = await Booking.findById(req.params.id);
    
    if (!booking) return res.status(404).json({ message: 'Booking not found' });
    
    if (booking.user.toString() !== req.user.id) {
      return res.status(403).json({ message: 'Unauthorized' });
    }

    await Booking.findByIdAndDelete(req.params.id);
    res.json({ message: 'Booking cancelled successfully' });
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
};