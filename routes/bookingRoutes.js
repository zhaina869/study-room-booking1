const router = require('express').Router();
const controller = require('../controllers/bookingController');
const auth = require('../middleware/authMiddleware');

router.get('/', controller.getBookings);
router.post('/', auth, controller.createBooking);

router.get('/my', auth, controller.getMyBookings);
module.exports = router;
