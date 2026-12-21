const {body}=require('express-validator');exports.update=[body('name').optional().isString().trim().notEmpty(),body('phone').optional().isString(),body('city').optional().isString()];
