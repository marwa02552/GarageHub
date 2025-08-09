import Joi from 'joi';

export const saleSchema = Joi.object({
  registrationNumber: Joi.string().required(),
  saleDate: Joi.date().required(),
  salePrice: Joi.number().positive().required(),
  
  customer: Joi.object({
    fullName: Joi.string().required(),
    phone: Joi.string().required(),
    address: Joi.string().required()
  }).required(),

  paymentMethod: Joi.string()
    .valid('Cash', 'Credit Card', 'Bank Transfer', 'Financing')
    .required()
});
