import { Response, NextFunction } from 'express';
import { Chatbot } from '../models/Chatbot';
import { KnowledgeBase } from '../models/KnowledgeBase';
import { AppError } from '../middlewares/errorHandler';
import { AuthRequest } from '../middlewares/auth';
import { OpenAIService } from '../services/openai.service';
import Joi from 'joi';

const createChatbotSchema = Joi.object({
  name: Joi.string().min(2).max(100).required(),
  description: Joi.string().max(500).optional(),
  type: Joi.string().valid('customer_support', 'lead_generation', 'faq', 'personal_assistant', 'custom').required(),
  settings: Joi.object({
    model: Joi.string().optional(),
    temperature: Joi.number().min(0).max(2).optional(),
    maxTokens: Joi.number().min(100).max(4000).optional(),
    systemPrompt: Joi.string().optional(),
    welcomeMessage: Joi.string().optional(),
  }).optional(),
  channels: Joi.array().items(Joi.string()).optional(),
});

export class ChatbotController {
  private openAIService: OpenAIService;

  constructor() {
    this.openAIService = new OpenAIService();
  }

  create = async (req: AuthRequest, res: Response, next: NextFunction) => {
    try {
      const { error, value } = createChatbotSchema.validate(req.body);
      if (error) {
        throw new AppError(error.details[0].message, 400);
      }

      const chatbot = await Chatbot.create({
        ...value,
        userId: req.userId!,
      });

      res.status(201).json({
        status: 'success',
        data: { chatbot },
      });
    } catch (error) {
      next(error);
    }
  };

  getAll = async (req: AuthRequest, res: Response, next: NextFunction) => {
    try {
      const chatbots = await Chatbot.findAll({
        where: { userId: req.userId! },
        include: [KnowledgeBase],
        order: [['createdAt', 'DESC']],
      });

      res.json({
        status: 'success',
        data: { chatbots },
      });
    } catch (error) {
      next(error);
    }
  };

  getOne = async (req: AuthRequest, res: Response, next: NextFunction) => {
    try {
      const { id } = req.params;

      const chatbot = await Chatbot.findOne({
        where: { id, userId: req.userId! },
        include: [KnowledgeBase],
      });

      if (!chatbot) {
        throw new AppError('Chatbot not found', 404);
      }

      res.json({
        status: 'success',
        data: { chatbot },
      });
    } catch (error) {
      next(error);
    }
  };

  update = async (req: AuthRequest, res: Response, next: NextFunction) => {
    try {
      const { id } = req.params;

      const chatbot = await Chatbot.findOne({
        where: { id, userId: req.userId! },
      });

      if (!chatbot) {
        throw new AppError('Chatbot not found', 404);
      }

      await chatbot.update(req.body);

      res.json({
        status: 'success',
        data: { chatbot },
      });
    } catch (error) {
      next(error);
    }
  };

  delete = async (req: AuthRequest, res: Response, next: NextFunction) => {
    try {
      const { id } = req.params;

      const chatbot = await Chatbot.findOne({
        where: { id, userId: req.userId! },
      });

      if (!chatbot) {
        throw new AppError('Chatbot not found', 404);
      }

      await chatbot.destroy();

      res.json({
        status: 'success',
        message: 'Chatbot deleted successfully',
      });
    } catch (error) {
      next(error);
    }
  };

  train = async (req: AuthRequest, res: Response, next: NextFunction) => {
    try {
      const { id } = req.params;
      const { type, content, sourceUrl, fileUrl } = req.body;

      const chatbot = await Chatbot.findOne({
        where: { id, userId: req.userId! },
      });

      if (!chatbot) {
        throw new AppError('Chatbot not found', 404);
      }

      const knowledgeBase = await KnowledgeBase.create({
        chatbotId: id,
        name: req.body.name || `Knowledge Base ${Date.now()}`,
        type,
        content,
        sourceUrl,
        fileUrl,
        status: 'processing',
      });

      // TODO: Process the knowledge base and create embeddings
      // For now, just mark it as ready
      await knowledgeBase.update({ status: 'ready' });

      res.status(201).json({
        status: 'success',
        data: { knowledgeBase },
      });
    } catch (error) {
      next(error);
    }
  };

  chat = async (req: AuthRequest, res: Response, next: NextFunction) => {
    try {
      const { id } = req.params;
      const { message, conversationId } = req.body;

      const chatbot = await Chatbot.findOne({
        where: { id, userId: req.userId! },
      });

      if (!chatbot) {
        throw new AppError('Chatbot not found', 404);
      }

      const response = await this.openAIService.chat(message, chatbot, conversationId);

      res.json({
        status: 'success',
        data: { response },
      });
    } catch (error) {
      next(error);
    }
  };

  getAnalytics = async (req: AuthRequest, res: Response, next: NextFunction) => {
    try {
      const { id } = req.params;

      const chatbot = await Chatbot.findOne({
        where: { id, userId: req.userId! },
      });

      if (!chatbot) {
        throw new AppError('Chatbot not found', 404);
      }

      // TODO: Implement analytics aggregation
      const analytics = chatbot.analytics || {};

      res.json({
        status: 'success',
        data: { analytics },
      });
    } catch (error) {
      next(error);
    }
  };
}
