const router = require('express').Router();
const c = require('../controllers/auth');
const v = require('../validators/auth');
const { validate } = require('../utils');

router.post('/register', validate(v.register), c.register);
router.post('/login', validate(v.login), c.login);

module.exports = router;
