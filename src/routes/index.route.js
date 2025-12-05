import { Router } from "express";

import userRouter from './user.route.js';
import messageRouter from './message.routes.js';

const router = Router();

router
    .use('/user', userRouter)
    .use('/message', messageRouter)

export default router;
