import { Router } from 'express';
import { APIIntegrationController } from '../controllers/apiIntegration.controller';
import { authenticate } from '../middlewares/auth';

const router = Router();
const apiIntegrationController = new APIIntegrationController();

router.use(authenticate);

router.post('/', apiIntegrationController.create);
router.get('/', apiIntegrationController.getAll);
router.get('/:id', apiIntegrationController.getOne);
router.put('/:id', apiIntegrationController.update);
router.delete('/:id', apiIntegrationController.delete);
router.post('/:id/test', apiIntegrationController.test);

export default router;
