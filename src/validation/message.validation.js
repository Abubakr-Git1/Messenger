import Joi from "joi";

class MessageValidator {
    create(data) {
        const message = Joi.object({
            message_text: Joi().optional(),
            file: Joi().optional()
        });
        return message.validate(data);
    }

    update(data) {
        const message = Joi.object({
            message_text: Joi().optional(),
            file: Joi().optional()
        });
        return message.validate(data);
    }
}

export default new MessageValidator();
