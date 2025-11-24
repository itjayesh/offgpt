import { Router } from 'express';
import authRoutes from './auth.routes';
import userRoutes from './user.routes';
import chatbotRoutes from './chatbot.routes';
import conversationRoutes from './conversation.routes';
import apiIntegrationRoutes from './apiIntegration.routes';
import excelRoutes from './excel.routes';

const router = Router();

// API routes
router.use('/auth', authRoutes);
router.use('/users', userRoutes);
router.use('/chatbots', chatbotRoutes);
router.use('/conversations', conversationRoutes);
router.use('/integrations', apiIntegrationRoutes);
router.use('/excel', excelRoutes);

// API info
router.get('/', (req, res) => {
  res.json({
    name: 'OffGPT API',
    version: process.env.API_VERSION || 'v1',
    status: 'active',
    endpoints: {
      auth: '/auth',
      users: '/users',
      chatbots: '/chatbots',
      conversations: '/conversations',
      integrations: '/integrations',
      excel: '/excel',
    },
  });
});

export default router;
