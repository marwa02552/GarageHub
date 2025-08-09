import express from 'express';
import { InspectionController } from '../controllers/inspectionController.js';

const router = express.Router();
const inspectionController = new InspectionController();

router.post('/addInspection', inspectionController.addInspection.bind(inspectionController));
router.get('/allInspections', inspectionController.getAllInspections.bind(inspectionController));
router.put('/updateInspections/:registrationNumber', inspectionController.updateInspection.bind(inspectionController));

export default router;
