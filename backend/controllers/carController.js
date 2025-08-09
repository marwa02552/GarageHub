import { readData, writeData } from '../models/carModel.js';
import { carSchema } from '../validations/carValidation.js';
import { deleteFile } from '../utils/fileUtils.js';
import { readInspections } from '../models/inspectionModel.js';
import { readSales } from '../models/saleModel.js';

export class CarController{
    gatAllCars(req,res){
        const cars = readData();
        res.json(cars);
    }

    async addNewCar(req, res) {
        try {
          const { name, registrationNumber, type, price,status,year } = req.body;
    
          if (!type || !registrationNumber || !price || !name || !req.file) {
            await deleteFile(req.file?.filename);
            return res.status(400).json({ message: 'Missing car data or image' });
          }
    
          const cars = readData();
          const exists = cars.find(car => car.registrationNumber === registrationNumber);
          if (exists) {
            await deleteFile(req.file.filename);
            return res.status(409).json({ message: 'Car with this registration number already exists.' });
          }
    
          const newCar = {
            name,
            registrationNumber,
            type,
            price,
            year,
            status,
            entryDate: new Date(),
            image: req.file.filename
          };
    
          const { error } = carSchema.validate(newCar);
          if (error) {
            await deleteFile(req.file.filename);
            return res.status(400).json({ message: error.details[0].message });
          }
    
          cars.push(newCar);
          writeData(cars);
    
          res.status(201).json(newCar);
        } catch (err) {
          await deleteFile(req.file?.filename);
          console.error(err);
          res.status(500).json({ message: 'Server error while adding car' });
        }
      }

      getCarById(req,res){
        try{
          const { registrationNumber } = req.params;

          const cars = readData(); 
          const car = cars.find(car => car.registrationNumber === registrationNumber);
  
          if (!car) {
              return res.status(404).json({ message: 'Car not found' });
          }
  
          res.status(200).json(car);

        }catch(err){
          console.error(err);
            res.status(500).json({ message: 'Failed to load available cars' });
        }
      }
      
      getAvailableCar(req, res) {
        try {
            const cars = readData();
    
            const availableCars = cars.filter(car => car.status === 'Available');
    
            res.status(200).json(availableCars);
        } catch (err) {
            console.error(err);
            res.status(500).json({ message: 'Failed to load available cars' });
        }
    }


updateCarByRegistrationNumber(req, res) {
  try {
    const { registrationNumber } = req.params;
    const updatedFields = req.body;

    const cars = readData();
    const carIndex = cars.findIndex(car => car.registrationNumber === registrationNumber);

    if (carIndex === -1) {
      return res.status(404).json({ message: 'Car not found' });
    }

    const updatedCar = {
      ...cars[carIndex],
      ...updatedFields,
      registrationNumber, 
    };

    const { error } = carSchema.validate(updatedCar);
    if (error) {
      return res.status(400).json({ message: error.details[0].message });
    }

    cars[carIndex] = updatedCar;
    writeData(cars);

    res.status(200).json(updatedCar);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Failed to update car' });
  }
}


getStats(req, res) {
  try {
      const cars = readData();
      const inspections = readInspections();
      const sales = readSales();

      const totalCars = cars.length;
      const totalInspections = inspections.length;
      const soldCars = sales.length;

      const totalRevenue = sales.reduce((sum, sale) => sum + Number(sale.salePrice || 0), 0);

      res.status(200).json({
          totalCars,
          totalInspections,
          soldCars,
          totalRevenue
      });

  } catch (err) {
      console.error(err);
      res.status(500).json({ message: 'Failed to load stats' });
  }
} 

    
}

