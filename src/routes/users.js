const router = require('express').Router();
const c = require('../controllers/user');
const v = require('../validators/user');
const { validate } = require('../utils');
const { protect } = require('../middleware/auth');

router.use(protect);
router.get('/me', c.getMe);
router.put('/me', validate(v.update), c.updateMe);

module.exports = router;
