import { Router } from 'express';//traigo ruoter
import * as authorsController from '../controllers/authors.controller.js';//importo controller

const router = Router();//creo esto para usar la funcionrouter para todos 
//le asgino su ruta a cada uno 
router.get('/', authorsController.getAll);
router.get('/:id', authorsController.getById);
router.post('/', authorsController.create);
router.delete('/:id', authorsController.remove);
router.put('/:id', authorsController.update);
// exporta ese router para que server.ts
export default router;