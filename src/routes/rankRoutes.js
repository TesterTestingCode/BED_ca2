const express = require('express');
const router = express.Router();

const controller = require('../controllers/rankController');

router.get('/points', controller.rankUsersByPoints); //used
router.get('/wealth', controller.rankUsersByWealth); //used
router.get('/pets', controller.rankUsersByNumOfPets);//used

module.exports = router;
