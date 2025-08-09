import { inspectionSchema } from '../validations/inspectionValidation.js';
import { readInspections, writeInspections } from '../models/inspectionModel.js';
import { readData as readCars,writeData as writeCar } from '../models/carModel.js';

export class InspectionController {
    addInspection(req, res) {
        try {
            console.log(req.body)
            const { registrationNumber, issues, repairCost,inspectionDate, status } = req.body;
    
            const cars = readCars();
    
            const carIndex = cars.findIndex(car => car.registrationNumber === registrationNumber);
            if (carIndex === -1) {
                return res.status(404).json({ message: 'Car with this registration number not found.' });
            }
    
            const newInspection = {
                registrationNumber,
                inspectionDate,
                issues,
                repairCost:Number(repairCost),
                status
            };
    
            const { error } = inspectionSchema.validate(newInspection);
            if (error) {
                return res.status(400).json({ message: error.details[0].message });
            }
    
            if (status === 'Pending') {
                cars[carIndex].status = 'Inspection';
            } else if (status === 'Failed') {
                cars[carIndex].status = 'Not Available';
            }
    
            writeCar(cars); 

            const inspections = readInspections();
            inspections.push(newInspection);
            writeInspections(inspections);
    
            res.status(201).json(newInspection);
        } catch (err) {
            console.error(err);
            res.status(500).json({ message: 'Server error while adding inspection.' });
        }
    }
    
    getAllInspections(req, res) {
        try {
            const inspections = readInspections();
            const cars = readCars();
    
            const enriched = inspections.map(inspect => {
                const car = cars.find(c => c.registrationNumber === inspect.registrationNumber);
    
                return {
                    ...inspect,
                    car: car
                        ? {
                              name: car.name,
                              type: car.type,
                              
                          }
                        : null 
                };
            });
    
            res.status(200).json(enriched);
        } catch (err) {
            console.error(err);
            res.status(500).json({ message: 'Failed to load inspections' });
        }
    }


    updateInspection(req, res) {
        try {
            const { registrationNumber } = req.params;
            const { issues, repairCost,inspectionDate, status } = req.body;      
          const inspections = readInspections();
          const cars = readCars();
      
          const inspectionIndex = inspections.findIndex(
            insp => insp.registrationNumber === registrationNumber
          );
          if (inspectionIndex === -1) {
            return res.status(404).json({ message: 'Inspection not found.' });
          }
      
          inspections[inspectionIndex] = {
            ...inspections[inspectionIndex],
            inspectionDate,
            issues,
            repairCost: Number(repairCost),
            status
          };
      
          const carIndex = cars.findIndex(car => car.registrationNumber === registrationNumber);
          if (carIndex !== -1) {
            if (status === 'Pending') {
              cars[carIndex].status = 'Inspection';
            } else if (status === 'Failed') {
              cars[carIndex].status = 'Not Available';
            } else if (status === 'Passed') {
              cars[carIndex].status = 'Available';
            }
          }
      
          writeInspections(inspections);
          writeCar(cars);
      
          res.status(200).json(inspections[inspectionIndex]);
        } catch (err) {
          console.error(err);
          res.status(500).json({ message: 'Server error while updating inspection.' });
        }
      }
      
    
}