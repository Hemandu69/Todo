const express = require('express');
const todosController = require('../controllers/todosController');

const router = express.Router();

router.get('/', todosController.list);
router.post('/', todosController.create);
router.patch('/:id', todosController.patch);
router.delete('/:id', todosController.remove);

module.exports = router;

