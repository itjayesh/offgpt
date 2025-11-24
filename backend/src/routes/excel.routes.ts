import { Router } from 'express';
import { ExcelController } from '../controllers/excel.controller';
import { authenticate } from '../middlewares/auth';

const router = Router();
const excelController = new ExcelController();

router.use(authenticate);

router.post('/generate-formula', excelController.generateFormula);
router.post('/validate-data', excelController.validateData);
router.post('/clean-data', excelController.cleanData);
router.post('/generate-vba', excelController.generateVBA);
router.post('/templates', excelController.createTemplate);
router.get('/templates', excelController.getTemplates);

export default router;
