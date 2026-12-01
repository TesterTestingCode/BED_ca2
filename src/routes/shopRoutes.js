const express = require('express');
const router = express.Router();

const controller = require('../controllers/shopController');
const userController = require('../controllers/userController');
const jwt = require('../middlewares/jwtMiddleware');

// selling pets
router.get('/', controller.readAllPets);  //used
router.post('/', jwt.verifyToken, controller.createNewPet, controller.showPetById); //used
router.get('/created', jwt.verifyToken, controller.readPetsCreated); //used

router.put('/:pet_id', jwt.verifyToken, controller.updatePetById, controller.showPetById); //used
router.delete('/:pet_id', jwt.verifyToken, controller.deletePetById); //used

router.post('/pets/:pet_id', jwt.verifyToken, controller.readPetById, userController.checkEnoughMoney, controller.checkOwnership, controller.updateUserCurrency, controller.updateCreator, controller.createNewOwnerRecord, userController.showPetById);  //used

module.exports = router;