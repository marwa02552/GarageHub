import Joi from 'joi';

export const carSchema = Joi.object({
    name: Joi.string().required(),
    registrationNumber: Joi.string().required(),
    type: Joi.string().valid('electric', 'economical', 'luxury').required(),
    price: Joi.number().positive().required(),
    status: Joi.string().valid('Available', 'Sold','Inspection','Not Available').default('Available'),
    year: Joi.string().required() ,
    entryDate: Joi.date().required(),
    image: Joi.string().required() 
});
