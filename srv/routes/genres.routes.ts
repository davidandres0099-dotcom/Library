import { Router } from "express";
import * as genresController from '../controllers/genres.controller.js';

const router = Router();

router.get('/', genresController.getAll);
router.get('/:id', genresController.getById);
router.post('/', genresController.create);
router.put('/:id', genresController.update);
router.delete('/:id', genresController.remove);

export default router;