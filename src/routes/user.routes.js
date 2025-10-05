const express = require('express');
const { createUser, listUsers } = require('../controllers/user.controller');
const { validate, Joi } = require('../middlewares/validate');

const router = express.Router();

const createUserSchema = {
  body: Joi.object({
    name: Joi.string().min(2).max(50).required(),
    email: Joi.string().email().required(),
    avatarUrl: Joi.string().uri().optional()
  })
};

router.get('/', listUsers);
router.post('/', validate(createUserSchema), createUser);

module.exports = router;
