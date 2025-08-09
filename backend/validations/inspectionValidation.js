import Joi from 'joi';

export const inspectionSchema = Joi.object({
    registrationNumber: Joi.string().required(),
    inspectionDate: Joi.date().required(),
    issues: Joi.array().items(Joi.string().required()).min(1).required(),
    repairCost: Joi.number().positive().required(),
    status: Joi.string().valid('Pending', 'Passed', 'Failed').required()
});
