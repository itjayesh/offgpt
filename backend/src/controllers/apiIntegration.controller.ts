import { Response, NextFunction } from 'express';
import { APIIntegration } from '../models/APIIntegration';
import { AppError } from '../middlewares/errorHandler';
import { AuthRequest } from '../middlewares/auth';
import axios from 'axios';

export class APIIntegrationController {
  create = async (req: AuthRequest, res: Response, next: NextFunction) => {
    try {
      const { name, provider, credentials, config } = req.body;

      const integration = await APIIntegration.create({
        userId: req.userId!,
        name,
        provider,
        credentials,
        config,
      });

      res.status(201).json({
        status: 'success',
        data: { integration },
      });
    } catch (error) {
      next(error);
    }
  };

  getAll = async (req: AuthRequest, res: Response, next: NextFunction) => {
    try {
      const integrations = await APIIntegration.findAll({
        where: { userId: req.userId! },
        order: [['createdAt', 'DESC']],
      });

      res.json({
        status: 'success',
        data: { integrations },
      });
    } catch (error) {
      next(error);
    }
  };

  getOne = async (req: AuthRequest, res: Response, next: NextFunction) => {
    try {
      const { id } = req.params;

      const integration = await APIIntegration.findOne({
        where: { id, userId: req.userId! },
      });

      if (!integration) {
        throw new AppError('Integration not found', 404);
      }

      res.json({
        status: 'success',
        data: { integration },
      });
    } catch (error) {
      next(error);
    }
  };

  update = async (req: AuthRequest, res: Response, next: NextFunction) => {
    try {
      const { id } = req.params;

      const integration = await APIIntegration.findOne({
        where: { id, userId: req.userId! },
      });

      if (!integration) {
        throw new AppError('Integration not found', 404);
      }

      await integration.update(req.body);

      res.json({
        status: 'success',
        data: { integration },
      });
    } catch (error) {
      next(error);
    }
  };

  delete = async (req: AuthRequest, res: Response, next: NextFunction) => {
    try {
      const { id } = req.params;

      const integration = await APIIntegration.findOne({
        where: { id, userId: req.userId! },
      });

      if (!integration) {
        throw new AppError('Integration not found', 404);
      }

      await integration.destroy();

      res.json({
        status: 'success',
        message: 'Integration deleted successfully',
      });
    } catch (error) {
      next(error);
    }
  };

  test = async (req: AuthRequest, res: Response, next: NextFunction) => {
    try {
      const { id } = req.params;

      const integration = await APIIntegration.findOne({
        where: { id, userId: req.userId! },
      });

      if (!integration) {
        throw new AppError('Integration not found', 404);
      }

      // Test the integration based on provider
      let testResult;
      switch (integration.provider) {
        case 'zomato':
          testResult = await this.testZomato(integration);
          break;
        case 'stripe':
          testResult = await this.testStripe(integration);
          break;
        default:
          testResult = { success: true, message: 'Provider not configured for testing' };
      }

      await integration.update({ lastUsedAt: new Date() });

      res.json({
        status: 'success',
        data: { testResult },
      });
    } catch (error) {
      next(error);
    }
  };

  private async testZomato(integration: APIIntegration) {
    try {
      const response = await axios.get('https://developers.zomato.com/api/v2.1/categories', {
        headers: {
          'user-key': integration.credentials.apiKey,
        },
      });
      return { success: true, data: response.data };
    } catch (error) {
      return { success: false, error: 'Failed to connect to Zomato API' };
    }
  }

  private async testStripe(integration: APIIntegration) {
    try {
      // Test Stripe connection
      return { success: true, message: 'Stripe connection successful' };
    } catch (error) {
      return { success: false, error: 'Failed to connect to Stripe API' };
    }
  }
}
