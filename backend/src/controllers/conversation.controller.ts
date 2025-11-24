import { Response, NextFunction } from 'express';
import { Conversation } from '../models/Conversation';
import { Message } from '../models/Message';
import { Chatbot } from '../models/Chatbot';
import { AppError } from '../middlewares/errorHandler';
import { AuthRequest } from '../middlewares/auth';

export class ConversationController {
  getAll = async (req: AuthRequest, res: Response, next: NextFunction) => {
    try {
      const { chatbotId } = req.query;

      const where: any = {};
      if (chatbotId) {
        where.chatbotId = chatbotId;
      }

      const conversations = await Conversation.findAll({
        where,
        include: [
          {
            model: Chatbot,
            where: { userId: req.userId! },
          },
          {
            model: Message,
            limit: 1,
            order: [['createdAt', 'DESC']],
          },
        ],
        order: [['createdAt', 'DESC']],
      });

      res.json({
        status: 'success',
        data: { conversations },
      });
    } catch (error) {
      next(error);
    }
  };

  getOne = async (req: AuthRequest, res: Response, next: NextFunction) => {
    try {
      const { id } = req.params;

      const conversation = await Conversation.findByPk(id, {
        include: [
          {
            model: Chatbot,
            where: { userId: req.userId! },
          },
          {
            model: Message,
            order: [['createdAt', 'ASC']],
          },
        ],
      });

      if (!conversation) {
        throw new AppError('Conversation not found', 404);
      }

      res.json({
        status: 'success',
        data: { conversation },
      });
    } catch (error) {
      next(error);
    }
  };

  delete = async (req: AuthRequest, res: Response, next: NextFunction) => {
    try {
      const { id } = req.params;

      const conversation = await Conversation.findByPk(id, {
        include: [
          {
            model: Chatbot,
            where: { userId: req.userId! },
          },
        ],
      });

      if (!conversation) {
        throw new AppError('Conversation not found', 404);
      }

      await conversation.destroy();

      res.json({
        status: 'success',
        message: 'Conversation deleted successfully',
      });
    } catch (error) {
      next(error);
    }
  };

  rate = async (req: AuthRequest, res: Response, next: NextFunction) => {
    try {
      const { id } = req.params;
      const { rating } = req.body;

      if (rating < 1 || rating > 5) {
        throw new AppError('Rating must be between 1 and 5', 400);
      }

      const conversation = await Conversation.findByPk(id, {
        include: [
          {
            model: Chatbot,
            where: { userId: req.userId! },
          },
        ],
      });

      if (!conversation) {
        throw new AppError('Conversation not found', 404);
      }

      await conversation.update({ satisfactionRating: rating });

      res.json({
        status: 'success',
        data: { conversation },
      });
    } catch (error) {
      next(error);
    }
  };
}
