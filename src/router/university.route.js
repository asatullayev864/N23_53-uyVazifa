import { Router } from "express";
import controller from '../controller/university.controller.js';

const router = Router();

router
    .post('/', controller.createUniversity)
    .get('/', controller.getAllUniversity)
    .get('/:id', controller.getUniversityById)
    .put('/:id', controller.updateUniversityById)
    .delete('/:id', controller.deletedUniversityById)

export default router;