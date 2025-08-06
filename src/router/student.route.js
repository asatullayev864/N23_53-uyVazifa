import { Router } from "express";
import controller from '../controller/student.controller.js';

const router = Router();

router
    .post('/', controller.createStudent)
    .get('/', controller.getAllStudents)
    .get('/:id', controller.getStudentById)
    .put('/:id', controller.updateStudent)
    .delete('/:id', controller.deleteStudent)

export default router;