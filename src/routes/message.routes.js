import { Router } from "express";
import controller from '../controllers/message.controller.js';
import { validator } from '../middlewares/validation-handle.js';
import messageValid from '../validation/message.validation.js';

const router = Router();

router
    .post('/', validator(messageValid.create), controller.create)
    .get('/', controller.findAll)
    .get('/:id', controller.findOne)
    .patch('/:id', validator(messageValid.update), controller.update)
    .delete('/:id', controller.remove)

export default router;