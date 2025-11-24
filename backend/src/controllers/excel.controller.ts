import { Response, NextFunction } from 'express';
import { ExcelTemplate } from '../models/ExcelTemplate';
import { AppError } from '../middlewares/errorHandler';
import { AuthRequest } from '../middlewares/auth';
import { OpenAIService } from '../services/openai.service';

export class ExcelController {
  private openAIService: OpenAIService;

  constructor() {
    this.openAIService = new OpenAIService();
  }

  generateFormula = async (req: AuthRequest, res: Response, next: NextFunction) => {
    try {
      const { description } = req.body;

      if (!description) {
        throw new AppError('Description is required', 400);
      }

      const formula = await this.openAIService.generateFormula(description);

      res.json({
        status: 'success',
        data: { formula },
      });
    } catch (error) {
      next(error);
    }
  };

  validateData = async (req: AuthRequest, res: Response, next: NextFunction) => {
    try {
      const { data, rules } = req.body;

      if (!data || !rules) {
        throw new AppError('Data and rules are required', 400);
      }

      const validation = await this.openAIService.validateData(data, rules);

      res.json({
        status: 'success',
        data: { validation },
      });
    } catch (error) {
      next(error);
    }
  };

  cleanData = async (req: AuthRequest, res: Response, next: NextFunction) => {
    try {
      const { data, operations } = req.body;

      // TODO: Implement data cleaning logic
      const cleanedData = data;

      res.json({
        status: 'success',
        data: { cleanedData },
      });
    } catch (error) {
      next(error);
    }
  };

  generateVBA = async (req: AuthRequest, res: Response, next: NextFunction) => {
    try {
      const { description } = req.body;

      // TODO: Implement VBA generation using OpenAI
      const vbaCode = '// VBA code will be generated here';

      res.json({
        status: 'success',
        data: { vbaCode },
      });
    } catch (error) {
      next(error);
    }
  };

  createTemplate = async (req: AuthRequest, res: Response, next: NextFunction) => {
    try {
      const { name, description, type, config, isPublic, price } = req.body;

      const template = await ExcelTemplate.create({
        userId: req.userId!,
        name,
        description,
        type,
        config,
        isPublic,
        price,
      });

      res.status(201).json({
        status: 'success',
        data: { template },
      });
    } catch (error) {
      next(error);
    }
  };

  getTemplates = async (req: AuthRequest, res: Response, next: NextFunction) => {
    try {
      const { includePublic } = req.query;

      const where: any = { userId: req.userId! };

      if (includePublic === 'true') {
        delete where.userId;
        where.isPublic = true;
      }

      const templates = await ExcelTemplate.findAll({
        where,
        order: [['createdAt', 'DESC']],
      });

      res.json({
        status: 'success',
        data: { templates },
      });
    } catch (error) {
      next(error);
    }
  };
}
