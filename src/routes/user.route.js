import { Router } from "express";
import controller from '../controllers/user.controller.js';
import { validator } from '../middlewares/validation-handle.js';
import userValid from '../validation/user.validation.js';

const router = Router();

router
    .post('/', validator(userValid.create), controller.create)
    .get('/', controller.findAll)
    .get('/:id', controller.findOne)
    .patch('/:id', validator(userValid.update), controller.update)
    .delete('/:id', controller.remove)

export default router;