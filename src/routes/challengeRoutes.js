const express = require('express');
const router = express.Router();

const controller = require('../controllers/challengeController');
const userController = require('../controllers/userController')
const jwt = require('../middlewares/jwtMiddleware')

router.get('/', controller.readAllChallenges); //used
router.get('/created', jwt.verifyToken, controller.readAllCreatedChallenges); //used
router.post('/', jwt.verifyToken, controller.createNewChallenge, controller.showChallengeById); //used

router.put('/:id', jwt.verifyToken, controller.checkChallengeById, controller.updateChallengeById, controller.showChallengeById); //used

router.delete('/:id', jwt.verifyToken, controller.deleteChallengeById, controller.removeCompletionById);//used
router.post('/:id', jwt.verifyToken, controller.createNewRecord, controller.readChallengeById, userController.readPetEquipedByUser, userController.readPetById, userController.addPointsToUser, userController.updatePet, controller.readRecordById); //used
router.get('/:id', controller.readRecordByChallenge);


module.exports = router;