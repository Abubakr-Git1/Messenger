import { Router } from "express";

import adminRouter from './admin.route.js';
import messageRouter from './message.routes.js';

const router = Router();

router
    .use('/admin', adminRouter)
    .use('/message', messageRouter)

export default router;
