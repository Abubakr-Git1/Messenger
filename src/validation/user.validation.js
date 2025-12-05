import Joi from "joi";

class UserValidator {
    create(data) {
        const user = Joi.object({
            first_name: Joi.string().min(5).required(),
            last_name: Joi.string().min(7).optional(),
            age: Joi.number().required(),
            phone_number: Joi.number().required()
        });
        return user.validate(data);
    }

    update(data) {
        const user = Joi.object({
            first_name: Joi.string().min(5).optional(),
            last_name: Joi.string().min(7).optional(),
            age: Joi.number().required(),
            phone_number: Joi.number().optional()
        });
        return user.validate(data);
    }
}

export default new UserValidator();
