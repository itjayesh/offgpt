import { Router } from 'express';
import { ChatbotController } from '../controllers/chatbot.controller';
import { authenticate } from '../middlewares/auth';

const router = Router();
const chatbotController = new ChatbotController();

// All routes require authentication
router.use(authenticate);

router.post('/', chatbotController.create);
router.get('/', chatbotController.getAll);
router.get('/:id', chatbotController.getOne);
router.put('/:id', chatbotController.update);
router.delete('/:id', chatbotController.delete);
router.post('/:id/train', chatbotController.train);
router.post('/:id/chat', chatbotController.chat);
router.get('/:id/analytics', chatbotController.getAnalytics);

export default router;
