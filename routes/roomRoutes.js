const router = require('express').Router();
const controller = require('../controllers/roomController');
const auth = require('../middleware/authMiddleware');
const role = require('../middleware/roleMiddleware');

router.get('/', controller.getRooms);
router.post('/', auth, role('admin'), controller.createRoom);
router.delete('/:id', auth, role('admin'), controller.deleteRoom);

module.exports = router;
