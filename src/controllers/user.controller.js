import { catchAsync } from '../middlewares/catch-async.js';
import User from '../schemas/user.schema.js';
import { ApiError } from '../utils/custom-error.js';
import { successRes } from '../utils/sucess-response.js';
import { BaseController } from './base.controller.js';

class UserController extends BaseController {
    create = catchAsync(async (req, res) => {
        const existUser = await User.findOne({ phone_number: req.body?.phone_number });
        if (existUser) {
            throw new ApiError('User phone_number already exists', 409);
        }
        const user = await User.create(req.body);
        return successRes(res, user, 201);
    })

    update = catchAsync(async (req, res) => {
        const id = req.params?.id;
        await this._getById(id);
        const { phone_number } = req.body;
        if (phone_number) {
            const existUser = await User.findOne({ phone_number });
            if (existUser && existUser.id != id) {
                throw new ApiError('User phone_number already exists', 409);
            }
        }
        const user = await User.findByIdAndUpdate(id, req.body, { new: true });
        return successRes(res, user);
    })
}

export default new UserController(User, 'messages');

