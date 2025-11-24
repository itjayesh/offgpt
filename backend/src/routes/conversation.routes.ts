import { Router } from 'express';
import { ConversationController } from '../controllers/conversation.controller';
import { authenticate } from '../middlewares/auth';

const router = Router();
const conversationController = new ConversationController();

router.use(authenticate);

router.get('/', conversationController.getAll);
router.get('/:id', conversationController.getOne);
router.delete('/:id', conversationController.delete);
router.post('/:id/rate', conversationController.rate);

export default router;
