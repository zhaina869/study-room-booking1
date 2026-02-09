const Room = require('../models/Room');

exports.createRoom = async (req, res) => {
  const room = new Room(req.body);
  await room.save();
  res.json(room);
};

exports.getRooms = async (req, res) => {
  const rooms = await Room.find();
  res.json(rooms);
};

exports.deleteRoom = async (req, res) => {
  await Room.findByIdAndDelete(req.params.id);
  res.json({ message: 'Room deleted' });
};
