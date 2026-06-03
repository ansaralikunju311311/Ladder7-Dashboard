const express = require('express');
const router = express.Router();
const {
  getUsers,
  getUserById,
  createUser,
  updateUser,
  deleteUser,
} = require('../controllers/userController');
const { validateUser } = require('../middlewares/validator');

router.route('/')
  .get(getUsers)
  .post(validateUser, createUser);

router.route('/:id')
  .get(getUserById)
  .put(validateUser, updateUser)
  .delete(deleteUser);

module.exports = router;
