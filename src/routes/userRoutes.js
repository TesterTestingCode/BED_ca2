const express = require('express');
const router = express.Router();

const controller = require('../controllers/userController');
const jwt = require('../middlewares/jwtMiddleware');

router.get('/', jwt.verifyToken, controller.showUserById); //used
router.get('/challengeCount', jwt.verifyToken, controller.showRecord)//used
router.put('/', jwt.verifyToken, controller.usernameConflict, controller.updateUserById, controller.readUserByIdOgRows);
router.delete('/', jwt.verifyToken, controller.deleteUserById); // used 

router.get('/All', controller.readAllUser);
router.put('/editRecord/:id', jwt.verifyToken, controller.editRecord); //used

// pet

router.get('/pets', jwt.verifyToken, controller.readAllPetsOwned); //used
router.get('/pets/pet-equipped', jwt.verifyToken, controller.readPetEquipedByUser, controller.showPetById); //used
router.put('/pets/:pet_id', jwt.verifyToken, controller.checkPetById, controller.updateUserPet, controller.showPetById); //used
router.put('/pets/:pet_id/details', jwt.verifyToken, controller.checkPetById, controller.updatePet, controller.showPetById); //used

module.exports = router;