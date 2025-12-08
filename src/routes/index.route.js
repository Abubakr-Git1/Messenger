import { Router } from "express";

import adminRouter from './admin.route.js';
import userRouter from './user.route.js';
import messageRouter from './message.routes.js';

const router = Router();

router
    .use('/admin', adminRouter)
    .use('/user', userRouter)
    .use('/message', messageRouter)

export default router;
