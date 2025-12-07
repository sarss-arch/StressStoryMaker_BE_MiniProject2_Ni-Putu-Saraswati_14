const express = require('express');
const router = express.Router();
const apiController = require('../controllers/apiController');
const validator = require('../middlewares/validator');

router.post('/assess', validator.validateAssess, apiController.submitAssess);
router.get('/all', apiController.getAll);
router.get('/level/:level', apiController.getByLevel);

module.exports = router;
