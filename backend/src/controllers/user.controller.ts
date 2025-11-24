import { Response, NextFunction } from 'express';
import { User } from '../models/User';
import { AppError } from '../middlewares/errorHandler';
import { AuthRequest } from '../middlewares/auth';

export class UserController {
  getProfile = async (req: AuthRequest, res: Response, next: NextFunction) => {
    try {
      const user = await User.findByPk(req.userId!);

      if (!user) {
        throw new AppError('User not found', 404);
      }

      res.json({
        status: 'success',
        data: { user },
      });
    } catch (error) {
      next(error);
    }
  };

  updateProfile = async (req: AuthRequest, res: Response, next: NextFunction) => {
    try {
      const user = await User.findByPk(req.userId!);

      if (!user) {
        throw new AppError('User not found', 404);
      }

      const { name, email } = req.body;
      await user.update({ name, email });

      res.json({
        status: 'success',
        data: { user },
      });
    } catch (error) {
      next(error);
    }
  };

  getUsage = async (req: AuthRequest, res: Response, next: NextFunction) => {
    try {
      const user = await User.findByPk(req.userId!);

      if (!user) {
        throw new AppError('User not found', 404);
      }

      res.json({
        status: 'success',
        data: {
          plan: user.plan,
          messageQuota: user.messageQuota,
          messagesUsed: user.messagesUsed,
          remaining: user.messageQuota - user.messagesUsed,
        },
      });
    } catch (error) {
      next(error);
    }
  };

  upgradePlan = async (req: AuthRequest, res: Response, next: NextFunction) => {
    try {
      const { plan } = req.body;

      const user = await User.findByPk(req.userId!);

      if (!user) {
        throw new AppError('User not found', 404);
      }

      // TODO: Integrate with Stripe for payment processing
      const quotas: Record<string, number> = {
        free: 50,
        starter: 1000,
        business: 10000,
        enterprise: 100000,
      };

      await user.update({
        plan,
        messageQuota: quotas[plan] || 50,
      });

      res.json({
        status: 'success',
        data: { user },
      });
    } catch (error) {
      next(error);
    }
  };
}
