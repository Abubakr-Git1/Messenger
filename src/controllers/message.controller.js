import Message from '../schemas/message.schema.js';
import { BaseController } from './base.controller.js';

class MessageController extends BaseController {
}

export default new MessageController(Message, 'user');
