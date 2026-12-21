const router = require('express').Router();
const c = require('../controllers/category');
const v = require('../validators/category');
const { validate } = require('../utils');
const { protect, restrictTo } = require('../middleware/auth');

router.get('/', c.list);
router.post('/', protect, restrictTo('admin'), validate(v.create), c.create);
router.put('/:id', protect, restrictTo('admin'), validate(v.update), c.update);
router.delete('/:id', protect, restrictTo('admin'), c.remove);

module.exports = router;
