import express from 'express';
import { upload } from '../middleware/multer.js';
import { CarController } from '../controllers/carController.js';
const router = express.Router();
const carController = new CarController(); 

router.get('/Allcars', carController.gatAllCars.bind(carController));
router.post('/addCar', upload.single('image'), carController.addNewCar.bind(carController));
router.get('/car/:registrationNumber', carController.getCarById.bind(carController));
router.get('/availableToSale', carController.getAvailableCar.bind(carController));

router.put('/updateCar/:registrationNumber', carController.updateCarByRegistrationNumber.bind(carController));
router.get('/stats', carController.getStats.bind(carController));

export default router;
