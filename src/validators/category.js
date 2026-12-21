const { body } = require('express-validator');

const name = body('name').isString().trim().notEmpty();
exports.create = [name, body('parent').optional({ values: 'null' }).isMongoId()];
exports.update = [name];
