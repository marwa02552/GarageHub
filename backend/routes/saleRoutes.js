import express from 'express';
import { SaleController } from '../controllers/saleController.js';

const router = express.Router();
const saleController = new SaleController();

router.post('/add', saleController.addSale.bind(saleController));
router.get('/getAllSales', saleController.getAllSales.bind(saleController));
router.put('/updateSales/:registrationNumber',saleController.updateSale.bind(saleController));


export default router;
