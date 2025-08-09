import { saleSchema } from '../validations/saleValidation.js';
import { readSales, writeSales } from '../models/saleModel.js';
import { readData as readCars, writeData as writeCars } from '../models/carModel.js';

export class SaleController {
    addSale(req, res) {
        try {

            const { registrationNumber, salePrice, customer, paymentMethod,saleDate } = req.body;
    
            const cars = readCars();
            const carIndex = cars.findIndex(car => car.registrationNumber === registrationNumber);
    
            if (carIndex === -1) {
                return res.status(404).json({ message: 'Car not found' });
            }
    
            const newSale = {
                registrationNumber,
                saleDate,
                salePrice:Number(salePrice),
                customer,
                paymentMethod
            };
    
            const { error } = saleSchema.validate(newSale);
            if (error) {
                return res.status(400).json({ message: error.details[0].message });
            }
    
            cars[carIndex].status = 'Sold';
            writeCars(cars);
    
            const sales = readSales();
            sales.push(newSale);
            writeSales(sales);
    
            res.status(201).json(newSale);
        } catch (err) {
            console.error(err);
            res.status(500).json({ message: 'Server error during sale registration' });
        }
    }
    

    getAllSales(req, res) {
        try {
            const sales = readSales();
            const cars = readCars();
    
            const enrichedSales = sales.map(sale => {
                const car = cars.find(c => c.registrationNumber === sale.registrationNumber);
    
                return {
                    ...sale,
                    car: car
                        ? {
                              name: car.name,
                              registrationNumber:car.registrationNumber,
                              type: car.type,
                          }
                        : null 
                };
            });
    
            res.status(200).json(enrichedSales);
        } catch (err) {
            console.error(err);
            res.status(500).json({ message: 'Failed to load sales' });
        }
    }

    updateSale(req, res) {
        try {
            const { registrationNumber } = req.params;
            const { saleDate, salePrice, customer, paymentMethod } = req.body;
    
            const sales = readSales();
            const saleIndex = sales.findIndex(s => s.registrationNumber === registrationNumber);
    
            if (saleIndex === -1) {
                return res.status(404).json({ message: 'Sale record not found.' });
            }
    
            sales[saleIndex] = {
                ...sales[saleIndex],
                saleDate,
                salePrice: Number(salePrice),
                customer,
                paymentMethod
            };
    
            writeSales(sales);
    
            res.status(200).json(sales[saleIndex]);
        } catch (err) {
            console.error(err);
            res.status(500).json({ message: 'Server error during sale update.' });
        }
    }
    
    
}
